import { router, useLocalSearchParams } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { Button, OptionList, Screen, Text, TextField } from '@/components/ui';
import { saveVideo } from '@/db/videos';
import { useSkill, useSteps } from '@/hooks/data';
import { hapticSuccess } from '@/lib/haptics';
import { formatDuration, stepProgress } from '@/lib/skills';
import { radius, space } from '@/theme/tokens';

/** Save a just-recorded (or picked) video: which step it shows and an optional note. */
export default function NewVideoScreen() {
  const params = useLocalSearchParams<{ skillId: string; uri: string; durationMs?: string }>();
  const skillId = Number(params.skillId);
  const durationMs = params.durationMs ? Number(params.durationMs) : null;
  const { skill } = useSkill(skillId);
  const steps = useSteps(skillId);
  const current = stepProgress(steps).next;
  const [stepChoice, setStepChoice] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const player = useVideoPlayer(params.uri, (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });

  const chosen = stepChoice ?? (current ? String(current.id) : 'none');

  const save = async () => {
    setSaving(true);
    try {
      await saveVideo({
        skillId,
        stepId: chosen === 'none' ? null : Number(chosen),
        sourceUri: params.uri,
        durationMs,
        note,
      });
      hapticSuccess();
      router.back();
    } catch (e) {
      Alert.alert('Couldn’t save the video', e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen
      eyebrow={skill?.name}
      title="Save video"
      edges={['top', 'bottom']}
      footer={
        <View style={styles.footer}>
          <Button variant="ghost" label="Discard" onPress={() => router.back()} />
          <View style={styles.flex}>
            <Button label="Save video" onPress={save} loading={saving} />
          </View>
        </View>
      }>
      <View style={styles.preview}>
        <VideoView player={player} style={StyleSheet.absoluteFill} contentFit="contain" nativeControls={false} />
      </View>
      {durationMs ? (
        <Text variant="caption" muted>
          {formatDuration(durationMs)} · stays on this phone
        </Text>
      ) : null}
      {steps.length > 0 ? (
        <View style={styles.field}>
          <Text variant="label" muted>
            Which step is this?
          </Text>
          <OptionList
            value={chosen}
            onChange={setStepChoice}
            options={[
              ...steps.map((s) => ({
                value: String(s.id),
                label: `${s.position + 1}. ${s.title}`,
                hint: s.id === current?.id ? 'Working on now' : s.doneAt ? 'Done' : undefined,
              })),
              { value: 'none', label: 'The whole skill' },
            ]}
          />
        </View>
      ) : null}
      <TextField
        label="Note (optional)"
        placeholder="How did it feel? What to fix next time?"
        value={note}
        onChangeText={setNote}
        multiline
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  preview: { aspectRatio: 3 / 4, borderRadius: radius.card, overflow: 'hidden', backgroundColor: '#000000' },
  footer: { flexDirection: 'row', gap: space[2], alignItems: 'center' },
  flex: { flex: 1 },
  field: { gap: space[2] },
});
