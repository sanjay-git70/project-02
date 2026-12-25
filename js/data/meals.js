/**
 * Lowspark curated low-salt meal catalog.
 * Sodium values are per serving and reflect sum of listed ingredient estimates.
 */

export const MEALS = [
  // Breakfast (4)
  {
    id: "citrus-berry-oats",
    title: "Citrus Berry Steel-Cut Oats",
    category: "breakfast",
    prepMinutes: 20,
    calories: 340,
    servingsBase: 1,
    sodiumMg: 24,
    image: "/src/assets/images/meal_berry_oats_1798204554349.jpg",
    illustrationIcon: "bowl",
    summary:
      "Warm steel-cut oats brightened with fresh orange zest, blueberries, strawberries, and toasted almonds.",
    ingredients: [
      { item: "Steel-cut oats, dry", amount: 0.5, unit: "cup", sodiumMg: 4 },
      { item: "Water or unsalted almond milk", amount: 1.5, unit: "cups", sodiumMg: 12 },
      { item: "Fresh blueberries", amount: 0.5, unit: "cup", sodiumMg: 1 },
      { item: "Fresh strawberries, sliced", amount: 0.5, unit: "cup", sodiumMg: 1 },
      { item: "Unsalted slivered almonds", amount: 2, unit: "tbsp", sodiumMg: 2 },
      { item: "Orange zest and fresh mint", amount: 1, unit: "tsp", sodiumMg: 0 },
      { item: "Ground cinnamon", amount: 0.25, unit: "tsp", sodiumMg: 4 },
    ],
    steps: [
      "Bring water or unsalted almond milk to a gentle simmer in a small saucepan.",
      "Stir in steel-cut oats and cinnamon, reduce heat to low, and simmer uncovered for 15–18 minutes, stirring occasionally.",
      "Toast slivered almonds in a dry skillet over medium heat for 2 minutes until fragrant.",
      "Spoon oats into a warmed bowl and top with berries, orange zest, almonds, and fresh mint leaves.",
    ],
    tip: "Orange zest and cinnamon add aromatic sweetness so you need zero salt and less sugar.",
  },
  {
    id: "herb-avocado-poached-egg",
    title: "Dill Avocado & Poached Eggs",
    category: "breakfast",
    prepMinutes: 12,
    calories: 390,
    servingsBase: 1,
    sodiumMg: 195,
    image: "/src/assets/images/meal_avocado_egg_1798204554621.jpg",
    illustrationIcon: "egg",
    summary:
      "Soft-poached eggs over mashed avocado, lemon zest, and dill on low-sodium seeded whole-grain toast.",
    ingredients: [
      { item: "Low-sodium whole-grain bread", amount: 1, unit: "slice", sodiumMg: 45 },
      { item: "Large eggs", amount: 2, unit: "eggs", sodiumMg: 140 },
      { item: "Ripe avocado", amount: 0.5, unit: "whole", sodiumMg: 5 },
      { item: "Fresh lemon juice and zest", amount: 1, unit: "tsp", sodiumMg: 0 },
      { item: "Fresh dill and microgreens", amount: 2, unit: "tbsp", sodiumMg: 3 },
      { item: "Cracked black pepper", amount: 0.25, unit: "tsp", sodiumMg: 2 },
    ],
    steps: [
      "Bring a shallow pan of water to a bare simmer and add a splash of white vinegar (no salt needed).",
      "Crack each egg into a small cup, slide gently into the water, and poach for 3 minutes until whites set.",
      "Mash avocado with lemon juice, half the dill, and cracked black pepper.",
      "Toast bread until crisp, spread with avocado, top with poached eggs, remaining herbs, and lemon zest.",
    ],
    tip: "Check the bread label for loaves under 80 mg sodium per slice—regular bread can add over 200 mg alone.",
  },
  {
    id: "ginger-mango-chia",
    title: "Ginger Mango Chia Bowl",
    category: "breakfast",
    prepMinutes: 10,
    calories: 310,
    servingsBase: 1,
    sodiumMg: 62,
    image: null,
    illustrationIcon: "citrus",
    summary:
      "Chilled chia pudding made with plain unsalted yogurt, ripe mango, grated ginger, and lime.",
    ingredients: [
      { item: "Chia seeds", amount: 3, unit: "tbsp", sodiumMg: 6 },
      { item: "Plain unsalted Greek yogurt", amount: 0.5, unit: "cup", sodiumMg: 44 },
      { item: "Unsweetened coconut milk beverage", amount: 0.5, unit: "cup", sodiumMg: 8 },
      { item: "Ripe mango, diced", amount: 0.5, unit: "cup", sodiumMg: 2 },
      { item: "Fresh ginger, finely grated", amount: 0.5, unit: "tsp", sodiumMg: 1 },
      { item: "Lime zest and unsalted pumpkin seeds", amount: 1, unit: "tbsp", sodiumMg: 1 },
    ],
    steps: [
      "Whisk chia seeds, coconut milk beverage, yogurt, and grated ginger in a jar until smooth.",
      "Cover and chill at least 4 hours or overnight so the chia seeds thicken evenly.",
      "Top with diced mango, fresh lime zest, and unsalted pumpkin seeds just before serving.",
    ],
    tip: "Fresh ginger and lime zest wake up morning flavors without relying on salted toppings.",
  },
  {
    id: "cardamom-apple-buckwheat",
    title: "Cardamom Apple Buckwheat Cakes",
    category: "breakfast",
    prepMinutes: 18,
    calories: 360,
    servingsBase: 1,
    sodiumMg: 78,
    image: null,
    illustrationIcon: "leaf",
    summary:
      "Griddle cakes built with buckwheat flour, grated apple, cardamom, and low-sodium baking powder.",
    ingredients: [
      { item: "Buckwheat flour", amount: 0.5, unit: "cup", sodiumMg: 7 },
      { item: "Low-sodium baking powder", amount: 1, unit: "tsp", sodiumMg: 2 },
      { item: "Egg white", amount: 1, unit: "large", sodiumMg: 55 },
      { item: "Unsalted milk", amount: 0.35, unit: "cup", sodiumMg: 12 },
      { item: "Crisp apple, grated", amount: 0.5, unit: "cup", sodiumMg: 1 },
      { item: "Ground cardamom", amount: 0.25, unit: "tsp", sodiumMg: 1 },
    ],
    steps: [
      "Stir buckwheat flour, low-sodium baking powder, and cardamom in a mixing bowl.",
      "Whisk egg white with milk and fold in grated apple until just combined.",
      "Cook small ladlefuls on a lightly oiled nonstick skillet over medium heat for 2–3 minutes per side.",
      "Serve warm with extra sliced apple or a teaspoon of pure maple syrup.",
    ],
    tip: "Switching to sodium-free baking powder cuts 250+ mg of sodium compared to standard pancake mixes.",
  },

  // Lunch (4)
  {
    id: "mediterranean-harvest-bowl",
    title: "Farro & Chickpea Harvest Bowl",
    category: "lunch",
    prepMinutes: 15,
    calories: 440,
    servingsBase: 1,
    sodiumMg: 138,
    image: "/src/assets/images/meal_harvest_bowl_1798204551639.jpg",
    illustrationIcon: "bowl",
    summary:
      "Nutty farro, spiced crispy chickpeas, cucumber, cherry tomatoes, spinach, and lemon-tahini drizzle.",
    ingredients: [
      { item: "Cooked farro (unsalted water)", amount: 0.75, unit: "cup", sodiumMg: 5 },
      { item: "No-salt-added chickpeas, rinsed", amount: 0.5, unit: "cup", sodiumMg: 18 },
      { item: "Baby spinach", amount: 1, unit: "cup", sodiumMg: 24 },
      { item: "Cucumber and cherry tomatoes", amount: 1, unit: "cup", sodiumMg: 9 },
      { item: "Tahini", amount: 1.5, unit: "tbsp", sodiumMg: 18 },
      { item: "Fresh parsley and garlic powder", amount: 2, unit: "tbsp", sodiumMg: 4 },
      { item: "Roasted paprika + lemon juice", amount: 1, unit: "tbsp", sodiumMg: 60 },
    ],
    steps: [
      "Toss rinsed chickpeas with smoked paprika, garlic powder, and a teaspoon of olive oil.",
      "Roast or pan-crisp chickpeas at 200°C (400°F) for 12 minutes until golden.",
      "Whisk tahini, lemon juice, and 2 tablespoons warm water until pourable.",
      "Layer spinach, farro, diced cucumber, halved tomatoes, and chickpeas in a bowl. Drizzle with tahini and top with chopped parsley.",
    ],
    tip: "Choosing no-salt-added chickpeas and rinsing them well cuts sodium by more than 85%.",
  },
  {
    id: "herb-baked-lemon-salmon",
    title: "Herb-Baked Lemon Salmon",
    category: "lunch",
    prepMinutes: 22,
    calories: 465,
    servingsBase: 1,
    sodiumMg: 112,
    image: "/src/assets/images/meal_lemon_salmon_1798204556248.jpg",
    illustrationIcon: "fish",
    summary:
      "Wild salmon roasted with fresh thyme and charred lemon beside steamed broccolini and fluffy quinoa.",
    ingredients: [
      { item: "Wild salmon fillet", amount: 140, unit: "g", sodiumMg: 78 },
      { item: "Broccolini florets", amount: 1, unit: "cup", sodiumMg: 26 },
      { item: "Cooked quinoa (unsalted)", amount: 0.75, unit: "cup", sodiumMg: 6 },
      { item: "Fresh thyme sprigs", amount: 3, unit: "sprigs", sodiumMg: 1 },
      { item: "Lemon slices and olive oil", amount: 1, unit: "tbsp", sodiumMg: 0 },
      { item: "Cracked black pepper", amount: 0.25, unit: "tsp", sodiumMg: 1 },
    ],
    steps: [
      "Heat oven to 200°C (400°F). Pat salmon dry and brush with olive oil, thyme leaves, and black pepper.",
      "Top fillet with thin lemon slices and roast for 12–14 minutes until salmon flakes gently.",
      "Steam broccolini over simmering water for 4 minutes until crisp-tender.",
      "Plate salmon alongside broccolini and warm quinoa, finishing with a squeeze of roasted lemon.",
    ],
    tip: "Broiling the lemon slice for 1 minute adds deep savory brightness with no added salt.",
  },
  {
    id: "smoky-pepper-turkey-wrap",
    title: "Smoky Pepper Turkey Lettuce Wraps",
    category: "lunch",
    prepMinutes: 14,
    calories: 350,
    servingsBase: 1,
    sodiumMg: 168,
    image: null,
    illustrationIcon: "leaf",
    summary:
      "Pan-seared ground turkey tossed with cumin, bell pepper, scallions, and crunchy romaine cups.",
    ingredients: [
      { item: "Lean ground turkey (unseasoned)", amount: 130, unit: "g", sodiumMg: 88 },
      { item: "Romaine lettuce leaves", amount: 4, unit: "leaves", sodiumMg: 12 },
      { item: "Red bell pepper, diced", amount: 0.5, unit: "cup", sodiumMg: 3 },
      { item: "Scallions and cilantro", amount: 0.25, unit: "cup", sodiumMg: 6 },
      { item: "Unsalted plain yogurt", amount: 2, unit: "tbsp", sodiumMg: 15 },
      { item: "Cumin, oregano, lime juice", amount: 1, unit: "tsp", sodiumMg: 4 },
      { item: "No-salt tomato paste", amount: 1, unit: "tbsp", sodiumMg: 40 },
    ],
    steps: [
      "Cook unseasoned ground turkey in a lightly oiled skillet over medium-high heat for 5–6 minutes.",
      "Add diced bell pepper, cumin, oregano, and tomato paste; sauté 3 minutes more.",
      "Remove from heat and stir in lime juice and chopped scallions.",
      "Spoon into crisp romaine cups and top with unsalted yogurt and fresh cilantro.",
    ],
    tip: "Fresh ground turkey instead of deli turkey slices saves 600–800 mg of sodium per lunch.",
  },
  {
    id: "cucumber-mint-soba",
    title: "Sesame Citrus Buckwheat Salad",
    category: "lunch",
    prepMinutes: 15,
    calories: 380,
    servingsBase: 1,
    sodiumMg: 92,
    image: null,
    illustrationIcon: "citrus",
    summary:
      "Chilled noodles dressed in rice vinegar, toasted sesame oil, orange juice, ginger, and snap peas.",
    ingredients: [
      { item: "Sodium-free 100% buckwheat noodles", amount: 75, unit: "g", sodiumMg: 12 },
      { item: "Sugar snap peas, sliced", amount: 0.75, unit: "cup", sodiumMg: 4 },
      { item: "English cucumber, julienned", amount: 0.5, unit: "cup", sodiumMg: 2 },
      { item: "Fresh mint and basil", amount: 0.25, unit: "cup", sodiumMg: 3 },
      { item: "Unseasoned rice vinegar", amount: 1.5, unit: "tbsp", sodiumMg: 1 },
      { item: "Toasted sesame oil", amount: 2, unit: "tsp", sodiumMg: 0 },
      { item: "Low-sodium tamari", amount: 0.5, unit: "tsp", sodiumMg: 70 },
    ],
    steps: [
      "Boil buckwheat noodles in unsalted water per package instructions, then rinse well under cold water.",
      "Blanch snap peas for 45 seconds and cool quickly under cold water.",
      "Whisk rice vinegar, sesame oil, orange juice, grated ginger, and half a teaspoon of low-sodium tamari.",
      "Toss chilled noodles, snap peas, cucumber, and fresh herbs with the dressing just before eating.",
    ],
    tip: "A splash of unseasoned rice vinegar and toasted sesame oil delivers deep savory flavor with minimal tamari.",
  },

  // Dinner (4)
  {
    id: "lemon-rosemary-chicken",
    title: "Lemon-Rosemary Chicken & Sweet Potato",
    category: "dinner",
    prepMinutes: 28,
    calories: 480,
    servingsBase: 1,
    sodiumMg: 146,
    image: "/src/assets/images/meal_garlic_chicken_1798204555927.jpg",
    illustrationIcon: "flame",
    summary:
      "Grilled chicken breast with fresh rosemary, roasted sweet potatoes, green beans, and crispy garlic chips.",
    ingredients: [
      { item: "Skinless chicken breast (no broth added)", amount: 150, unit: "g", sodiumMg: 98 },
      { item: "Sweet potato, cubed", amount: 1, unit: "cup", sodiumMg: 36 },
      { item: "Fresh green beans", amount: 1, unit: "cup", sodiumMg: 6 },
      { item: "Garlic cloves, thinly sliced", amount: 2, unit: "cloves", sodiumMg: 1 },
      { item: "Fresh rosemary and lemon zest", amount: 1, unit: "tbsp", sodiumMg: 2 },
      { item: "Olive oil and cracked pepper", amount: 1, unit: "tbsp", sodiumMg: 3 },
    ],
    steps: [
      "Heat oven to 210°C (410°F). Toss sweet potato cubes with half the olive oil, black pepper, and roast for 22 minutes.",
      "Rub chicken breast with minced rosemary, lemon zest, pepper, and remaining olive oil; sear or grill 5–6 minutes per side until cooked through.",
      "Gently crisp sliced garlic in a pan for 1 minute, then toss in steamed green beans for 2 minutes.",
      "Slice chicken and serve with sweet potatoes and garlicky green beans.",
    ],
    tip: "Look for air-chilled chicken without 'enhanced with broth' wording, which can hide 300+ mg of sodium.",
  },
  {
    id: "herbed-red-lentil-stew",
    title: "Herbed Red Lentil & Spinach Stew",
    category: "dinner",
    prepMinutes: 30,
    calories: 410,
    servingsBase: 1,
    sodiumMg: 118,
    image: "/src/assets/images/meal_lentil_stew_1798204555964.jpg",
    illustrationIcon: "pot",
    summary:
      "Velvety red lentils simmered with carrots, turmeric, baby spinach, lemon wedge, and unsalted yogurt.",
    ingredients: [
      { item: "Split red lentils, rinsed", amount: 0.5, unit: "cup", sodiumMg: 6 },
      { item: "No-salt-added vegetable broth", amount: 1.5, unit: "cups", sodiumMg: 25 },
      { item: "Carrot and yellow onion, diced", amount: 0.75, unit: "cup", sodiumMg: 34 },
      { item: "Baby spinach", amount: 1, unit: "cup", sodiumMg: 24 },
      { item: "Unsalted plain yogurt", amount: 2, unit: "tbsp", sodiumMg: 15 },
      { item: "Turmeric, cumin, black pepper", amount: 1, unit: "tsp", sodiumMg: 4 },
      { item: "Fresh cilantro and lemon juice", amount: 2, unit: "tbsp", sodiumMg: 10 },
    ],
    steps: [
      "Sauté diced onion and carrot in olive oil over medium heat for 5 minutes until softened.",
      "Stir in turmeric, cumin, and cracked pepper for 30 seconds until aromatic.",
      "Add rinsed red lentils and no-salt-added broth. Simmer gently for 18–20 minutes until creamy.",
      "Fold in baby spinach until wilted. Serve finished with fresh lemon juice, cilantro, and a swirl of unsalted yogurt.",
    ],
    tip: "Finishing stews with fresh lemon right before eating brightens every spoonful without reaching for the salt cellar.",
  },
  {
    id: "garlic-herb-cod-skillet",
    title: "Tomato & Basil Baked Cod",
    category: "dinner",
    prepMinutes: 25,
    calories: 375,
    servingsBase: 1,
    sodiumMg: 129,
    image: null,
    illustrationIcon: "fish",
    summary:
      "Flaky cod baked in crushed unsalted tomatoes with sweet basil, fennel seed, garlic, and zucchini.",
    ingredients: [
      { item: "Fresh cod fillet", amount: 150, unit: "g", sodiumMg: 92 },
      { item: "No-salt crushed tomatoes", amount: 0.75, unit: "cup", sodiumMg: 22 },
      { item: "Zucchini, half-moons", amount: 1, unit: "cup", sodiumMg: 10 },
      { item: "Fresh basil leaves", amount: 0.25, unit: "cup", sodiumMg: 2 },
      { item: "Garlic and crushed fennel seed", amount: 1, unit: "tsp", sodiumMg: 2 },
      { item: "Extra-virgin olive oil", amount: 1, unit: "tbsp", sodiumMg: 1 },
    ],
    steps: [
      "Heat oven to 195°C (385°F). Simmer garlic, fennel seed, zucchini, and unsalted crushed tomatoes in an oven-safe skillet for 6 minutes.",
      "Nestle the cod fillet into the sauce, brush with olive oil, and crack fresh black pepper over the top.",
      "Bake uncovered for 12–14 minutes until cod flakes cleanly with a fork.",
      "Scatter torn basil over the pan and serve straight from the skillet.",
    ],
    tip: "Fennel seed and sweet basil give slow-simmered depth to no-salt tomato sauce.",
  },
  {
    id: "mushroom-thyme-polenta",
    title: "Roasted Mushroom & Thyme Polenta",
    category: "dinner",
    prepMinutes: 26,
    calories: 405,
    servingsBase: 1,
    sodiumMg: 84,
    image: null,
    illustrationIcon: "pot",
    summary:
      "Creamy unsalted cornmeal polenta topped with golden roasted mushrooms, shallots, thyme, and black pepper.",
    ingredients: [
      { item: "Coarse yellow cornmeal (polenta)", amount: 0.35, unit: "cup", sodiumMg: 4 },
      { item: "Cremini mushrooms, sliced", amount: 1.5, unit: "cups", sodiumMg: 12 },
      { item: "Shallot and garlic, sliced", amount: 0.25, unit: "cup", sodiumMg: 5 },
      { item: "Unsalted butter", amount: 1, unit: "tbsp", sodiumMg: 2 },
      { item: "Grated Swiss cheese (naturally low-Na)", amount: 1.5, unit: "tbsp", sodiumMg: 56 },
      { item: "Fresh thyme and balsamic glaze", amount: 1, unit: "tsp", sodiumMg: 5 },
    ],
    steps: [
      "Roast mushrooms and shallots on a hot sheet pan at 215°C (420°F) for 16 minutes with olive oil and thyme until deeply browned.",
      "Bring 1.25 cups water to a simmer and whisk in cornmeal in a thin steady stream.",
      "Stir polenta over low heat for 12–15 minutes until smooth, then finish with unsalted butter and Swiss cheese.",
      "Spoon warm polenta into a bowl, pile roasted mushrooms on top, and drizzle with balsamic.",
    ],
    tip: "Naturally browned mushrooms and Swiss cheese provide rich umami at a fraction of parmesan's sodium.",
  },
];

export const CATEGORY_OPTIONS = [
  { id: "all", label: "All" },
  { id: "breakfast", label: "Breakfast" },
  { id: "lunch", label: "Lunch" },
  { id: "dinner", label: "Dinner" },
];

export function formatCategory(category) {
  if (!category) return "";
  return category.charAt(0).toUpperCase() + category.slice(1);
}

export function getSodiumLabel(sodiumMg) {
  if (sodiumMg <= 120) return { label: "Very low", className: "" };
  if (sodiumMg <= 180) return { label: "Low sodium", className: "" };
  return { label: "Moderate", className: "is-moderate" };
}
