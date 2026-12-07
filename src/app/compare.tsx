import { router, useLocalSearchParams } from 'expo-router';
import { useVideoPlayer, VideoView, type VideoPlayer } from 'expo-video';
import { Pause, Play, RotateCcw } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { VideoThumb } from '@/components/VideoThumb';
import { WatchFor } from '@/components/WatchFor';
import { Button, Card, Screen, Segmented, Text } from '@/components/ui';
import type { ProgressVideo } from '@/db/schema';
import { mediaUri } from '@/db/videos';
import { useSkill, useVideos } from '@/hooks/data';
import { formatShortDate } from '@/lib/dates';
import { spanBetween } from '@/lib/skills';
import { radius, space } from '@/theme/tokens';

type Speed = '1' | '0.5' | '0.25';

/**
 * Two videos of the same skill side by side, played together, at normal
 * speed or slowed down to look at form. Pick either side from the strips.
 */
export default function CompareScreen() {
  const params = useLocalSearchParams<{ skillId: string; a: string; b: string }>();
  const skillId = Number(params.skillId);
  const { skill } = useSkill(skillId);
  const videos = useVideos(skillId);
  const [aId, setAId] = useState(Number(params.a));
  const [bId, setBId] = useState(Number(params.b));
  const a = videos.find((v) => v.id === aId);
  const b = videos.find((v) => v.id === bId);

  if (!a || !b) {
    return (
      <Screen title="Compare" edges={[]}>
        <Text variant="label" muted>
          These videos are no longer on the phone.
        </Text>
        <Button label="Back" onPress={() => router.back()} />
      </Screen>
    );
  }
  // Keyed so each side gets a fresh player when its video changes.
  return (
    <ComparePair
      key={`${a.id}-${b.id}`}
      title={skill?.name ?? 'Compare'}
      slug={skill?.slug}
      a={a}
      b={b}
      videos={videos}
      onPickA={setAId}
      onPickB={setBId}
    />
  );
}

function ComparePair({
  title,
  slug,
  a,
  b,
  videos,
  onPickA,
  onPickB,
}: {
  title: string;
  slug: string | null | undefined;
  a: ProgressVideo;
  b: ProgressVideo;
  videos: ProgressVideo[];
  onPickA: (id: number) => void;
  onPickB: (id: number) => void;
}) {
  const setup = (p: VideoPlayer) => {
    p.loop = true;
    p.muted = true;
  };
  const left = useVideoPlayer(mediaUri(a.path), setup);
  const right = useVideoPlayer(mediaUri(b.path), setup);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<Speed>('1');
  const both = [left, right];

  const toggle = () => {
    if (playing) both.forEach((p) => p.pause());
    else both.forEach((p) => p.play());
    setPlaying(!playing);
  };
  const restart = () => {
    both.forEach((p) => {
      p.currentTime = 0;
      p.play();
    });
    setPlaying(true);
  };
  const changeSpeed = (s: Speed) => {
    setSpeed(s);
    both.forEach((p) => {
      p.playbackRate = Number(s);
    });
  };

  return (
    <Screen eyebrow={spanBetween(a.recordedAt, b.recordedAt)} title={title} edges={[]}>
      <View style={styles.pair}>
        <Side label="Before" video={a} player={left} />
        <Side label="After" video={b} player={right} />
      </View>
      <View style={styles.controls}>
        <View style={styles.flex}>
          <Button icon={playing ? Pause : Play} label={playing ? 'Pause both' : 'Play both'} onPress={toggle} />
        </View>
        <Button variant="secondary" icon={RotateCcw} accessibilityLabel="Restart both" onPress={restart} />
      </View>
      <Segmented<Speed>
        value={speed}
        onChange={changeSpeed}
        options={[
          { value: '1', label: 'Normal' },
          { value: '0.5', label: 'Half speed' },
          { value: '0.25', label: 'Quarter' },
        ]}
      />
      <WatchFor slug={slug} intro="Play at half or quarter speed and check each one, before and after." />
      <Picker title="Before" videos={videos} selected={a.id} onPick={onPickA} />
      <Picker title="After" videos={videos} selected={b.id} onPick={onPickB} />
    </Screen>
  );
}

function Side({ label, video, player }: { label: string; video: ProgressVideo; player: VideoPlayer }) {
  return (
    <View style={styles.side}>
      <View style={styles.player}>
        <VideoView player={player} style={StyleSheet.absoluteFill} contentFit="contain" nativeControls={false} />
      </View>
      <Text variant="bodyStrong">{label}</Text>
      <Text variant="caption" muted>
        {formatShortDate(new Date(video.recordedAt), true)}
      </Text>
    </View>
  );
}

function Picker({
  title,
  videos,
  selected,
  onPick,
}: {
  title: string;
  videos: ProgressVideo[];
  selected: number;
  onPick: (id: number) => void;
}) {
  return (
    <Card title={`Pick ${title.toLowerCase()}`}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.strip}>
        {[...videos].reverse().map((v) => (
          <View key={v.id} style={styles.stripItem}>
            <VideoThumb
              thumbPath={v.thumbPath}
              durationMs={v.durationMs}
              selected={v.id === selected}
              onPress={() => onPick(v.id)}
              accessibilityLabel={`${title}: video from ${formatShortDate(new Date(v.recordedAt), true)}`}
            />
            <Text variant="caption" muted>
              {formatShortDate(new Date(v.recordedAt))}
            </Text>
          </View>
        ))}
      </ScrollView>
    </Card>
  );
}

const styles = StyleSheet.create({
  pair: { flexDirection: 'row', gap: space[2] },
  side: { flex: 1, gap: 2 },
  player: { aspectRatio: 9 / 16, borderRadius: radius.md, overflow: 'hidden', backgroundColor: '#000000' },
  controls: { flexDirection: 'row', gap: space[2], alignItems: 'center' },
  flex: { flex: 1 },
  strip: { gap: space[2] },
  stripItem: { width: 72, gap: 2 },
});
