import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { SpaceGrotesk_600SemiBold, SpaceGrotesk_700Bold } from '@expo-google-fonts/space-grotesk';
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider as NavigationTheme } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { KeyboardProvider } from 'react-native-keyboard-controller';

import migrations from '../../drizzle/migrations';
import { db } from '@/db/client';
import { seedCatalog } from '@/db/seed';
import { useSettings } from '@/hooks/data';
import { ThemeProvider, useTheme } from '@/theme/ThemeProvider';
import { fonts } from '@/theme/tokens';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    SpaceGrotesk_600SemiBold,
    SpaceGrotesk_700Bold,
  });
  const { success, error } = useMigrations(db, migrations);
  const [seeded, setSeeded] = useState(false);
  const [seedError, setSeedError] = useState<Error | null>(null);

  // Adds the built-in skills on first start, and any new ones after an update.
  useEffect(() => {
    if (!success) return;
    seedCatalog()
      .then(() => setSeeded(true))
      .catch((e: unknown) => setSeedError(e instanceof Error ? e : new Error(String(e))));
  }, [success]);

  const failure = error ?? seedError;
  useEffect(() => {
    if (failure || fontError) SplashScreen.hideAsync();
  }, [failure, fontError]);

  if (failure) {
    return (
      <View style={styles.error}>
        <Text style={styles.errorTitle}>The app’s database couldn’t be opened.</Text>
        <Text>{failure.message}</Text>
      </View>
    );
  }
  // If fonts fail to load we carry on with system fonts rather than block the app.
  if ((!fontsLoaded && !fontError) || !success || !seeded) return null;
  return <App />;
}

function App() {
  const { settings, loaded } = useSettings();

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <KeyboardProvider>
      <ThemeProvider preference={settings?.themePref ?? 'system'}>
        <Navigation />
      </ThemeProvider>
    </KeyboardProvider>
  );
}

function Navigation() {
  const { colors, scheme } = useTheme();
  const navTheme = useMemo(() => {
    const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.text,
        background: colors.bg,
        card: colors.bg,
        text: colors.text,
        border: colors.line,
      },
    };
  }, [colors, scheme]);

  return (
    <NavigationTheme value={navTheme}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.bg },
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.bg },
          headerTitleStyle: { fontFamily: fonts.semibold, color: colors.text },
          headerTintColor: colors.text,
        }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="settings" options={{ headerShown: true, title: 'Settings', headerBackTitle: 'Focus' }} />
        <Stack.Screen name="skills/[id]" options={{ headerShown: true, title: '', headerBackTitle: 'Back' }} />
        <Stack.Screen name="skills/new" options={{ presentation: 'modal' }} />
        <Stack.Screen name="video-new" options={{ presentation: 'modal' }} />
        <Stack.Screen name="videos/[id]" options={{ headerShown: true, title: 'Video', headerBackTitle: 'Back' }} />
        <Stack.Screen name="start-test" options={{ headerShown: true, title: 'Starting test', headerBackTitle: 'Back' }} />
        <Stack.Screen name="compare" options={{ headerShown: true, title: 'Compare', headerBackTitle: 'Back' }} />
      </Stack>
    </NavigationTheme>
  );
}

const styles = StyleSheet.create({
  error: { flex: 1, padding: 24, justifyContent: 'center', gap: 8 },
  errorTitle: { fontSize: 17, fontWeight: '600' },
});
