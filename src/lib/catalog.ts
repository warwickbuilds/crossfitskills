/**
 * The built-in skill library: each skill's standard, its progression steps
 * (easiest first) and coaching guides to read or watch.
 *
 * Steps follow the common pattern in the guides linked under each skill:
 * build the positions and strength first, then the assisted or partial
 * version, then singles, then unbroken reps. Targets are a sensible "move on
 * when" bar, not a programme; the user can tick a step off whenever they're
 * happy with it.
 *
 * Seeding (src/db/seed.ts) adds any skill whose slug isn't in the database
 * yet, so new skills added here reach existing installs. Edits to a skill
 * already on the phone are not pushed over the user's own changes.
 */

export type SkillCategory = 'pulling' | 'pushing' | 'legs' | 'core' | 'rope' | 'inverted';

export interface CatalogStep {
  title: string;
  /** How to do it and what to look for. */
  detail: string;
  /** When to move on, for example "3 × 5 each leg". */
  target: string;
}

export interface CatalogLink {
  title: string;
  url: string;
  /** Who published it, shown under the title. */
  source: string;
}

export interface CatalogSkill {
  slug: string;
  name: string;
  category: SkillCategory;
  summary: string;
  /** What "mastered" means for this skill. */
  standard: string;
  steps: CatalogStep[];
  links: CatalogLink[];
}

export const CATEGORY_LABELS: Record<SkillCategory, string> = {
  pulling: 'Pulling',
  pushing: 'Pushing',
  legs: 'Legs',
  core: 'Core',
  rope: 'Rope',
  inverted: 'Upside down',
};

const CF = 'CrossFit';

export const CATALOG: CatalogSkill[] = [
  {
    slug: 'pistol',
    name: 'Pistol squat',
    category: 'legs',
    summary: 'A full-depth single-leg squat with the other leg held straight out in front.',
    standard: '5 pistols on each leg, unbroken, heel down, from the floor.',
    steps: [
      {
        title: 'Deep air squat',
        detail: 'Hips below knees, heels flat, chest up. Hold the bottom to find your ankle and hip mobility.',
        target: '20 reps, then a 60 s hold at the bottom',
      },
      {
        title: 'Single-leg box squat (high box)',
        detail: 'Sit back to a box on one leg, touch lightly, stand without rocking. Free leg forward.',
        target: '3 × 5 each leg',
      },
      {
        title: 'Lower box single-leg squat',
        detail: 'Drop the box height (stack plates or use a lower box) until your hip is below your knee.',
        target: '3 × 5 each leg on a box below knee height',
      },
      {
        title: 'Counterbalanced pistol',
        detail: 'Hold a light plate or kettlebell out in front to balance the hips back. Full depth, heel down.',
        target: '3 × 3 each leg',
      },
      {
        title: 'Assisted pistol',
        detail: 'Hold a rig upright, ring or band with one hand. Use the hand for balance, not to pull yourself up.',
        target: '3 × 5 each leg with light assistance',
      },
      {
        title: 'Slow negative pistol',
        detail: 'Lower for 3 to 5 seconds to the bottom, then sit down or use help to stand.',
        target: '3 × 3 each leg, controlled all the way down',
      },
      {
        title: 'Pistol off a box edge',
        detail: 'Stand on a box so the free leg can hang lower. Removes the hamstring and hip flexor limit.',
        target: '3 × 3 each leg',
      },
      {
        title: 'Full pistol',
        detail: 'From the floor, free leg off the ground the whole rep.',
        target: '5 each leg unbroken',
      },
    ],
    links: [
      { title: 'Scaling the pistol', url: 'https://www.crossfit.com/essentials/scaling-the-pistol', source: CF },
      { title: 'Pistol squat tutorial', url: 'https://gmb.io/pistol/', source: 'GMB Fitness' },
      {
        title: 'How to get your first pistol squat',
        url: 'https://trainheroic.com/blog/how-to-get-your-first-pistol-squat',
        source: 'TrainHeroic',
      },
      {
        title: 'Pistol squat progression for beginners',
        url: 'https://barbend.com/pistol-squat-progression-for-beginners/',
        source: 'BarBend',
      },
    ],
  },
  {
    slug: 'strict-pull-up',
    name: 'Strict pull-up',
    category: 'pulling',
    summary: 'Dead hang to chin over the bar with no swing. The base for every bar skill.',
    standard: '5 strict pull-ups, unbroken, full lockout at the bottom.',
    steps: [
      {
        title: 'Dead hang',
        detail: 'Hang with straight arms and active shoulders (pulled away from the ears).',
        target: '30 s hold',
      },
      {
        title: 'Scapular pull-ups',
        detail: 'From a dead hang, pull the shoulder blades down and back without bending the arms.',
        target: '3 × 8',
      },
      {
        title: 'Ring rows',
        detail: 'Body straight like a plank, pull the rings to your chest. Walk the feet forward to make it harder.',
        target: '3 × 10 with the body close to horizontal',
      },
      {
        title: 'Banded pull-ups',
        detail: 'Use a band under the knee or foot. Full range: straight arms to chin over.',
        target: '3 × 5 with a light band',
      },
      {
        title: 'Slow negatives',
        detail: 'Jump or step to chin over the bar, then lower for 5 seconds to a dead hang.',
        target: '3 × 3 at 5 s each',
      },
      { title: 'First strict pull-up', detail: 'Dead hang to chin over, no kick.', target: '1 rep' },
      { title: 'Strict pull-up sets', detail: 'Build reps with sets of singles and doubles.', target: '5 unbroken' },
    ],
    links: [
      {
        title: 'Pull-up progression',
        url: 'https://www.garagegymreviews.com/pull-up-progression',
        source: 'Garage Gym Reviews',
      },
      {
        title: 'Pull-up training guide (PDF)',
        url: 'https://www.marines.mil/Portals/1/Docs/PullupTrainingGuide.pdf',
        source: 'US Marine Corps',
      },
    ],
  },
  {
    slug: 'kipping-pull-up',
    name: 'Kipping pull-up',
    category: 'pulling',
    summary: 'A pull-up driven by a hollow-to-arch swing and a hip pop, for higher reps.',
    standard: '15 kipping pull-ups, unbroken, chin over the bar each rep.',
    steps: [
      {
        title: 'Hollow and arch holds',
        detail: 'On the floor: hollow body (lower back flat) and superman arch. These are the two ends of the kip.',
        target: '3 × 30 s each',
      },
      {
        title: 'Kip swing',
        detail: 'On the bar, push the bar away into a hollow, pull through into an arch. Arms stay straight, shoulders do the work.',
        target: '3 × 10 controlled swings',
      },
      {
        title: 'Kip swing with hip pop',
        detail: 'From the arch, snap into the hollow and drive the hips up toward the bar.',
        target: '3 × 5',
      },
      {
        title: 'Single kipping pull-ups',
        detail: 'Kip, pull, push away from the bar at the top and come back to a still hang.',
        target: '5 singles',
      },
      {
        title: 'Linked kipping pull-ups',
        detail: 'Push away at the top straight into the next swing.',
        target: '5 unbroken',
      },
      { title: 'Big sets', detail: 'Stay smooth; stop before your grip goes.', target: '15 unbroken' },
    ],
    links: [
      { title: 'The kipping pull-up', url: 'https://www.crossfit.com/essentials/the-kipping-pull-up', source: CF },
      {
        title: 'Should you have a strict pull-up before kipping?',
        url: 'https://crossfit.com/pro-coach/ask-a-coach-strict-pull-up-before-kipping',
        source: CF,
      },
    ],
  },
  {
    slug: 'chest-to-bar',
    name: 'Chest-to-bar pull-up',
    category: 'pulling',
    summary: 'A kipping pull-up where the chest touches the bar, below the collarbone.',
    standard: '10 chest-to-bar pull-ups, unbroken.',
    steps: [
      {
        title: 'Strict pull-up to chest height',
        detail: 'Pull higher than chin over; aim the sternum at the bar.',
        target: '3 × 3',
      },
      {
        title: 'Big kip swing',
        detail: 'A stronger arch and hollow than a normal kip, so the hips can open toward the bar.',
        target: '3 × 8',
      },
      {
        title: 'Single chest-to-bar',
        detail: 'Kip, then pull the elbows back and lean back so the chest meets the bar.',
        target: '5 singles',
      },
      { title: 'Linked chest-to-bar', detail: 'Push away and link the next swing.', target: '10 unbroken' },
    ],
    links: [
      {
        title: 'The kipping chest-to-bar pull-up',
        url: 'https://www.crossfit.com/essentials/the-kipping-chest-to-bar-pull-up',
        source: CF,
      },
      {
        title: 'The strict chest-to-bar pull-up',
        url: 'https://crossfit.com/essentials/the-strict-chest-to-bar-pull-up',
        source: CF,
      },
      {
        title: 'Chest-to-bar progression for beginners',
        url: 'https://barbend.com/chest-bar-pull-ups-progression-beginners/',
        source: 'BarBend',
      },
    ],
  },
  {
    slug: 'toes-to-bar',
    name: 'Toes-to-bar',
    category: 'core',
    summary: 'Hanging from the bar, bring both feet up to touch the bar together.',
    standard: '15 toes-to-bar, unbroken.',
    steps: [
      {
        title: 'Hanging knee raises',
        detail: 'Dead hang, knees to hip height without swinging.',
        target: '3 × 10',
      },
      { title: 'Kip swing', detail: 'Hollow and arch on the bar with straight arms.', target: '3 × 10' },
      {
        title: 'Knees to elbows',
        detail: 'Use the swing, push down on the bar with straight arms and bring knees high.',
        target: '3 × 8',
      },
      {
        title: 'Single toes-to-bar',
        detail: 'Same as knees to elbows, then kick the feet to the bar. Reset between reps.',
        target: '5 singles',
      },
      {
        title: 'Linked toes-to-bar',
        detail: 'Let the legs fall back behind the bar into the arch to start the next rep.',
        target: '10 unbroken',
      },
      { title: 'Big sets', detail: 'Keep a steady rhythm.', target: '15 unbroken' },
    ],
    links: [
      {
        title: 'How to teach, coach and scale toes-to-bar',
        url: 'https://www.crossfit.com/pro-coach/ask-a-coach-how-to-teach-coach-toes-to-bar',
        source: CF,
      },
    ],
  },
  {
    slug: 'double-under',
    name: 'Double-unders',
    category: 'rope',
    summary: 'The rope passes under your feet twice in one jump.',
    standard: '50 double-unders, unbroken.',
    steps: [
      {
        title: 'Single-unders',
        detail: 'Small bounces on the balls of the feet, elbows by your sides, turn from the wrists.',
        target: '100 unbroken',
      },
      {
        title: 'High single-unders',
        detail: 'Same rhythm with a slightly higher jump. Legs stay straight-ish, no piking.',
        target: '50 unbroken',
      },
      {
        title: 'Power singles',
        detail: 'Faster, snappier wrist turns at double-under height.',
        target: '30 unbroken',
      },
      {
        title: 'Single, single, double',
        detail: 'Two singles to find the rhythm, then one double. Repeat.',
        target: '10 rounds without a miss',
      },
      { title: 'First doubles', detail: 'Single double-unders with a reset between.', target: '10 singles' },
      { title: 'Linked doubles', detail: 'String them together.', target: '10 unbroken' },
      { title: 'Big sets', detail: 'Relax the shoulders and breathe.', target: '50 unbroken' },
    ],
    links: [
      {
        title: 'From single-unders to double-unders',
        url: 'https://www.crossfit.com/essentials/from-single-unders-to-double-unders',
        source: CF,
      },
      { title: 'The double-under', url: 'https://crossfit.com/essentials/the-double-under', source: CF },
      {
        title: 'Master movement: double-unders',
        url: 'https://games.crossfit.com/article/master-movement-double-unders',
        source: 'CrossFit Games',
      },
    ],
  },
  {
    slug: 'rope-climb',
    name: 'Rope climb',
    category: 'rope',
    summary: 'Climb a 15 ft rope using a foot lock to rest on the legs.',
    standard: '3 rope climbs to 15 ft with a controlled descent.',
    steps: [
      {
        title: 'Lying rope pulls',
        detail: 'Lie under the rope and pull yourself to standing hand over hand.',
        target: '3 × 3',
      },
      {
        title: 'Foot lock practice',
        detail: 'Sitting or hanging low, wrap the rope round one shin and pinch it with the other foot. Stand up on it.',
        target: '10 locks each side',
      },
      {
        title: 'Half climb',
        detail: 'Knees up, lock, stand, reach. Climb halfway and come down hand over hand.',
        target: '3 half climbs',
      },
      { title: 'Full rope climb', detail: 'All the way to the top, lowering under control.', target: '1 climb' },
      { title: 'Repeat climbs', detail: 'Use the legs so the arms last.', target: '3 climbs in 3 minutes' },
    ],
    links: [
      { title: 'The rope climb (basket)', url: 'https://www.crossfit.com/essentials/the-rope-climb-basket', source: CF },
      { title: 'The modified rope climb', url: 'https://crossfit.com/essentials/the-modified-rope-climb', source: CF },
    ],
  },
  {
    slug: 'legless-rope-climb',
    name: 'Legless rope climb',
    category: 'rope',
    summary: 'Climbing the rope with arms only.',
    standard: '1 legless rope climb to 15 ft.',
    steps: [
      {
        title: 'Rope pull-ups',
        detail: 'Grip the rope with both hands and do pull-ups on it, feet on the floor or a box.',
        target: '3 × 5',
      },
      {
        title: 'Seated legless climb',
        detail: 'Start sitting on the floor and climb to standing and beyond, arms only.',
        target: '3 reps',
      },
      { title: 'Half legless climb', detail: 'Legs in an L or hanging, climb halfway.', target: '3 reps' },
      { title: 'Full legless climb', detail: 'Arms only, to the top.', target: '1 climb' },
    ],
    links: [
      { title: 'The legless rope climb', url: 'https://www.crossfit.com/essentials/the-legless-rope-climb', source: CF },
    ],
  },
  {
    slug: 'bar-muscle-up',
    name: 'Bar muscle-up',
    category: 'pulling',
    summary: 'From a hang, pull and turn over the bar to finish in support with locked arms.',
    standard: '5 bar muscle-ups, unbroken.',
    steps: [
      { title: 'Strict pull-ups', detail: 'You need a strong pull first.', target: '5 strict' },
      { title: 'Chest-to-bar pull-ups', detail: 'Pull high and fast.', target: '5 unbroken' },
      {
        title: 'Straight bar dips',
        detail: 'In support on top of the bar, lower the chest toward the bar and press back to locked arms.',
        target: '3 × 5',
      },
      {
        title: 'Hip-to-bar pull-ups',
        detail: 'Big kip, open the hips and pull the bar to your hips with straight-ish arms.',
        target: '3 × 3',
      },
      {
        title: 'Banded or low-bar transitions',
        detail: 'With a band or feet on a box at a low bar, practise the fast turnover from pull to dip.',
        target: '3 × 3',
      },
      {
        title: 'First bar muscle-up',
        detail: 'Kip, hips to the bar, whip the chest over, press out.',
        target: '1 rep',
      },
      { title: 'Linked bar muscle-ups', detail: 'Lower under control into the next swing.', target: '5 unbroken' },
    ],
    links: [
      {
        title: 'How to finally get your bar muscle-up',
        url: 'https://www.crossfit.com/essentials/crossfit-bar-muscle-up-rx',
        source: CF,
      },
      { title: 'Bar muscle-up progression', url: 'https://www.strengthlog.com/bar-muscle-up/', source: 'StrengthLog' },
      {
        title: 'A 5-step progression to the bar muscle-up',
        url: 'https://breakingmuscle.com/a-5-step-progression-to-the-bar-muscle-up/',
        source: 'Breaking Muscle',
      },
    ],
  },
  {
    slug: 'ring-muscle-up',
    name: 'Ring muscle-up',
    category: 'pulling',
    summary: 'A pull and turnover on the rings into a dip, finishing in support above the rings.',
    standard: '3 ring muscle-ups, unbroken.',
    steps: [
      {
        title: 'False grip hang',
        detail: 'Wrist over the ring so the heel of the hand is on top. This is what gets you through the transition.',
        target: '3 × 20 s',
      },
      { title: 'False grip ring rows', detail: 'Keep the false grip all the way to the chest.', target: '3 × 8' },
      {
        title: 'Ring support hold',
        detail: 'Locked arms above the rings, rings turned out slightly, body still.',
        target: '30 s',
      },
      { title: 'Strict ring dips', detail: 'Shoulders below elbows, lock out at the top.', target: '5 unbroken' },
      {
        title: 'Low ring transitions',
        detail: 'Rings at chest height, feet on the floor. Practise pulling to the chest and rolling over into the dip.',
        target: '3 × 5',
      },
      {
        title: 'Banded muscle-up',
        detail: 'Band across the rings or under the feet to take some weight through the transition.',
        target: '3 × 3',
      },
      {
        title: 'Kip swing on rings',
        detail: 'Hollow and arch with the rings, then a big hip drive and pull to the ribs.',
        target: '3 × 5',
      },
      { title: 'First ring muscle-up', detail: 'Kipping or strict, rings close, press out.', target: '1 rep' },
      { title: 'Linked ring muscle-ups', detail: 'Lower under control into the next swing.', target: '3 unbroken' },
    ],
    links: [
      {
        title: 'Ring training part 3: building toward the muscle-up',
        url: 'https://www.crossfit.com/essentials/crossfit-ring-training-part-3',
        source: CF,
      },
      {
        title: 'Muscle-up progression on low rings',
        url: 'https://www.crossfit.com/essentials/muscle-up-progression-on-low-rings',
        source: CF,
      },
      {
        title: 'Strict muscle-up foundations',
        url: 'https://www.crossfit.com/essentials/strict-muscle-up-foundations',
        source: CF,
      },
      {
        title: 'Ring muscle-up Rx plan',
        url: 'https://crossfit.com/essentials/crossfit-ring-muscle-up-rx-plan',
        source: CF,
      },
      { title: 'Developing a muscle-up', url: 'https://crossfit.com/pro-coach/developing-a-muscle-up', source: CF },
    ],
  },
  {
    slug: 'handstand-hold',
    name: 'Handstand hold',
    category: 'inverted',
    summary: 'A straight-line handstand, first against the wall, then on your own.',
    standard: '60 s chest-to-wall handstand and a 10 s freestanding hold.',
    steps: [
      { title: 'Plank and hollow hold', detail: 'Locked arms, ribs down, glutes on.', target: '60 s each' },
      {
        title: 'Pike hold on a box',
        detail: 'Feet on a box, hips over shoulders, arms by the ears.',
        target: '3 × 30 s',
      },
      {
        title: 'Wall walks',
        detail: 'From a push-up position with feet at the wall, walk the feet up and hands in until your chest is close to the wall.',
        target: '5 controlled reps',
      },
      {
        title: 'Chest-to-wall handstand',
        detail: 'Belly facing the wall, hands close to it, body in one line, push tall through the shoulders.',
        target: '60 s',
      },
      {
        title: 'Kick-up to the wall',
        detail: 'Back to the wall. Kick up with control and come down the same way.',
        target: '10 kicks, both legs',
      },
      {
        title: 'Toe pulls off the wall',
        detail: 'Chest to the wall, pull one toe off, then both, and balance with the fingers.',
        target: '5 × 5 s off the wall',
      },
      { title: 'Freestanding handstand', detail: 'Kick up in the open and hold.', target: '10 s' },
    ],
    links: [
      {
        title: 'Advancing bodyweight skills: proper handstand progressions',
        url: 'https://breakingmuscle.com/advancing-bodyweight-skills-proper-handstand-progressions/',
        source: 'Breaking Muscle',
      },
      {
        title: 'Breaking down the handstand push-up, part 1: the handstand',
        url: 'https://breakingmuscle.com/breaking-down-the-headstand-or-handstand-push-up-part-1-the-handstand/',
        source: 'Breaking Muscle',
      },
    ],
  },
  {
    slug: 'handstand-push-up',
    name: 'Handstand push-up',
    category: 'inverted',
    summary: 'Upside down against the wall, lower the head to the floor and press back to locked arms.',
    standard: '5 strict and 10 kipping handstand push-ups, unbroken.',
    steps: [
      {
        title: 'Strict press and push-ups',
        detail: 'Build pressing strength: strict press and full push-ups.',
        target: '20 push-ups unbroken',
      },
      {
        title: 'Pike push-ups',
        detail: 'Hips high, head goes forward of the hands to make a tripod.',
        target: '3 × 8',
      },
      {
        title: 'Box pike push-ups',
        detail: 'Feet on a box, hips over shoulders. Closest thing to a handstand push-up.',
        target: '3 × 6',
      },
      {
        title: 'Wall handstand hold',
        detail: 'Kick up and hold with locked arms against the wall.',
        target: '45 s',
      },
      {
        title: 'Negatives to an AbMat',
        detail: 'Lower slowly to the head on a pad or folded mat, then come down. Head and hands make a triangle.',
        target: '3 × 3 at 3 s each',
      },
      {
        title: 'Strict handstand push-up to a raised target',
        detail: 'Use stacked mats so the range is shorter, then take mats away.',
        target: '5 unbroken to one AbMat',
      },
      { title: 'Strict handstand push-up', detail: 'Head to the floor, press to lockout.', target: '5 unbroken' },
      {
        title: 'Kipping handstand push-up',
        detail: 'Head down, knees to chest, kick hard to the ceiling as you press.',
        target: '10 unbroken',
      },
    ],
    links: [
      {
        title: 'HSPU and you: master the movement',
        url: 'https://www.crossfit.com/essentials/hspu-and-you-master-the-movement',
        source: CF,
      },
      { title: 'Strict before kipping?', url: 'https://www.crossfit.com/pro-coach/strict-before-kipping', source: CF },
      {
        title: 'How to master kipping handstand push-ups',
        url: 'https://www.trainheroic.com/blog/kipping-handstand-push-up/',
        source: 'TrainHeroic',
      },
      {
        title: 'Breaking down the handstand push-up, part 2: the push',
        url: 'https://breakingmuscle.com/breaking-down-the-headstand-or-handstand-push-up-part-2-building-the-push/',
        source: 'Breaking Muscle',
      },
    ],
  },
  {
    slug: 'handstand-walk',
    name: 'Handstand walk',
    category: 'inverted',
    summary: 'Walking on your hands with control.',
    standard: '50 ft (15 m) unbroken handstand walk.',
    steps: [
      { title: 'Wall walks', detail: 'Chest to the wall, controlled up and down.', target: '5 unbroken' },
      {
        title: 'Shoulder taps on the wall',
        detail: 'Chest to the wall, shift weight onto one hand and tap the shoulder with the other.',
        target: '20 taps',
      },
      {
        title: 'Kick-up in the open and bail',
        detail: 'Learn to come down safely: turn out of it (cartwheel) or roll.',
        target: '10 safe bails',
      },
      {
        title: 'Weight shifts',
        detail: 'In a handstand, shift side to side from hand to hand without walking.',
        target: '10 shifts',
      },
      {
        title: 'First steps',
        detail: 'Let the body fall slightly forward and take small steps to catch it.',
        target: '5 hand steps',
      },
      { title: '5 m walk', detail: 'Small, quick steps, shoulders over the hands.', target: '5 m unbroken' },
      { title: '25 ft walk', detail: 'Hold a tight line and keep stepping.', target: '25 ft (7.5 m) unbroken' },
      { title: '50 ft walk', detail: 'The usual competition distance.', target: '50 ft (15 m) unbroken' },
    ],
    links: [
      {
        title: 'Mastering the handstand walk: drills, scaling and progressions',
        url: 'https://www.crossfit.com/essentials/crossfit-handstand-walking-rx-plan',
        source: CF,
      },
      {
        title: 'Handstand walk progression with Austin Malleolo',
        url: 'https://www.crossfit.com/essentials/handstand-walk-progression-with-austin-malleolo',
        source: CF,
      },
      { title: 'The handstand walk', url: 'https://crossfit.com/essentials/the-handstand-walk', source: CF },
      { title: 'Handstand walk guide', url: 'https://theprogrm.com/handstand-walk-guide', source: 'The PROGRM' },
      {
        title: 'How to Rx handstand walks: a 5-step progression',
        url: 'https://www.boxrox.com/how-to-rx-handstand-walks-the-5-step-progression-that-works/',
        source: 'BOXROX',
      },
    ],
  },
  {
    slug: 'l-sit',
    name: 'L-sit',
    category: 'core',
    summary: 'Supported on locked arms with the legs held straight out in front, parallel to the floor.',
    standard: '30 s L-sit on parallettes or the floor.',
    steps: [
      { title: 'Support hold', detail: 'Locked arms, shoulders pushed down away from the ears.', target: '30 s' },
      { title: 'Tuck hold', detail: 'Knees to chest, feet off the floor.', target: '3 × 20 s' },
      { title: 'One leg out', detail: 'One leg straight, the other tucked. Swap sides.', target: '3 × 10 s each side' },
      { title: 'L-sit', detail: 'Both legs straight and together, toes pointed.', target: '10 s' },
      { title: 'Long L-sit', detail: 'Build time in short sets.', target: '30 s unbroken' },
    ],
    links: [
      { title: 'L-sit progression', url: 'https://gmb.io/l-sit/', source: 'GMB Fitness' },
      { title: 'The L-sit at home', url: 'https://www.crossfit.com/at-home/static-holds-at-home', source: CF },
    ],
  },
];

/** Guides about learning gymnastics skills in general, shown in Settings → About. */
export const GENERAL_LINKS: CatalogLink[] = [
  {
    title: 'The complete CrossFit gymnastics series',
    url: 'https://www.crossfit.com/essentials/complete-crossfit-gymnastics-series',
    source: CF,
  },
  {
    title: 'The power of progressions, part 5: building progressions',
    url: 'https://crossfit.com/essentials/the-power-of-progressions-part-5-building-progressions',
    source: CF,
  },
];
