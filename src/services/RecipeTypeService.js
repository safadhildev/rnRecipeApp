import recipeTypesFile from '../data/recipetypes.json';
import RecipeType from '../models/RecipeType';

export default class RecipeTypeService {
  constructor(localData = recipeTypesFile) {
    this.localData = localData;
  }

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
