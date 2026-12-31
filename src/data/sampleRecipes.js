/**
 * Malaysian recipes shown on first launch. Plain objects in the
 * `Recipe#toJSON()` shape; every `typeId` comes from recipetypes.json. They
 * have no photo, so the UI shows the placeholder image with the title on top.
 */
const SEEDED_AT = '2026-01-01T00:00:00.000Z';

const ingredients = (prefix, rows) =>
  rows.map(([quantity, name], index) => ({
    id: `${prefix}-i${index + 1}`,
    quantity,
    name,
  }));

const steps = (prefix, rows) =>
  rows.map((text, index) => ({ id: `${prefix}-s${index + 1}`, text }));

const recipe = ({
  id,
  title,
  typeId,
  description,
  ingredientRows,
  stepRows,
}) => ({
  id,
  title,
  typeId,
  description,
  image: null,
  ingredients: ingredients(id, ingredientRows),
  steps: steps(id, stepRows),
  createdAt: SEEDED_AT,
  updatedAt: SEEDED_AT,
});

const sampleRecipes = [
  recipe({
    id: '001-nasi-lemak',
    title: 'Nasi Lemak',
    typeId: 'breakfast',
    description:
      'Coconut and pandan rice with sambal ikan bilis, peanuts, egg and cucumber.',
    ingredientRows: [
      ['2 cups', 'Jasmine rice, rinsed'],
      ['200 ml', 'Coconut milk'],
      ['3', 'Pandan leaves, knotted'],
      ['1 tsp', 'Salt'],
      ['15', 'Dried chillies, soaked'],
      ['6', 'Shallots'],
      ['3 cloves', 'Garlic'],
      ['1 tsp', 'Belacan (shrimp paste)'],
      ['1 tbsp', 'Tamarind juice'],
      ['1 tbsp', 'Palm sugar'],
      ['1 cup', 'Ikan bilis (dried anchovies)'],
      ['½ cup', 'Raw peanuts'],
      ['4', 'Hard-boiled eggs, halved'],
      ['1', 'Cucumber, sliced'],
    ],
    stepRows: [
      'Cook the rice with the coconut milk, water to the usual level, pandan leaves and salt.',
      'Rinse the ikan bilis, pat dry, then fry with the peanuts separately until crisp. Drain on paper towels.',
      'Blend the chillies, shallots, garlic and belacan into a paste.',
      'Fry the paste over low heat until fragrant and the oil separates, about 15 minutes.',
      'Stir in the tamarind juice, palm sugar and half the ikan bilis; simmer until thick.',
      'Serve the rice with the sambal, remaining ikan bilis, peanuts, egg and cucumber.',
    ],
  }),
  recipe({
    id: '002-satay-ayam',
    title: 'Satay Ayam',
    typeId: 'appetizer',
    description:
      'Turmeric and lemongrass chicken skewers with a spiced peanut sauce.',
    ingredientRows: [
      ['500 g', 'Chicken thigh, cut into strips'],
      ['4', 'Shallots'],
      ['2 stalks', 'Lemongrass, sliced'],
      ['1 tsp', 'Ground turmeric'],
      ['1 tsp', 'Ground coriander'],
      ['2 tbsp', 'Sugar'],
      ['1 tsp', 'Salt'],
      ['1 cup', 'Roasted peanuts, coarsely ground'],
      ['3', 'Dried chillies, soaked'],
      ['200 ml', 'Coconut milk'],
      ['20', 'Bamboo skewers, soaked'],
    ],
    stepRows: [
      'Blend the shallots, lemongrass, turmeric, coriander, sugar and salt into a marinade.',
      'Coat the chicken and marinate for at least 2 hours.',
      'Thread the chicken onto the skewers.',
      'For the sauce, fry blended chillies until fragrant, then simmer with the peanuts and coconut milk until thick. Season with sugar and salt.',
      'Grill the skewers over high heat, basting with oil, until charred and cooked through.',
      'Serve with the peanut sauce, cucumber and onion.',
    ],
  }),
  recipe({
    id: '003-rendang-ayam',
    title: 'Rendang Ayam',
    typeId: 'main-course',
    description:
      'Chicken slow-cooked in spiced coconut milk until dry and rich, finished with kerisik.',
    ingredientRows: [
      ['1 kg', 'Chicken, cut into pieces'],
      ['10', 'Shallots'],
      ['5 cloves', 'Garlic'],
      ['3 cm', 'Galangal'],
      ['3 cm', 'Ginger'],
      ['2 cm', 'Fresh turmeric'],
      ['3 stalks', 'Lemongrass, bruised'],
      ['15', 'Dried chillies, soaked'],
      ['400 ml', 'Thick coconut milk'],
      ['4 tbsp', 'Kerisik (toasted grated coconut)'],
      ['4', 'Kaffir lime leaves'],
      ['1', 'Turmeric leaf, shredded'],
      ['1 tbsp', 'Palm sugar'],
      ['1 tsp', 'Salt'],
    ],
    stepRows: [
      'Blend the shallots, garlic, galangal, ginger, turmeric and chillies into a paste.',
      'Fry the paste with the lemongrass until fragrant and the oil separates.',
      'Add the chicken and stir until coated, then pour in the coconut milk.',
      'Add the lime and turmeric leaves and simmer uncovered, stirring often, for about 1 hour until the sauce is thick.',
      'Stir in the kerisik, palm sugar and salt; cook until the gravy clings to the chicken.',
    ],
  }),
  recipe({
    id: '004-laksa-penang',
    title: 'Laksa Penang',
    typeId: 'soup',
    description:
      'Sour and spicy mackerel and tamarind broth with thick rice noodles.',
    ingredientRows: [
      ['500 g', 'Mackerel'],
      ['2 L', 'Water'],
      ['10', 'Dried chillies, soaked'],
      ['8', 'Shallots'],
      ['2 stalks', 'Lemongrass'],
      ['2 cm', 'Galangal'],
      ['1 tsp', 'Belacan (shrimp paste), toasted'],
      ['3 tbsp', 'Tamarind paste'],
      ['1', 'Torch ginger bud (bunga kantan), halved'],
      ['1 bunch', 'Laksa leaves (daun kesum)'],
      ['500 g', 'Thick rice noodles'],
      ['', 'Cucumber, pineapple, red onion and mint, shredded'],
      ['', 'Hae ko (sweet prawn paste), to serve'],
    ],
    stepRows: [
      'Poach the mackerel in the water for 10 minutes. Remove, flake the flesh and strain the stock.',
      'Blend the chillies, shallots, lemongrass, galangal and belacan into a paste.',
      'Bring the stock back to a boil with the paste, tamarind, torch ginger bud and laksa leaves.',
      'Simmer for 30 minutes, return the flaked fish and season with salt and sugar.',
      'Pour the broth over blanched noodles and top with the shredded vegetables, mint and a spoonful of hae ko.',
    ],
  }),
  recipe({
    id: '005-rojak-buah',
    title: 'Rojak Buah',
    typeId: 'salad',
    description:
      'Fruit and vegetables tossed in a sticky, sweet shrimp paste sauce with peanuts.',
    ingredientRows: [
      ['½', 'Pineapple, cubed'],
      ['1', 'Green mango, cubed'],
      ['1', 'Cucumber, cubed'],
      ['1', 'Jicama (sengkuang), cubed'],
      ['1', 'Green apple, cubed'],
      ['3 tbsp', 'Hae ko (sweet prawn paste)'],
      ['2 tbsp', 'Palm sugar'],
      ['1 tbsp', 'Tamarind juice'],
      ['1 tsp', 'Chilli paste'],
      ['3 tbsp', 'Roasted peanuts, crushed'],
      ['1 tsp', 'Toasted sesame seeds'],
    ],
    stepRows: [
      'Simmer the hae ko, palm sugar, tamarind juice and chilli paste with a splash of water until thick, then cool.',
      'Toss the fruit and vegetables with the sauce just before serving.',
      'Top with the crushed peanuts and sesame seeds.',
    ],
  }),
  recipe({
    id: '006-cendol',
    title: 'Cendol',
    typeId: 'dessert',
    description:
      'Pandan jelly with coconut milk, gula melaka syrup and shaved ice.',
    ingredientRows: [
      ['10', 'Pandan leaves'],
      ['500 ml', 'Water'],
      ['60 g', 'Mung bean starch (tepung hoen kwe)'],
      ['200 g', 'Gula melaka (palm sugar)'],
      ['400 ml', 'Coconut milk'],
      ['¼ tsp', 'Salt'],
      ['', 'Shaved ice'],
      ['½ cup', 'Cooked red beans (optional)'],
    ],
    stepRows: [
      'Blend the pandan leaves with the water, strain, and whisk the juice with the mung bean starch.',
      'Cook over medium heat, stirring, until thick and glossy.',
      'Press the mixture through a cendol press or colander into a bowl of ice water to set.',
      'Simmer the gula melaka with an equal amount of water until syrupy.',
      'Warm the coconut milk with the salt, then cool.',
      'Layer the syrup, cendol, red beans and shaved ice in a bowl and pour the coconut milk over.',
    ],
  }),
  recipe({
    id: '007-onde-onde',
    title: 'Onde-Onde',
    typeId: 'dessert',
    description:
      'Pandan glutinous rice balls filled with gula melaka and rolled in coconut.',
    ingredientRows: [
      ['225 g', 'Glutinous rice flour'],
      ['200 ml', 'Pandan juice'],
      ['1 pinch', 'Salt'],
      ['150 g', 'Gula melaka, finely chopped'],
      ['1 cup', 'Grated coconut'],
    ],
    stepRows: [
      'Steam the grated coconut with a pinch of salt for 5 minutes, then cool.',
      'Knead the flour, salt and pandan juice into a smooth, soft dough.',
      'Wrap a little gula melaka in each small ball of dough and seal it well.',
      'Boil the balls until they float, then 1 minute more.',
      'Drain and roll them in the grated coconut while warm.',
    ],
  }),
  recipe({
    id: '008-teh-tarik',
    title: 'Teh Tarik',
    typeId: 'beverage',
    description: 'Strong black tea and condensed milk, pulled until frothy.',
    ingredientRows: [
      ['2 tbsp', 'Ceylon loose-leaf black tea'],
      ['500 ml', 'Boiling water'],
      ['4 tbsp', 'Sweetened condensed milk'],
      ['2 tbsp', 'Evaporated milk'],
    ],
    stepRows: [
      'Steep the tea in the boiling water for 5 minutes, then strain.',
      'Stir in the condensed and evaporated milk.',
      'Pour the tea back and forth between two jugs from a height, 4 or 5 times, until frothy.',
      'Serve hot in glasses.',
    ],
  }),
];

export default sampleRecipes;
