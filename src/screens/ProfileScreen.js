import { StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import pkg from '../../package.json';
import Icon from '../components/Icon';
import ScreenContainer from '../components/ScreenContainer';
import { useTabBarInset } from '../components/TabBar';
import { selectAllRecipes } from '../store/recipesSlice';
import { selectRecipeTypes } from '../store/recipeTypesSlice';
import { colors, elevation, radius, spacing, typography } from '../theme';

const ProfileScreen = () => {
  const tabBarInset = useTabBarInset();
  const recipeCount = useSelector(selectAllRecipes).length;
  const typeCount = useSelector(selectRecipeTypes).length;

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
        accessibilityLabel="Guest cook. Recipes are saved on this device"
      >
        <View style={styles.avatar}>
          <Icon name="user" size={28} color={colors.accentText} />
        </View>
        <View style={styles.profileText}>
          <Text style={typography.cardTitle} numberOfLines={1}>
            Guest cook
          </Text>
          <Text style={typography.caption}>
            Recipes are saved on this device
          </Text>
        </View>
      </View>

      <View style={styles.stats}>
        <StatCard value={recipeCount} label="recipes" />
        <StatCard value={typeCount} label="recipe types" />
      </View>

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
    backgroundColor: colors.primarySoft,
  },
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
