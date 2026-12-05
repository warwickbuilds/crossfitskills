import * as WebBrowser from 'expo-web-browser';
import { ExternalLink } from 'lucide-react-native';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { isWebUrl } from '@/lib/skills';
import { useTheme } from '@/theme/ThemeProvider';
import { layout, space } from '@/theme/tokens';

export interface GuideLink {
  id?: number;
  title: string;
  url: string;
  source: string;
}

/** Opens a guide in an in-app browser tab. Only web links are opened. */
export function openGuide(url: string) {
  if (!isWebUrl(url)) {
    Alert.alert('That link can’t be opened', url);
    return;
  }
  void WebBrowser.openBrowserAsync(url.trim());
}

/** Coaching guides for a skill. Long-press is passed through for deleting the user's own links. */
export function GuideList({ links, onLongPress }: { links: GuideLink[]; onLongPress?: (link: GuideLink) => void }) {
  const { colors } = useTheme();
  return (
    <View>
      {links.map((l, i) => (
        <Pressable
          key={l.id ?? l.url}
          onPress={() => openGuide(l.url)}
          onLongPress={onLongPress ? () => onLongPress(l) : undefined}
          accessibilityRole="link"
          accessibilityLabel={`${l.title}, ${l.source}`}
          accessibilityHint="Opens the guide in the browser"
          style={({ pressed }) => [
            styles.row,
            i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
            pressed && { opacity: 0.7 },
          ]}>
          <View style={styles.text}>
            <Text variant="bodyMedium">{l.title}</Text>
            {l.source ? (
              <Text variant="caption" muted>
                {l.source}
              </Text>
            ) : null}
          </View>
          <ExternalLink size={16} strokeWidth={1.8} color={colors.muted} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space[3], minHeight: layout.minTap + 8, paddingVertical: space[2] },
  text: { flex: 1, gap: 2 },
});
