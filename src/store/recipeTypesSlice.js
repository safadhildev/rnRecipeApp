import { createSlice } from '@reduxjs/toolkit';
import RecipeTypeService from '../services/RecipeTypeService';

const recipeTypesSlice = createSlice({
  name: 'recipeTypes',
  initialState: {
    items: new RecipeTypeService().loadLocal().map(type => type.toJSON()),
  },
  reducers: {},
});

export const selectRecipeTypes = state => state.recipeTypes.items;

export default recipeTypesSlice.reducer;
