/**
 * The stick figure used to show how to do each step (src/lib/demos.ts).
 *
 * A pose is a set of joint angles, so poses can be blended smoothly and the
 * limbs keep their length. Angles are in degrees on screen: 0 points up,
 * 90 points the way the figure faces (right), 180 points down, 270 back.
 * Each angle is the direction of a body part from the joint it hangs off:
 * the torso from hip to shoulders, the upper arm from shoulder to elbow,
 * the forearm from elbow to hand, and so on.
 *
 * Drawing space is 100 × 100 units unless a demo sets its own view. The
 * floor is at y = 94 by default.
 */

export type Joint =
  | 'hip'
  | 'neck'
  | 'head'
  | 'elbow'
  | 'hand'
  | 'elbow2'
  | 'hand2'
  | 'knee'
  | 'foot'
  | 'knee2'
  | 'foot2';

export interface Pt {
  x: number;
  y: number;
}

export type Skeleton = Record<Joint, Pt>;

export interface Pose {
  /** Torso, hip to shoulders. */
  t: number;
  /** Neck to head. Defaults to the torso angle. */
  h?: number;
  /** Near arm: upper arm, forearm. */
  a: [number, number];
  /** Far arm. Defaults to the near arm. */
  a2?: [number, number];
  /** Near leg: thigh, shin. */
  l: [number, number];
  /** Far leg. Defaults to the near leg. */
  l2?: [number, number];
  /** Which joint is pinned, and where: a hand on the bar, a foot on the floor. */
  at: [Joint, number, number];
}

/** Body part lengths in drawing units. */
export const BONES = {
  torso: 24,
  neck: 9,
  upperArm: 12,
  forearm: 11,
  thigh: 17,
  shin: 17,
  headRadius: 5,
} as const;

export const FLOOR_Y = 94;

export function dir(deg: number): Pt {
  const r = (deg * Math.PI) / 180;
  return { x: Math.sin(r), y: -Math.cos(r) };
}

const step = (p: Pt, deg: number, len: number): Pt => {
  const d = dir(deg);
  return { x: p.x + d.x * len, y: p.y + d.y * len };
};

/** Joint positions for a pose, with the pinned joint where the pose says. */
export function skeleton(p: Pose): Skeleton {
  const hip = { x: 0, y: 0 };
  const neck = step(hip, p.t, BONES.torso);
  const head = step(neck, p.h ?? p.t, BONES.neck);
  const a2 = p.a2 ?? p.a;
  const l2 = p.l2 ?? p.l;
  const elbow = step(neck, p.a[0], BONES.upperArm);
  const hand = step(elbow, p.a[1], BONES.forearm);
  const elbow2 = step(neck, a2[0], BONES.upperArm);
  const hand2 = step(elbow2, a2[1], BONES.forearm);
  const knee = step(hip, p.l[0], BONES.thigh);
  const foot = step(knee, p.l[1], BONES.shin);
  const knee2 = step(hip, l2[0], BONES.thigh);
  const foot2 = step(knee2, l2[1], BONES.shin);
  const s: Skeleton = {
    hip,
    neck,
    head,
    elbow,
    hand,
    elbow2,
    hand2,
    knee,
    foot,
    knee2,
    foot2,
  };
  const [j, x, y] = p.at;
  const dx = x - s[j].x;
  const dy = y - s[j].y;
  for (const k of Object.keys(s) as Joint[]) s[k] = { x: s[k].x + dx, y: s[k].y + dy };
  return s;
}

/** Blend two angles the short way round. */
export function lerpAngle(a: number, b: number, t: number): number {
  const d = ((((b - a) % 360) + 540) % 360) - 180;
  return a + d * t;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPair = (a: [number, number], b: [number, number], t: number): [number, number] => [
  lerpAngle(a[0], b[0], t),
  lerpAngle(a[1], b[1], t),
];

/**
 * A pose part of the way from `a` to `b`. When both pin the same joint (say a
 * hand on the bar) that joint slides straight between the two spots, so a
 * hand on a bar stays on it; otherwise the hips do.
 */
export function blend(a: Pose, b: Pose, t: number): Pose {
  const same = a.at[0] === b.at[0];
  let at: Pose['at'];
  if (same) {
    at = [a.at[0], lerp(a.at[1], b.at[1], t), lerp(a.at[2], b.at[2], t)];
  } else {
    const ha = skeleton(a).hip;
    const hb = skeleton(b).hip;
    at = ['hip', lerp(ha.x, hb.x, t), lerp(ha.y, hb.y, t)];
  }
  return {
    t: lerpAngle(a.t, b.t, t),
    h: lerpAngle(a.h ?? a.t, b.h ?? b.t, t),
    a: lerpPair(a.a, b.a, t),
    a2: lerpPair(a.a2 ?? a.a, b.a2 ?? b.a, t),
    l: lerpPair(a.l, b.l, t),
    l2: lerpPair(a.l2 ?? a.l, b.l2 ?? b.l, t),
    at,
  };
}

/** Gentle start and finish for each move. */
export const ease = (t: number) => t * t * (3 - 2 * t);

/** The angle (as above) of the line from `a` to `b`. */
export function angleOf(a: Pt, b: Pt): number {
  return (Math.atan2(b.x - a.x, -(b.y - a.y)) * 180) / Math.PI;
}

/**
 * Angles for a two-part limb from `from` to reach `to`, bending one way
 * (`bend` 1) or the other (-1). Straightens out if the spot is too far.
 */
export function reach(from: Pt, to: Pt, len1: number, len2: number, bend: 1 | -1): [number, number] {
  const d = Math.min(Math.hypot(to.x - from.x, to.y - from.y), len1 + len2 - 0.001);
  const base = angleOf(from, to);
  const cos = (len1 * len1 + d * d - len2 * len2) / (2 * len1 * d);
  const off = (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
  const first = base + bend * off;
  const mid = step(from, first, len1);
  return [first, angleOf(mid, to)];
}

/** Moves a pose's arms (both, or just one) so the hands land on `to`. */
export function armsTo(p: Pose, to: Pt, bend: 1 | -1, which: 'both' | 'near' | 'far' = 'both'): Pose {
  const s = skeleton(p);
  const a = reach(s.neck, to, BONES.upperArm, BONES.forearm, bend);
  const out = { ...p, a2: p.a2 ?? p.a };
  if (which !== 'far') out.a = a;
  if (which !== 'near') out.a2 = a;
  return out;
}

/** Moves a pose's legs (both, or just one) so the feet land on `to`. */
export function legsTo(p: Pose, to: Pt, bend: 1 | -1, which: 'both' | 'near' | 'far' = 'both'): Pose {
  const s = skeleton(p);
  const l = reach(s.hip, to, BONES.thigh, BONES.shin, bend);
  const out = { ...p, l2: p.l2 ?? p.l };
  if (which !== 'far') out.l = l;
  if (which !== 'near') out.l2 = l;
  return out;
}
