import { router, useLocalSearchParams } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { ArrowLeftRight, Trash2 } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { Button, Card, Screen, Text, TextField } from '@/components/ui';
import { deleteVideo, mediaUri, updateVideoNote } from '@/db/videos';
import { useSkill, useSteps, useVideo, useVideos } from '@/hooks/data';
import { formatShortDate } from '@/lib/dates';
import { ago, defaultComparePair, formatDuration } from '@/lib/skills';
import { radius, space } from '@/theme/tokens';

/** Play one progress video, edit its note, compare it with the first one, or delete it. */
export default function VideoScreen() {
  const { id: idParam } = useLocalSearchParams<{ id: string }>();
  const id = Number(idParam);
  const { video, loaded } = useVideo(id);
  if (!video) {
    return loaded ? (
      <Screen title="Video not found" edges={[]}>
        <Button label="Back" onPress={() => router.back()} />
      </Screen>
    ) : null;
  }
  return <VideoDetail key={video.id} video={video} />;
}

function VideoDetail({ video }: { video: NonNullable<ReturnType<typeof useVideo>['video']> }) {
  const { skill } = useSkill(video.skillId);
  const steps = useSteps(video.skillId);
  const videos = useVideos(video.skillId);
  const step = steps.find((s) => s.id === video.stepId);
  const [note, setNote] = useState(video.note);
  const player = useVideoPlayer(mediaUri(video.path), (p) => {
    p.loop = true;
  });

  const first = defaultComparePair(videos)?.before;
  const compareWith = first && first.id !== video.id ? first : videos.find((v) => v.id !== video.id);

  const remove = () =>
    Alert.alert('Delete this video?', 'It’s removed from this phone. This can’t be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          player.pause();
          await deleteVideo(video.id);
          router.back();
        },
      },
    ]);

  const when = new Date(video.recordedAt);
  return (
    <Screen
      eyebrow={`${formatShortDate(when, true)} · ${ago(video.recordedAt)}`}
      title={skill?.name ?? 'Video'}
      edges={[]}>
      <View style={styles.player}>
        <VideoView player={player} style={StyleSheet.absoluteFill} contentFit="contain" nativeControls fullscreenOptions={{ enable: true }} />
      </View>
      <Card>
        <Text variant="label" muted>
          {[step ? `Step ${step.position + 1}: ${step.title}` : 'The whole skill', formatDuration(video.durationMs)]
            .filter(Boolean)
            .join(' · ')}
        </Text>
        <TextField
          label="Note"
          placeholder="What went well, what to fix"
          value={note}
          onChangeText={setNote}
          onEndEditing={() => void updateVideoNote(video.id, note)}
          multiline
        />
      </Card>
      {compareWith ? (
        <Button
          variant="secondary"
          icon={ArrowLeftRight}
          label={compareWith.id === first?.id ? 'Compare with your first video' : 'Compare with another video'}
          onPress={() => {
            player.pause();
            const [a, b] = compareWith.recordedAt < video.recordedAt ? [compareWith, video] : [video, compareWith];
            router.push({ pathname: '/compare', params: { skillId: String(video.skillId), a: String(a.id), b: String(b.id) } });
          }}
        />
      ) : null}
      <Button variant="ghost" icon={Trash2} label="Delete video" onPress={remove} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  player: { aspectRatio: 3 / 4, borderRadius: radius.card, overflow: 'hidden', backgroundColor: '#000000', gap: space[2] },
});
