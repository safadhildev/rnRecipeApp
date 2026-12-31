import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

const TypeBadge = ({ name }) => {
  const unknown = name == null;
  return (
    <View style={[styles.badge, unknown && styles.unknown]}>
      <Text
        style={[styles.text, unknown && styles.unknownText]}
        maxFontSizeMultiplier={1.4}
        numberOfLines={1}
      >
        {unknown ? 'Unknown type' : name}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    minHeight: 28,
    justifyContent: 'center',
    paddingHorizontal: spacing.smd,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  unknown: { backgroundColor: colors.surfaceSunken },
  text: { ...typography.overline, color: colors.accentText },
  unknownText: { color: colors.textMuted },
});

export default TypeBadge;
