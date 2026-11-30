import { CATALOG } from '../catalog';
import {
  ago,
  defaultComparePair,
  focusDay,
  formatDuration,
  groupByMonth,
  isWebUrl,
  parseStepLines,
  skillsToSeed,
  sortVideos,
  spanBetween,
  stepProgress,
  videoBaseName,
} from '../skills';

describe('stepProgress', () => {
  it('counts done steps and finds the next one in order', () => {
    const steps = [
      { id: 3, position: 2, doneAt: null },
      { id: 1, position: 0, doneAt: '2026-11-01' },
      { id: 2, position: 1, doneAt: null },
    ];
    const p = stepProgress(steps);
    expect(p).toMatchObject({ done: 1, total: 3 });
    expect(p.ratio).toBeCloseTo(1 / 3);
    expect(p.next?.id).toBe(2);
  });
  it('handles no steps and all done', () => {
    expect(stepProgress([])).toEqual({ done: 0, total: 0, ratio: 0, next: null });
    expect(stepProgress([{ id: 1, position: 0, doneAt: 'x' }]).next).toBeNull();
  });
});

describe('skillsToSeed', () => {
  it('adds every catalogue skill on a fresh install, in order', () => {
    const out = skillsToSeed(CATALOG, [], 0);
    expect(out).toHaveLength(CATALOG.length);
    expect(out.map((o) => o.position)).toEqual(CATALOG.map((_, i) => i + 1));
  });
  it('only adds skills the phone does not have, after the last position', () => {
    const out = skillsToSeed(CATALOG.slice(0, 3), [CATALOG[0].slug, null, CATALOG[2].slug], 10);
    expect(out).toEqual([{ skill: CATALOG[1], position: 11 }]);
  });
});

describe('catalogue', () => {
  it('has unique slugs, steps and https guide links for every skill', () => {
    expect(new Set(CATALOG.map((s) => s.slug)).size).toBe(CATALOG.length);
    for (const s of CATALOG) {
      expect(s.steps.length).toBeGreaterThanOrEqual(3);
      expect(s.links.length).toBeGreaterThanOrEqual(1);
      for (const l of s.links) expect(l.url.startsWith('https://')).toBe(true);
      for (const st of s.steps) expect(st.title && st.target).toBeTruthy();
    }
  });
  it('includes the skills Rick asked for', () => {
    const slugs = CATALOG.map((s) => s.slug);
    for (const s of ['pistol', 'bar-muscle-up', 'ring-muscle-up', 'handstand-push-up', 'handstand-walk']) {
      expect(slugs).toContain(s);
    }
  });
});

describe('formatting', () => {
  it('formats durations', () => {
    expect(formatDuration(7000)).toBe('0:07');
    expect(formatDuration(102_400)).toBe('1:42');
    expect(formatDuration(null)).toBe('');
    expect(formatDuration(-1)).toBe('');
  });
  it('counts focus days from 1', () => {
    const now = new Date(2026, 10, 30, 9);
    expect(focusDay(new Date(2026, 10, 30, 7).toISOString(), now)).toBe(1);
    expect(focusDay(new Date(2026, 10, 19, 22).toISOString(), now)).toBe(12);
    expect(focusDay(null, now)).toBeNull();
  });
  it('says how long ago in plain words', () => {
    const now = new Date(2026, 10, 30, 12);
    const back = (days: number) => new Date(2026, 10, 30 - days, 8).toISOString();
    expect(ago(back(0), now)).toBe('Today');
    expect(ago(back(1), now)).toBe('Yesterday');
    expect(ago(back(5), now)).toBe('5 days ago');
    expect(ago(back(21), now)).toBe('3 weeks ago');
    expect(ago(back(120), now)).toBe('4 months ago');
  });
  it('describes the gap between two videos', () => {
    expect(spanBetween('2026-11-01T10:00:00Z', '2026-11-01T18:00:00Z')).toBe('Same day');
    expect(spanBetween('2026-11-22T10:00:00Z', '2026-11-01T10:00:00Z')).toBe('3 weeks apart');
  });
});

describe('videos', () => {
  const v = (id: number, recordedAt: string) => ({ id, recordedAt });
  const list = [v(1, '2026-09-03T10:00:00Z'), v(3, '2026-11-20T10:00:00Z'), v(2, '2026-11-02T10:00:00Z')];
  it('sorts newest first', () => {
    expect(sortVideos(list).map((x) => x.id)).toEqual([3, 2, 1]);
  });
  it('compares the first video with the latest', () => {
    expect(defaultComparePair(list)).toEqual({ before: list[0], after: list[1] });
    expect(defaultComparePair([list[0]])).toBeNull();
  });
  it('groups by month, newest month first', () => {
    const groups = groupByMonth(list);
    expect(groups).toHaveLength(2);
    expect(groups[0].videos.map((x) => x.id)).toEqual([3, 2]);
  });
  it('makes safe file names', () => {
    expect(videoBaseName(4, new Date('2026-11-30T04:05:06.789Z'))).toBe('progress_4_2026-11-30T04-05-06-789Z');
  });
});

describe('input helpers', () => {
  it('accepts only web links', () => {
    expect(isWebUrl('https://www.crossfit.com/essentials/the-handstand-walk')).toBe(true);
    expect(isWebUrl(' http://gmb.io/l-sit/ ')).toBe(true);
    expect(isWebUrl('javascript:alert(1)')).toBe(false);
    expect(isWebUrl('intent://x')).toBe(false);
    expect(isWebUrl('not a link')).toBe(false);
  });
  it('turns typed lines into steps', () => {
    expect(parseStepLines('1. Tuck hold\n\n- One leg out\n  • Full L-sit  \n2) Long hold')).toEqual([
      'Tuck hold',
      'One leg out',
      'Full L-sit',
      'Long hold',
    ]);
  });
});
