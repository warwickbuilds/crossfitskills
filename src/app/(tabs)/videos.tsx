import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { VideoThumb } from '@/components/VideoThumb';
import { Card, Screen, Text } from '@/components/ui';
import { useAllVideos } from '@/hooks/data';
import { formatShortDate } from '@/lib/dates';
import { groupByMonth } from '@/lib/skills';
import { space } from '@/theme/tokens';

/** The Videos tab: every progress video, newest first, by month. */
export default function VideosScreen() {
  const rows = useAllVideos();
  const groups = groupByMonth(rows.map((r) => ({ ...r.video, skillName: r.skillName })));
  return (
    <Screen title="Videos" eyebrow={`${rows.length} ${rows.length === 1 ? 'video' : 'videos'}`}>
      {groups.length === 0 ? (
        <Card>
          <Text variant="title">No videos yet</Text>
          <Text variant="label" muted>
            Record a set from the Focus tab. Videos stay on this phone and show up here as a timeline, so you can see how
            far you’ve come.
          </Text>
        </Card>
      ) : (
        groups.map((g) => (
          <Card key={g.title} title={g.title}>
            <View style={styles.grid}>
              {g.videos.map((v) => (
                <View key={v.id} style={styles.cell}>
                  <VideoThumb
                    thumbPath={v.thumbPath}
                    durationMs={v.durationMs}
                    onPress={() => router.push({ pathname: '/videos/[id]', params: { id: String(v.id) } })}
                    accessibilityLabel={`${v.skillName}, ${formatShortDate(new Date(v.recordedAt), true)}`}
                  />
                  <Text variant="caption" numberOfLines={1}>
                    {v.skillName}
                  </Text>
                  <Text variant="caption" muted>
                    {formatShortDate(new Date(v.recordedAt))}
                  </Text>
                </View>
              ))}
            </View>
          </Card>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  cell: { width: '31.5%', gap: 2 },
});
