import { Image } from 'expo-image';
import { Play, Video } from 'lucide-react-native';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Text } from '@/components/ui';
import { mediaUri } from '@/db/videos';
import { formatDuration } from '@/lib/skills';
import { useTheme } from '@/theme/ThemeProvider';
import { radius, space } from '@/theme/tokens';

/** A progress video's thumbnail with a play mark and its length. */
export function VideoThumb({
  thumbPath,
  durationMs,
  onPress,
  selected,
  style,
  accessibilityLabel,
}: {
  thumbPath: string | null;
  durationMs: number | null;
  onPress?: () => void;
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel: string;
}) {
  const { colors } = useTheme();
  const length = formatDuration(durationMs);
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : 'image'}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={selected != null ? { selected } : undefined}
      style={({ pressed }) => [
        styles.box,
        { backgroundColor: colors.track, opacity: pressed ? 0.85 : 1 },
        selected && { borderColor: colors.text, borderWidth: 2 },
        style,
      ]}>
      {thumbPath ? (
        <Image source={{ uri: mediaUri(thumbPath) }} style={StyleSheet.absoluteFill} contentFit="cover" transition={150} />
      ) : (
        <Video size={22} strokeWidth={1.8} color={colors.muted} />
      )}
      <View style={styles.play}>
        <Play size={14} strokeWidth={2.4} color="#FFFFFF" fill="#FFFFFF" />
      </View>
      {length ? (
        <View style={styles.length}>
          <Text variant="caption" color="#FFFFFF">
            {length}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: radius.md,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    aspectRatio: 3 / 4,
  },
  play: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 2,
  },
  length: {
    position: 'absolute',
    right: space[1] + 2,
    bottom: space[1] + 2,
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderRadius: radius.sm,
    paddingHorizontal: space[1] + 2,
  },
});
