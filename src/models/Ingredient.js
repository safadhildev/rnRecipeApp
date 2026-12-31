/**
 * One ingredient line of a recipe, e.g. "2 tbsp" of "Olive oil".
 */
export default class Ingredient {
  constructor({ id, name = '', quantity = '' }) {
    this.id = id;
    this.name = name;
    this.quantity = quantity;
  }

  static fromJSON(json) {
    return new Ingredient(json);
  }

  /** A row the user left empty; dropped before saving. */
  get isBlank() {
    return this.name.trim() === '';
  }

  /** Display text, e.g. "2 tbsp · Olive oil", or just the name without a quantity. */
  get label() {
    const quantity = this.quantity.trim();
    const name = this.name.trim();
    return quantity ? `${quantity} · ${name}` : name;
  }

  toJSON() {
    return { id: this.id, name: this.name, quantity: this.quantity };
  }
}
