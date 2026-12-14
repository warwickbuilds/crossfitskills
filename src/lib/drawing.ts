/**
 * Turns a pose and its props into simple shapes (lines, circles, paths) so
 * the same drawing can go to react-native-svg on the phone and to plain SVG
 * in tests and previews.
 */

import type { Demo, Prop } from './demos';
import { BONES, FLOOR_Y, angleOf, dir, skeleton, type Pose, type Pt, type Skeleton } from './figure';

/** ink: the near side of the body. far: the far side, drawn lighter. prop: kit. */
export type Tone = 'ink' | 'far' | 'prop' | 'cue';

export type Shape =
  | {
      s: 'line';
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      w: number;
      tone: Tone;
    }
  | {
      s: 'circle';
      cx: number;
      cy: number;
      r: number;
      w: number;
      tone: Tone;
      fill: boolean;
    }
  | { s: 'path'; d: string; w: number; tone: Tone; fill: boolean };

const LIMB = 3.2;
const PROP = 1.6;

const line = (a: Pt, b: Pt, w: number, tone: Tone): Shape => ({
  s: 'line',
  x1: a.x,
  y1: a.y,
  x2: b.x,
  y2: b.y,
  w,
  tone,
});
const r1 = (n: number) => Math.round(n * 10) / 10;

function propShapes(p: Prop, sk: Skeleton, view: [number, number, number, number]): Shape[] {
  const top = view[1];
  const bottom = view[1] + view[3];
  switch (p.k) {
    case 'bar':
      return [
        {
          s: 'circle',
          cx: p.x,
          cy: p.y,
          r: 2.4,
          w: PROP,
          tone: 'prop',
          fill: true,
        },
      ];
    case 'rings':
      return [
        line({ x: p.x, y: top }, { x: p.x, y: p.y - 3.5 }, 1, 'prop'),
        {
          s: 'circle',
          cx: p.x,
          cy: p.y,
          r: 3.5,
          w: PROP,
          tone: 'prop',
          fill: false,
        },
      ];
    case 'box':
      return [
        {
          s: 'path',
          d: `M${p.x} ${p.y + p.h}V${p.y}H${p.x + p.w}V${p.y + p.h}`,
          w: PROP,
          tone: 'prop',
          fill: false,
        },
      ];
    case 'wall':
      return [line({ x: p.x, y: top }, { x: p.x, y: bottom }, 2.4, 'prop')];
    case 'post':
      return [line({ x: p.x, y: top + 10 }, { x: p.x, y: bottom }, 2.4, 'prop')];
    case 'rope':
      return [line({ x: p.x, y: top }, { x: p.x, y: bottom }, 1.8, 'prop')];
    case 'mat':
      return [
        {
          s: 'path',
          d: `M${p.x} ${FLOOR_Y}V${FLOOR_Y - p.h}H${p.x + p.w}V${FLOOR_Y}`,
          w: PROP,
          tone: 'prop',
          fill: false,
        },
      ];
    case 'pbars':
      return [
        {
          s: 'path',
          d: `M${p.x - 7} ${FLOOR_Y}L${p.x - 3} ${p.y}H${p.x + 3}L${p.x + 7} ${FLOOR_Y}`,
          w: PROP,
          tone: 'prop',
          fill: false,
        },
      ];
    case 'plate': {
      const at = sk[p.j];
      return [
        {
          s: 'circle',
          cx: at.x,
          cy: at.y,
          r: p.r ?? 5,
          w: PROP,
          tone: 'prop',
          fill: false,
        },
      ];
    }
    case 'band': {
      const at = sk[p.j];
      return [
        {
          s: 'path',
          d: `M${r1(p.x - 1)} ${p.y}L${r1(at.x - 1.5)} ${r1(at.y + 1)}L${r1(at.x + 1.5)} ${r1(at.y + 1)}L${r1(p.x + 1)} ${p.y}`,
          w: 1,
          tone: 'prop',
          fill: false,
        },
      ];
    }
    case 'jumprope': {
      const h = sk.hand;
      const target =
        p.pos === 'over'
          ? { x: sk.head.x - 2, y: sk.head.y - BONES.headRadius - 6 }
          : p.pos === 'under'
            ? { x: sk.foot.x, y: sk.foot.y + 2 }
            : p.pos === 'front'
              ? { x: h.x + 16, y: h.y + 12 }
              : { x: sk.hip.x - 16, y: sk.hip.y + 10 };
      // A thin loop from the hands out to the target and back.
      const m = {
        x: (target.x - 0.25 * h.x) / 0.75,
        y: (target.y - 0.25 * h.y) / 0.75,
      };
      const along = angleOf(h, target);
      const side = dir(along + 90);
      const w = 7;
      const c1 = { x: m.x + side.x * w, y: m.y + side.y * w };
      const c2 = { x: m.x - side.x * w, y: m.y - side.y * w };
      return [
        {
          s: 'path',
          d: `M${r1(h.x)} ${r1(h.y)}C${r1(c1.x)} ${r1(c1.y)} ${r1(c2.x)} ${r1(c2.y)} ${r1(h.x)} ${r1(h.y)}`,
          w: 1,
          tone: 'prop',
          fill: false,
        },
      ];
    }
    case 'lock': {
      const a = sk.foot;
      return [
        {
          s: 'circle',
          cx: a.x,
          cy: a.y,
          r: 2.6,
          w: 1.2,
          tone: 'prop',
          fill: false,
        },
        line(a, { x: a.x, y: bottom }, 1.8, 'prop'),
      ];
    }
    case 'arrow': {
      const ang = angleOf({ x: p.x1, y: p.y1 }, { x: p.x2, y: p.y2 });
      const l = dir(ang + 150);
      const r = dir(ang - 150);
      return [
        {
          s: 'path',
          d: `M${p.x1} ${p.y1}L${p.x2} ${p.y2}M${r1(p.x2 + l.x * 3)} ${r1(p.y2 + l.y * 3)}L${p.x2} ${p.y2}L${r1(p.x2 + r.x * 3)} ${r1(p.y2 + r.y * 3)}`,
          w: 1.4,
          tone: 'cue',
          fill: false,
        },
      ];
    }
  }
}

/** Kit behind the figure, then the far limbs, body, head and near limbs, then the bar and kit held in the hands. */
export function drawScene(d: Demo, pose: Pose, props: Prop[]): Shape[] {
  const view = d.view ?? [0, 0, 100, 100];
  const sk = skeleton(pose);
  const out: Shape[] = [];
  const floor = d.floor === undefined ? FLOOR_Y : d.floor;
  if (floor != null) out.push(line({ x: view[0], y: floor }, { x: view[0] + view[2], y: floor }, 1, 'prop'));
  const front = (p: Prop) =>
    p.k === 'bar' || p.k === 'plate' || p.k === 'arrow' || p.k === 'jumprope' || p.k === 'lock' || p.k === 'band';
  for (const p of props) if (!front(p)) out.push(...propShapes(p, sk, view));

  out.push(line(sk.hip, sk.knee2, LIMB, 'far'), line(sk.knee2, sk.foot2, LIMB, 'far'));
  out.push(line(sk.neck, sk.elbow2, LIMB, 'far'), line(sk.elbow2, sk.hand2, LIMB, 'far'));
  out.push(line(sk.hip, sk.neck, LIMB + 0.6, 'ink'));
  out.push({
    s: 'circle',
    cx: sk.head.x,
    cy: sk.head.y,
    r: BONES.headRadius,
    w: 0,
    tone: 'ink',
    fill: true,
  });
  // A small nose shows which way the figure faces.
  const nose = dir((pose.h ?? pose.t) + 90);
  const n0 = {
    x: sk.head.x + nose.x * (BONES.headRadius - 1),
    y: sk.head.y + nose.y * (BONES.headRadius - 1),
  };
  out.push(line(n0, { x: n0.x + nose.x * 2.2, y: n0.y + nose.y * 2.2 }, 2, 'ink'));
  out.push(line(sk.hip, sk.knee, LIMB, 'ink'), line(sk.knee, sk.foot, LIMB, 'ink'));
  out.push(line(sk.neck, sk.elbow, LIMB, 'ink'), line(sk.elbow, sk.hand, LIMB, 'ink'));

  for (const p of props) if (front(p)) out.push(...propShapes(p, sk, view));
  return out;
}
