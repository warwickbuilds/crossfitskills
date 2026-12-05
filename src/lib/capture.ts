/**
 * Records a progress video with the phone's camera app, or picks one from
 * the gallery. expo-image-picker hands back a temporary copy; saveVideo in
 * src/db/videos.ts copies it into the app's own storage.
 */

import * as ImagePicker from 'expo-image-picker';
import { Alert, Linking } from 'react-native';

/** Long enough for a set of handstand walk or muscle-ups, short enough to keep files small. */
export const MAX_VIDEO_SECONDS = 120;

export interface CapturedVideo {
  uri: string;
  durationMs: number | null;
}

function denied(what: string) {
  Alert.alert(`${what} access is off`, `Turn it on in the phone’s settings to add progress videos.`, [
    { text: 'Not now', style: 'cancel' },
    { text: 'Open settings', onPress: () => Linking.openSettings() },
  ]);
}

export async function captureVideo(source: 'camera' | 'library'): Promise<CapturedVideo | null> {
  const options: ImagePicker.ImagePickerOptions = {
    mediaTypes: ['videos'],
    videoMaxDuration: MAX_VIDEO_SECONDS,
    // 720p-ish keeps a 30 s clip around 20 to 40 MB; plenty to see form.
    videoQuality: ImagePicker.UIImagePickerControllerQualityType.IFrame1280x720,
    quality: 1,
  };
  if (source === 'camera') {
    const cam = await ImagePicker.requestCameraPermissionsAsync();
    if (!cam.granted) {
      denied('Camera');
      return null;
    }
  }
  const result =
    source === 'camera'
      ? await ImagePicker.launchCameraAsync(options)
      : await ImagePicker.launchImageLibraryAsync(options);
  if (result.canceled || !result.assets?.[0]) return null;
  const asset = result.assets[0];
  return { uri: asset.uri, durationMs: asset.duration ?? null };
}
