import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';
import { MAX_FONT_SCALE, layout, radius, space, type as typeScale } from '@/theme/tokens';

import { Text } from './Text';

/** A labelled text input in the app's style. Pass `multiline` for notes and step lists. */
export function TextField({
  label,
  hint,
  error,
  multiline,
  style,
  ...rest
}: {
  label?: string;
  hint?: string;
  error?: string | null;
} & TextInputProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.wrap}>
      {label ? (
        <Text variant="label" muted>
          {label}
        </Text>
      ) : null}
      <TextInput
        placeholderTextColor={colors.muted}
        maxFontSizeMultiplier={MAX_FONT_SCALE}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        accessibilityLabel={label}
        style={[
          styles.input,
          typeScale.body,
          multiline && styles.multiline,
          { color: colors.text, backgroundColor: colors.surface, borderColor: error ? colors.danger : colors.line },
          style,
        ]}
        {...rest}
      />
      {error ? (
        <Text variant="caption" color={colors.danger}>
          {error}
        </Text>
      ) : hint ? (
        <Text variant="caption" muted>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space[1] },
  input: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: space[4],
    paddingVertical: space[3],
    minHeight: layout.minTap + 8,
  },
  multiline: { minHeight: 110 },
});
