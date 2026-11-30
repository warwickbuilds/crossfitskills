import { router } from 'expo-router';
import { ChevronRight, Medal } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { ProgressBar, Text } from '@/components/ui';
import type { SkillWithProgress } from '@/hooks/data';
import { CATEGORY_LABELS } from '@/lib/catalog';
import { formatShortDate } from '@/lib/dates';
import { useTheme } from '@/theme/ThemeProvider';
import { layout, space } from '@/theme/tokens';

/** One skill in a list: name, category, step progress and videos. Opens the skill. */
export function SkillRow({ skill, first }: { skill: SkillWithProgress; first?: boolean }) {
  const { colors } = useTheme();
  const { done, total } = skill.progress;
  const mastered = skill.status === 'mastered';
  const accent = skill.status === 'focus' ? colors.focus : mastered ? colors.mastered : colors.muted;
  const meta = [
    CATEGORY_LABELS[skill.category],
    total > 0 ? `${done} of ${total} steps` : 'No steps yet',
    skill.videoCount > 0 ? `${skill.videoCount} ${skill.videoCount === 1 ? 'video' : 'videos'}` : null,
    mastered && skill.masteredAt ? `Mastered ${formatShortDate(new Date(skill.masteredAt), true)}` : null,
  ]
    .filter(Boolean)
    .join(' · ');
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/skills/[id]', params: { id: String(skill.id) } })}
      accessibilityRole="button"
      accessibilityLabel={`${skill.name}. ${meta}`}
      style={({ pressed }) => [
        styles.row,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
        pressed && { opacity: 0.7 },
      ]}>
      <View style={styles.text}>
        <View style={styles.titleRow}>
          {mastered ? <Medal size={16} strokeWidth={2} color={colors.mastered} /> : null}
          <Text variant="bodyStrong">{skill.name}</Text>
        </View>
        <Text variant="caption" muted>
          {meta}
        </Text>
        {total > 0 && !mastered ? <ProgressBar progress={skill.progress.ratio} color={accent} /> : null}
      </View>
      <ChevronRight size={18} strokeWidth={1.8} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space[3], minHeight: layout.minTap + 12, paddingVertical: space[3] },
  text: { flex: 1, gap: space[1] },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space[1] + 2 },
});
