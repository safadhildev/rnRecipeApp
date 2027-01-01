import { useIsFocused } from '@react-navigation/native';
import { useLayoutEffect, useRef, useState } from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import IconButton from '../components/IconButton';
import RecipeImage from '../components/RecipeImage';
import ScreenContainer from '../components/ScreenContainer';
import Segmented from '../components/Segmented';
import StatTile from '../components/StatTile';
import StepNumber from '../components/StepNumber';
import TypeBadge from '../components/TypeBadge';
import { ROUTES } from '../navigation/routes';
import { getRecipeImageSource } from '../services/ImageStorageService';
import { showError, showSuccess } from '../components/Toast';
import { removeRecipe, selectRecipeById } from '../store/recipesSlice';
import { selectRecipeTypes } from '../store/recipeTypesSlice';
import { colors, elevation, radius, spacing, typography } from '../theme';

const HERO_HEIGHT = 340;
const SHEET_OVERLAP = 32;
const STATUS_BAND = 'rgba(26, 36, 16, 0.30)';
const TABS = [
  { key: 'ingredients', label: 'Ingredients' },
  { key: 'steps', label: 'Steps' },
];

const IngredientRow = ({ ingredient }) => {
  const quantity = ingredient.quantity.trim();
  return (
    <View
      style={[styles.card, styles.ingredientCard]}
      accessible
      accessibilityLabel={
        quantity ? `${ingredient.name}, ${quantity}` : ingredient.name
      }
    >
      <Text style={[typography.cardTitle, styles.ingredientName]}>
        {ingredient.name}
      </Text>
      {quantity ? <Text style={styles.quantity}>{quantity}</Text> : null}
    </View>
  );
};

const StepRow = ({ step, number }) => {
  return (
    <View
      style={[styles.card, styles.stepCard]}
      accessible
      accessibilityLabel={`Step ${number}, ${step.text}`}
    >
      <StepNumber number={number} />
      <Text style={[typography.body, styles.flex]}>{step.text}</Text>
    </View>
  );
};

const RecipeDetailScreen = ({ navigation, route }) => {
  const { recipeId } = route.params;
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const focused = useIsFocused();
  const recipe = useSelector(state => selectRecipeById(state, recipeId));
  const types = useSelector(selectRecipeTypes);
  const [tab, setTab] = useState('ingredients');

  const lastRecipe = useRef(null);
  const deleting = useRef(false);
  if (recipe) {
    lastRecipe.current = recipe;
  }
  const shown = recipe ?? (deleting.current ? lastRecipe.current : null);

  useLayoutEffect(() => {
    if (!shown) {
      navigation.setOptions({ headerShown: true, title: 'Recipe' });
    }
  }, [navigation, shown]);

  if (!shown) {
    return (
      <ScreenContainer scroll contentStyle={styles.notFound}>
        <EmptyState
          title="Recipe not found"
          message="It may have been deleted."
        >
          <Button
            title="Back to recipes"
            variant="secondary"
            onPress={() => navigation.goBack()}
          />
        </EmptyState>
      </ScreenContainer>
    );
  }

  const split = width > height && width >= 640;
  const typeName = types.find(type => type.id === shown.typeId)?.name ?? null;
  const ingredientCount = shown.ingredients.length;
  const stepCount = shown.steps.length;
  const listCount = tab === 'ingredients' ? ingredientCount : stepCount;
  const hasDescription = shown.description.trim() !== '';

  const confirmDelete = () => {
    Alert.alert(`Delete ${shown.title}?`, "This can't be undone.", [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleting.current = true;
          navigation.goBack();
          const { id, title } = shown;
          dispatch(removeRecipe(id))
            .then(() => showSuccess('Recipe deleted', `${title} was removed.`))
            .catch(() =>
              showError("Couldn't delete the recipe", 'Please try again.'),
            );
        },
      },
    ]);
  };

  const image = (
    <RecipeImage
      title={shown.title}
      source={getRecipeImageSource(shown)}
      showTitle={false}
      style={styles.heroImage}
    />
  );

  const body = (
    <>
      <View style={styles.titleRow}>
        <Text style={[typography.h1, styles.flex]} accessibilityRole="header">
          {shown.title}
        </Text>
        <TypeBadge name={typeName} />
      </View>
      {hasDescription ? (
        <Text style={styles.description}>{shown.description}</Text>
      ) : null}
      <View style={styles.stats}>
        <StatTile
          value={ingredientCount}
          label={ingredientCount === 1 ? 'ingredient' : 'ingredients'}
        />
        <StatTile
          value={stepCount}
          label={stepCount === 1 ? 'step' : 'steps'}
        />
      </View>
      <View style={styles.segmented}>
        <Segmented options={TABS} value={tab} onChange={setTab} />
      </View>
      <View style={styles.listHeader}>
        <Text style={typography.heading} accessibilityRole="header">
          {tab === 'ingredients' ? 'Ingredients' : 'Steps'}
        </Text>
        <Text style={typography.caption}>
          {listCount} {listCount === 1 ? 'item' : 'items'}
        </Text>
      </View>
      <View style={styles.list}>
        {tab === 'ingredients'
          ? shown.ingredients.map(item => (
              <IngredientRow key={item.id} ingredient={item} />
            ))
          : shown.steps.map((step, index) => (
              <StepRow key={step.id} step={step} number={index + 1} />
            ))}
      </View>
      <View style={styles.actions}>
        <Button
          title="Edit recipe"
          onPress={() =>
            navigation.navigate(ROUTES.RECIPE_FORM, { recipeId: shown.id })
          }
        />
        <Button
          title="Delete recipe"
          variant="danger-text"
          onPress={confirmDelete}
        />
      </View>
    </>
  );

  const statusBar = focused ? (
    <StatusBar
      barStyle={split ? 'dark-content' : 'light-content'}
      translucent={Platform.OS === 'android'}
      backgroundColor="transparent"
    />
  ) : null;

  if (split) {
    return (
      <View style={styles.split}>
        {statusBar}
        <View style={styles.splitImage}>{image}</View>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={{
            paddingLeft: spacing.lg,
            paddingRight: spacing.lg + insets.right,
            paddingTop: Math.max(insets.top, 16) + spacing.sm,
            paddingBottom: Math.max(insets.bottom, spacing.lg) + spacing.lg,
          }}
        >
          {body}
        </ScrollView>
        <IconButton
          variant="white"
          icon="chevron-left"
          accessibilityLabel="Back"
          onPress={() => navigation.goBack()}
          style={[
            styles.back,
            { left: insets.left + 16, top: Math.max(insets.top, 16) },
          ]}
        />
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      {statusBar}
      <ScrollView style={styles.flex} contentContainerStyle={styles.grow}>
        <View style={styles.hero}>{image}</View>
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View
            style={[
              styles.sheetBody,
              {
                paddingBottom: Math.max(insets.bottom, spacing.lg) + spacing.lg,
              },
            ]}
          >
            {body}
          </View>
        </View>
      </ScrollView>
      <View
        pointerEvents="none"
        style={[styles.statusBand, { height: insets.top }]}
      />
      <IconButton
        variant="white"
        icon="chevron-left"
        accessibilityLabel="Back"
        onPress={() => navigation.goBack()}
        style={[
          styles.back,
          { left: spacing.lg, top: insets.top + spacing.sm },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  grow: { flexGrow: 1 },
  notFound: { flexGrow: 1, justifyContent: 'center' },
  hero: { height: HERO_HEIGHT, backgroundColor: colors.surfaceSunken },
  heroImage: { width: '100%', height: '100%', aspectRatio: undefined },
  statusBand: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: STATUS_BAND,
  },
  back: { position: 'absolute' },
  sheet: {
    flexGrow: 1,
    marginTop: -SHEET_OVERLAP,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    backgroundColor: colors.surface,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    marginTop: spacing.smd,
    borderRadius: 2,
    backgroundColor: colors.borderStrong,
  },
  sheetBody: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  split: { flex: 1, flexDirection: 'row', backgroundColor: colors.surface },
  splitImage: { width: '40%', height: '100%' },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.smd,
  },
  description: {
    ...typography.body,
    marginTop: spacing.sm,
    color: colors.textMuted,
  },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xl,
    marginTop: spacing.lg,
  },
  segmented: { marginTop: spacing.lg },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
  },
  list: { gap: spacing.smd, marginTop: spacing.smd },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.row,
    backgroundColor: colors.surface,
    ...elevation.card,
  },
  ingredientCard: { alignItems: 'flex-start' },
  ingredientName: { flex: 3 },
  stepCard: { alignItems: 'flex-start', gap: 14 },
  quantity: {
    ...typography.label,
    flex: 2,
    color: colors.textMuted,
    textAlign: 'right',
  },
  actions: { marginTop: spacing.xl },
});

export default RecipeDetailScreen;
