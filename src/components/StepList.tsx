import { Check } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { StepDemo, VideoSearchLink } from '@/components/StepDemo';
import { Text } from '@/components/ui';
import type { SkillStep } from '@/db/schema';
import { deleteStep, setStepDone } from '@/db/skills';
import { demoFor } from '@/lib/demos';
import { hapticSuccess, hapticTick } from '@/lib/haptics';
import { useTheme } from '@/theme/ThemeProvider';
import { layout, radius, space } from '@/theme/tokens';

/**
 * The progression as a checklist. The first unticked step is "Now" and is
 * drawn in the focus colour when the skill is in focus. Tap the circle to tick
 * a step off, tap the text to show how to do it, long-press to delete.
 * An open step shows its moving picture (built-in drills only) and a link to
 * find videos of it.
 */
export function StepList({
  steps,
  inFocus,
  slug,
  skillName,
}: {
  steps: SkillStep[];
  inFocus: boolean;
  slug: string | null;
  skillName: string;
}) {
  const { colors } = useTheme();
  const [open, setOpen] = useState<number | null>(null);
  const currentId = steps.find((s) => !s.doneAt)?.id ?? null;

  const toggle = (s: SkillStep) => {
    if (s.doneAt) hapticTick();
    else hapticSuccess();
    void setStepDone(s.id, !s.doneAt);
  };

  const confirmDelete = (s: SkillStep) =>
    Alert.alert('Delete this step?', s.title, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => void deleteStep(s.id) },
    ]);

  return (
    <View style={styles.list}>
      {steps.map((s, i) => {
        const done = !!s.doneAt;
        const current = s.id === currentId;
        const accent = current && inFocus ? colors.focus : colors.text;
        const expanded = open === s.id || (current && open === null);
        return (
          <View key={s.id} style={styles.row}>
            <Pressable
              onPress={() => toggle(s)}
              hitSlop={6}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: done }}
              accessibilityLabel={`Step ${i + 1}: ${s.title}`}
              accessibilityHint={done ? 'Marks this step as not done' : 'Ticks this step off'}
              style={styles.checkTap}>
              <View
                style={[
                  styles.check,
                  { borderColor: done ? colors.text : current ? accent : colors.line },
                  done && { backgroundColor: colors.text },
                ]}>
                {done ? (
                  <Check size={15} strokeWidth={2.6} color={colors.bg} />
                ) : (
                  <Text variant="caption" color={current ? accent : colors.muted}>
                    {i + 1}
                  </Text>
                )}
              </View>
            </Pressable>
            <View style={styles.flex}>
              <Pressable
                style={[
                  styles.body,
                  current && { backgroundColor: inFocus ? colors.focusSoft : colors.track, borderRadius: radius.md },
                ]}
                onPress={() => setOpen(expanded ? -1 : s.id)}
                onLongPress={() => confirmDelete(s)}
                accessibilityRole="button"
                accessibilityState={{ expanded }}
                accessibilityHint="Shows how to do this step. Long-press to delete it.">
                {current ? (
                  <Text variant="eyebrow" color={accent}>
                    Now
                  </Text>
                ) : null}
                <Text
                  variant="bodyStrong"
                  muted={done}
                  style={done ? { textDecorationLine: 'line-through' } : undefined}>
                  {s.title}
                </Text>
                {s.target ? (
                  <Text variant="label" muted>
                    {s.target}
                  </Text>
                ) : null}
                {expanded && s.detail ? <Text variant="label">{s.detail}</Text> : null}
              </Pressable>
              {expanded ? <StepHow slug={slug} skillName={skillName} title={s.title} /> : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

/** The picture and video link under an open step. */
function StepHow({ slug, skillName, title }: { slug: string | null; skillName: string; title: string }) {
  const demo = demoFor(slug, title);
  return (
    <View style={styles.how}>
      {demo ? <StepDemo demo={demo} label={`How to do ${title}`} /> : null}
      <VideoSearchLink skillName={skillName} stepTitle={title} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  how: { paddingHorizontal: space[2] },
  list: { gap: space[1] },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  checkTap: {
    width: layout.minTap,
    minHeight: layout.minTap,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { gap: 2, paddingVertical: space[2] + 1, paddingHorizontal: space[2] },
});
