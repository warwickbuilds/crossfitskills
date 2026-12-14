/**
 * Moving pictures for the built-in steps: a stick figure that loops through
 * the key positions of each drill, with a short cue for each position.
 * Drawn on the phone from these numbers (src/components/StepDemo.tsx), so
 * they work offline and add nothing to the download.
 *
 * Each step in catalog.ts is matched by skill slug and step title. A step
 * the user added with the same title as a built-in drill (say "Dead hang")
 * gets that drill's picture too.
 *
 * Poses are written in our own words and numbers, from the step text and
 * the guides linked from each skill. See src/lib/figure.ts for how a pose
 * is described.
 */

import { CATALOG } from './catalog';
import { FLOOR_Y, armsTo, blend, ease, legsTo, type Joint, type Pose, type Pt } from './figure';

export type Prop =
  /** A pull-up bar seen end-on. */
  | { k: 'bar'; x: number; y: number }
  /** A gymnastics ring on its strap. */
  | { k: 'rings'; x: number; y: number }
  /** A box or stacked plates; x, y is the top-left corner. */
  | { k: 'box'; x: number; y: number; w: number; h: number }
  | { k: 'wall'; x: number }
  /** A rig upright to hold for balance. */
  | { k: 'post'; x: number }
  | { k: 'rope'; x: number }
  /** A pad or stacked mats on the floor. */
  | { k: 'mat'; x: number; w: number; h: number }
  /** Parallettes; y is the grip height. */
  | { k: 'pbars'; x: number; y: number }
  /** A plate or barbell held in the hands. */
  | { k: 'plate'; j: Joint; r?: number }
  /** A band looped over the bar at x, y and round a joint. */
  | { k: 'band'; x: number; y: number; j: Joint }
  /** Where the jump rope is in its turn. */
  | { k: 'jumprope'; pos: 'over' | 'front' | 'under' | 'back' }
  /** The rope wrapped round the feet in a foot lock. */
  | { k: 'lock' }
  /** Which way to move. */
  | { k: 'arrow'; x1: number; y1: number; x2: number; y2: number };

export interface Frame {
  p: Pose;
  /** What to do or feel in this position, a few words. */
  cue: string;
  /** Milliseconds to stay here. Default 600. */
  hold?: number;
  /** Milliseconds to move to the next frame. Default 700; 0 cuts straight to it. */
  move?: number;
  /** Props shown only around this frame. */
  props?: Prop[];
}

export interface Demo {
  frames: Frame[];
  props?: Prop[];
  /** Floor height, or null for none. Default FLOOR_Y. */
  floor?: number | null;
  /** SVG view box: x, y, width, height. Default 0 0 100 100. */
  view?: [number, number, number, number];
}

export const DEFAULT_VIEW: [number, number, number, number] = [0, 0, 100, 100];
const HOLD = 600;
const MOVE = 700;

// ---------------------------------------------------------------- helpers

type Ang = [number, number];
const P = (at: Pose['at'], t: number, a: Ang, l: Ang, more: Partial<Pose> = {}): Pose => ({ at, t, a, l, ...more });
const f = (p: Pose, cue: string, more: Partial<Frame> = {}): Frame => ({
  p,
  cue,
  ...more,
});
const pt = (x: number, y: number): Pt => ({ x, y });
const arrow = (x1: number, y1: number, x2: number, y2: number): Prop => ({
  k: 'arrow',
  x1,
  y1,
  x2,
  y2,
});

// ---------------------------------------------------------------- on the floor

const STAND = P(['foot', 45, FLOOR_Y], 0, [180, 180], [180, 180], { h: 0 });
const SQUAT_BOTTOM = P(['foot', 45, FLOOR_Y], 35, [90, 90], [80, 200], {
  h: 20,
});

/** Single-leg squats: standing on the near leg, the far leg held out front. */
const PISTOL_FOOT: Pose['at'] = ['foot', 52, FLOOR_Y];
const ONE_LEG_STAND = P(PISTOL_FOOT, 0, [150, 150], [180, 180], {
  l2: [130, 130],
});
const HIGH_BOX_BOTTOM = P(PISTOL_FOOT, 30, [90, 90], [110, 195], {
  l2: [95, 95],
  h: 15,
});
const PISTOL_BOTTOM = P(PISTOL_FOOT, 35, [90, 90], [80, 200], {
  l2: [86, 86],
  h: 20,
});
const POST_X = 76;

// ---------------------------------------------------------------- on the bar

const BAR = pt(50, 12);
const HANG_VIEW: Demo['view'] = [-5, -8, 110, 110];
const onBar: Pose['at'] = ['hand', BAR.x, BAR.y];
const HANG = P(onBar, 0, [0, 0], [180, 180], { h: 8 });
const HANG_PASSIVE = P(onBar, 0, [0, 0], [180, 180], { h: 28 });
const HANG_ACTIVE = P(onBar, 352, [8, 8], [182, 182], { h: 356 });
const PULL_TOP = P(onBar, 5, [150, -15], [175, 175], { h: 10 });
const C2B_TOP = P(onBar, 345, [200, 48], [168, 168], { h: 355 });
const ARCH = P(onBar, 15, [345, 345], [200, 205], { h: 20 });
const HOLLOW = P(onBar, 345, [15, 15], [160, 160], { h: 350 });
const BIG_ARCH = P(onBar, 28, [335, 335], [212, 218], { h: 30 });
const BIG_HOLLOW = P(onBar, 335, [25, 25], [150, 150], { h: 340 });
const HIP_POP = P(onBar, 312, [32, 32], [122, 122], { h: 325 });
const KNEE_RAISE = P(onBar, 0, [0, 0], [90, 180], { h: 8 });
const KNEES_TO_ELBOWS = P(onBar, 280, [40, 40], [310, 170], { h: 290 });
const TOES_TO_BAR = P(onBar, 300, [40, 40], [349, 349], { h: 305 });

// ---------------------------------------------------------------- muscle-ups

/** Muscle-up scenes: bar or rings at 50, 40 so there's room above and below. */
const MU = pt(50, 40);
const MU_VIEW: Demo['view'] = [-15, -8, 130, 130];
const onMu: Pose['at'] = ['hand', MU.x, MU.y];
const MU_HANG = P(onMu, 0, [0, 0], [180, 180], { h: 8 });
const MU_ARCH = P(onMu, 20, [340, 340], [205, 210], { h: 25 });
const MU_HOLLOW = P(onMu, 340, [20, 20], [155, 155], { h: 345 });
const MU_HIPS_TO_BAR = P(onMu, 255, [62, 62], [100, 100], { h: 262 });
/** Chest over the bar, elbows high behind: the turnover. */
const MU_TURNOVER = P(onMu, 45, [330, 160], [200, 200], { h: 60 });
const MU_DIP_BOTTOM = P(onMu, 35, [300, 150], [205, 205], { h: 45 });
const MU_SUPPORT = P(onMu, 10, [175, 175], [195, 195], { h: 10 });
const RING_SUPPORT = P(onMu, 0, [178, 178], [182, 182], { h: 0 });
const RING_DIP_BOTTOM = P(onMu, 20, [290, 165], [195, 195], { h: 25 });
const RING_PULL_RIBS = P(onMu, 330, [215, 40], [140, 150], { h: 340 });

// ---------------------------------------------------------------- upside down

const HAND_X = 60;
const onFloor: Pose['at'] = ['hand', HAND_X, FLOOR_Y];
/** Back to a wall on the right. */
const HS_BACK_WALL = P(onFloor, 180, [180, 180], [8, 8], { h: 180 });
const BACK_WALL_X = 67;
/** Chest to a wall on the left. */
const CTW_HAND: Pose['at'] = ['hand', 27, FLOOR_Y];
const CHEST_WALL_X = 20;
const HS_CHEST_WALL = P(CTW_HAND, 180, [180, 180], [352, 352], { h: 180 });
const HS_FREE = P(onFloor, 180, [180, 180], [0, 0], { h: 180 });
/** Head on the floor (or a pad), hands and head a triangle. */
const hsBottom = (headY: number): Pose =>
  legsTo(P(['head', HAND_X - 3, headY - 5], 180, [0, 0], [0, 0], { h: 180 }), pt(HAND_X + 4, 12), 1);
const withHands = (p: Pose, to: Pt, bend: 1 | -1) => armsTo(p, to, bend);
const HSPU_BOTTOM = withHands(
  P(['head', HAND_X - 4, FLOOR_Y - 5], 182, [0, 0], [6, 6], { h: 180 }),
  pt(HAND_X, FLOOR_Y),
  -1,
);
const KIP_HSPU_TUCK = withHands(
  P(['head', HAND_X - 4, FLOOR_Y - 5], 170, [0, 0], [330, 210], { h: 180 }),
  pt(HAND_X, FLOOR_Y),
  -1,
);
const LUNGE_HANDS_DOWN = P(onFloor, 150, [175, 175], [190, 250], {
  l2: [335, 335],
  h: 140,
});
const STAND_ARMS_UP = P(['foot', 30, FLOOR_Y], 0, [5, 5], [180, 180], {
  l2: [180, 180],
});
const STEP_IN = P(['foot', 30, FLOOR_Y], 15, [30, 30], [150, 190], {
  l2: [200, 180],
  h: 20,
});

/** Face-down plank, head to the right, feet at x 20. */
const PLANK = P(['foot', 20, FLOOR_Y], 67, [180, 180], [247, 247], { h: 75 });
const PUSH_UP_BOTTOM = armsTo(P(['foot', 20, FLOOR_Y], 82, [180, 180], [262, 262], { h: 90 }), pt(73.4, FLOOR_Y), -1);
const HOLLOW_FLOOR = P(['hip', 55, 90], 280, [282, 282], [78, 78], { h: 285 });
const ARCH_FLOOR = P(['hip', 45, 90], 78, [80, 80], [282, 282], { h: 75 });

// ---------------------------------------------------------------- rope

const ROPE_X = 56;
/** Knees up and feet pinching the rope, hands at height y. */
const ropeLock = (y: number) => P(['hand', ROPE_X, y], 5, [20, 0], [60, 210], { a2: [10, 0], h: 15 });
/** Standing on the lock, feet at height y, hands at the chest or reaching up. */
const ropeStand = (y: number, reachUp: boolean) =>
  P(['foot', ROPE_X, y], 0, reachUp ? [12, 0] : [170, 30], [175, 175], {
    a2: reachUp ? [5, 0] : [170, 30],
    h: 10,
  });
const LOCK_FOOT_DROP = 52.4; // hand to feet, in the lock

// ---------------------------------------------------------------- jump rope

const ropeJump = (lift: number): Pose => P(['foot', 50, FLOOR_Y - lift], 0, [175, 115], [180, lift > 0 ? 184 : 180]);
const jr = (lift: number, pos: 'over' | 'front' | 'under' | 'back', cue: string, more: Partial<Frame> = {}): Frame =>
  f(ropeJump(lift), cue, {
    hold: 0,
    move: 220,
    props: [{ k: 'jumprope', pos }],
    ...more,
  });

// ---------------------------------------------------------------- the drills

const swingFrames = (arch: Pose, hollow: Pose): Frame[] => [
  f(arch, 'Arch: chest through', { hold: 150 }),
  f(hollow, 'Hollow: push the bar away', { hold: 150 }),
];

const MOVES = {
  airSquat: {
    frames: [
      f(STAND, 'Stand tall, feet under hips', { hold: 500 }),
      f(SQUAT_BOTTOM, 'Hips below knees, heels down, chest up', { hold: 1600 }),
    ],
  },
  highBoxSquat: {
    props: [{ k: 'box', x: 22, y: 74, w: 21, h: 20 }],
    frames: [
      f(ONE_LEG_STAND, 'Stand on one leg, free leg forward'),
      f(HIGH_BOX_BOTTOM, 'Sit back and touch the box lightly', { hold: 500 }),
    ],
  },
  lowBoxSquat: {
    props: [{ k: 'box', x: 24, y: 84, w: 19, h: 10 }],
    frames: [
      f(ONE_LEG_STAND, 'Stand on one leg, free leg forward'),
      f(PISTOL_BOTTOM, 'Hip below knee, touch the box, stand', { hold: 500 }),
    ],
  },
  counterbalance: {
    props: [{ k: 'plate', j: 'hand' }],
    frames: [
      f({ ...ONE_LEG_STAND, a: [95, 95] }, 'Plate held out in front'),
      f({ ...PISTOL_BOTTOM, a: [95, 95] }, 'Full depth, heel down', {
        hold: 500,
      }),
    ],
  },
  assistedPistol: {
    props: [{ k: 'post', x: POST_X }],
    frames: [
      f(armsTo({ ...ONE_LEG_STAND, a2: [180, 180] }, pt(POST_X, 50), 1, 'near'), 'One hand on the upright'),
      f(armsTo({ ...PISTOL_BOTTOM, a2: [90, 90] }, pt(POST_X, 58), 1, 'near'), 'Hand for balance, legs do the work', {
        hold: 500,
      }),
    ],
  },
  negativePistol: {
    frames: [
      f({ ...ONE_LEG_STAND, a: [95, 95] }, 'Stand on one leg', { move: 3500 }),
      f({ ...PISTOL_BOTTOM, a: [95, 95] }, 'Lower slowly, 3 to 5 seconds', {
        hold: 400,
      }),
      f(P(['hip', 40, 89], 15, [100, 100], [70, 160], { l2: [88, 92], h: 20 }), 'Sit down, then stand with help', {
        hold: 900,
      }),
    ],
  },
  boxEdgePistol: {
    props: [{ k: 'box', x: 26, y: 76, w: 30, h: 18 }],
    frames: [
      f({ ...ONE_LEG_STAND, at: ['foot', 52, 76], a: [95, 95], l2: [160, 160] }, 'Stand on the edge of a box'),
      f({ ...PISTOL_BOTTOM, at: ['foot', 52, 76], l2: [125, 125] }, 'Free leg hangs below the box', { hold: 500 }),
    ],
  },
  pistol: {
    frames: [
      f({ ...ONE_LEG_STAND, a: [95, 95], l2: [115, 115] }, 'Free leg off the floor'),
      f({ ...PISTOL_BOTTOM, a: [95, 95] }, 'Full depth, heel down', {
        hold: 400,
      }),
    ],
  },

  deadHang: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [f(HANG_ACTIVE, 'Straight arms, shoulders away from the ears')],
  },
  scapPull: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [
      f(HANG_PASSIVE, 'Relaxed hang', { hold: 500 }),
      f(HANG_ACTIVE, 'Pull the shoulders down and back', {
        hold: 800,
        props: [arrow(38, 36, 38, 28)],
      }),
    ],
  },
  ringRow: {
    props: [{ k: 'rings', x: 55.5, y: 33 }],
    frames: [
      f(P(['foot', 85, FLOOR_Y], 315, [30, 30], [135, 135], { h: 315 }), 'Body straight like a plank', { hold: 400 }),
      f(P(['foot', 85, FLOOR_Y], 330, [300, 64], [150, 150], { h: 330 }), 'Rings to your chest', { hold: 500 }),
    ],
  },
  bandedPullUp: {
    view: HANG_VIEW,
    floor: null,
    props: [
      { k: 'bar', ...BAR },
      { k: 'band', ...BAR, j: 'foot' },
    ],
    frames: [f(HANG, 'Straight arms, foot in the band'), f(PULL_TOP, 'Chin over the bar', { hold: 400 })],
  },
  negative: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [
      f(PULL_TOP, 'Jump to chin over the bar', { hold: 500, move: 4500 }),
      f(HANG, 'Lower for 5 seconds', { hold: 500, move: 500 }),
    ],
  },
  pullUp: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [f(HANG, 'Dead hang, no kick'), f(PULL_TOP, 'Chin over the bar', { hold: 400 })],
  },
  hollowArch: {
    frames: [
      f(HOLLOW_FLOOR, 'Hollow: lower back flat to the floor', {
        hold: 1500,
        move: 0,
      }),
      f(ARCH_FLOOR, 'Arch: chest and legs up', { hold: 1500, move: 0 }),
    ],
  },
  kipSwing: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [
      f(ARCH, 'Arch: chest through, arms straight', { hold: 150 }),
      f(HOLLOW, 'Hollow: push the bar away', { hold: 150 }),
    ],
  },
  hipPop: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [
      f(ARCH, 'Arch', { hold: 150 }),
      f(HOLLOW, 'Hollow', { hold: 0, move: 300 }),
      f(HIP_POP, 'Snap the hips up to the bar', { hold: 300 }),
    ],
  },
  singleKip: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [
      ...swingFrames(ARCH, HOLLOW),
      f(PULL_TOP, 'Hips up, pull chin over', { hold: 200 }),
      f(HOLLOW, 'Push away from the bar', { hold: 100 }),
      f(HANG, 'Back to a still hang', { hold: 600 }),
    ],
  },
  linkedKip: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [
      f(ARCH, 'Arch', { hold: 100, move: 500 }),
      f(HOLLOW, 'Hollow, hips up', { hold: 0, move: 400 }),
      f(PULL_TOP, 'Chin over', { hold: 100, move: 500 }),
      f(HOLLOW, 'Push away into the next swing', { hold: 0, move: 500 }),
    ],
  },
  c2bStrict: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [f(HANG, 'Dead hang'), f(C2B_TOP, 'Sternum to the bar, elbows back', { hold: 500 })],
  },
  bigKip: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [
      f(BIG_ARCH, 'Big arch: chest well through', { hold: 150 }),
      f(BIG_HOLLOW, 'Big hollow: push the bar away', { hold: 150 }),
    ],
  },
  singleC2b: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [
      ...swingFrames(BIG_ARCH, BIG_HOLLOW),
      f(C2B_TOP, 'Elbows back, lean back, chest to bar', { hold: 250 }),
      f(HANG, 'Reset', { hold: 600 }),
    ],
  },
  linkedC2b: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [
      f(BIG_ARCH, 'Arch', { hold: 100, move: 500 }),
      f(BIG_HOLLOW, 'Hollow, hips open', { hold: 0, move: 400 }),
      f(C2B_TOP, 'Chest to bar', { hold: 100, move: 500 }),
      f(BIG_HOLLOW, 'Push away into the next swing', { hold: 0, move: 500 }),
    ],
  },
  kneeRaise: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [f(HANG, 'Still dead hang'), f(KNEE_RAISE, 'Knees to hip height, no swing', { hold: 500 })],
  },
  kneesToElbows: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [
      ...swingFrames(ARCH, HOLLOW),
      f(KNEES_TO_ELBOWS, 'Push the bar down, knees to elbows', { hold: 300 }),
      f(HANG, 'Reset', { hold: 400 }),
    ],
  },
  singleT2b: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [
      ...swingFrames(ARCH, HOLLOW),
      f(KNEES_TO_ELBOWS, 'Knees high', { hold: 0, move: 250 }),
      f(TOES_TO_BAR, 'Kick the toes to the bar', { hold: 300 }),
      f(HANG, 'Reset', { hold: 500 }),
    ],
  },
  linkedT2b: {
    view: HANG_VIEW,
    floor: 100,
    props: [{ k: 'bar', ...BAR }],
    frames: [
      f(HOLLOW, 'Hollow', { hold: 0, move: 300 }),
      f(KNEES_TO_ELBOWS, 'Knees high', { hold: 0, move: 250 }),
      f(TOES_TO_BAR, 'Toes to the bar', { hold: 100, move: 600 }),
      f(ARCH, 'Legs fall back behind the bar into the arch', {
        hold: 100,
        move: 500,
      }),
    ],
  },

  singleUnder: {
    frames: [jr(0, 'over', 'Bounce on the balls of the feet'), jr(4, 'under', 'Turn from the wrists, elbows in')],
  },
  highSingle: {
    frames: [jr(0, 'over', 'Same rhythm'), jr(8, 'under', 'Jump a little higher, legs straight-ish')],
  },
  powerSingle: {
    frames: [
      jr(0, 'over', 'Snap the wrists', { move: 180 }),
      jr(8, 'front', 'Double-under height', { move: 120 }),
      jr(8, 'under', 'Fast single turn', { move: 180 }),
    ],
  },
  ssd: {
    frames: [
      jr(0, 'over', 'Single'),
      jr(4, 'under', 'Single'),
      jr(0, 'over', 'Single'),
      jr(4, 'under', 'Single'),
      jr(0, 'over', 'Jump higher for the double', { move: 160 }),
      jr(8, 'under', 'Turn one', { move: 140 }),
      jr(8, 'over', 'Turn two', { move: 140 }),
      jr(8, 'under', 'Land soft', { move: 200 }),
    ],
  },
  doubleUnder: {
    frames: [
      jr(0, 'over', 'Small, quick jump', { move: 160 }),
      jr(8, 'under', 'Turn one', { move: 140 }),
      jr(8, 'over', 'Turn two', { move: 140 }),
      jr(8, 'under', 'Land soft, rope stays fast', { move: 200 }),
    ],
  },

  lyingRopePull: {
    props: [{ k: 'rope', x: 34 }],
    frames: [
      f(armsTo(P(['hip', 56, 90], 275, [0, 0], [90, 90], { h: 280 }), pt(34, 66), 1), 'Lie under the rope, hands up'),
      f(armsTo(P(['foot', 90, 91], 300, [0, 0], [120, 120], { h: 305 }), pt(34, 42), 1), 'Pull hand over hand', {
        hold: 300,
      }),
      f(armsTo({ ...STAND_ARMS_UP, at: ['foot', 25, FLOOR_Y] }, pt(34, 40), 1), 'All the way to standing', {
        hold: 800,
      }),
    ],
  },
  footLock: {
    props: [{ k: 'rope', x: ROPE_X }],
    frames: [
      f(ropeLock(88 - LOCK_FOOT_DROP), 'Knees up, rope round one shin', {
        props: [{ k: 'lock' }],
      }),
      f(ropeStand(88, false), 'Pinch with the other foot and stand up', {
        hold: 900,
        props: [{ k: 'lock' }],
      }),
    ],
  },
  ropeClimb: {
    view: [0, -6, 100, 100],
    props: [{ k: 'rope', x: ROPE_X }],
    frames: [
      f(ropeLock(30), 'Knees up, lock the feet', { props: [{ k: 'lock' }] }),
      f(ropeStand(30 + LOCK_FOOT_DROP, false), 'Stand up on the lock', {
        props: [{ k: 'lock' }],
      }),
      f(ropeStand(30 + LOCK_FOOT_DROP, true), 'Reach high', {
        props: [{ k: 'lock' }],
      }),
      f(ropeLock(2), 'Knees up again and repeat', {
        props: [{ k: 'lock' }],
        move: 2500,
      }),
    ],
  },
  ropePullUp: {
    props: [{ k: 'rope', x: 55.5 }],
    frames: [
      f(P(['foot', 85, FLOOR_Y], 315, [30, 30], [135, 135], { h: 315 }), 'Both hands on the rope, feet down'),
      f(P(['foot', 85, FLOOR_Y], 330, [300, 64], [150, 150], { h: 330 }), 'Pull the chest to the rope', { hold: 500 }),
    ],
  },
  seatedLegless: {
    view: [0, -6, 100, 100],
    props: [{ k: 'rope', x: 44 }],
    frames: [
      f(armsTo(P(['hip', 40, 90], 0, [0, 0], [90, 90], { h: 5 }), pt(44, 46), -1), 'Sit tall, hands high'),
      f(armsTo(P(['hip', 38, 66], 355, [0, 0], [100, 100], { h: 0 }), pt(44, 46), 1), 'Pull with the arms only', {
        hold: 300,
      }),
      f(
        armsTo(P(['hip', 38, 66], 355, [0, 0], [100, 100], { h: 0 }), pt(44, 22), -1, 'near'),
        'Reach, hand over hand',
        {
          hold: 300,
          move: 1500,
        },
      ),
    ],
  },
  leglessClimb: {
    view: [0, -12, 100, 100],
    props: [{ k: 'rope', x: 44 }],
    frames: [
      f(P(['hand', 44, 20], 0, [5, 0], [92, 92], { h: 5 }), 'Legs in an L, arms straight'),
      f(P(['hand', 44, 10], 0, [150, 0], [95, 95], { a2: [150, 0], h: 5 }), 'Pull, then reach hand over hand', {
        hold: 300,
      }),
      f(P(['hand2', 44, 10], 0, [10, 0], [95, 95], { a2: [150, 0], h: 5 }), 'Reach high', { hold: 300, move: 1500 }),
    ],
  },

  straightBarDip: {
    view: MU_VIEW,
    floor: null,
    props: [{ k: 'bar', ...MU }],
    frames: [
      f(MU_SUPPORT, 'Locked arms on top of the bar'),
      f(MU_DIP_BOTTOM, 'Chest down toward the bar', { hold: 400 }),
    ],
  },
  hipToBar: {
    view: MU_VIEW,
    floor: null,
    props: [{ k: 'bar', ...MU }],
    frames: [
      f(MU_ARCH, 'Big arch', { hold: 150 }),
      f(MU_HOLLOW, 'Hollow', { hold: 0, move: 400 }),
      f(MU_HIPS_TO_BAR, 'Open the hips and pull the bar to them', {
        hold: 500,
      }),
    ],
  },
  lowBarTransition: {
    props: [{ k: 'bar', x: 55, y: 58 }],
    frames: [
      f(
        legsTo(P(['hand', 55, 58], 308, [50, 50], [100, 180], { h: 315 }), pt(76, FLOOR_Y), -1),
        'Low bar, feet on the floor',
      ),
      f(
        legsTo(P(['hand', 55, 58], 350, [200, 50], [100, 180], { h: 355 }), pt(76, FLOOR_Y), -1),
        'Pull fast to the hips',
        {
          hold: 0,
          move: 400,
        },
      ),
      f(legsTo(P(['hand', 55, 58], 45, [330, 160], [100, 180], { h: 60 }), pt(70, FLOOR_Y), -1), 'Turn over quickly', {
        hold: 200,
      }),
      f(
        legsTo(P(['hand', 55, 58], 15, [175, 175], [200, 200], { h: 15 }), pt(66, FLOOR_Y), -1),
        'Press to locked arms',
        {
          hold: 500,
        },
      ),
    ],
  },
  barMuscleUp: {
    view: MU_VIEW,
    floor: null,
    props: [{ k: 'bar', ...MU }],
    frames: [
      f(MU_ARCH, 'Arch', { hold: 100 }),
      f(MU_HOLLOW, 'Hollow', { hold: 0, move: 400 }),
      f(MU_HIPS_TO_BAR, 'Hips to the bar', { hold: 0, move: 350 }),
      f(MU_TURNOVER, 'Whip the chest over', { hold: 0, move: 450 }),
      f(MU_SUPPORT, 'Press out', { hold: 600, move: 900 }),
    ],
  },
  linkedBarMuscleUp: {
    view: MU_VIEW,
    floor: null,
    props: [{ k: 'bar', ...MU }],
    frames: [
      f(MU_HOLLOW, 'Hollow', { hold: 0, move: 400 }),
      f(MU_HIPS_TO_BAR, 'Hips to the bar', { hold: 0, move: 350 }),
      f(MU_TURNOVER, 'Chest over', { hold: 0, move: 450 }),
      f(MU_SUPPORT, 'Press out', { hold: 200, move: 700 }),
      f(MU_ARCH, 'Lower under control into the swing', { hold: 0, move: 600 }),
    ],
  },

  falseGripHang: {
    view: MU_VIEW,
    floor: null,
    props: [{ k: 'rings', ...MU }],
    frames: [f(MU_HANG, 'Wrist over the ring, heel of the hand on top')],
  },
  ringSupport: {
    view: MU_VIEW,
    floor: null,
    props: [{ k: 'rings', ...MU }],
    frames: [f(RING_SUPPORT, 'Locked arms, rings turned out, body still')],
  },
  ringDip: {
    view: MU_VIEW,
    floor: null,
    props: [{ k: 'rings', ...MU }],
    frames: [f(RING_SUPPORT, 'Lock out at the top'), f(RING_DIP_BOTTOM, 'Shoulders below the elbows', { hold: 400 })],
  },
  lowRingTransition: {
    props: [{ k: 'rings', x: 55, y: 58 }],
    frames: [
      f(
        legsTo(P(['hand', 55, 58], 308, [50, 50], [100, 180], { h: 315 }), pt(76, FLOOR_Y), -1),
        'Rings at chest height, feet down',
      ),
      f(
        legsTo(P(['hand', 55, 58], 345, [210, 40], [100, 180], { h: 350 }), pt(76, FLOOR_Y), -1),
        'Pull the rings to the chest',
        {
          hold: 200,
        },
      ),
      f(
        legsTo(P(['hand', 55, 58], 40, [320, 165], [100, 180], { h: 55 }), pt(70, FLOOR_Y), -1),
        'Roll over into the dip',
        {
          hold: 200,
        },
      ),
      f(legsTo(P(['hand', 55, 58], 5, [178, 178], [200, 200], { h: 5 }), pt(64, FLOOR_Y), -1), 'Press out', {
        hold: 500,
      }),
    ],
  },
  bandedMuscleUp: {
    view: MU_VIEW,
    floor: null,
    props: [
      { k: 'rings', ...MU },
      { k: 'band', x: 50, y: 44, j: 'foot' },
    ],
    frames: [
      f(MU_HANG, 'Foot in the band, false grip'),
      f(RING_PULL_RIBS, 'Pull the rings to the ribs', { hold: 0, move: 450 }),
      f(RING_DIP_BOTTOM, 'Through the transition', { hold: 100 }),
      f(RING_SUPPORT, 'Press out', { hold: 500, move: 900 }),
    ],
  },
  ringKip: {
    view: MU_VIEW,
    floor: null,
    props: [{ k: 'rings', ...MU }],
    frames: [
      f(MU_ARCH, 'Arch', { hold: 150 }),
      f(MU_HOLLOW, 'Hollow', { hold: 0, move: 350 }),
      f(RING_PULL_RIBS, 'Hip drive, rings to the ribs', { hold: 400 }),
    ],
  },
  ringMuscleUp: {
    view: MU_VIEW,
    floor: null,
    props: [{ k: 'rings', ...MU }],
    frames: [
      f(MU_ARCH, 'Arch', { hold: 100 }),
      f(MU_HOLLOW, 'Hollow', { hold: 0, move: 350 }),
      f(RING_PULL_RIBS, 'Hips up, rings to the ribs', { hold: 0, move: 400 }),
      f(RING_DIP_BOTTOM, 'Fast turnover, rings close', { hold: 100 }),
      f(RING_SUPPORT, 'Press out', { hold: 600, move: 900 }),
    ],
  },
  linkedRingMuscleUp: {
    view: MU_VIEW,
    floor: null,
    props: [{ k: 'rings', ...MU }],
    frames: [
      f(MU_HOLLOW, 'Hollow', { hold: 0, move: 350 }),
      f(RING_PULL_RIBS, 'Rings to the ribs', { hold: 0, move: 400 }),
      f(RING_DIP_BOTTOM, 'Turnover', { hold: 100 }),
      f(RING_SUPPORT, 'Press out', { hold: 200, move: 700 }),
      f(MU_ARCH, 'Lower under control into the swing', { hold: 0, move: 600 }),
    ],
  },

  plankHollow: {
    frames: [
      f(PLANK, 'Plank: locked arms, ribs down, glutes on', {
        hold: 1500,
        move: 0,
      }),
      f(HOLLOW_FLOOR, 'Hollow: lower back flat', { hold: 1500, move: 0 }),
    ],
  },
  pikeBox: {
    props: [{ k: 'box', x: 14, y: 50, w: 20, h: 44 }],
    frames: [
      f(
        legsTo(P(onFloor, 165, [180, 180], [270, 270], { h: 170 }), pt(28, 50), 1),
        'Feet on the box, hips over the shoulders',
        {
          hold: 1500,
        },
      ),
    ],
  },
  wallWalk: {
    props: [{ k: 'wall', x: CHEST_WALL_X }],
    frames: [
      f({ ...PLANK, at: ['foot', CHEST_WALL_X + 2, FLOOR_Y] }, 'Push-up position, feet at the wall', { hold: 300 }),
      f(
        legsTo(P(['hand', 48, FLOOR_Y], 150, [180, 180], [330, 330], { h: 155 }), pt(CHEST_WALL_X + 1, 30), -1),
        'Walk the feet up, hands in',
        {
          hold: 200,
        },
      ),
      f(HS_CHEST_WALL, 'Chest close to the wall', { hold: 900, move: 1200 }),
    ],
  },
  chestToWall: {
    props: [{ k: 'wall', x: CHEST_WALL_X }],
    frames: [f(HS_CHEST_WALL, 'One straight line, push tall through the shoulders')],
  },
  kickUpWall: {
    props: [{ k: 'wall', x: BACK_WALL_X }],
    frames: [
      f(STAND_ARMS_UP, 'Arms up, facing the wall'),
      f(STEP_IN, 'Step in', { hold: 0, move: 400 }),
      f(LUNGE_HANDS_DOWN, 'Hands down, kick one leg', { hold: 0, move: 500 }),
      f(HS_BACK_WALL, 'Heels touch the wall softly', { hold: 900, move: 600 }),
      f(LUNGE_HANDS_DOWN, 'Come down the same way', { hold: 100, move: 600 }),
    ],
  },
  toePulls: {
    props: [{ k: 'wall', x: CHEST_WALL_X }],
    frames: [
      f(HS_CHEST_WALL, 'Chest to the wall', { hold: 400 }),
      f({ ...HS_CHEST_WALL, l: [4, 4] }, 'Pull one toe off', { hold: 600 }),
      f({ ...HS_CHEST_WALL, l: [4, 4], l2: [4, 4] }, 'Both off, balance with the fingers', { hold: 900 }),
    ],
  },
  freestanding: {
    frames: [
      f(STAND_ARMS_UP, 'Arms up'),
      f(STEP_IN, 'Step in', { hold: 0, move: 400 }),
      f(LUNGE_HANDS_DOWN, 'Hands down, kick up', { hold: 0, move: 500 }),
      f(HS_FREE, 'Stack hips over shoulders and hold', { hold: 1400 }),
      f(LUNGE_HANDS_DOWN, 'Step down one leg at a time', { hold: 200 }),
    ],
  },

  pressPushUp: {
    frames: [
      f(armsTo({ ...STAND, at: ['foot', 40, FLOOR_Y] }, pt(48, 30), 1), 'Strict press: bar at the shoulders', {
        props: [{ k: 'plate', j: 'hand', r: 6 }],
      }),
      f(armsTo({ ...STAND, at: ['foot', 40, FLOOR_Y] }, pt(41, 4), 1), 'Press to lockout', {
        hold: 500,
        move: 0,
        props: [{ k: 'plate', j: 'hand', r: 6 }],
      }),
      f(PLANK, 'Push-up: body straight'),
      f(PUSH_UP_BOTTOM, 'Chest to the floor', { move: 0 }),
    ],
  },
  pikePushUp: {
    frames: [
      f(legsTo(P(onFloor, 140, [180, 180], [0, 0], { h: 150 }), pt(28, FLOOR_Y), 1), 'Hips high'),
      f(
        legsTo(
          armsTo(
            P(['head', HAND_X - 10, FLOOR_Y - 5], 160, [0, 0], [0, 0], {
              h: 175,
            }),
            pt(HAND_X, FLOOR_Y),
            -1,
          ),
          pt(28, FLOOR_Y),
          1,
        ),
        'Head forward of the hands: a tripod',
        { hold: 400 },
      ),
    ],
  },
  boxPikePushUp: {
    props: [{ k: 'box', x: 14, y: 50, w: 20, h: 44 }],
    frames: [
      f(
        legsTo(P(onFloor, 165, [180, 180], [270, 270], { h: 170 }), pt(28, 50), 1),
        'Feet on the box, hips over shoulders',
      ),
      f(
        legsTo(
          armsTo(
            P(['head', HAND_X - 9, FLOOR_Y - 5], 170, [0, 0], [0, 0], {
              h: 178,
            }),
            pt(HAND_X, FLOOR_Y),
            -1,
          ),
          pt(28, 50),
          1,
        ),
        'Head down in front of the hands',
        { hold: 400 },
      ),
    ],
  },
  wallHold: {
    props: [{ k: 'wall', x: BACK_WALL_X }],
    frames: [f(HS_BACK_WALL, 'Locked arms, heels on the wall')],
  },
  negativesToMat: {
    props: [
      { k: 'wall', x: BACK_WALL_X },
      { k: 'mat', x: HAND_X - 11, w: 12, h: 4 },
    ],
    frames: [
      f(HS_BACK_WALL, 'Kick up, locked arms', { move: 3500 }),
      f(hsBottom(FLOOR_Y - 4), 'Lower slowly to the pad', {
        hold: 500,
        move: 0,
      }),
      f({ ...STAND, at: ['foot', 40, FLOOR_Y] }, 'Come down and reset', {
        hold: 600,
        move: 0,
      }),
    ],
  },
  raisedTarget: {
    props: [
      { k: 'wall', x: BACK_WALL_X },
      { k: 'mat', x: HAND_X - 11, w: 12, h: 12 },
    ],
    frames: [f(HS_BACK_WALL, 'Locked arms'), f(hsBottom(FLOOR_Y - 12), 'Head to the stacked mats', { hold: 300 })],
  },
  hspu: {
    props: [{ k: 'wall', x: BACK_WALL_X }],
    frames: [f(HS_BACK_WALL, 'Locked arms'), f(HSPU_BOTTOM, 'Head to the floor', { hold: 300 })],
  },
  kippingHspu: {
    props: [{ k: 'wall', x: BACK_WALL_X }],
    frames: [
      f(HS_BACK_WALL, 'Lower the head to the floor', { hold: 300 }),
      f(HSPU_BOTTOM, 'Head down', { hold: 0, move: 350 }),
      f(KIP_HSPU_TUCK, 'Knees to the chest', { hold: 150, move: 350 }),
      f(HS_BACK_WALL, 'Kick to the ceiling as you press', { hold: 600 }),
    ],
  },

  shoulderTaps: {
    props: [{ k: 'wall', x: CHEST_WALL_X }],
    frames: [
      f(HS_CHEST_WALL, 'Chest to the wall', { hold: 400 }),
      f(
        { ...HS_CHEST_WALL, at: ['hand2', 27, FLOOR_Y], a: [140, 300], a2: [180, 180], t: 182 },
        'Shift onto one hand, tap the shoulder',
        {
          hold: 600,
        },
      ),
    ],
  },
  bail: {
    frames: [
      f(LUNGE_HANDS_DOWN, 'Kick up in the open', { hold: 0 }),
      f(HS_FREE, 'Handstand', { hold: 300 }),
      f({ ...HS_FREE, t: 165, l: [25, 25], l2: [25, 25] }, 'Falling over? Turn a hand out', { hold: 300 }),
      f(P(onFloor, 150, [175, 175], [70, 160], { l2: [40, 40], h: 150 }), 'Step down to the side', { hold: 600 }),
    ],
  },
  weightShift: {
    frames: [
      f(P(onFloor, 176, [180, 180], [4, 4], { a2: [192, 192], h: 180 }), 'Weight on one hand', { hold: 500 }),
      f(P(onFloor, 186, [170, 170], [356, 356], { a2: [182, 182], h: 180 }), 'Shift to the other, no steps', {
        hold: 500,
      }),
    ],
  },
  hsWalk: {
    frames: [
      f(
        P(['hand', 30, FLOOR_Y], 170, [175, 175], [15, 15], {
          a2: [190, 190],
          h: 175,
        }),
        'Lean a little forward',
        {
          hold: 200,
        },
      ),
      f(
        P(['hand2', 30, FLOOR_Y], 170, [158, 158], [15, 15], {
          a2: [190, 190],
          h: 175,
        }),
        'Small step',
        { hold: 0 },
      ),
      f(
        P(['hand', 40, FLOOR_Y], 170, [175, 175], [15, 15], {
          a2: [195, 195],
          h: 175,
        }),
        'And the other',
        { hold: 0 },
      ),
      f(
        P(['hand2', 40, FLOOR_Y], 170, [158, 158], [15, 15], {
          a2: [190, 190],
          h: 175,
        }),
        'Keep the hips over the hands',
        {
          hold: 0,
        },
      ),
      f(
        P(['hand', 50, FLOOR_Y], 170, [175, 175], [15, 15], {
          a2: [195, 195],
          h: 175,
        }),
        'Quick steps',
        {
          hold: 0,
          move: 0,
        },
      ),
    ],
  },

  supportHold: {
    props: [{ k: 'pbars', x: 50, y: 70 }],
    frames: [f(P(['hand', 50, 70], 0, [180, 180], [165, 255], { h: 0 }), 'Locked arms, shoulders pushed down')],
  },
  tuckHold: {
    props: [{ k: 'pbars', x: 50, y: 70 }],
    frames: [f(P(['hand', 50, 70], 5, [180, 180], [40, 175], { h: 5 }), 'Knees to the chest, feet up')],
  },
  oneLegOut: {
    props: [{ k: 'pbars', x: 50, y: 70 }],
    frames: [
      f(P(['hand', 50, 70], 5, [180, 180], [90, 90], { l2: [40, 175], h: 5 }), 'One leg straight', { hold: 1200 }),
      f(P(['hand', 50, 70], 5, [180, 180], [40, 175], { l2: [90, 90], h: 5 }), 'Swap sides', { hold: 1200 }),
    ],
  },
  lSit: {
    props: [{ k: 'pbars', x: 50, y: 70 }],
    frames: [f(P(['hand', 50, 70], 5, [180, 180], [90, 90], { h: 5 }), 'Legs straight and together, toes pointed')],
  },
} satisfies Record<string, Demo>;

export type MoveId = keyof typeof MOVES;

/** Built-in steps by skill slug, then step title. */
const BY_STEP: Record<string, Record<string, MoveId>> = {
  pistol: {
    'Deep air squat': 'airSquat',
    'Single-leg box squat (high box)': 'highBoxSquat',
    'Lower box single-leg squat': 'lowBoxSquat',
    'Counterbalanced pistol': 'counterbalance',
    'Assisted pistol': 'assistedPistol',
    'Slow negative pistol': 'negativePistol',
    'Pistol off a box edge': 'boxEdgePistol',
    'Full pistol': 'pistol',
  },
  'strict-pull-up': {
    'Dead hang': 'deadHang',
    'Scapular pull-ups': 'scapPull',
    'Ring rows': 'ringRow',
    'Banded pull-ups': 'bandedPullUp',
    'Slow negatives': 'negative',
    'First strict pull-up': 'pullUp',
    'Strict pull-up sets': 'pullUp',
  },
  'kipping-pull-up': {
    'Hollow and arch holds': 'hollowArch',
    'Kip swing': 'kipSwing',
    'Kip swing with hip pop': 'hipPop',
    'Single kipping pull-ups': 'singleKip',
    'Linked kipping pull-ups': 'linkedKip',
    'Big sets': 'linkedKip',
  },
  'chest-to-bar': {
    'Strict pull-up to chest height': 'c2bStrict',
    'Big kip swing': 'bigKip',
    'Single chest-to-bar': 'singleC2b',
    'Linked chest-to-bar': 'linkedC2b',
  },
  'toes-to-bar': {
    'Hanging knee raises': 'kneeRaise',
    'Kip swing': 'kipSwing',
    'Knees to elbows': 'kneesToElbows',
    'Single toes-to-bar': 'singleT2b',
    'Linked toes-to-bar': 'linkedT2b',
    'Big sets': 'linkedT2b',
  },
  'double-under': {
    'Single-unders': 'singleUnder',
    'High single-unders': 'highSingle',
    'Power singles': 'powerSingle',
    'Single, single, double': 'ssd',
    'First doubles': 'doubleUnder',
    'Linked doubles': 'doubleUnder',
    'Big sets': 'doubleUnder',
  },
  'rope-climb': {
    'Lying rope pulls': 'lyingRopePull',
    'Foot lock practice': 'footLock',
    'Half climb': 'ropeClimb',
    'Full rope climb': 'ropeClimb',
    'Repeat climbs': 'ropeClimb',
  },
  'legless-rope-climb': {
    'Rope pull-ups': 'ropePullUp',
    'Seated legless climb': 'seatedLegless',
    'Half legless climb': 'leglessClimb',
    'Full legless climb': 'leglessClimb',
  },
  'bar-muscle-up': {
    'Strict pull-ups': 'pullUp',
    'Chest-to-bar pull-ups': 'linkedC2b',
    'Straight bar dips': 'straightBarDip',
    'Hip-to-bar pull-ups': 'hipToBar',
    'Banded or low-bar transitions': 'lowBarTransition',
    'First bar muscle-up': 'barMuscleUp',
    'Linked bar muscle-ups': 'linkedBarMuscleUp',
  },
  'ring-muscle-up': {
    'False grip hang': 'falseGripHang',
    'False grip ring rows': 'ringRow',
    'Ring support hold': 'ringSupport',
    'Strict ring dips': 'ringDip',
    'Low ring transitions': 'lowRingTransition',
    'Banded muscle-up': 'bandedMuscleUp',
    'Kip swing on rings': 'ringKip',
    'First ring muscle-up': 'ringMuscleUp',
    'Linked ring muscle-ups': 'linkedRingMuscleUp',
  },
  'handstand-hold': {
    'Plank and hollow hold': 'plankHollow',
    'Pike hold on a box': 'pikeBox',
    'Wall walks': 'wallWalk',
    'Chest-to-wall handstand': 'chestToWall',
    'Kick-up to the wall': 'kickUpWall',
    'Toe pulls off the wall': 'toePulls',
    'Freestanding handstand': 'freestanding',
  },
  'handstand-push-up': {
    'Strict press and push-ups': 'pressPushUp',
    'Pike push-ups': 'pikePushUp',
    'Box pike push-ups': 'boxPikePushUp',
    'Wall handstand hold': 'wallHold',
    'Negatives to an AbMat': 'negativesToMat',
    'Strict handstand push-up to a raised target': 'raisedTarget',
    'Strict handstand push-up': 'hspu',
    'Kipping handstand push-up': 'kippingHspu',
  },
  'handstand-walk': {
    'Wall walks': 'wallWalk',
    'Shoulder taps on the wall': 'shoulderTaps',
    'Kick-up in the open and bail': 'bail',
    'Weight shifts': 'weightShift',
    'First steps': 'hsWalk',
    '5 m walk': 'hsWalk',
    '25 ft walk': 'hsWalk',
    '50 ft walk': 'hsWalk',
  },
  'l-sit': {
    'Support hold': 'supportHold',
    'Tuck hold': 'tuckHold',
    'One leg out': 'oneLegOut',
    'L-sit': 'lSit',
    'Long L-sit': 'lSit',
  },
};

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');

/** Titles that mean the same drill in every skill, for the user's own steps. */
const BY_TITLE: Map<string, MoveId> = (() => {
  const m = new Map<string, MoveId>();
  const seen = new Set<string>();
  for (const s of CATALOG) {
    for (const st of s.steps) {
      const id = BY_STEP[s.slug]?.[st.title];
      const key = norm(st.title);
      if (!id) continue;
      if (seen.has(key) && m.get(key) !== id) m.delete(key);
      else if (!seen.has(key)) m.set(key, id);
      seen.add(key);
    }
  }
  return m;
})();

/** The moving picture for a step, if there is one. */
export function demoFor(slug: string | null | undefined, title: string): Demo | undefined {
  const id = (slug ? BY_STEP[slug]?.[title] : undefined) ?? BY_TITLE.get(norm(title));
  return id ? MOVES[id] : undefined;
}

/** Every drill and the steps that use it, for tests. */
export const ALL_DEMOS: Record<MoveId, Demo> = MOVES;
export const STEP_DEMOS = BY_STEP;

// ---------------------------------------------------------------- playback

export interface Moment {
  /** Frame we're leaving (or holding). */
  from: number;
  /** Frame we're heading to. Same as `from` while holding. */
  to: number;
  /** 0 to 1 through the move, eased. */
  t: number;
  /** Frame whose cue to show. */
  cue: number;
}

export const holdOf = (fr: Frame) => fr.hold ?? HOLD;
export const moveOf = (fr: Frame) => fr.move ?? MOVE;

/** One loop of the demo, in milliseconds. */
export function loopLength(d: Demo): number {
  if (d.frames.length < 2) return 0;
  return d.frames.reduce((sum, fr) => sum + holdOf(fr) + moveOf(fr), 0);
}

/** Where the demo is `ms` milliseconds into its loop. */
export function momentAt(d: Demo, ms: number): Moment {
  const total = loopLength(d);
  if (total <= 0) return { from: 0, to: 0, t: 0, cue: 0 };
  let rest = ((ms % total) + total) % total;
  const n = d.frames.length;
  for (let i = 0; i < n; i++) {
    const fr = d.frames[i];
    if (rest < holdOf(fr)) return { from: i, to: i, t: 0, cue: i };
    rest -= holdOf(fr);
    const mv = moveOf(fr);
    if (rest < mv) {
      const t = ease(rest / mv);
      const to = (i + 1) % n;
      return { from: i, to, t, cue: t < 0.5 ? i : to };
    }
    rest -= mv;
  }
  return { from: 0, to: 0, t: 0, cue: 0 };
}

/** The pose and props to draw at a moment. */
export function sceneAt(d: Demo, m: Moment): { pose: Pose; props: Prop[] } {
  const a = d.frames[m.from];
  const b = d.frames[m.to];
  const pose = m.from === m.to ? a.p : blend(a.p, b.p, m.t);
  const extra = (m.t < 0.5 ? a.props : b.props) ?? [];
  return { pose, props: [...(d.props ?? []), ...extra] };
}

/** Milliseconds into the loop where a frame's hold starts, for jumping to it. */
export function startOf(d: Demo, frame: number): number {
  let ms = 0;
  for (let i = 0; i < frame; i++) ms += holdOf(d.frames[i]) + moveOf(d.frames[i]);
  return ms;
}

/** A YouTube search for a step, opened in the browser only when the user taps. */
export function videoSearchUrl(skillName: string, stepTitle: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${skillName} ${stepTitle} crossfit`)}`;
}
