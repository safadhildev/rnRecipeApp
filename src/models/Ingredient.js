export default class Ingredient {
  constructor({ id, name = '', quantity = '' }) {
    this.id = id;
    this.name = name;
    this.quantity = quantity;
  }

  static fromJSON(json) {
    return new Ingredient(json);
  }

  get isBlank() {
    return this.name.trim() === '';
  }

  get label() {
    const quantity = this.quantity.trim();
    const name = this.name.trim();
    return quantity ? `${quantity} · ${name}` : name;
  }

  toJSON() {
    return { id: this.id, name: this.name, quantity: this.quantity };
  }
}
