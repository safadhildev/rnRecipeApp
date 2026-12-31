import {
  createEntityAdapter,
  createSelector,
  createSlice,
} from '@reduxjs/toolkit';
import { deleteImage } from '../services/ImageStorageService';
import sampleRecipes from '../data/sampleRecipes';

const recipesAdapter = createEntityAdapter({
  sortComparer: (a, b) =>
    b.createdAt.localeCompare(a.createdAt) || a.title.localeCompare(b.title),
});

const initialState = recipesAdapter.setAll(
  recipesAdapter.getInitialState(),
  sampleRecipes,
);

const recipesSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    recipeAdded: recipesAdapter.addOne,
    recipeUpdated: {
      reducer: recipesAdapter.updateOne,
      prepare: recipe => ({ payload: { id: recipe.id, changes: recipe } }),
    },
    recipeRemoved: recipesAdapter.removeOne,
  },
});

export const { recipeAdded, recipeUpdated, recipeRemoved } =
  recipesSlice.actions;

export const { selectAll: selectAllRecipes, selectById: selectRecipeById } =
  recipesAdapter.getSelectors(state => state.recipes);

export const removeRecipe = recipeId => async (dispatch, getState) => {
  const recipe = selectRecipeById(getState(), recipeId);
  dispatch(recipeRemoved(recipeId));
  await deleteImage(recipe?.image?.fileName);
};

export const selectRecipesByType = createSelector(
  [selectAllRecipes, (state, typeId) => typeId],
  (recipes, typeId) =>
    typeId == null
      ? recipes
      : recipes.filter(recipe => recipe.typeId === typeId),
);

export default recipesSlice.reducer;
