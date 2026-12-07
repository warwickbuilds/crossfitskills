import { router } from 'expo-router';
import { ChevronRight, Medal } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card, Text } from '@/components/ui';
import type { SkillRef } from '@/lib/skills';
import { useTheme } from '@/theme/ThemeProvider';
import { layout, space } from '@/theme/tokens';

/** "Builds on" and "Leads to" for a skill page, each row opening that skill. */
export function SkillPath({ buildsOn, leadsTo }: { buildsOn: SkillRef[]; leadsTo: SkillRef[] }) {
  if (buildsOn.length === 0 && leadsTo.length === 0) return null;
  return (
    <Card title="Progression">
      {buildsOn.length > 0 ? <Group label="Builds on" skills={buildsOn} /> : null}
      {leadsTo.length > 0 ? <Group label="Leads to" skills={leadsTo} /> : null}
    </Card>
  );
}

function Group({ label, skills }: { label: string; skills: SkillRef[] }) {
  const { colors } = useTheme();
  return (
    <View style={styles.group}>
      <Text variant="label" muted>
        {label}
      </Text>
      {skills.map((s) => {
        const mastered = s.status === 'mastered';
        const state = mastered ? 'Mastered' : s.status === 'focus' ? 'In focus' : 'Not mastered yet';
        return (
          <Pressable
            key={s.id}
            onPress={() => router.push({ pathname: '/skills/[id]', params: { id: String(s.id) } })}
            accessibilityRole="button"
            accessibilityLabel={`${s.name}, ${state}`}
            style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}>
            {mastered ? <Medal size={16} strokeWidth={2} color={colors.mastered} /> : null}
            <View style={styles.text}>
              <Text variant="bodyMedium">{s.name}</Text>
              <Text variant="caption" muted>
                {state}
              </Text>
            </View>
            <ChevronRight size={18} strokeWidth={2} color={colors.muted} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: space[1] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[2], minHeight: layout.minTap },
  text: { flex: 1, gap: 2 },
});
