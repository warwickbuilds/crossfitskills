import { Eye } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { Card, Text } from '@/components/ui';
import { coachingFor } from '@/lib/coaching';
import { useTheme } from '@/theme/ThemeProvider';
import { space } from '@/theme/tokens';

/**
 * The common faults for a built-in skill, each with its fix. Shown on the
 * skill page and the compare screen; nothing for the user's own skills.
 */
export function WatchFor({ slug, intro }: { slug: string | null | undefined; intro?: string }) {
  const { colors } = useTheme();
  const faults = coachingFor(slug)?.watchFor ?? [];
  if (faults.length === 0) return null;
  return (
    <Card title="Watch for" right={<Eye size={18} strokeWidth={2} color={colors.muted} />}>
      {intro ? (
        <Text variant="label" muted>
          {intro}
        </Text>
      ) : null}
      {faults.map((f, i) => (
        <View
          key={f.fault}
          style={[styles.row, i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line }]}>
          <Text variant="bodyStrong">{f.fault}</Text>
          <Text variant="label" muted>
            {f.fix}
          </Text>
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { gap: 2, paddingTop: space[2] },
});
