import { Pressable, StyleSheet } from 'react-native';
import { colors, elevation, radius, sizes } from '../theme';
import Icon from './Icon';

const IconButton = ({
  icon,
  onPress,
  accessibilityLabel,
  variant = 'plain',
  style,
}) => {
  const white = variant === 'white';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={2}
      style={({ pressed }) => [
        styles.base,
        white && styles.white,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Icon
        name={icon}
        size={white ? 24 : 20}
        color={white ? colors.text : colors.textMuted}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    width: sizes.iconButton,
    height: sizes.iconButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  white: {
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    ...elevation.card,
  },
  pressed: { opacity: 0.6 },
});

export default IconButton;
