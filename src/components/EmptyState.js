import { Image, StyleSheet, Text, View } from 'react-native';
import { placeholderImage } from '../assets/images';
import { colors, radius, spacing, typography } from '../theme';

const EmptyState = ({ title, message, children }) => {
  return (
    <View style={styles.container}>
      <Image
        source={placeholderImage}
        style={styles.tile}
        resizeMode="cover"
        accessible={false}
        importantForAccessibility="no"
      />
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
      {children ? <View style={styles.actions}>{children}</View> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    alignItems: 'center',
    width: '100%',
    maxWidth: 300,
    paddingVertical: spacing.lg,
  },
  tile: { width: 96, height: 72, borderRadius: radius.sm },
  title: {
    ...typography.heading,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  message: {
    ...typography.body,
    marginTop: spacing.sm,
    color: colors.textMuted,
    textAlign: 'center',
  },
  actions: { alignSelf: 'stretch', gap: spacing.sm, marginTop: spacing.lg },
});

export default EmptyState;
