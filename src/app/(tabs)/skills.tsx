import { router } from 'expo-router';
import { Plus } from 'lucide-react-native';

import { SkillRow } from '@/components/SkillRow';
import { Card, IconButton, Screen, Text } from '@/components/ui';
import { useSkillGroups } from '@/hooks/data';
import { useTheme } from '@/theme/ThemeProvider';

/** The Skills tab: the skill in focus, everything up next, and what you've mastered. */
export default function SkillsScreen() {
  const { colors } = useTheme();
  const { focus, next, mastered } = useSkillGroups();
  return (
    <Screen
      title="Skills"
      eyebrow={`${mastered.length} mastered · ${next.length} up next`}
      right={<IconButton icon={Plus} accessibilityLabel="Add your own skill" onPress={() => router.push('/skills/new')} />}>
      <Card title="In focus">
        {focus ? (
          <SkillRow skill={focus} first />
        ) : (
          <Text variant="label" muted>
            Nothing in focus. Open a skill below and tap Focus on this.
          </Text>
        )}
      </Card>
      <Card
        title="Up next"
        right={
          <Text variant="caption" muted>
            {next.length}
          </Text>
        }>
        {next.length === 0 ? (
          <Text variant="label" muted>
            Nothing waiting. Add your own skill with the + button.
          </Text>
        ) : (
          next.map((s, i) => <SkillRow key={s.id} skill={s} first={i === 0} />)
        )}
      </Card>
      <Card
        title="Mastered"
        right={
          <Text variant="caption" color={mastered.length > 0 ? colors.mastered : colors.muted}>
            {mastered.length}
          </Text>
        }>
        {mastered.length === 0 ? (
          <Text variant="label" muted>
            Skills you tick off land here, with their videos kept.
          </Text>
        ) : (
          mastered.map((s, i) => <SkillRow key={s.id} skill={s} first={i === 0} />)
        )}
      </Card>
    </Screen>
  );
}
