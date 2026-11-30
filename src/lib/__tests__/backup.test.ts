import { Unzip, UnzipInflate, Zip, ZipDeflate, ZipPassThrough, strFromU8, strToU8 } from 'fflate';

import {
  BACKUP_TABLES,
  BackupError,
  backupDue,
  backupFileName,
  checkBackup,
  describeBackup,
  isMediaEntry,
  makeManifest,
  type BackupRows,
} from '../backup';

const emptyRows = (): BackupRows =>
  Object.fromEntries(BACKUP_TABLES.map((t) => [t, []])) as unknown as BackupRows;

const rowsWith = (over: Partial<BackupRows>): BackupRows => ({ ...emptyRows(), settings: [{ id: 1 }], ...over });

const manifestText = (over: Record<string, unknown> = {}) =>
  JSON.stringify({
    ...makeManifest({ rows: rowsWith({}), mediaCount: 0, appVersion: '0.1.0', schemaVersion: 1 }),
    ...over,
  });

describe('checkBackup', () => {
  it('accepts a good backup and returns its rows', () => {
    const rows = rowsWith({ skill: [{ id: 1, name: 'Pistol squat' }] });
    const out = checkBackup(manifestText(), JSON.stringify(rows), 1);
    expect(out.rows.skill).toHaveLength(1);
    expect(out.manifest.appVersion).toBe('0.1.0');
  });

  it('accepts a backup from an older schema, filling missing tables with nothing', () => {
    const { progressVideo: _, ...older } = rowsWith({});
    const out = checkBackup(manifestText({ schemaVersion: 1 }), JSON.stringify(older), 2);
    expect(out.rows.progressVideo).toEqual([]);
  });

  it('refuses a backup from a newer app', () => {
    expect(() => checkBackup(manifestText({ schemaVersion: 2, appVersion: '0.5.0' }), '{}', 1)).toThrow(
      /newer version of the app \(0\.5\.0\)/,
    );
  });

  it('refuses other files and damaged ones', () => {
    expect(() => checkBackup(null, '{}', 1)).toThrow(BackupError);
    expect(() => checkBackup(JSON.stringify({ app: 'calories-and-steps', format: 1 }), '{}', 1)).toThrow(
      /isn’t a CrossFit Skills backup/,
    );
    expect(() => checkBackup(manifestText(), '{not json', 1)).toThrow(/damaged/);
    expect(() => checkBackup(manifestText(), JSON.stringify({ ...rowsWith({}), skill: 'x' }), 1)).toThrow(/damaged/);
  });

  it('needs exactly one settings row', () => {
    expect(() => checkBackup(manifestText(), JSON.stringify(emptyRows()), 1)).toThrow(/no settings/);
  });
});

describe('isMediaEntry', () => {
  it('allows only plain video and thumbnail names inside videos/', () => {
    expect(isMediaEntry('videos/progress_4_2026-11-30T04-05-06-789Z.mp4')).toBe(true);
    expect(isMediaEntry('videos/progress_4_2026-11-30T04-05-06-789Z_thumb.jpg')).toBe(true);
    expect(isMediaEntry('videos/clip.mov')).toBe(true);
    expect(isMediaEntry('videos/../data.mp4')).toBe(false);
    expect(isMediaEntry('videos/sub/x.mp4')).toBe(false);
    expect(isMediaEntry('../videos/x.mp4')).toBe(false);
    expect(isMediaEntry('videos/.mp4')).toBe(false);
    expect(isMediaEntry('videos/x.exe')).toBe(false);
    expect(isMediaEntry('photos/x.jpg')).toBe(false);
  });
});

describe('describeBackup', () => {
  it('lists what is inside in plain words', () => {
    const m = makeManifest({
      rows: rowsWith({ skill: [{}, {}], progressVideo: [{}, {}, {}] }),
      mediaCount: 6,
      appVersion: null,
      schemaVersion: 1,
    });
    expect(describeBackup(m)).toBe('2 skills and 3 videos');
    expect(describeBackup(m, 1)).toBe('2 skills, 1 step ticked off and 3 videos');
  });
  it('handles an empty backup', () => {
    const m = makeManifest({ rows: rowsWith({}), mediaCount: 0, appVersion: null, schemaVersion: 1 });
    expect(describeBackup(m)).toBe('your settings only');
  });
});

describe('backupFileName', () => {
  it('uses the local date', () => {
    expect(backupFileName(new Date(2026, 10, 24, 9))).toBe('crossfitskills-backup-2026-11-24.zip');
  });
});

describe('backupDue', () => {
  const now = new Date('2026-12-20T12:00:00Z');
  it('is due 14 days after the last backup', () => {
    expect(backupDue({ lastBackupAt: '2026-12-06T12:00:00Z', setUpAt: null, snoozedUntil: null, now })).toBe(true);
    expect(backupDue({ lastBackupAt: '2026-12-07T12:00:00Z', setUpAt: null, snoozedUntil: null, now })).toBe(false);
  });
  it('counts from setting up when there has never been a backup', () => {
    expect(backupDue({ lastBackupAt: null, setUpAt: '2026-12-01T00:00:00Z', snoozedUntil: null, now })).toBe(true);
    expect(backupDue({ lastBackupAt: null, setUpAt: '2026-12-15T00:00:00Z', snoozedUntil: null, now })).toBe(false);
    expect(backupDue({ lastBackupAt: null, setUpAt: null, snoozedUntil: null, now })).toBe(false);
  });
  it('stays quiet while snoozed', () => {
    expect(
      backupDue({ lastBackupAt: '2026-11-01T00:00:00Z', setUpAt: null, snoozedUntil: '2026-12-21T00:00:00Z', now }),
    ).toBe(false);
  });
});

// The same streaming zip calls src/db/backup.ts uses, end to end.
describe('zip round trip', () => {
  it('writes and streams back manifest, data and a video in chunks', () => {
    const chunks: Uint8Array[] = [];
    const zip = new Zip((err, chunk) => {
      if (err) throw err;
      chunks.push(chunk);
    });
    const text = new ZipDeflate('data.json', { level: 6 });
    zip.add(text);
    text.push(strToU8('{"a":1,"long":"' + 'x'.repeat(200) + '"}'), true);
    const photo = new ZipPassThrough('videos/p.mp4');
    zip.add(photo);
    photo.push(new Uint8Array([1, 2, 3, 4, 5]), true);
    zip.end();
    const bytes = new Uint8Array(chunks.reduce((n, c) => n + c.length, 0));
    let o = 0;
    for (const c of chunks) {
      bytes.set(c, o);
      o += c.length;
    }

    const out: Record<string, Uint8Array> = {};
    const unzip = new Unzip((f) => {
      const parts: Uint8Array[] = [];
      f.ondata = (err, d, final) => {
        if (err) throw err;
        if (d.length > 0) parts.push(d);
        if (final) out[f.name] = parts.length === 1 ? parts[0] : new Uint8Array(parts.flatMap((p) => [...p]));
      };
      f.start();
    });
    unzip.register(UnzipInflate);
    // Feed in tiny chunks followed by an empty final push, matching src/db/backup.ts.
    for (let i = 0; i < bytes.length; i += 17) {
      unzip.push(bytes.subarray(i, i + 17), false);
    }
    unzip.push(new Uint8Array(0), true);
    expect(JSON.parse(strFromU8(out['data.json']))).toEqual({ a: 1, long: 'x'.repeat(200) });
    expect([...out['videos/p.mp4']]).toEqual([1, 2, 3, 4, 5]);
  });
});
