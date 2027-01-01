import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, sizes, spacing, typography } from '../theme';
import Icon from './Icon';

const ImagePickerField = ({ source = null, onPress, onRemove }) => {
  if (!source) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel="Add photo"
        accessibilityHint="Opens the camera or photo library"
        style={({ pressed }) => [styles.empty, pressed && styles.pressed]}
      >
        <Icon name="camera" size={28} color={colors.accentText} />
        <Text style={[typography.label, { color: colors.accentText }]}>
          Add photo
        </Text>
        <Text style={typography.caption}>Camera or photo library</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.filled}>
      <Image
        source={source}
        style={styles.photo}
        resizeMode="cover"
        accessible
        accessibilityRole="image"
        accessibilityLabel="Recipe photo"
      />
      <Pressable
        onPress={onRemove}
        accessibilityRole="button"
        accessibilityLabel="Remove photo"
        style={({ pressed }) => [styles.close, pressed && styles.pressed]}
      >
        <Icon name="close" size={24} color={colors.text} />
      </Pressable>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel="Change photo"
        hitSlop={6}
        style={({ pressed }) => [styles.change, pressed && styles.pressed]}
      >
        <Text style={typography.label}>Change photo</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  empty: {
    height: sizes.photoField,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  pressed: { opacity: 0.7 },
  filled: {
    height: sizes.photoField,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.surfaceSunken,
  },
  photo: { width: '100%', height: '100%' },
  close: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: sizes.iconButton,
    height: sizes.iconButton,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  change: {
    position: 'absolute',
    bottom: spacing.sm,
    right: spacing.sm,
    minHeight: sizes.smallPill,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ImagePickerField;
