import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, sizes, typography } from '../theme';

const StatTile = ({ value, label }) => {
  return (
    <View
      style={styles.row}
      accessible
      accessibilityLabel={`${value} ${label}`}
    >
      <View style={styles.tile}>
        <Text style={typography.bodyStrong} maxFontSizeMultiplier={1.4}>
          {value}
        </Text>
      </View>
      <Text style={typography.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  tile: {
    minWidth: sizes.statTile,
    height: sizes.statTile,
    paddingHorizontal: 6,
    borderRadius: radius.stat,
    backgroundColor: colors.surfaceSunken,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default StatTile;
