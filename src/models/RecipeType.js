/**
 * A recipe category, e.g. "Breakfast". Loaded from recipetypes.json.
 */
export default class RecipeType {
  constructor({ id, name }) {
    this.id = id;
    this.name = name;
  }

  static fromJSON(json) {
    if (!json || typeof json.id !== 'string' || typeof json.name !== 'string') {
      throw new TypeError(`Invalid recipe type: ${JSON.stringify(json)}`);
    }
    return new RecipeType(json);
  }

  toJSON() {
    return { id: this.id, name: this.name };
  }
}
