import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, elevation, radius, sizes, typography } from '../theme';
import { getRecipeImageSource } from '../services/ImageStorageService';
import RecipeImage from './RecipeImage';

const RecipeCard = ({ recipe, typeName, width, onPress }) => {
  const stepCount = recipe.steps.length;
  const stepText = `${stepCount} ${stepCount === 1 ? 'step' : 'steps'}`;
  const type = typeName ?? 'Unknown type';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${recipe.title}, ${type}, ${stepText}`}
      accessibilityHint="Opens recipe"
      android_ripple={{ color: 'rgba(26, 36, 16, 0.08)' }}
      style={({ pressed }) => [
        styles.card,
        { width },
        Platform.OS === 'ios' && pressed && styles.pressed,
      ]}
    >
      <RecipeImage
        title={recipe.title}
        source={getRecipeImageSource(recipe)}
        showTitle={false}
        style={styles.image}
      />
      <View>
        <Text style={styles.title} numberOfLines={2}>
          {recipe.title}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {`${type} • ${stepText}`}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    paddingTop: 10,
    paddingHorizontal: 10,
    paddingBottom: 14,
    gap: 10,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    ...elevation.card,
  },
  pressed: { opacity: 0.85 },
  image: {
    aspectRatio: undefined,
    height: sizes.cardImage,
    borderRadius: radius.sm,
  },
  title: { ...typography.cardTitle, minHeight: 44 },
  meta: { ...typography.caption, marginTop: 2 },
});

export default RecipeCard;
