import Ingredient from './Ingredient';

export const TITLE_MAX_LENGTH = 80;

/**
 * A recipe. Redux stores the plain `toJSON()` shape; convert with
 * `Recipe.fromJSON()` when you need the methods.
 *
 * image: { source: 'file', fileName } | null (null shows the placeholder)
 * steps: [{ id, text }]
 */
export default class Recipe {
  constructor({
    id,
    title = '',
    typeId = '',
    description = '',
    image = null,
    ingredients = [],
    steps = [],
    createdAt,
    updatedAt,
  }) {
    this.id = id;
    this.title = title;
    this.typeId = typeId;
    this.description = description;
    this.image = image;
    this.ingredients = ingredients.map(item =>
      item instanceof Ingredient ? item : Ingredient.fromJSON(item),
    );
    this.steps = steps.map(step => ({ id: step.id, text: step.text ?? '' }));
    this.createdAt = createdAt;
    this.updatedAt = updatedAt ?? createdAt;
  }

  static fromJSON(json) {
    return new Recipe(json);
  }

  /** Returns a copy with `patch` applied and `updatedAt` set to `now`. */
  withChanges(patch, now = new Date()) {
    return new Recipe({
      ...this.toJSON(),
      ...patch,
      id: this.id,
      createdAt: this.createdAt,
      updatedAt: now.toISOString(),
    });
  }

  /** Returns a copy with the title trimmed and blank ingredient/step rows dropped. */
  normalize() {
    return new Recipe({
      ...this.toJSON(),
      title: this.title.trim(),
      ingredients: this.ingredients.filter(item => !item.isBlank),
      steps: this.steps.filter(step => step.text.trim() !== ''),
    });
  }

  /**
   * Checks the normalized recipe. Returns `{ field: message }`; empty when valid.
   * @param {string[]} validTypeIds ids from recipetypes.json
   */
  validate(validTypeIds) {
    const recipe = this.normalize();
    const errors = {};

    if (recipe.title.length === 0) {
      errors.title = 'Enter a title.';
    } else if (recipe.title.length > TITLE_MAX_LENGTH) {
      errors.title = `Use ${TITLE_MAX_LENGTH} characters or fewer.`;
    }
    if (!validTypeIds.includes(recipe.typeId)) {
      errors.typeId = 'Choose a recipe type.';
    }
    if (recipe.ingredients.length === 0) {
      errors.ingredients = 'Add at least one ingredient.';
    }
    if (recipe.steps.length === 0) {
      errors.steps = 'Add at least one step.';
    }
    return errors;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      typeId: this.typeId,
      description: this.description,
      image: this.image,
      ingredients: this.ingredients.map(item => item.toJSON()),
      steps: this.steps.map(step => ({ id: step.id, text: step.text })),
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
