import recipeTypesFile from '../data/recipetypes.json';
import RecipeType from '../models/RecipeType';

/**
 * Provides recipe types from the bundled recipetypes.json.
 */
export default class RecipeTypeService {
  /** @param {object} localData parsed recipetypes.json; injectable for tests */
  constructor(localData = recipeTypesFile) {
    this.localData = localData;
  }

  /** @returns {RecipeType[]} */
  loadLocal() {
    const items = this.localData?.recipeTypes;
    if (!Array.isArray(items)) {
      throw new TypeError(
        'recipetypes.json must contain a "recipeTypes" array.',
      );
    }
    return items.map(RecipeType.fromJSON);
  }
}
