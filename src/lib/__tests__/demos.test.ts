import { CATALOG } from '../catalog';
import {
  ALL_DEMOS,
  DEFAULT_VIEW,
  demoFor,
  loopLength,
  moveOf,
  momentAt,
  sceneAt,
  startOf,
  videoSearchUrl,
  type Demo,
} from '../demos';
import { drawScene } from '../drawing';
import { BONES, blend, reach, skeleton, type Pose, type Pt } from '../figure';

const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);

function expectBones(p: Pose) {
  const s = skeleton(p);
  expect(dist(s.hip, s.neck)).toBeCloseTo(BONES.torso, 5);
  expect(dist(s.neck, s.elbow)).toBeCloseTo(BONES.upperArm, 5);
  expect(dist(s.elbow2, s.hand2)).toBeCloseTo(BONES.forearm, 5);
  expect(dist(s.hip, s.knee)).toBeCloseTo(BONES.thigh, 5);
  expect(dist(s.knee2, s.foot2)).toBeCloseTo(BONES.shin, 5);
}

describe('step pictures', () => {
  it('has a picture for every built-in step', () => {
    for (const s of CATALOG) {
      for (const st of s.steps) {
        expect([s.slug, st.title, !!demoFor(s.slug, st.title)]).toEqual([s.slug, st.title, true]);
      }
    }
  });

  it('gives every position a short cue', () => {
    for (const d of Object.values(ALL_DEMOS) as Demo[]) {
      expect(d.frames.length).toBeGreaterThan(0);
      for (const fr of d.frames) {
        expect(fr.cue.length).toBeGreaterThan(2);
        expect(fr.cue.length).toBeLessThanOrEqual(60);
      }
    }
  });

  it('keeps the figure inside the picture in every position and halfway between', () => {
    const outside: string[] = [];
    for (const [id, d] of Object.entries(ALL_DEMOS) as [string, Demo][]) {
      const [x, y, w, h] = d.view ?? DEFAULT_VIEW;
      const n = d.frames.length;
      for (let i = 0; i < n; i++) {
        for (const t of moveOf(d.frames[i]) > 0 ? [0, 0.5] : [0]) {
          const { pose } = sceneAt(d, { from: i, to: (i + 1) % n, t, cue: i });
          for (const [joint, p] of Object.entries(skeleton(pose))) {
            const r = joint === 'head' ? BONES.headRadius : 0;
            if (p.x - r < x - 1 || p.x + r > x + w + 1 || p.y - r < y - 1 || p.y + r > y + h + 1)
              outside.push(`${id} frame ${i} t ${t} ${joint}`);
          }
        }
      }
    }
    expect(outside).toEqual([]);
  });

  it('draws only finite numbers', () => {
    for (const d of Object.values(ALL_DEMOS) as Demo[]) {
      const { pose, props } = sceneAt(d, momentAt(d, 1234));
      for (const s of drawScene(d, pose, props)) {
        const nums =
          s.s === 'path'
            ? (s.d.match(/-?[\d.]+/g) ?? []).map(Number)
            : Object.values(s).filter((v) => typeof v === 'number');
        for (const v of nums) expect(Number.isFinite(v)).toBe(true);
      }
    }
  });

  it('matches the user’s own steps by title when the drill is the same everywhere', () => {
    expect(demoFor(null, 'Dead hang')).toBe(ALL_DEMOS.deadHang);
    expect(demoFor(null, '  wall WALKS ')).toBe(ALL_DEMOS.wallWalk);
    expect(demoFor(null, 'Kip swing')).toBe(ALL_DEMOS.kipSwing);
    // "Big sets" means a different drill in each skill, so only the skill decides.
    expect(demoFor(null, 'Big sets')).toBeUndefined();
    expect(demoFor('double-under', 'Big sets')).toBe(ALL_DEMOS.doubleUnder);
    expect(demoFor(null, 'Something new')).toBeUndefined();
  });

  it('links to a video search for the step', () => {
    expect(videoSearchUrl('Pistol squat', 'Assisted pistol')).toBe(
      'https://www.youtube.com/results?search_query=Pistol%20squat%20Assisted%20pistol%20crossfit',
    );
  });
});

describe('figure', () => {
  it('keeps limb lengths in every pose and blend', () => {
    for (const d of Object.values(ALL_DEMOS) as Demo[]) {
      for (let i = 0; i < d.frames.length; i++) {
        const a = d.frames[i].p;
        const b = d.frames[(i + 1) % d.frames.length].p;
        expectBones(a);
        expectBones(blend(a, b, 0.37));
      }
    }
  });

  it('pins the chosen joint', () => {
    const s = skeleton({ t: 10, a: [30, 60], l: [170, 190], at: ['hand', 12, 34] });
    expect(s.hand.x).toBeCloseTo(12);
    expect(s.hand.y).toBeCloseTo(34);
  });

  it('keeps a hand on the bar while blending two hanging poses', () => {
    const a: Pose = { t: 15, a: [345, 345], l: [200, 205], at: ['hand', 50, 12] };
    const b: Pose = { t: 345, a: [15, 15], l: [160, 160], at: ['hand', 50, 12] };
    const s = skeleton(blend(a, b, 0.5));
    expect(s.hand.x).toBeCloseTo(50);
    expect(s.hand.y).toBeCloseTo(12);
  });

  it('reaches a point in range', () => {
    const from = { x: 0, y: 0 };
    const to = { x: 10, y: 8 };
    const [u, f] = reach(from, to, 12, 11, 1);
    const s = skeleton({ t: 0, a: [u, f], l: [180, 180], at: ['neck', 0, 0] });
    expect(s.hand.x).toBeCloseTo(10);
    expect(s.hand.y).toBeCloseTo(8);
  });
});

describe('playback', () => {
  const d = ALL_DEMOS.pullUp as Demo;

  it('holds, moves, then loops', () => {
    expect(loopLength(d)).toBe(600 + 700 + 400 + 700);
    expect(momentAt(d, 0)).toMatchObject({ from: 0, to: 0, cue: 0 });
    expect(momentAt(d, 650)).toMatchObject({ from: 0, to: 1, cue: 0 });
    expect(momentAt(d, 1250)).toMatchObject({ from: 0, to: 1, cue: 1 });
    expect(momentAt(d, 1400)).toMatchObject({ from: 1, to: 1, cue: 1 });
    expect(momentAt(d, 2000)).toMatchObject({ from: 1, to: 0 });
    expect(momentAt(d, 2400)).toMatchObject({ from: 0, to: 0, cue: 0 });
  });

  it('jumps to the start of a position', () => {
    expect(momentAt(d, startOf(d, 1))).toMatchObject({ from: 1, to: 1, cue: 1 });
  });

  it('stays still with one position', () => {
    expect(loopLength(ALL_DEMOS.deadHang as Demo)).toBe(0);
    expect(momentAt(ALL_DEMOS.deadHang as Demo, 5000)).toEqual({ from: 0, to: 0, t: 0, cue: 0 });
  });

  it('cuts straight across a zero-length move', () => {
    const h = ALL_DEMOS.hollowArch as Demo;
    expect(momentAt(h, 1501)).toMatchObject({ from: 1, to: 1, cue: 1 });
  });
});
