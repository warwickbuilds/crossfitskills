import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button, Screen, Text, TextField } from '@/components/ui';
import { addSkill } from '@/db/skills';
import { CATEGORY_LABELS, type SkillCategory } from '@/lib/catalog';
import { parseStepLines } from '@/lib/skills';
import { useTheme } from '@/theme/ThemeProvider';
import { radius, space } from '@/theme/tokens';

const CATEGORIES = Object.keys(CATEGORY_LABELS) as SkillCategory[];

/** Add your own skill with its steps (one per line). It joins the end of Up next. */
export default function NewSkillScreen() {
  const { colors } = useTheme();
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('pulling');
  const [summary, setSummary] = useState('');
  const [standard, setStandard] = useState('');
  const [stepsText, setStepsText] = useState('');
  const [saving, setSaving] = useState(false);
  const steps = parseStepLines(stepsText);

  const save = async () => {
    setSaving(true);
    try {
      const id = await addSkill({ name, category, summary, standard, steps });
      router.replace({ pathname: '/skills/[id]', params: { id: String(id) } });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen
      title="New skill"
      edges={['top', 'bottom']}
      footer={
        <View style={styles.footer}>
          <Button variant="ghost" label="Cancel" onPress={() => router.back()} />
          <View style={styles.flex}>
            <Button label="Add skill" onPress={save} loading={saving} disabled={!name.trim()} />
          </View>
        </View>
      }>
      <TextField label="Name" placeholder="For example: Strict ring dip" value={name} onChangeText={setName} autoFocus />
      <View style={styles.field}>
        <Text variant="label" muted>
          Type
        </Text>
        <View style={styles.chips}>
          {CATEGORIES.map((c) => {
            const on = c === category;
            return (
              <Pressable
                key={c}
                onPress={() => setCategory(c)}
                accessibilityRole="radio"
                accessibilityState={{ checked: on }}
                style={[styles.chip, { borderColor: on ? colors.text : colors.line, backgroundColor: on ? colors.text : colors.surface }]}>
                <Text variant="label" color={on ? colors.bg : colors.text}>
                  {CATEGORY_LABELS[c]}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
      <TextField label="What it is (optional)" value={summary} onChangeText={setSummary} />
      <TextField
        label="Mastered when (optional)"
        placeholder="For example: 5 unbroken"
        value={standard}
        onChangeText={setStandard}
      />
      <TextField
        label="Steps, easiest first"
        placeholder={'One per line, for example:\nSupport hold 30 s\nBanded dips 3 × 5\nStrict dip'}
        hint={steps.length > 0 ? `${steps.length} ${steps.length === 1 ? 'step' : 'steps'}` : 'You can add more later.'}
        value={stepsText}
        onChangeText={setStepsText}
        multiline
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  footer: { flexDirection: 'row', gap: space[2], alignItems: 'center' },
  flex: { flex: 1 },
  field: { gap: space[1] },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  chip: { borderWidth: 1, borderRadius: radius.pill, paddingHorizontal: space[3], paddingVertical: space[2] },
});
