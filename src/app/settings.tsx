import { useState } from 'react';
import { Linking, Platform, Pressable, StyleSheet, View } from 'react-native';
import { Check } from 'lucide-react-native';

import { BackupCard } from '@/components/BackupCard';
import { GuideList } from '@/components/GuideList';
import { Button, Card, Screen, Text } from '@/components/ui';
import { setThemePref } from '@/db/skills';
import { useSettings } from '@/hooks/data';
import { GENERAL_LINKS } from '@/lib/catalog';
import { hapticTick } from '@/lib/haptics';
import { checkForUpdate, installedVersion, type CheckResult } from '@/lib/updates';
import { palettes, THEME_OPTIONS, type ThemePreference } from '@/theme/colors';
import { useTheme } from '@/theme/ThemeProvider';
import { layout, radius, space } from '@/theme/tokens';

export default function SettingsScreen() {
  const { settings } = useSettings();
  if (!settings) return null;

  return (
    <Screen edges={[]}>
      <Section title="Appearance">
        <ThemePicker value={settings.themePref} onChange={(themePref) => void setThemePref(themePref)} />
      </Section>

      <Section title="Your data">
        <Card>
          <Text variant="bodyStrong">Stored on this phone only</Text>
          <Text variant="label" muted>
            There is no account or cloud copy, and nothing is uploaded. Uninstalling the app, or clearing its storage,
            deletes your skills and videos for good, unless you have a backup. Installing a new version over the top
            keeps everything.
          </Text>
        </Card>
        <BackupCard />
      </Section>

      <AppVersionSection />
    </Screen>
  );
}

function AppVersionSection() {
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<CheckResult | null>(null);

  const check = async () => {
    setChecking(true);
    setResult(await checkForUpdate());
    setChecking(false);
  };

  return (
    <Section title="About">
      <Card>
        <Text variant="body">Version {installedVersion() ?? 'unknown'}</Text>
        {result?.status === 'current' ? (
          <Text variant="label" muted>
            You have the latest version.
          </Text>
        ) : null}
        {result?.status === 'unavailable' ? (
          <Text variant="label" muted>
            Couldn’t reach GitHub. Check your connection and try again.
          </Text>
        ) : null}
        {result?.status === 'update' ? (
          <>
            <Text variant="label" muted>
              Version {result.update.version} is available. Download the APK and open it to install over this one. Your data stays, but backing up first is a good idea.
            </Text>
            <Button label="Download" onPress={() => Linking.openURL(result.update.downloadUrl)} />
          </>
        ) : Platform.OS === 'android' ? (
          <Button variant="secondary" label="Check for updates" loading={checking} onPress={check} />
        ) : null}
      </Card>
      <Card>
        <Text variant="bodyMedium">Where the steps come from</Text>
        <Text variant="label" muted>
          Each skill’s steps follow the progressions in the coaching guides linked on its page. They’re a guide, not a
          programme: move on when the target feels solid, and scale with a coach if anything hurts.
        </Text>
        <GuideList links={GENERAL_LINKS} />
      </Card>
    </Section>
  );
}

function ThemePicker({
  value,
  onChange,
}: {
  value: ThemePreference;
  onChange: (value: ThemePreference) => void;
}) {
  const { colors } = useTheme();
  return (
    <Card>
      <View style={styles.themeList} accessibilityRole="radiogroup" accessibilityLabel="Appearance theme">
        {THEME_OPTIONS.map((opt, idx) => {
          const selected = opt.value === value;
          return (
            <Pressable
              key={opt.value}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={`${opt.label}. ${opt.hint}`}
              onPress={() => {
                if (!selected) hapticTick();
                onChange(opt.value);
              }}
              style={({ pressed }) => [
                styles.themeRow,
                idx > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
                pressed && { opacity: 0.72 },
              ]}>
              <ThemeSwatch preference={opt.value} borderColor={selected ? colors.text : colors.cardBorder} />
              <View style={styles.themeText}>
                <Text variant={selected ? 'bodyStrong' : 'bodyMedium'}>{opt.label}</Text>
                <Text variant="caption" muted>
                  {opt.hint}
                </Text>
              </View>
              {selected ? <Check size={18} strokeWidth={2.3} color={colors.text} /> : null}
            </Pressable>
          );
        })}
      </View>
    </Card>
  );
}

function ThemeSwatch({ preference, borderColor }: { preference: ThemePreference; borderColor: string }) {
  if (preference === 'system') {
    return (
      <View style={[styles.swatch, { borderColor }]}>
        <View style={[styles.swatchHalf, { backgroundColor: palettes.light.bg }]} />
        <View style={[styles.swatchHalf, { backgroundColor: palettes.dark.bg }]} />
      </View>
    );
  }
  const p = palettes[preference];
  return (
    <View style={[styles.swatch, { backgroundColor: p.bg, borderColor }]}>
      <View style={[styles.swatchCard, { backgroundColor: p.surface, borderColor: p.cardBorder }]}>
        <View style={[styles.swatchDot, { backgroundColor: p.focus }]} />
        <View style={[styles.swatchDot, { backgroundColor: p.mastered }]} />
      </View>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="title">{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: space[3], marginTop: space[3] },
  themeList: { gap: 0 },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    minHeight: layout.minTap + 6,
    paddingVertical: space[2],
  },
  themeText: { flex: 1, gap: 1 },
  swatch: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  swatchHalf: { flex: 1, height: '100%' },
  swatchCard: {
    width: 22,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  swatchDot: { width: 5, height: 5, borderRadius: 2.5 },
});
