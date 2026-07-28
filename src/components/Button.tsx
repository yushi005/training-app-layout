import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { colors, font, radius, spacing } from '@/theme/colors';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';

type Props = {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
};

export function Button({ title, onPress, variant = 'primary', loading, disabled, style }: Props) {
  const isDisabled = disabled || loading;
  const styleForVariant = variantStyles[variant];
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        styleForVariant.container,
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={styleForVariant.text.color} />
      ) : (
        <Text style={[styles.text, styleForVariant.text]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: font.body,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.85,
  },
});

const variantStyles: Record<Variant, { container: ViewStyle; text: { color: string } }> = {
  primary: {
    container: { backgroundColor: colors.dpBlue },
    text: { color: colors.textOnDark },
  },
  secondary: {
    container: {
      backgroundColor: colors.bg,
      borderWidth: 1,
      borderColor: colors.dpBlue,
    },
    text: { color: colors.dpBlue },
  },
  danger: {
    container: {
      backgroundColor: colors.bg,
      borderWidth: 1,
      borderColor: colors.dpRed,
    },
    text: { color: colors.dpRed },
  },
  ghost: {
    container: { backgroundColor: 'transparent' },
    text: { color: colors.dpBlue },
  },
};
