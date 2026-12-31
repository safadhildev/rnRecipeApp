import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import {
  colors,
  MIN_TOUCH_SIZE,
  radius,
  sizes,
  spacing,
  typography,
} from '../theme';
import Icon from './Icon';

const VARIANTS = {
  primary: {
    bg: colors.primary,
    pressed: colors.primaryPressed,
    fg: colors.onPrimary,
  },
  dark: { bg: colors.dark, pressed: colors.darkSurface, fg: colors.onDark },
  secondary: {
    bg: colors.surface,
    pressed: colors.background,
    fg: colors.text,
  },
  'danger-text': { bg: null, fg: colors.danger },
  text: { bg: null, fg: colors.accentText },
  pill: { bg: colors.surface, pressed: colors.background, fg: colors.text },
};

const Button = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  icon,
  labelColor,
  accessibilityLabel,
  accessibilityHint,
  style,
}) => {
  const config = VARIANTS[variant];
  const isPill = variant === 'pill';
  const isFlat = config.bg == null;
  const inactive = disabled && !isFlat;
  const fg = labelColor ?? (inactive ? colors.disabledText : config.fg);
  const iconName = icon ?? (isPill ? 'plus' : undefined);
  const iconColor = isPill ? colors.accentText : fg;

  return (
    <Pressable
      onPress={loading || disabled ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled, busy: loading }}
      hitSlop={isPill ? 6 : undefined}
      style={({ pressed }) => [
        styles.base,
        isPill ? styles.pill : isFlat ? styles.flat : styles.solid,
        variant === 'secondary' && styles.secondary,
        isPill && styles.pillBorder,
        !isFlat && {
          backgroundColor: inactive
            ? colors.disabledBg
            : pressed
            ? config.pressed
            : config.bg,
        },
        isFlat && pressed && styles.flatPressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <>
          {iconName && (
            <Icon name={iconName} size={isPill ? 18 : 24} color={iconColor} />
          )}
          <Text
            style={[
              typography.bodyStrong,
              isPill && typography.label,
              { color: fg },
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  solid: {
    minHeight: sizes.button,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  secondary: { borderWidth: 1, borderColor: colors.borderStrong },
  flat: { minHeight: MIN_TOUCH_SIZE, paddingHorizontal: spacing.md },
  flatPressed: { opacity: 0.6 },
  pill: {
    minHeight: sizes.smallPill,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    gap: 6,
  },
  pillBorder: { borderWidth: 1, borderColor: colors.borderStrong },
});

export default Button;
