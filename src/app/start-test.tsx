import { router, useLocalSearchParams } from 'expo-router';
import { Check } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Card, Screen, Text } from '@/components/ui';
import { setStartingStep } from '@/db/skills';
import { useSkill, useSteps } from '@/hooks/data';
import { hapticSuccess } from '@/lib/haptics';
import { space } from '@/theme/tokens';

/**
 * The starting test: goes through a skill's steps from the easiest and asks
 * whether you can already hit each target today. The first "Not yet" becomes
 * the step you work on, and every step before it is ticked off.
 */
export default function StartTestScreen() {
  const { id: idParam } = useLocalSearchParams<{ id: string }>();
  const id = Number(idParam);
  const { skill } = useSkill(id);
  const steps = useSteps(id);
  const [index, setIndex] = useState(0);

  if (!skill || steps.length === 0) {
    return (
      <Screen title="Starting test" edges={[]}>
        <Text variant="label" muted>
          This skill has no steps to test yet.
        </Text>
        <Button label="Back" onPress={() => router.back()} />
      </Screen>
    );
  }

  const step = steps[Math.min(index, steps.length - 1)];

  const finish = async (position: number) => {
    hapticSuccess();
    await setStartingStep(skill.id, position);
    router.back();
  };

  const yes = () => {
    if (index + 1 < steps.length) setIndex(index + 1);
    else void finish(step.position + 1);
  };

  return (
    <Screen eyebrow={skill.name} title="Find your starting step" edges={[]}>
      <Text variant="label" muted>
        Warm up, then try each step in turn. Only say yes if you can hit the target today with good form.
      </Text>
      <Card>
        <Text variant="eyebrow" muted>
          Step {index + 1} of {steps.length}
        </Text>
        <Text variant="title">{step.title}</Text>
        {step.target ? <Text variant="bodyMedium">Target: {step.target}</Text> : null}
        {step.detail ? (
          <Text variant="label" muted>
            {step.detail}
          </Text>
        ) : null}
        <View style={styles.actions}>
          <Button icon={Check} label="I can do this" onPress={yes} />
          <Button variant="secondary" label="Not yet, start here" onPress={() => void finish(step.position)} />
          {index > 0 ? <Button variant="ghost" label="Back a step" onPress={() => setIndex(index - 1)} /> : null}
        </View>
      </Card>
      <Text variant="caption" muted>
        Steps you can already do are ticked off. You can untick any of them on the skill page.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: { gap: space[2] },
});
