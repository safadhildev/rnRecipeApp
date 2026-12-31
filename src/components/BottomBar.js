import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing } from '../theme';

const BottomBar = ({ children }) => {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 12) + 4 }]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.bar,
    borderTopRightRadius: radius.bar,
    boxShadow: '0px -4px 16px rgba(26, 36, 16, 0.08)',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.smd,
  },
});

export default BottomBar;
