import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, sizes, typography } from '../theme';

const StepNumber = ({ number }) => {
  return (
    <View
      style={styles.circle}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <Text style={styles.text} maxFontSizeMultiplier={1.4}>
        {number}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  circle: {
    width: sizes.stepNumber,
    height: sizes.stepNumber,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { ...typography.label, color: colors.onPrimary },
});

export default StepNumber;
