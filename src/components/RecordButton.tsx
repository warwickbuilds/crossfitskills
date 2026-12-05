import { router } from 'expo-router';
import { Video } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet } from 'react-native';

import { Text } from '@/components/ui';
import { captureVideo } from '@/lib/capture';
import { hapticTap } from '@/lib/haptics';
import { useTheme } from '@/theme/ThemeProvider';
import { layout, radius, space } from '@/theme/tokens';

/**
 * "Record progress": asks whether to film now or pick a video already on the
 * phone, then opens the save screen for that skill.
 */
export function RecordButton({ skillId, label = 'Record progress' }: { skillId: number; label?: string }) {
  const { colors } = useTheme();
  const [busy, setBusy] = useState(false);

  const go = async (source: 'camera' | 'library') => {
    setBusy(true);
    try {
      const video = await captureVideo(source);
      if (!video) return;
      router.push({
        pathname: '/video-new',
        params: { skillId: String(skillId), uri: video.uri, durationMs: video.durationMs != null ? String(video.durationMs) : '' },
      });
    } catch (e) {
      Alert.alert('Couldn’t get the video', e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };

  const ask = () => {
    hapticTap();
    Alert.alert('Add a progress video', 'Film a set now, or pick a video that’s already on your phone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Choose a video', onPress: () => void go('library') },
      { text: 'Record now', onPress: () => void go('camera') },
    ]);
  };

  return (
    <Pressable
      onPress={ask}
      disabled={busy}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.button, { backgroundColor: colors.record, opacity: pressed || busy ? 0.85 : 1 }]}>
      {busy ? <ActivityIndicator color="#FFFFFF" /> : <Video size={18} strokeWidth={2.2} color="#FFFFFF" />}
      <Text variant="bodyStrong" color="#FFFFFF">
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: layout.minTap + 4,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[2],
    paddingHorizontal: space[5],
  },
});
