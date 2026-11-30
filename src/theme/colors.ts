/**
 * Colour tokens, carried over from the Calories and Steps "Rings" design
 * system. Screens use these names only, never raw hex values.
 *
 * Semantic discipline (enforced in every theme by src/theme/__tests__/colors.test.ts):
 * - Focus: electric indigo (`focus`, `focusSoft`) — used ONLY for the skill you are working on now.
 * - Mastered: medal gold (`mastered`, `masteredSoft`) — used ONLY for skills you have ticked off.
 * - Record: red (`record`) — used ONLY for the record button and recording state.
 * - Up next skills and everything else stay neutral.
 * - Chrome & primary actions stay monochrome ink in every theme
 *   so the accents lead without competing with buttons or navigation.
 */
export type ColorScheme = 'light' | 'dark';
export type ThemeId = 'light' | 'stone' | 'dark' | 'oled';
export type ThemePreference = 'system' | ThemeId;

const light = {
  bg: '#F4F6F4',
  surface: '#FFFFFF',
  cardBorder: '#E5E9E6',
  text: '#0E1111',
  muted: '#5B6360',
  line: '#E3E7E5',
  track: '#ECEFED',
  focus: '#4C49E0',
  focusSoft: 'rgba(76, 73, 224, 0.10)',
  mastered: '#B8860B',
  masteredSoft: 'rgba(184, 134, 11, 0.12)',
  record: '#E0322B',
  primary: '#0E1111',
  onPrimary: '#FFFFFF',
  danger: '#C62828',
  dangerSoft: 'rgba(198, 40, 40, 0.10)',
};

/** Warm paper / linen light theme — calm, low-glare daylight surfaces. */
const stone: typeof light = {
  bg: '#F4F1EA',
  surface: '#FCFBF8',
  cardBorder: '#E5DFD3',
  text: '#1A1815',
  muted: '#6B645A',
  line: '#E6E0D5',
  track: '#EAE4D9',
  focus: '#4744D1',
  focusSoft: 'rgba(71, 68, 209, 0.11)',
  mastered: '#A97A08',
  masteredSoft: 'rgba(169, 122, 8, 0.13)',
  record: '#D42F28',
  primary: '#1A1815',
  onPrimary: '#FCFBF8',
  danger: '#C22B2B',
  dangerSoft: 'rgba(194, 43, 43, 0.11)',
};

const dark: typeof light = {
  bg: '#0A0C0B',
  surface: '#151917',
  cardBorder: '#232A26',
  text: '#F2F4F3',
  muted: '#9AA39F',
  line: '#242A27',
  track: '#222825',
  focus: '#8C8AFF',
  focusSoft: 'rgba(140, 138, 255, 0.15)',
  mastered: '#F2C14E',
  masteredSoft: 'rgba(242, 193, 78, 0.15)',
  record: '#FF5A52',
  primary: '#F2F4F3',
  onPrimary: '#0A0C0B',
  danger: '#FF6B6B',
  dangerSoft: 'rgba(255, 107, 107, 0.15)',
};

/** Pure OLED black dark theme — 0-nit background with deep charcoal cards. */
const oled: typeof light = {
  ...dark,
  bg: '#000000',
  surface: '#0F1110',
  cardBorder: '#1E2421',
  text: '#F5F7F6',
  muted: '#949E99',
  line: '#1E2421',
  track: '#1A1F1C',
  primary: '#F5F7F6',
  onPrimary: '#000000',
};

export const palettes: Record<ThemeId, typeof light> = { light, stone, dark, oled };
export type Palette = typeof light;

export const THEME_SCHEME: Record<ThemeId, ColorScheme> = {
  light: 'light',
  stone: 'light',
  dark: 'dark',
  oled: 'dark',
};

export const THEME_OPTIONS: { value: ThemePreference; label: string; hint: string }[] = [
  { value: 'system', label: 'System', hint: 'Matches your phone’s light or dark mode' },
  { value: 'light', label: 'Light', hint: 'Crisp off-white canvas with white cards' },
  { value: 'stone', label: 'Stone', hint: 'Warm linen paper tones for softer daylight reading' },
  { value: 'dark', label: 'Dark', hint: 'Deep charcoal' },
  { value: 'oled', label: 'OLED', hint: 'True black background for AMOLED screens' },
];

export function resolveTheme(
  preference: ThemePreference | string | null | undefined,
  systemScheme: ColorScheme | null | undefined,
): { themeId: ThemeId; scheme: ColorScheme; colors: Palette } {
  const themeId: ThemeId =
    preference && preference !== 'system' && preference in palettes
      ? (preference as ThemeId)
      : systemScheme === 'dark'
        ? 'dark'
        : 'light';
  return { themeId, scheme: THEME_SCHEME[themeId], colors: palettes[themeId] };
}


/** Returns a soft translucent hex fill (~12% alpha) for a 6-digit hex colour. */
export function softTint(hex: string, alphaHex = '1F'): string {
  return /^#[0-9A-Fa-f]{6}$/.test(hex) ? `${hex}${alphaHex}` : hex;
}
