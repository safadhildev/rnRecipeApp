import { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import RecipeCard from '../components/RecipeCard';
import ScreenContainer from '../components/ScreenContainer';
import { useTabBarInset } from '../components/TabBar';
import TypeSelect from '../components/TypeSelect';
import useResponsiveColumns from '../hooks/useResponsiveColumns';
import { ROUTES } from '../navigation/routes';
import { selectAllRecipes, selectRecipesByType } from '../store/recipesSlice';
import { selectRecipeTypes } from '../store/recipeTypesSlice';
import { spacing, typography } from '../theme';

const GAP = spacing.md;

const RecipeListScreen = ({ navigation }) => {
  const [typeId, setTypeId] = useState(null);
  const { width, height } = useWindowDimensions();
  const landscape = width > height;
  const { numColumns, cardWidth, horizontalPadding } = useResponsiveColumns();
  const tabBarInset = useTabBarInset();

  const types = useSelector(selectRecipeTypes);
  const totalCount = useSelector(selectAllRecipes).length;
  const recipes = useSelector(state => selectRecipesByType(state, typeId));
  const typeNames = new Map(types.map(type => [type.id, type.name]));
  const selectedName = typeNames.get(typeId);

  const count = `${recipes.length} ${
    recipes.length === 1 ? 'recipe' : 'recipes'
  }`;
  const openForm = params => navigation.navigate(ROUTES.RECIPE_FORM, params);

  const filter = (
    <TypeSelect types={types} value={typeId} onChange={setTypeId} />
  );

  const header = (
    <View style={styles.header}>
      {landscape ? (
        <View style={styles.row}>
          <View>
            <Text style={typography.h1} accessibilityRole="header">
              Recipes
            </Text>
            {totalCount > 0 && <Text style={typography.caption}>{count}</Text>}
          </View>
          {totalCount > 0 && filter}
        </View>
      ) : (
        <>
          <Text style={typography.h1} accessibilityRole="header">
            Recipes
          </Text>
          {totalCount > 0 && (
            <View style={[styles.row, styles.countRow]}>
              <Text style={typography.heading} accessibilityRole="header">
                {count}
              </Text>
              {filter}
            </View>
          )}
        </>
      )}
    </View>
  );

  const empty =
    totalCount === 0 ? (
      <EmptyState
        title="No recipes yet"
        message="Add your first recipe and it shows up here."
      >
        <Button title="Add recipe" onPress={() => openForm()} />
      </EmptyState>
    ) : (
      <EmptyState
        title={`No ${selectedName} recipes`}
        message={`Try another type, or add a ${selectedName} recipe.`}
      >
        <Button
          title="Show all types"
          variant="secondary"
          onPress={() => setTypeId(null)}
        />
        <Button
          title="Add recipe"
          variant="text"
          onPress={() => openForm({ typeId })}
        />
      </EmptyState>
    );

  return (
    <ScreenContainer edges={['top']}>
      <FlatList
        key={numColumns}
        data={recipes}
        numColumns={numColumns}
        keyExtractor={recipe => recipe.id}
        ListHeaderComponent={header}
        ListEmptyComponent={empty}
        ListFooterComponent={recipes.length > 0 ? EndOfList : null}
        ItemSeparatorComponent={Separator}
        columnWrapperStyle={numColumns > 1 ? styles.columns : undefined}
        contentContainerStyle={{
          paddingLeft: horizontalPadding.left,
          paddingRight: horizontalPadding.right,
          paddingBottom: tabBarInset,
        }}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            typeName={typeNames.get(item.typeId) ?? null}
            width={cardWidth}
            onPress={() =>
              navigation.navigate(ROUTES.RECIPE_DETAIL, { recipeId: item.id })
            }
          />
        )}
      />
    </ScreenContainer>
  );
};

const Separator = () => {
  return <View style={styles.separator} />;
};

const EndOfList = () => {
  return (
    <Text style={[typography.caption, styles.endOfList]}>- End of list -</Text>
  );
};

const styles = StyleSheet.create({
  header: { paddingTop: spacing.md, paddingBottom: spacing.md },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  countRow: { marginTop: spacing.lg },
  columns: { gap: GAP },
  separator: { height: GAP },
  endOfList: { textAlign: 'center', paddingTop: spacing.lg },
});

export default RecipeListScreen;
