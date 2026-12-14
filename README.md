<h1 align="center">CrossFit Skills</h1>

<p align="center">
  <a href="https://github.com/warwickbuilds/crossfitskills/releases/latest"><img src="https://img.shields.io/github/v/release/warwickbuilds/crossfitskills?style=for-the-badge&label=Latest&logo=github" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/warwickbuilds/crossfitskills?style=for-the-badge&label=License" alt="MIT License" /></a>
</p>

<p align="center">
  <a href="https://github.com/warwickbuilds/crossfitskills/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/warwickbuilds/crossfitskills/ci.yml?branch=main&style=flat-square&label=CI&logo=githubactions&logoColor=white" alt="CI status" /></a>
  <a href="https://github.com/warwickbuilds/crossfitskills/actions/workflows/android-release.yml"><img src="https://img.shields.io/github/actions/workflow/status/warwickbuilds/crossfitskills/android-release.yml?style=flat-square&label=APK%20build&logo=android&logoColor=white" alt="APK build status" /></a>
  <img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?style=flat-square&logo=android&logoColor=white" alt="Android 8.0 and newer" />
  <img src="https://img.shields.io/badge/Expo-SDK%2058-000020?style=flat-square&logo=expo&logoColor=white" alt="Expo SDK 58" />
  <img src="https://img.shields.io/badge/React%20Native-0.88-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React Native 0.88" />
  <img src="https://img.shields.io/badge/SQLite-on%20device-003B57?style=flat-square&logo=sqlite&logoColor=white" alt="SQLite on the device" />
  <img src="https://img.shields.io/badge/privacy-no%20account%20%C2%B7%20no%20cloud-555?style=flat-square" alt="No account, no cloud" />
</p>

<p align="center">
  <a href="https://github.com/warwickbuilds/crossfitskills/releases/latest"><b>Download the latest APK</b></a> ·
  <a href="#install">Install guide</a> ·
  <a href="#what-it-does">Features</a> ·
  <a href="#your-data-and-privacy">Privacy</a> ·
  <a href="#for-developers">For developers</a>
</p>

A simple, private Android app for learning CrossFit gymnastics skills **one at a time**. Pick one skill to focus on, work through its progression steps, film your progress as you go, compare where you started with where you are now, and tick it off when you've got it. Everything else waits in Up next. No account, no ads, no cloud: everything stays on your phone. Free and open source under the [MIT License](LICENSE).

## Contents

- [Highlights](#highlights)
- [Screenshots](#screenshots)
- [What it does](#what-it-does)
- [The skills](#the-skills)
- [Install](#install)
- [Your data and privacy](#your-data-and-privacy)
- [For developers](#for-developers): [plan](#plan), [tech stack](#tech-stack), [status](#status), [features in detail](#features), [changelog](#versions-and-changelog), [architecture](#architecture), [services](#services), [releases](#releases), [running it](#running-it), [maintenance](#maintenance), [future enhancements](#future-enhancements)

## Highlights

| | |
| --- | --- |
| 🎯 **One skill at a time** | One skill in focus. The rest sit in Up next until you're ready. |
| 🪜 **Step by step** | Every skill is broken into progression steps, easiest first, each with a "move on when" target. |
| 🧍 **See how it's done** | Every built-in step has a moving stick-figure picture of the drill with a cue for each position, drawn on the phone so it works offline, plus a one-tap video search. |
| 🎥 **Film your progress** | Record a set (or pick a video you already have) and tag the step it shows. |
| 🧭 **Coaching built in** | Each skill knows what it builds on and what comes next, the faults to watch for on video, and a quick test to find your starting step. |
| ↔️ **See how far you've come** | Your first and latest videos side by side, played together, at half or quarter speed. |
| 📚 **Guides built in** | Each skill links to coaching guides from CrossFit and other well-known coaches. |
| 🔒 **Private by design** | No account, no tracking, no cloud. Videos stay on your phone. Backups are a file you keep. |

## Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/focus.png" width="190" alt="Focus screen: pistol squat in focus, 3 of 8 steps done, the current step with its target, and progress videos" /><br /><sub><b>Focus</b>: the skill you're on</sub></td>
    <td align="center"><img src="docs/screenshots/skills.png" width="190" alt="Skills list with the skill in focus, Up next and Mastered" /><br /><sub><b>Skills</b>: focus, up next, mastered</sub></td>
    <td align="center"><img src="docs/screenshots/skill.png" width="190" alt="Pistol squat page with the step checklist" /><br /><sub><b>Skill</b>: steps, guides, videos</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/videos.png" width="190" alt="Videos tab, a timeline of progress videos by month" /><br /><sub><b>Videos</b>: your timeline</sub></td>
    <td align="center"><img src="docs/screenshots/focus-dark.png" width="190" alt="Focus screen in dark mode" /><br /><sub><b>Dark mode</b></sub></td>
    <td></td>
  </tr>
</table>

Step pictures (drawn on the phone, shown here from the same drawing code):

<img src="docs/screenshots/step-pictures.gif" width="480" alt="Six step pictures: kipping pull-up, box squat, kick-up to the wall, ring muscle-up, wall walks and double-unders, each with its cue" />

Screenshots are from the web preview with sample data, so the video tiles show placeholders instead of real thumbnails.

## What it does

- **Focus.** One skill is in focus at a time. The Focus tab shows how many of its steps are done, the step you're working on now with its target ("Move on at: 3 × 3 each leg") and how to do it, a Record progress button, your latest videos, and how many days you've been on it. Tap **Step done** to move to the next one.
- **Skills.** Every skill in three lists: In focus, Up next and Mastered. Open one to see what it is, what "mastered" means, its steps and guides, and its videos. Focus on it, move it to the top of Up next, mark it mastered, or put it back.
- **Steps.** A checklist for each skill. The first unticked step is "Now". Tap the number to tick a step off, tap the step to see how to do it, long-press to delete it, and add your own steps.
- **Step pictures.** An open step shows a moving stick figure doing the drill (a pull-up on the bar, a kick-up to the wall, a pistol to a box), looping through its key positions with a short cue for each, like "Hollow: push the bar away". Tap the picture to pause, tap a dot to jump to a position. All 91 built-in steps have one, and your own steps get one too when the title matches a built-in drill ("Dead hang", "Wall walks"). With the phone's reduce motion setting on, the picture stays still and the dots step through it. Below it, **Find videos of this step** opens a YouTube search for real demos.
- **Progress videos.** Film a set with the phone's camera (up to 2 minutes) or pick a video you've already filmed. Say which step it shows and add a note. Videos are copied into the app, with a thumbnail, and stay on the phone.
- **Compare.** Your first and latest videos of a skill side by side, played together, at normal, half or quarter speed, so you can see form changes. Pick any two videos. Built-in skills list the common faults to watch for under the videos.
- **Starting test.** Go through a skill's steps from the easiest and say whether you can hit each target today. The first "Not yet" becomes the step you work on, and the ones before it are ticked off.
- **Prerequisites and what's next.** Each built-in skill knows what it builds on (kipping pull-ups build on strict pull-ups, for example). Focusing on a skill before its prerequisites are mastered gives a gentle warning, and mastering one suggests the skill it leads to.
- **Retest.** Two weeks after your last progress video of the skill in focus, the Focus tab asks you to film the step you're on again and compare.
- **Videos timeline.** Every video, newest first, grouped by month.
- **Mastered.** When every step is done and you can hit the standard, tick the skill off. It moves to Mastered with its steps and videos kept, and the Focus tab asks you to pick the next one.
- **Guides.** Each built-in skill links to coaching guides, opened in an in-app browser tab. Add your own links (YouTube, a coach's article) to any skill.
- **Your own skills.** Add any skill with its steps, one per line.
- **Backup and restore.** Save everything (skills, steps, notes, videos and settings) to one file on Google Drive, by email or in a folder on the phone, and restore it on a new phone. The Focus tab reminds you every two weeks.
- **Updates.** The app tells you when a new version is out on GitHub.
- **Light and dark.** Follows your phone, or pick Light, Stone, Dark or OLED.

## The skills

Fourteen skills come built in, each with 4 to 9 steps and links to the guides they're based on. You can change any of them, and add your own.

| Skill | Mastered when | Steps | Main guides |
| --- | --- | --- | --- |
| Pistol squat | 5 each leg unbroken | 8 | [CrossFit: scaling the pistol](https://www.crossfit.com/essentials/scaling-the-pistol), [GMB](https://gmb.io/pistol/) |
| Strict pull-up | 5 unbroken | 7 | [Garage Gym Reviews](https://www.garagegymreviews.com/pull-up-progression), [USMC guide](https://www.marines.mil/Portals/1/Docs/PullupTrainingGuide.pdf) |
| Kipping pull-up | 15 unbroken | 6 | [CrossFit: the kipping pull-up](https://www.crossfit.com/essentials/the-kipping-pull-up) |
| Chest-to-bar pull-up | 10 unbroken | 4 | [CrossFit: kipping chest-to-bar](https://www.crossfit.com/essentials/the-kipping-chest-to-bar-pull-up) |
| Toes-to-bar | 15 unbroken | 6 | [CrossFit: teaching toes-to-bar](https://www.crossfit.com/pro-coach/ask-a-coach-how-to-teach-coach-toes-to-bar) |
| Double-unders | 50 unbroken | 7 | [CrossFit: singles to doubles](https://www.crossfit.com/essentials/from-single-unders-to-double-unders) |
| Rope climb | 3 climbs to 15 ft | 5 | [CrossFit: the rope climb](https://www.crossfit.com/essentials/the-rope-climb-basket) |
| Legless rope climb | 1 climb to 15 ft | 4 | [CrossFit: the legless rope climb](https://www.crossfit.com/essentials/the-legless-rope-climb) |
| Bar muscle-up | 5 unbroken | 7 | [CrossFit: bar muscle-up](https://www.crossfit.com/essentials/crossfit-bar-muscle-up-rx), [StrengthLog](https://www.strengthlog.com/bar-muscle-up/) |
| Ring muscle-up | 3 unbroken | 9 | [CrossFit: ring training part 3](https://www.crossfit.com/essentials/crossfit-ring-training-part-3), [low rings](https://www.crossfit.com/essentials/muscle-up-progression-on-low-rings) |
| Handstand hold | 60 s on the wall, 10 s freestanding | 7 | [Breaking Muscle](https://breakingmuscle.com/advancing-bodyweight-skills-proper-handstand-progressions/) |
| Handstand push-up | 5 strict, 10 kipping | 8 | [CrossFit: HSPU and you](https://www.crossfit.com/essentials/hspu-and-you-master-the-movement) |
| Handstand walk | 50 ft unbroken | 8 | [CrossFit: handstand walk plan](https://www.crossfit.com/essentials/crossfit-handstand-walking-rx-plan), [Austin Malleolo](https://www.crossfit.com/essentials/handstand-walk-progression-with-austin-malleolo) |
| L-sit | 30 s | 5 | [GMB](https://gmb.io/l-sit/) |

Each built-in skill also has a short **Watch for** list (common faults and their fixes) and what it **builds on**: kipping pull-up on strict pull-up, chest-to-bar on kipping, bar muscle-up on chest-to-bar, ring muscle-up on strict pull-up, legless rope climb on rope climb and strict pull-up, and handstand push-up and handstand walk on the handstand hold. These were checked against the progression notes in the MIT-licensed [crossfit-claude-skills](https://github.com/SkillMedev/crossfit-claude-skills) coaching pack and are written in our own words.

The steps follow the pattern the guides share: build the positions and strength first, then an assisted or partial version, then singles, then unbroken reps. They're a guide, not a programme or medical advice. Scale with a coach if anything hurts.

## Install

1. On the phone, open the [latest release](https://github.com/warwickbuilds/crossfitskills/releases/latest) and download `crossfitskills-<version>-arm64.apk`. It fits almost every phone from the last several years. If Android says it can't install it (older 32-bit phones), download `crossfitskills-<version>-universal.apk` instead.
2. Open the downloaded file. Android asks whether your browser (or Files app) may install unknown apps. Tap **Settings**, turn on **Allow from this source**, then go back and tap **Install**.
3. **Play Protect** may say the app is unrecognised because it isn't from the Play Store. Tap **More details → Install anyway**.
4. Open the app, pick a skill and tap **Focus on this**.

**Updating**: when Focus shows "Version x is available", tap **Download** and open the file. It installs over the old version and keeps your data. Every release is signed with the same key. If Android ever says the app "conflicts with an existing package", don't uninstall to get around it, because that deletes your data.

## Your data and privacy

- Everything is stored on your phone. There is no account and nothing is uploaded.
- **Uninstalling the app, or clearing its storage in Android settings, deletes all your skills and videos.** Installing a new version over the top keeps them. Make a backup in **Settings → Your data** and keep it off the phone.
- A backup file holds all your data and videos, unencrypted, so keep it somewhere private. The app only writes it where you choose.
- The camera and microphone are only used while you film a progress video in the phone's camera app. Picking a video uses Android's photo picker, which only gives the app the one video you choose.
- The app makes one network call of its own: a daily check with GitHub for a newer version. Guide links open in an in-app browser tab only when you tap them.

---

# For developers

Everything below is about how the app is built, released and maintained. It's built the same way as [Calories and Steps](https://github.com/warwickbuilds/calories-and-steps): same stack, design system, offline-first storage, backup format and signed-APK release pipeline.

## Plan

Rick's brief (2026-11-30): list CrossFit skills (pistols, bar and ring muscle-ups, handstand push-ups, handstand walks and so on); pick one to focus on with the rest as future tasks; break the focus skill into progression steps from the best coaching sources, with links to guides; film progress videos along the way and review them over time; tick a skill off and choose the next. Android, same layout and offline security as his other apps.

| Phase | Scope | State |
| --- | --- | --- |
| 1. Foundation | Expo app, SQLite schema, built-in skill library, one-focus rule, Focus / Skills / Videos tabs, settings and themes, CI, signed APK release workflow | Done (PR #1) |
| 2. Progress videos | Record or pick a video, tag the step, note, thumbnails, video detail, side-by-side compare at slow speeds, Videos timeline | Done (PR #1) |
| 3. Your own content | Add skills, steps and guide links; backup and restore with videos | Done (PR #1) |
| 4. On the phone | First signed release, check recording, playback and backup on a real phone, tune video size | Next |
| 4a. Coaching | Prerequisites with a next-skill suggestion, Watch for faults on the skill page and compare, starting test, two-weekly retest prompt | Done (PR #3) |
| 4b. Step pictures | A moving stick-figure picture with cues for every built-in step, drawn on the phone; Find videos of this step | Done (PR #4) |
| 5. Later | See [Future enhancements](#future-enhancements) | Planned |

Design choices:

- **One focus at a time** is enforced in the database layer (`setFocus` moves the old focus back to the top of Up next in the same transaction), so the rule can't drift.
- **Recording uses the phone's own camera app** through expo-image-picker rather than a custom camera screen. It's more reliable across phones, handles audio, orientation and stabilisation, and keeps permissions to the moment of use.
- **Steps are data, not code.** The library in `src/lib/catalog.ts` seeds the database once; after that the user owns their copy. New skills added to the library in later versions are added on start-up by slug, without touching what the user changed.
- **Videos are files, rows are pointers.** Videos live in the app's own document folder (private to the app, removed on uninstall) with relative paths in SQLite, the same pattern as Calories and Steps' photos, so backups and restores stay portable.

## Tech stack

| Layer | What's used |
| --- | --- |
| App | Expo SDK 58 (development build, not Expo Go), React Native 0.88, React 19, TypeScript, Expo Router |
| Data | SQLite on the phone through expo-sqlite and Drizzle ORM, with migrations bundled into the app |
| UI | The "Rings" design tokens from Calories and Steps, Space Grotesk and Inter fonts, lucide icons, Reanimated gauge |
| Video | expo-image-picker (record with the camera app or pick from the gallery), expo-video (playback and compare), expo-video-thumbnails |
| Phone features | expo-file-system (video storage, backup), expo-sharing (backup share sheet), expo-web-browser (guides) |
| Quality | Jest (jest-expo), TypeScript, ESLint, and a CI workflow on every pull request |
| Releases | GitHub Actions builds and signs the APKs with Gradle and publishes them to GitHub Releases |

## Status

Version 0.1.0 is released as signed APKs on [GitHub Releases](https://github.com/warwickbuilds/crossfitskills/releases/tag/v0.1.0). Version 0.2.0 adds the coaching features (prerequisites and next skill, Watch for faults, starting test, retest prompt). Version 0.3.0 adds moving step pictures and a video search for every step, and is ready to release once its PR is merged. Built and checked with the unit tests, typecheck, lint, an Android bundle and a web preview of the screens with sample data. Not yet checked on a real phone: recording, playback, thumbnails and backup with real videos. That's phase 4.

## Features

### Focus tab (`src/app/(tabs)/index.tsx`)
- With a skill in focus: the step gauge (indigo), category, the "Mastered when" standard, "Now working on" with the step's target, how-to and how often to practise (2 to 4 short sessions a week), **Record progress**, **Step done, show the next**, a link to the starting test while no step is done, a strip of the latest 8 videos, **Compare first and latest** (2 or more videos), and links to the full skill page and **Mark as mastered**.
- **Time to retest** in the videos card when the last video of the focus skill (or the focus start, if there's no video since) is 14 days old or more (`RETEST_DAYS`), with **Record a retest**.
- When every step is done: a card to film one more set and **Mark as mastered**. Mastering asks first, then suggests the skill it leads to (with **Focus on …**), or opens Skills to pick the next when there's none.
- With nothing in focus: a short explainer and the first four Up next skills, each with a **Focus** button (which warns about unmet prerequisites).
- The update banner and the two-weekly backup reminder sit at the top.

### Skills tab and skill page
- Skills tab: In focus, Up next (in order) and Mastered (newest first, gold medal). Each row shows the category, steps done, videos and a progress bar. **+** adds your own skill.
- Skill page: status badges, summary, standard, the actions for its status (Focus on this, which warns when a prerequisite isn't mastered yet and asks before switching away from another focus; Move to the top of Up next; Record; Mark as mastered; Stop focusing; Work on it again), a **Progression** card (what it builds on and what it leads to, each opening that skill), the step checklist (an open step shows its moving picture and **Find videos of this step**) with an add-step box and **Find your starting step** (or **Retake the starting test**), **Watch for** (built-in skills), guides with an add-link form (http and https only), and the skill's videos with Compare.
- Your own skills can be deleted (with their videos). Built-in ones can't, because the library would add them back on the next start; move them down Up next instead.

### Recording and videos
- **Record progress** asks: Record now (camera app, up to 120 s at 720p) or Choose a video (Android photo picker).
- The save screen plays the clip on a loop, muted, and asks which step it shows (the current one is picked) and for an optional note. Discard saves nothing.
- Video page: player with controls and full screen, date, step, length, an editable note, Compare, and Delete.
- Compare: two players side by side, Play / Pause both, Restart both, Normal / Half / Quarter speed, the skill's **Watch for** faults, and strips to pick the Before and After videos.
- Starting test (`src/app/start-test.tsx`): one step at a time with its target and how-to; **I can do this**, **Not yet, start here** and **Back a step**. `setStartingStep` ticks every earlier step (keeping existing dates) and clears the rest in one transaction.

### Settings
- Appearance (System, Light, Stone, Dark, OLED), Your data (stored on this phone only, backup and restore), About (version, check for updates, where the steps come from, general guides).

### Backup and restore
- A zip with `manifest.json`, `data.json` (every table) and `videos/` (videos and thumbnails, streamed in 1 MB chunks so long clips never load whole into memory). Restore checks the file first, says what's in it, asks before replacing, then swaps the videos folder into place only after the database transaction succeeds. Only plain `videos/*.mp4|mov|jpg` names are restored.

## Versions and changelog

App version: **0.3.0** (in `app.json` and `package.json`). Android's `versionCode` is worked out from it in `app.config.js` (major × 10,000 + minor × 100 + patch). Releases are tagged `v<version>`.

| Date | Change | PR |
| --- | --- | --- |
| 2026-12-14 | Step pictures: a moving stick figure with cues for every built-in step (drawn on the phone, offline), matched to your own steps by title, and **Find videos of this step** (YouTube search) (0.3.0) | #4 |
| 2026-12-07 | Coaching: prerequisites with a next-skill suggestion when you master a skill, Watch for faults on the skill page and compare screen, starting test, two-weekly retest prompt, practice frequency note (0.2.0) | #3 |
| 2026-12-07 | First release (v0.1.0) published; release certificate SHA-256 added to `SECURITY.md` (no app change) | #2 |
| 2026-12-05 | README: first release, step by step (no app change) | #1 |
| 2026-11-30 | First version: skill library with progression steps and guides, one focus at a time, Focus / Skills / Videos tabs, progress videos with compare, your own skills, steps and links, backup and restore, themes, update check, CI and signed APK release workflow (0.1.0) | #1 |

### Main dependency versions

| Package | Version |
| --- | --- |
| Expo SDK | 58 (`expo ~58.0.26`) |
| React Native | 0.88.1 |
| React | 19.3.0 |
| Expo Router | ~58.0.32 |
| expo-sqlite | ~58.0.18 |
| Drizzle ORM / drizzle-kit | ^0.45.4 / ^0.31.11 |
| expo-video (playback, compare) | ~58.0.14 |
| expo-video-thumbnails | ~58.0.3 |
| expo-image-picker (record and pick videos; its config plugin sets the camera, microphone and photos wording) | ~58.0.10 |
| expo-file-system / expo-sharing / fflate (videos, backup) | ~58.0.14 / ~58.0.23 / ^0.8.3 |
| expo-web-browser (guides) | ~58.1.0 |
| expo-image (thumbnails) | ~58.0.18 |
| Reanimated (also its reduce motion hook for the step pictures) | 4.7.1 |
| react-native-svg (step pictures) | ^15.16.0 |
| expo-build-properties (minSdkVersion 26, compressed native libraries) | ~58.0.12 |
| Android minimum / target / compile SDK | 26 / 36 / 37 (target and compile are Expo SDK 58's defaults) |
| Release build tools (CI) | Node 22, JDK 17 (Temurin), Gradle from the Expo template |
| TypeScript | ~6.0.3 |
| Jest (jest-expo preset) | ^30.5.2 |

## Architecture

```
Screens (src/app, Expo Router)
   │  read through live hooks (src/hooks/data.ts → Drizzle useLiveQuery)
   │  write through small functions (src/db/skills.ts, videos.ts)
   ▼
SQLite on the phone (expo-sqlite + Drizzle, schema in src/db/schema.ts)
   +  video and thumbnail files in the app's document folder under videos/ (paths stored in the DB)

The skill library (src/lib/catalog.ts) and pure helpers (src/lib) are tested on their own.
```

- **Routes**: tabs Focus (`(tabs)/index.tsx`), Skills, Videos; stack screens `settings`, `skills/[id]`, `skills/new` (modal), `video-new` (modal), `videos/[id]`, `compare`, `start-test`. There's no onboarding: the first start seeds the library and opens Focus with suggestions.
- **Data**: one SQLite file (`crossfitskills.db`), 5 tables: `settings` (one row: theme, created date), `skill` (slug for built-ins, name, category, summary, standard, status `next | focus | mastered`, Up next position, focused and mastered dates), `skill_step` (position, title, detail, target, done date), `skill_link` (title, url, source), `progress_video` (skill, optional step, relative path, thumbnail path, length, note, recorded date). Deleting a skill cascades to its steps, links and videos; deleting a step leaves its videos with no step. A unique index on `skill.slug` stops the library being seeded twice.
- **Migrations** in `drizzle/` are bundled into the app (babel inline-import plus a metro `sql` extension) and run at start-up by `useMigrations` in `src/app/_layout.tsx`, followed by `seedCatalog` (`src/db/seed.ts`). `src/db/__tests__/migrations.test.ts` runs every migration against an in-memory SQLite database with foreign keys on, checks `BACKUP_TABLES` matches the schema, and checks the cascades.
- **One focus**: `setFocus` in `src/db/skills.ts` demotes any other focus skill in the same transaction.
- **Coaching notes** (`src/lib/coaching.ts`): per built-in slug, `buildsOn` (prerequisite slugs) and `watchFor` (fault and fix), plus `PRACTICE_NOTE` and `RETEST_DAYS`. Kept in code by slug rather than in the database, so changes reach every install with no migration and the user's own skills simply have none. Helpers in `src/lib/skills.ts`: `unmetPrereqs`, `nextAfter`, `leadsTo`, `retestDue`; tested in `src/lib/__tests__/coaching.test.ts` (every built-in skill has notes, prerequisites exist and never loop). `src/hooks/skillActions.ts` wraps focus and master with the prerequisite warning and next-skill suggestion for the Focus tab and the skill page. Components: `WatchFor`, `SkillPath`.
- **Step pictures** (`src/lib/figure.ts`, `src/lib/demos.ts`, `src/lib/drawing.ts`, `src/components/StepDemo.tsx`): no image or video files. A pose is a set of joint angles (torso, head, each arm and leg) with one joint pinned to a spot, like a hand on the bar, so poses blend smoothly and limbs keep their length; `reach` works out arm or leg angles to put a hand or foot on a point. `demos.ts` holds 74 drills (keyframes with a cue, hold and move times, props such as bar, rings, box, wall, rope, band, jump rope and parallettes) and maps each built-in step to one by skill slug and step title, with a title-only fallback for the user's own steps (titles that mean different drills in different skills, like "Big sets", only match within their skill). `momentAt` turns elapsed time into a frame and blend; `drawScene` turns a pose into lines, circles and paths, used by `StepDemo` with react-native-svg (about 30 frames a second, only while a step is open). Ink for the near limbs, muted for the far limbs and kit; no accent colours. Tests in `src/lib/__tests__/demos.test.ts`: every built-in step has a picture, the figure stays in frame in every position and halfway between, limbs keep their length, pinned joints stay put, and playback timing.
- **Videos** (`src/lib/capture.ts`, `src/db/videos.ts`): `captureVideo` asks for the camera permission when recording, opens the camera app or the photo picker for videos only, and returns the temporary file. `saveVideo` copies it to `videos/progress_<skill>_<timestamp>.mp4`, makes `…_thumb.jpg` half a second in, then inserts the row (and deletes the files again if the insert fails). `deleteVideo` deletes the row first, then the files.
- **Pure helpers** (`src/lib/skills.ts`): step progress and the next step, which library skills to seed, durations, focus day count, "3 weeks ago", compare pair and gap, grouping by month, web-link check, safe file names, parsing a typed step list. Tests in `src/lib/__tests__/skills.test.ts`, which also checks every library skill has unique slugs, steps and https links.
- **Design system**: tokens in `src/theme` carried over from Calories and Steps with its four palettes. The domain accents are new: `focus` (indigo, only the skill in focus), `mastered` (gold, only mastered skills) and `record` (red, only the record button). Primary buttons stay monochrome ink. `src/theme/__tests__/colors.test.ts` checks the accents stay distinct from each other and the chrome in every theme. `Button` shows an icon and a label together when given both.
- **Release build** (`app.config.js`, `plugins/`): the same `versionCode`, `withReleaseSigning` and `withAbiSplits` plugins as Calories and Steps, so one release build makes a signed arm64 APK and a universal APK.
- **Update check** (`src/lib/updates.ts`, `src/lib/version.ts`, `src/components/UpdateBanner.tsx`): unchanged from Calories and Steps, pointed at `extra.releasesRepo` = `warwickbuilds/crossfitskills`.

### Folder layout

```
src/app/          Screens (Expo Router). (tabs)/ holds Focus (index.tsx), Skills and Videos.
src/components/   UI kit (ui/), step list, step picture, guide list, skill row, Watch for, progression, video thumbnail, record button, backup and update cards
src/db/           SQLite schema, client, seed, skill and video writes, backup
src/hooks/        Live data hooks, focus and master actions
src/lib/          Skill library (catalog.ts), coaching notes (coaching.ts), step pictures (figure.ts, demos.ts, drawing.ts), pure helpers, video capture, backup format, update check; tests in __tests__/
src/theme/        Design tokens (colors.ts, tokens.ts) and the theme provider
drizzle/          Generated migrations, bundled into the app
plugins/          Expo config plugins for the Android release build
docs/screenshots/ README screenshots
.github/          CI and release workflows, issue forms and the pull request template
```

## Services

| Service | Used for | State |
| --- | --- | --- |
| GitHub | Code, pull requests, issues and private security reports | In use |
| GitHub Actions (CI) | Tests, typecheck, lint and Android bundle on every pull request and push to main (`ci.yml`) | In use |
| GitHub Actions (release) | Builds, signs and publishes the arm64 and universal APKs on every `v*` tag (`android-release.yml`). Holds the release key as secrets | Ready, needs the key secrets (see [Releases](#releases)) |
| GitHub Releases | Hosts the APKs. The app reads `api.github.com/repos/warwickbuilds/crossfitskills/releases/latest` once a day to offer updates. Needs a public repo | Ready, after the first release |
| Coaching websites | Guide links open in an in-app browser tab when tapped. The app never fetches them itself | In use |
| YouTube search | **Find videos of this step** opens `youtube.com/results?search_query=<skill> <step> crossfit` in the in-app browser tab, only when tapped. No key, nothing fetched by the app. The step pictures themselves are drawn on the phone and need no network | In use |
| shields.io | README badges only | README only |

Permissions: camera, microphone and photo/video picking, all through expo-image-picker and only when you record or choose a video, plus internet for the update check. No location, contacts or background permissions.

## Releases

Same pipeline as Calories and Steps: APKs are built and signed by GitHub Actions (`.github/workflows/android-release.yml`) with a local Gradle build (`expo prebuild`, then `gradlew assembleRelease`), not EAS. Each release has `crossfitskills-<version>-arm64.apk` and `crossfitskills-<version>-universal.apk`, with the same version code and signature.

### First release, step by step

Do these in order. Steps 1 to 4 are once only; after that every release is just steps 5 to 7.

1. **Merge the first pull request.** The app, the release workflow and this README only reach `main` when PR #1 is merged (open it, **Ready for review**, then **Merge**). Until then `main` has a one-line README and nothing to build.
2. **Make the release key** on your PC and back it up (details in [One-time setup](#one-time-setup-the-release-key) below). Use a new key for this app, alias `crossfitskills`.
3. **Add the five secrets** in the repo's **Settings → Secrets and variables → Actions**: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`, `ANDROID_CERT_SHA256`.
4. **Keep the repo public**, so the download links and the in-app update check work without signing in.
5. **Check the version.** `app.json` and `package.json` both say `0.1.0` for the first release, so nothing to change. For later releases, bump both in a PR and add a changelog row first.
6. **Publish the release on GitHub.** Open **Releases → Draft a new release**, under **Choose a tag** type `v0.1.0` and pick **Create new tag on publish**, target `main`, title `CrossFit Skills 0.1.0`, then **Publish release**. The tag must match the version exactly, with a `v` in front.
7. **Wait for the build** (about 15 to 25 minutes, on the **Actions** tab under **Android release**). It runs the tests, builds and signs both APKs, checks the signature and attaches `crossfitskills-0.1.0-arm64.apk` and `crossfitskills-0.1.0-universal.apk` to the release.
8. **Install it on your phone**: open the release on the phone, download the arm64 APK and follow [Install](#install). Then copy the certificate SHA-256 from the release notes into `SECURITY.md` in the next PR.

If the build fails with "The ANDROID_KEYSTORE_BASE64 secret is missing", step 3 isn't done. If it says the tag doesn't match `app.json`, delete the release and tag and publish again with the right version. Any test APK installed from a PR build was signed with a debug key, so uninstall it before installing the release.

### One-time setup: the release key

Android only installs an update if it's signed with the same key as the installed app. **If the key is lost, no update can install over the existing app again.** Use a new key for this app (one key per app keeps them independent), keep two backups, and never commit it.

1. Make the key. On Windows (PowerShell), with Android Studio's keytool:

   ```powershell
   & "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -genkeypair -v -storetype PKCS12 -keystore crossfitskills-release.jks -alias crossfitskills -keyalg RSA -keysize 4096 -validity 36500 -dname "CN=CrossFit Skills"
   ```

   On macOS or Linux: `keytool -genkeypair -v -storetype PKCS12 -keystore crossfitskills-release.jks -alias crossfitskills -keyalg RSA -keysize 4096 -validity 36500 -dname "CN=CrossFit Skills"`
2. Back up the `.jks` file and its password in your password manager and somewhere offline. Don't put it in the repo folder.
3. Encode it: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("crossfitskills-release.jks")) | Set-Content keystore.txt` (PowerShell) or `base64 -i crossfitskills-release.jks | tr -d '\n' > keystore.txt`.
4. Get the fingerprint: `keytool -list -v -keystore crossfitskills-release.jks -alias crossfitskills`, and copy the `SHA256:` line.
5. In GitHub: **Settings → Secrets and variables → Actions → New repository secret**, add `ANDROID_KEYSTORE_BASE64` (contents of `keystore.txt`), `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (`crossfitskills`), `ANDROID_KEY_PASSWORD`, and `ANDROID_CERT_SHA256` (the fingerprint; the build then refuses any other key).
6. Delete `keystore.txt`.
7. Keep the repo public (it is) so the APK links and the in-app update check work without signing in.

### Making a release

1. In a PR, bump `version` in `app.json` and `package.json` and add a changelog row.
2. After it merges, on GitHub open **Releases → Draft a new release**, type `v<version>` as a new tag on `main`, and publish (as in step 6 above). Pushing a tag works too.
3. The workflow checks the tag matches `app.json`, runs the tests, builds and signs both APKs, checks their signatures and attaches them to the release. About 15 to 25 minutes.

Pull requests that change the build set-up (`app.json`, `app.config.js`, `plugins/`, dependencies or the workflow) also build both APKs without releasing them, signed with the debug key if the secrets aren't set, and keep them as a build artifact for 7 days. **Run workflow** on the Actions tab does the same for any branch. That's the quickest way to try a build on a phone before the key exists.

## Running it

```bash
npm install
npx eas-cli@latest login
npx eas-cli@latest build --profile development --platform android
npx expo start --dev-client
```

Install the development build from the link EAS gives you, then open it while `expo start` is running. Expo Go won't work because of the video modules.

| Command | What it does |
| --- | --- |
| `npm test` | Unit tests: skill helpers and the library, step pictures, backup format, version and update picking, dates, colours, config plugins, and the SQLite migrations |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run db:generate` | Generate a migration after changing `src/db/schema.ts` |
| `npx expo export -p android` | Bundles the app, a quick check that everything resolves |

## Maintenance

- **Before every PR**: run `npm test`, `npm run typecheck`, `npm run lint` and `npx expo export -p android`, and update this README (see `CLAUDE.md`). CI runs the same four checks.
- **Coaching notes** (`src/lib/coaching.ts`): every library skill needs an entry with at least two Watch for faults; the test fails otherwise. `buildsOn` must name existing slugs and must not loop. Unlike steps, edits here reach existing installs straight away.
- **Adding or changing a library skill** (`src/lib/catalog.ts`): give it a new, never-reused `slug`; it reaches existing installs on their next start. Changing an existing skill's steps only affects new installs, because the user owns their copy. Every step needs a picture in `STEP_DEMOS` (`src/lib/demos.ts`) under the same slug and exact title; the test fails otherwise. Renaming a step title in the catalogue needs the same rename there, and old installs keep the old title, so leave the old title mapped too. Every guide link must be a real page you've opened. The catalogue test checks slugs, step counts and https links.
- **Step pictures** (`src/lib/demos.ts`): angles are in degrees, 0 up, 90 the way the figure faces, 180 down. Pin the joint that doesn't move (hand on the bar, foot on the floor) so blends look right; `move: 0` cuts straight to the next position when the in-between would look wrong (rolling from hollow to arch). To check drawings, render every frame to an SVG contact sheet with `drawScene` and look at it before committing; the in-frame test catches figures that leave the picture but not ones that look wrong.
- **Database changes**: edit `src/db/schema.ts`, run `npm run db:generate`, check the SQL in `drizzle/`, and never edit a migration that has shipped. A new table must go into `BACKUP_TABLES` (`src/lib/backup.ts`, insert order) and `TABLES` (`src/db/backup.ts`); the migrations test fails if it's missing.
- **Adding a package**: `npx expo install <package>` so it matches the SDK, then add its config plugin to `app.json` if it has one and make a new development build.
- **Upgrading the Expo SDK**: `npx expo install expo@^<new>`, then `npx expo install --fix`, run all the checks and make new development builds. Change the SDK and React Native badges at the top. expo-video-thumbnails may be folded into expo-video in a later SDK; if so, switch `saveVideo` to expo-video's thumbnail API.
- **Video size**: `captureVideo` asks for 720p and 120 s at most (`MAX_VIDEO_SECONDS`). Android camera apps don't all honour the quality setting, so check file sizes on a real phone, and keep backups in mind: every video goes into the backup zip.
- **Release key**: lives only in GitHub secrets and Rick's backups. Its SHA-256 is in `SECURITY.md`; every release must match it, or phones refuse the update. `ANDROID_KEY_ALIAS` must be the alias actually inside the uploaded keystore (check with `keytool -list -keystore crossfitskills-release.jks`), or signing fails at the end of the build.
- **Screenshots** (`docs/screenshots`): taken from the web build at 390×844, 2× scale, with Playwright, the same way as Calories and Steps: a temporary entry file opens the database with `openDatabaseAsync`, runs the migrations, seeds sample data and then loads `expo-router/entry`; the page needs `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` (route the dev server in Playwright). Don't commit the entry file. Video playback and thumbnails don't work on web.
- **Repo settings** (on GitHub): add a description and topics, and switch on **Settings → Code security → Private vulnerability reporting** so `SECURITY.md`'s link works.

## Future enhancements

**Videos, later**
- Record inside the app with a countdown timer and a hands-free start, for filming yourself with the phone propped up.
- Trim the start and end of a clip before saving.
- Frame-by-frame scrubbing and drawing lines on the compare screen (hip height, arm angle).
- Overlay mode on compare: before and after on top of each other, half transparent.
- Keep a photo as well as video (for a handstand line, for example).
- Shrink videos before saving, if real phones turn out to save large files.

**Skills, later**
- Reorder Up next by dragging, and reorder steps.
- Edit a step's title, target and how-to text.
- Log reps or hold times per session against a step's target, with a small chart.
- More built-in skills: strict ring dips, kipping ring dips, wall walks, bar facing burpees, ring rows to false grip, strict toes-to-bar, pegboard, freestanding handstand push-up, and Olympic lifting positions.
- A phone notification for the retest (the Focus tab prompt only shows when you open the app), and a setting for the retest interval.
- Watch for faults per step, not just per skill, and coaching notes for the user's own skills.
- Step pictures, later: a front view for drills where side-to-side matters (handstand weight shifts, shoulder taps), a slow-motion toggle, the step picture on the Focus tab and the starting test, pictures for the user's own steps by picking a drill, and short real demo clips bundled or linked per step once there are good openly licensed ones.
- Teaching orders for the Olympic lifts (snatch: overhead position, overhead squat, snatch balance, hang, floor; clean and jerk: front rack, hang power clean, full clean, push press, push jerk, split jerk) when those skills are added.

**Sharing, later**
- Share a compare video with a coach (export a side-by-side clip).

**Backup, later**
- An optional password to encrypt the backup file.
- A progress bar for very large backups (many videos), and a backup without videos.

**After the first release**
- Optional Play Store release, and iOS (the iOS settings in `app.json` and the EAS profiles are kept for this).

## Contributing

Bug reports, ideas and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the ground rules and how to run the checks. Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Please report security problems privately through the repo's [Security tab](https://github.com/warwickbuilds/crossfitskills/security), not as a public issue. See [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © 2026 warwickbuilds. The Code of Conduct is adapted from the [Contributor Covenant](https://www.contributor-covenant.org) (CC BY 4.0). Guide links point to their owners' sites; their content isn't copied into the app.

## Acknowledgements

- The coaches and writers behind the linked guides: CrossFit, GMB Fitness, TrainHeroic, BarBend, Breaking Muscle, StrengthLog, The PROGRM, BOXROX, Garage Gym Reviews and the US Marine Corps pull-up guide
- [Expo](https://expo.dev) and [React Native](https://reactnative.dev)
- [Drizzle ORM](https://orm.drizzle.team), [lucide](https://lucide.dev) icons, [fflate](https://github.com/101arrowz/fflate)
