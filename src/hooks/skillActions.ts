/**
 * Focus and master with the coaching checks: a soft warning when a skill's
 * prerequisites aren't mastered yet, and a suggestion of what to work on next
 * when one is mastered. Shared by the Focus tab and the skill page.
 */

import { router } from 'expo-router';
import { Alert } from 'react-native';

import { markMastered, setFocus } from '@/db/skills';
import { hapticSuccess } from '@/lib/haptics';
import { nextAfter, unmetPrereqs, type SkillRef } from '@/lib/skills';

import { useSkills } from './data';

function listNames(names: string[]): string {
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

export function useSkillActions() {
  const { skills } = useSkills();
  const focus = skills.find((s) => s.status === 'focus') ?? null;

  const goFocus = (s: SkillRef) => {
    hapticSuccess();
    void setFocus(s.id).then(() => router.navigate('/'));
  };

  /** Asks before switching away from another skill, and warns about unmet prerequisites. */
  const focusOn = (s: SkillRef) => {
    const switchCheck = () => {
      if (focus && focus.id !== s.id) {
        Alert.alert(
          `Switch focus to ${s.name}?`,
          `${focus.name} goes back to the top of Up next. Its steps and videos are kept.`,
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Switch', onPress: () => goFocus(s) },
          ],
        );
      } else goFocus(s);
    };

    const missing = unmetPrereqs(s.slug, skills);
    if (missing.length === 0) return switchCheck();
    const first = missing[0];
    Alert.alert(
      `${s.name} builds on ${listNames(missing.map((m) => m.name))}`,
      `Most coaches get ${missing.length === 1 ? 'that' : 'those'} solid first, so ${s.name} is safer and quicker to learn. You can still go ahead.`,
      [
        ...(first.status === 'focus' ? [] : [{ text: 'Cancel', style: 'cancel' as const }]),
        first.status === 'focus'
          ? { text: `Stay on ${first.name}`, style: 'cancel' }
          : { text: `Focus on ${first.name}`, onPress: () => goFocus(first) },
        { text: 'Go ahead', onPress: switchCheck },
      ],
    );
  };

  /** Confirms, marks mastered, then suggests the skill it leads to. */
  const master = (s: SkillRef, after?: () => void) =>
    Alert.alert(`Mark ${s.name} as mastered?`, 'It moves to Mastered with its steps and videos.', [
      { text: 'Not yet', style: 'cancel' },
      {
        text: 'Mastered',
        onPress: async () => {
          hapticSuccess();
          await markMastered(s.id);
          const next = nextAfter(s.slug, skills);
          if (next.length === 0) {
            after?.();
            return;
          }
          const [n] = next;
          Alert.alert(
            `Nice work. Next: ${n.name}?`,
            `${n.name} builds on ${s.name}, so it’s a natural next skill.`,
            [
              { text: 'Not now', style: 'cancel', onPress: after },
              { text: `Focus on ${n.name}`, onPress: () => goFocus(n) },
            ],
          );
        },
      },
    ]);

  return { skills, focusOn, master };
}
