import { Alert, StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import pkg from '../../package.json';
import { showError } from '../components/Toast';
import Button from '../components/Button';
import ScreenContainer from '../components/ScreenContainer';
import { useTabBarInset } from '../components/TabBar';
import { isSessionError } from '../services/authErrorMessage';
import useAuth from '../hooks/useAuth';
import { selectAllRecipes } from '../store/recipesSlice';
import { selectRecipeTypes } from '../store/recipeTypesSlice';
import { colors, elevation, radius, spacing, typography } from '../theme';

const ProfileScreen = () => {
  const tabBarInset = useTabBarInset();
  const recipeCount = useSelector(selectAllRecipes).length;
  const typeCount = useSelector(selectRecipeTypes).length;
  const { user, signOut } = useAuth();
  const email = user?.email ?? '';

  const confirmLogOut = () => {
    Alert.alert('Log out?', 'Your recipes stay on this device.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: async () => {
          try {
            await signOut();
          } catch (error) {
            if (isSessionError(error?.code)) {
              showError('Session expired', 'Please log in again.');
              return;
            }
            Alert.alert("Couldn't log out", 'Try again.', [{ text: 'OK' }]);
          }
        },
      },
    ]);
  };

  return (
    <ScreenContainer
      scroll
      edges={['top', 'left', 'right']}
      contentStyle={[styles.content, { paddingBottom: tabBarInset }]}
    >
      <Text style={typography.h1} accessibilityRole="header">
        Profile
      </Text>

      <View
        style={[styles.card, styles.profileCard]}
        accessible
        accessibilityLabel={`Signed in as ${email}`}
      >
        <View style={styles.avatar}>
          <Text style={[typography.h1, styles.initial]}>
            {email.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.profileText}>
          <Text style={typography.cardTitle} numberOfLines={1}>
            {email}
          </Text>
          <Text style={typography.caption}>Signed in with email</Text>
        </View>
      </View>

      <View style={styles.stats}>
        <StatCard value={recipeCount} label="recipes" />
        <StatCard value={typeCount} label="recipe types" />
      </View>

      <Button
        variant="secondary"
        title="Log out"
        labelColor={colors.danger}
        onPress={confirmLogOut}
      />

      <Text
        style={styles.version}
        accessibilityLabel={`Version ${pkg.version}`}
      >
        Version {pkg.version}
      </Text>
    </ScreenContainer>
  );
};

const StatCard = ({ value, label }) => {
  return (
    <View
      style={[styles.card, styles.statCard]}
      accessible
      accessibilityLabel={`${value} ${label}`}
    >
      <Text style={typography.h1}>{value}</Text>
      <Text style={[typography.label, styles.infoLabel]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingTop: spacing.smd, gap: spacing.lg },
  card: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    ...elevation.card,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  initial: { color: colors.onPrimary },
  profileText: { flex: 1 },
  stats: { flexDirection: 'row', gap: spacing.md },
  statCard: { flex: 1, padding: spacing.md },
  version: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 'auto',
  },
  infoLabel: { color: colors.textMuted },
});

export default ProfileScreen;
