/**
 * Coaching notes for the built-in skills, keyed by catalogue slug:
 *
 * - `buildsOn`: skills to master first. The app warns (but never blocks) when
 *   you focus on a skill before these, and suggests what comes next when you
 *   master one.
 * - `watchFor`: the common faults to look for when you film yourself, each
 *   with what to do about it. Shown on the skill page and the compare screen.
 *
 * These follow the usual "earn the strict version before the kip, own the
 * position before adding speed" pattern in the coaching guides linked from
 * each skill in catalog.ts. Written in our own words.
 *
 * Kept by slug, not in the database, so updates to the notes reach every
 * install without a migration. The user's own skills have no notes.
 */

export interface Fault {
  /** What it looks like on video. */
  fault: string;
  /** What to do about it. */
  fix: string;
}

export interface Coaching {
  buildsOn: string[];
  watchFor: Fault[];
}

/** How often to practise and retest, shown with the step you're on. */
export const PRACTICE_NOTE = 'Practise 2 to 4 short sessions a week, while you’re fresh. Quality beats volume.';

/** Days between progress videos before the Focus tab asks for a retest. */
export const RETEST_DAYS = 14;

export const COACHING: Record<string, Coaching> = {
  pistol: {
    buildsOn: [],
    watchFor: [
      { fault: 'Heel lifts at the bottom', fix: 'Raise the heel on a small plate while ankle mobility catches up, and keep weight mid-foot.' },
      { fault: 'Knee caves inwards', fix: 'Push the knee out over the little toes. Go back to a higher box until it tracks.' },
      { fault: 'Rocking or bouncing out of the bottom', fix: 'Slow the descent and pause at the bottom. Hold a light weight in front to balance.' },
    ],
  },
  'strict-pull-up': {
    buildsOn: [],
    watchFor: [
      { fault: 'Half reps at the bottom', fix: 'Start every rep from straight arms. Count only reps from a full hang.' },
      { fault: 'Pulling with the arms before the shoulders engage', fix: 'Start with a scap pull: shoulders down and back, then bend the arms.' },
      { fault: 'Kicking or swinging the legs', fix: 'Hold a hollow body, legs together and slightly in front.' },
    ],
  },
  'kipping-pull-up': {
    buildsOn: ['strict-pull-up'],
    watchFor: [
      { fault: 'Bending the arms early in the swing', fix: 'Keep the arms straight through the hollow and arch. Let the hips drive the pull.' },
      { fault: 'Big, loose swing (a banana shape)', fix: 'Keep the swing short and tight, ribs down in the hollow.' },
      { fault: 'Losing rhythm between reps', fix: 'Push away from the bar at the top so you drop straight back into the next arch.' },
    ],
  },
  'chest-to-bar': {
    buildsOn: ['kipping-pull-up'],
    watchFor: [
      { fault: 'Chin over but chest never touches', fix: 'Pull the elbows back and down and drive the chest to the bar, not the chin.' },
      { fault: 'Weak hip drive', fix: 'Snap the hips hard from the arch so you float higher. Practise kip swings first.' },
      { fault: 'Pulling too early', fix: 'Wait for the hips to open before you pull.' },
    ],
  },
  'toes-to-bar': {
    buildsOn: [],
    watchFor: [
      { fault: 'Bent arms through the swing', fix: 'Keep the arms straight and push down on the bar to lift the legs.' },
      { fault: 'Legs swing past the bar and drag you off', fix: 'Pull the lats hard at the top and kick back into the arch quickly.' },
      { fault: 'Big pause between reps', fix: 'Use the drop from each rep to load the next arch. Practise sets of 3 linked reps.' },
    ],
  },
  'double-under': {
    buildsOn: [],
    watchFor: [
      { fault: 'Piking or kicking the feet back (donkey kicks)', fix: 'Jump straight up with a slight knee bend and feet together.' },
      { fault: 'Turning the rope with the whole arm', fix: 'Keep the elbows close to the ribs and spin from the wrists.' },
      { fault: 'Jumping too high and tiring fast', fix: 'Stay on the balls of the feet and jump just high enough.' },
    ],
  },
  'rope-climb': {
    buildsOn: [],
    watchFor: [
      { fault: 'Climbing with the arms only', fix: 'Lock the rope with the feet each pull and stand up on it.' },
      { fault: 'Foot lock slips', fix: 'Pin the rope between the top of one foot and the sole of the other, and squeeze.' },
      { fault: 'Sliding down fast', fix: 'Come down hand under hand with the feet braking. Never slide on bare hands.' },
    ],
  },
  'legless-rope-climb': {
    buildsOn: ['rope-climb', 'strict-pull-up'],
    watchFor: [
      { fault: 'Short, frantic reaches', fix: 'Pull to the chin, then reach long. Fewer, bigger pulls save grip.' },
      { fault: 'Legs swinging', fix: 'Hold an L or a tight hollow so the rope stays still.' },
      { fault: 'Dropping on the way down', fix: 'Lower hand under hand under control. Use the legs on the descent while you build up.' },
    ],
  },
  'bar-muscle-up': {
    buildsOn: ['chest-to-bar'],
    watchFor: [
      { fault: 'Pulling the bar to the chest instead of the hips', fix: 'Drive the hips to the bar and pull the bar down towards them.' },
      { fault: 'Slow turnover, stuck below the bar', fix: 'Snap the chest over fast once the hips meet the bar. Practise jumping turnovers on a low bar.' },
      { fault: 'Chicken-winging (one arm over at a time)', fix: 'Turn over both elbows together. Build straight-bar dips.' },
      { fault: 'Weak press-out at the top', fix: 'Add straight-bar dips and push-ups to lockout.' },
    ],
  },
  'ring-muscle-up': {
    buildsOn: ['strict-pull-up'],
    watchFor: [
      { fault: 'Losing the false grip', fix: 'Set the wrist over the rings before you start, and build false-grip hangs.' },
      { fault: 'Rings drift wide', fix: 'Keep the rings close to the body through the pull and the transition.' },
      { fault: 'Early arm bend on the kip', fix: 'Keep the arms straight until the hips open.' },
      { fault: 'Stuck in the bottom of the dip', fix: 'Build ring dips and support holds. Turn the rings out at the top.' },
    ],
  },
  'handstand-hold': {
    buildsOn: [],
    watchFor: [
      { fault: 'Arched lower back (banana shape)', fix: 'Squeeze the glutes and pull the ribs in. Practise hollow holds.' },
      { fault: 'Shoulders not fully open', fix: 'Push tall through the shoulders, ears between the arms.' },
      { fault: 'Hands too wide or fingers relaxed', fix: 'Shoulder-width hands, fingers spread, and press through the fingertips to balance.' },
    ],
  },
  'handstand-push-up': {
    buildsOn: ['handstand-hold'],
    watchFor: [
      { fault: 'Elbows flare out', fix: 'Keep the elbows pointing back, about 45 degrees from the body.' },
      { fault: 'Lower back over-arches', fix: 'Brace the midline. Kick only from a tight hollow on kipping reps.' },
      { fault: 'Head lands in a different place each rep', fix: 'Set a triangle: head slightly in front of the hands. Use a mark on the mat.' },
    ],
  },
  'handstand-walk': {
    buildsOn: ['handstand-hold'],
    watchFor: [
      { fault: 'Big steps that throw off the balance', fix: 'Take small, quick steps, about a hand’s length.' },
      { fault: 'Arched back with the legs falling over', fix: 'Squeeze glutes and ribs in. Hold a tight line through the walk.' },
      { fault: 'Shoulders behind the hands', fix: 'Lean the shoulders slightly forward over the fingers so you’re ready to step.' },
    ],
  },
  'l-sit': {
    buildsOn: [],
    watchFor: [
      { fault: 'Shoulders shrug up to the ears', fix: 'Push the floor or parallettes away, shoulders down.' },
      { fault: 'Knees bend', fix: 'Lock the knees and point the toes. Go back to one leg out if needed.' },
      { fault: 'Legs drop below parallel', fix: 'Shorter holds at full height beat long holds with low legs.' },
    ],
  },
};

export function coachingFor(
  slug: string | null | undefined,
  coaching: Record<string, Coaching> = COACHING,
): Coaching | null {
  return slug ? (coaching[slug] ?? null) : null;
}
