import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { BACKUP_TABLES } from '../../lib/backup';

const DRIZZLE_DIR = path.resolve(__dirname, '../../../drizzle');
const journal = JSON.parse(fs.readFileSync(path.join(DRIZZLE_DIR, 'meta/_journal.json'), 'utf8')) as {
  entries: { idx: number; tag: string }[];
};

const toSnake = (s: string) => s.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);

function runMigration(db: DatabaseSync, tag: string) {
  const sqlText = fs.readFileSync(path.join(DRIZZLE_DIR, `${tag}.sql`), 'utf8');
  const statements = sqlText
    .split('--> statement-breakpoint')
    .map((s) => s.trim())
    .filter(Boolean);
  db.exec('BEGIN');
  try {
    for (const stmt of statements) db.exec(stmt);
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}

describe('SQLite migrations', () => {
  it('applies every migration from scratch with foreign keys enabled and keeps BACKUP_TABLES in sync', () => {
    const db = new DatabaseSync(':memory:');
    db.exec('PRAGMA foreign_keys = ON;');

    for (const entry of journal.entries) {
      runMigration(db, entry.tag);
    }

    const rows = db
      .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name")
      .all() as { name: string }[];
    const dbTables = rows.map((r) => r.name);
    const backupTables = BACKUP_TABLES.map(toSnake).sort();
    expect(dbTables).toEqual(backupTables);

    db.close();
  });

  it('cascades a deleted skill to its steps, links and videos, and keeps one row per catalogue slug', () => {
    const db = new DatabaseSync(':memory:');
    db.exec('PRAGMA foreign_keys = ON;');
    for (const entry of journal.entries) runMigration(db, entry.tag);

    db.exec(`
      INSERT INTO skill (id, slug, name) VALUES (1, 'pistol', 'Pistol squat');
      INSERT INTO skill_step (id, skill_id, position, title) VALUES (1, 1, 0, 'Box squat');
      INSERT INTO skill_link (skill_id, title, url) VALUES (1, 'Guide', 'https://example.com');
      INSERT INTO progress_video (skill_id, step_id, path, recorded_at)
      VALUES (1, 1, 'videos/a.mp4', '2026-11-30T00:00:00Z');
    `);
    expect(() => db.exec("INSERT INTO skill (slug, name) VALUES ('pistol', 'Again')")).toThrow();
    // Two custom skills (no slug) are fine.
    db.exec("INSERT INTO skill (name) VALUES ('Mine'); INSERT INTO skill (name) VALUES ('Mine too');");

    db.exec('DELETE FROM skill_step WHERE id = 1');
    expect(db.prepare('SELECT step_id FROM progress_video').get()).toEqual({ step_id: null });

    db.exec('DELETE FROM skill WHERE id = 1');
    for (const t of ['skill_step', 'skill_link', 'progress_video']) {
      expect(db.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get()).toEqual({ n: 0 });
    }
    db.close();
  });
});
