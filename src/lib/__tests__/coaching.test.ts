import { CATALOG } from '../catalog';
import { COACHING, type Coaching } from '../coaching';
import { leadsTo, nextAfter, retestDue, unmetPrereqs, type SkillRef } from '../skills';

describe('coaching notes', () => {
  const slugs = new Set(CATALOG.map((s) => s.slug));

  it('covers every built-in skill with faults and fixes', () => {
    for (const s of CATALOG) {
      const c = COACHING[s.slug];
      expect(c).toBeDefined();
      expect(c.watchFor.length).toBeGreaterThanOrEqual(2);
      for (const f of c.watchFor) expect(f.fault && f.fix).toBeTruthy();
    }
  });

  it('only builds on real skills, never itself, with no loops', () => {
    for (const [slug, c] of Object.entries(COACHING)) {
      expect(slugs.has(slug)).toBe(true);
      for (const b of c.buildsOn) {
        expect(slugs.has(b)).toBe(true);
        expect(b).not.toBe(slug);
      }
    }
    const visit = (slug: string, path: string[]): void => {
      expect(path).not.toContain(slug);
      for (const b of COACHING[slug]?.buildsOn ?? []) visit(b, [...path, slug]);
    };
    for (const slug of Object.keys(COACHING)) visit(slug, []);
  });

  it('keeps links out of the notes (guides live in catalog.ts)', () => {
    expect(JSON.stringify(COACHING)).not.toMatch(/https?:/);
  });
});

const notes: Record<string, Coaching> = {
  a: { buildsOn: [], watchFor: [] },
  b: { buildsOn: ['a'], watchFor: [] },
  c: { buildsOn: ['b'], watchFor: [] },
  d: { buildsOn: ['a', 'x'], watchFor: [] },
};
const sk = (id: number, slug: string | null, status: SkillRef['status'] = 'next'): SkillRef => ({
  id,
  slug,
  name: slug ?? `own ${id}`,
  status,
});

describe('unmetPrereqs', () => {
  it('lists prerequisites on the phone that are not mastered', () => {
    const skills = [sk(1, 'a'), sk(2, 'b'), sk(3, 'x', 'mastered')];
    expect(unmetPrereqs('b', skills, notes).map((s) => s.id)).toEqual([1]);
    expect(unmetPrereqs('d', skills, notes).map((s) => s.id)).toEqual([1]);
  });
  it('is empty once mastered, for the user’s own skills, and for deleted prerequisites', () => {
    expect(unmetPrereqs('b', [sk(1, 'a', 'mastered')], notes)).toEqual([]);
    expect(unmetPrereqs(null, [sk(1, 'a')], notes)).toEqual([]);
    expect(unmetPrereqs('b', [sk(2, 'b')], notes)).toEqual([]);
  });
});

describe('nextAfter', () => {
  it('suggests skills that build on the one just mastered', () => {
    const skills = [sk(1, 'a', 'mastered'), sk(2, 'b'), sk(3, 'c'), sk(4, 'd'), sk(5, 'x')];
    expect(nextAfter('a', skills, notes).map((s) => s.id)).toEqual([2]);
  });
  it('waits for every prerequisite, but ignores ones deleted from the phone', () => {
    expect(nextAfter('a', [sk(4, 'd'), sk(5, 'x')], notes)).toEqual([]);
    expect(nextAfter('a', [sk(4, 'd')], notes).map((s) => s.id)).toEqual([4]);
  });
  it('skips mastered skills and the user’s own skills', () => {
    expect(nextAfter('a', [sk(2, 'b', 'mastered'), sk(9, null)], notes)).toEqual([]);
    expect(nextAfter(null, [sk(2, 'b')], notes)).toEqual([]);
  });
  it('works on the real catalogue: chest-to-bar leads to the bar muscle-up', () => {
    const skills = CATALOG.map((s, i) => sk(i, s.slug));
    expect(nextAfter('chest-to-bar', skills).map((s) => s.slug)).toEqual(['bar-muscle-up']);
  });
});

describe('leadsTo', () => {
  it('lists every skill that builds on this one', () => {
    const skills = [sk(2, 'b', 'mastered'), sk(4, 'd'), sk(3, 'c')];
    expect(leadsTo('a', skills, notes).map((s) => s.id)).toEqual([2, 4]);
    expect(leadsTo(null, skills, notes)).toEqual([]);
  });
});

describe('retestDue', () => {
  const now = new Date(2026, 11, 20, 12);
  it('is due two weeks after the last video', () => {
    expect(retestDue('2026-11-01T10:00:00', '2026-12-06T10:00:00', now)).toBe(14);
    expect(retestDue('2026-11-01T10:00:00', '2026-12-07T10:00:00', now)).toBeNull();
  });
  it('counts from the focus start when there is no newer video', () => {
    expect(retestDue('2026-12-01T10:00:00', null, now)).toBe(19);
    expect(retestDue('2026-12-15T10:00:00', '2026-10-01T10:00:00', now)).toBeNull();
  });
  it('is null without dates', () => {
    expect(retestDue(null, null, now)).toBeNull();
    expect(retestDue('nonsense', undefined, now)).toBeNull();
  });
});
