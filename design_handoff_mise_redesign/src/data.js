// Mock data — meals, week plan, settings
// Mirrors the shape of the real types from frontend/src/lib/types.ts

const TAGS_POOL = ['high-protein', 'chicken', 'beef', 'fish', 'vegetarian', 'meal-prep', 'quick', 'oven', 'stovetop', 'no-cook', 'comfort', 'spicy'];

const MEALS = [
  {
    id: 1,
    name: 'Honey-Garlic Chicken Bowl',
    serving_count: 4,
    prep_time_minutes: 35,
    tags: ['chicken', 'asian', 'high-protein', 'meal-prep', 'oven'],
    photo_path: null,
    notes: 'Marinate chicken at least 30 min. Sauce thickens fast — pull from heat early.',
    ingredients: [
      { name: 'Chicken thigh, boneless', quantity_description: '2 lb', category: 'protein', calories: 1120, protein_g: 136, carbs_g: 0, fat_g: 64 },
      { name: 'Jasmine rice, dry', quantity_description: '2 cups', category: 'grains', calories: 1300, protein_g: 24, carbs_g: 290, fat_g: 2 },
      { name: 'Broccoli florets', quantity_description: '4 cups', category: 'produce', calories: 130, protein_g: 11, carbs_g: 24, fat_g: 1.5 },
      { name: 'Honey', quantity_description: '4 tbsp', category: 'pantry', calories: 260, protein_g: 0, carbs_g: 68, fat_g: 0 },
      { name: 'Garlic cloves', quantity_description: '8', category: 'produce', calories: 36, protein_g: 1.6, carbs_g: 8, fat_g: 0 },
      { name: 'Soy sauce, low sodium', quantity_description: '4 tbsp', category: 'condiments', calories: 40, protein_g: 6, carbs_g: 4, fat_g: 0 },
      { name: 'Sesame oil', quantity_description: '2 tbsp', category: 'pantry', calories: 240, protein_g: 0, carbs_g: 0, fat_g: 28 },
    ],
  },
  {
    id: 2,
    name: 'Sheet-Pan Salmon & Asparagus',
    serving_count: 2,
    prep_time_minutes: 20,
    tags: ['fish', 'salmon', 'mediterranean', 'oven', 'high-protein', 'quick', 'fresh'],
    photo_path: null,
    notes: 'High heat, 12 min. Squeeze lemon at the end, not before.',
    ingredients: [
      { name: 'Salmon fillet', quantity_description: '12 oz', category: 'protein', calories: 720, protein_g: 80, carbs_g: 0, fat_g: 44 },
      { name: 'Asparagus', quantity_description: '1 lb', category: 'produce', calories: 90, protein_g: 10, carbs_g: 18, fat_g: 0.6 },
      { name: 'Olive oil', quantity_description: '2 tbsp', category: 'pantry', calories: 240, protein_g: 0, carbs_g: 0, fat_g: 28 },
      { name: 'Lemon', quantity_description: '1', category: 'produce', calories: 22, protein_g: 1, carbs_g: 7, fat_g: 0 },
      { name: 'Capers', quantity_description: '2 tbsp', category: 'condiments', calories: 4, protein_g: 0.4, carbs_g: 1, fat_g: 0 },
    ],
  },
  {
    id: 3,
    name: 'Beef & Black-Bean Chili',
    serving_count: 6,
    prep_time_minutes: 75,
    tags: ['beef', 'tex-mex', 'stovetop', 'meal-prep', 'comfort', 'spicy', 'weekend-project'],
    photo_path: null,
    notes: 'Bloom spices in fat before adding tomato. Better on day 2.',
    ingredients: [
      { name: 'Ground beef, 90/10', quantity_description: '2 lb', category: 'protein', calories: 1600, protein_g: 180, carbs_g: 0, fat_g: 90 },
      { name: 'Black beans, canned', quantity_description: '2 cans', category: 'pantry', calories: 440, protein_g: 28, carbs_g: 80, fat_g: 2 },
      { name: 'Fire-roasted tomatoes', quantity_description: '2 cans', category: 'pantry', calories: 160, protein_g: 8, carbs_g: 36, fat_g: 0 },
      { name: 'Yellow onion', quantity_description: '2', category: 'produce', calories: 88, protein_g: 2.4, carbs_g: 22, fat_g: 0 },
      { name: 'Chili powder', quantity_description: '3 tbsp', category: 'pantry', calories: 72, protein_g: 3, carbs_g: 12, fat_g: 4 },
      { name: 'Cumin', quantity_description: '2 tbsp', category: 'pantry', calories: 45, protein_g: 2, carbs_g: 6, fat_g: 3 },
      { name: 'Beef broth', quantity_description: '2 cups', category: 'pantry', calories: 30, protein_g: 6, carbs_g: 0, fat_g: 1 },
    ],
  },
  {
    id: 4,
    name: 'Greek Yogurt Parfait',
    serving_count: 1,
    prep_time_minutes: 5,
    tags: ['vegetarian', 'eggs', 'american', 'no-cook', 'quick', 'high-protein', 'fresh'],
    photo_path: null,
    notes: 'Build right before eating so the granola stays crunchy.',
    ingredients: [
      { name: 'Greek yogurt, 2%', quantity_description: '1 cup', category: 'dairy', calories: 150, protein_g: 20, carbs_g: 8, fat_g: 4 },
      { name: 'Granola', quantity_description: '1/4 cup', category: 'grains', calories: 140, protein_g: 4, carbs_g: 22, fat_g: 5 },
      { name: 'Blueberries', quantity_description: '1/2 cup', category: 'produce', calories: 40, protein_g: 0.5, carbs_g: 10, fat_g: 0 },
      { name: 'Honey', quantity_description: '1 tsp', category: 'pantry', calories: 21, protein_g: 0, carbs_g: 6, fat_g: 0 },
    ],
  },
  {
    id: 5,
    name: 'Spicy Tofu Stir-Fry',
    serving_count: 3,
    prep_time_minutes: 25,
    tags: ['vegetarian', 'tofu', 'asian', 'stovetop', 'spicy', 'quick', 'fresh'],
    photo_path: null,
    notes: 'Press tofu hard. Don\u2019t crowd the pan or it steams instead of browning.',
    ingredients: [
      { name: 'Extra-firm tofu', quantity_description: '14 oz', category: 'protein', calories: 380, protein_g: 42, carbs_g: 8, fat_g: 22 },
      { name: 'Bok choy', quantity_description: '4 cups', category: 'produce', calories: 36, protein_g: 4, carbs_g: 6, fat_g: 0 },
      { name: 'Bell pepper', quantity_description: '2', category: 'produce', calories: 60, protein_g: 2, carbs_g: 14, fat_g: 0 },
      { name: 'Garlic chili paste', quantity_description: '3 tbsp', category: 'condiments', calories: 30, protein_g: 1, carbs_g: 6, fat_g: 0 },
      { name: 'Brown rice, dry', quantity_description: '1 cup', category: 'grains', calories: 680, protein_g: 14, carbs_g: 142, fat_g: 5 },
      { name: 'Toasted sesame oil', quantity_description: '1 tbsp', category: 'pantry', calories: 120, protein_g: 0, carbs_g: 0, fat_g: 14 },
    ],
  },
  {
    id: 6,
    name: 'Overnight Oats with Berries',
    serving_count: 1,
    prep_time_minutes: 5,
    tags: ['vegetarian', 'american', 'no-cook', 'meal-prep'],
    photo_path: null,
    ingredients: [
      { name: 'Rolled oats', quantity_description: '1/2 cup', category: 'grains', calories: 150, protein_g: 5, carbs_g: 27, fat_g: 3 },
      { name: 'Almond milk', quantity_description: '3/4 cup', category: 'dairy', calories: 30, protein_g: 1, carbs_g: 1, fat_g: 2.5 },
      { name: 'Chia seeds', quantity_description: '1 tbsp', category: 'pantry', calories: 60, protein_g: 2, carbs_g: 5, fat_g: 4 },
      { name: 'Mixed berries', quantity_description: '1/2 cup', category: 'produce', calories: 35, protein_g: 0.5, carbs_g: 9, fat_g: 0 },
      { name: 'Maple syrup', quantity_description: '1 tsp', category: 'pantry', calories: 17, protein_g: 0, carbs_g: 4, fat_g: 0 },
    ],
  },
  {
    id: 7,
    name: 'Turkey Lettuce Wraps',
    serving_count: 4,
    prep_time_minutes: 20,
    tags: ['turkey', 'asian', 'high-protein', 'stovetop', 'quick', 'fresh'],
    photo_path: null,
    ingredients: [
      { name: 'Ground turkey, 93/7', quantity_description: '1.5 lb', category: 'protein', calories: 1040, protein_g: 160, carbs_g: 0, fat_g: 40 },
      { name: 'Butter lettuce', quantity_description: '2 heads', category: 'produce', calories: 30, protein_g: 2, carbs_g: 6, fat_g: 0 },
      { name: 'Water chestnuts', quantity_description: '1 can', category: 'pantry', calories: 60, protein_g: 2, carbs_g: 14, fat_g: 0 },
      { name: 'Hoisin sauce', quantity_description: '3 tbsp', category: 'condiments', calories: 120, protein_g: 2, carbs_g: 30, fat_g: 0 },
      { name: 'Ginger', quantity_description: '1 inch', category: 'produce', calories: 6, protein_g: 0.2, carbs_g: 1, fat_g: 0 },
      { name: 'Green onions', quantity_description: '4', category: 'produce', calories: 12, protein_g: 0.5, carbs_g: 3, fat_g: 0 },
    ],
  },
  {
    id: 8,
    name: 'Cauliflower & Chickpea Curry',
    serving_count: 4,
    prep_time_minutes: 40,
    tags: ['vegetarian', 'indian', 'stovetop', 'meal-prep', 'spicy', 'comfort'],
    photo_path: null,
    ingredients: [
      { name: 'Cauliflower head', quantity_description: '1 large', category: 'produce', calories: 150, protein_g: 12, carbs_g: 30, fat_g: 2 },
      { name: 'Chickpeas, canned', quantity_description: '2 cans', category: 'pantry', calories: 480, protein_g: 24, carbs_g: 80, fat_g: 8 },
      { name: 'Coconut milk', quantity_description: '1 can', category: 'pantry', calories: 440, protein_g: 4, carbs_g: 8, fat_g: 44 },
      { name: 'Curry paste', quantity_description: '3 tbsp', category: 'condiments', calories: 60, protein_g: 1, carbs_g: 8, fat_g: 3 },
      { name: 'Basmati rice, dry', quantity_description: '1.5 cups', category: 'grains', calories: 1000, protein_g: 20, carbs_g: 220, fat_g: 2 },
      { name: 'Spinach', quantity_description: '6 oz', category: 'produce', calories: 40, protein_g: 5, carbs_g: 6, fat_g: 0 },
    ],
  },
  {
    id: 9,
    name: 'Steak Frites with Chimichurri',
    serving_count: 2,
    prep_time_minutes: 30,
    tags: ['beef', 'argentinian', 'stovetop', 'oven', 'comfort', 'fresh'],
    photo_path: null,
    ingredients: [
      { name: 'Flat-iron steak', quantity_description: '1 lb', category: 'protein', calories: 1000, protein_g: 100, carbs_g: 0, fat_g: 64 },
      { name: 'Russet potatoes', quantity_description: '2 large', category: 'produce', calories: 340, protein_g: 8, carbs_g: 76, fat_g: 0 },
      { name: 'Parsley', quantity_description: '1 cup', category: 'produce', calories: 22, protein_g: 2, carbs_g: 4, fat_g: 0 },
      { name: 'Olive oil', quantity_description: '4 tbsp', category: 'pantry', calories: 480, protein_g: 0, carbs_g: 0, fat_g: 56 },
      { name: 'Red wine vinegar', quantity_description: '2 tbsp', category: 'condiments', calories: 6, protein_g: 0, carbs_g: 0, fat_g: 0 },
    ],
  },
  {
    id: 10,
    name: 'Shrimp Pad Thai',
    serving_count: 3,
    prep_time_minutes: 30,
    tags: ['shrimp', 'thai', 'stovetop', 'quick', 'fresh'],
    photo_path: null,
    ingredients: [
      { name: 'Shrimp, peeled', quantity_description: '1 lb', category: 'protein', calories: 470, protein_g: 90, carbs_g: 0, fat_g: 10 },
      { name: 'Rice noodles', quantity_description: '8 oz', category: 'grains', calories: 820, protein_g: 14, carbs_g: 180, fat_g: 1 },
      { name: 'Bean sprouts', quantity_description: '2 cups', category: 'produce', calories: 60, protein_g: 6, carbs_g: 12, fat_g: 0 },
      { name: 'Eggs', quantity_description: '2', category: 'dairy', calories: 140, protein_g: 12, carbs_g: 0, fat_g: 10 },
      { name: 'Peanuts', quantity_description: '1/2 cup', category: 'pantry', calories: 420, protein_g: 18, carbs_g: 12, fat_g: 36 },
      { name: 'Tamarind paste', quantity_description: '2 tbsp', category: 'condiments', calories: 70, protein_g: 0, carbs_g: 18, fat_g: 0 },
      { name: 'Fish sauce', quantity_description: '2 tbsp', category: 'condiments', calories: 12, protein_g: 2, carbs_g: 1, fat_g: 0 },
    ],
  },
  {
    id: 11,
    name: 'Mediterranean Quinoa Salad',
    serving_count: 4,
    prep_time_minutes: 20,
    tags: ['vegetarian', 'mediterranean', 'no-cook', 'meal-prep'],
    photo_path: null,
    ingredients: [
      { name: 'Quinoa, dry', quantity_description: '1 cup', category: 'grains', calories: 620, protein_g: 24, carbs_g: 108, fat_g: 10 },
      { name: 'Cucumber', quantity_description: '1', category: 'produce', calories: 30, protein_g: 1, carbs_g: 7, fat_g: 0 },
      { name: 'Cherry tomatoes', quantity_description: '2 cups', category: 'produce', calories: 60, protein_g: 3, carbs_g: 14, fat_g: 0 },
      { name: 'Feta cheese', quantity_description: '4 oz', category: 'dairy', calories: 300, protein_g: 16, carbs_g: 4, fat_g: 24 },
      { name: 'Kalamata olives', quantity_description: '1/2 cup', category: 'pantry', calories: 100, protein_g: 1, carbs_g: 4, fat_g: 10 },
      { name: 'Lemon', quantity_description: '1', category: 'produce', calories: 22, protein_g: 1, carbs_g: 7, fat_g: 0 },
      { name: 'Olive oil', quantity_description: '3 tbsp', category: 'pantry', calories: 360, protein_g: 0, carbs_g: 0, fat_g: 42 },
    ],
  },
  {
    id: 12,
    name: 'Egg White & Spinach Scramble',
    serving_count: 1,
    prep_time_minutes: 8,
    tags: ['eggs', 'mediterranean', 'high-protein', 'stovetop', 'quick', 'fresh'],
    photo_path: null,
    ingredients: [
      { name: 'Egg whites', quantity_description: '4', category: 'dairy', calories: 64, protein_g: 14, carbs_g: 0, fat_g: 0 },
      { name: 'Whole egg', quantity_description: '1', category: 'dairy', calories: 70, protein_g: 6, carbs_g: 0, fat_g: 5 },
      { name: 'Spinach', quantity_description: '2 cups', category: 'produce', calories: 14, protein_g: 2, carbs_g: 2, fat_g: 0 },
      { name: 'Feta cheese', quantity_description: '1 oz', category: 'dairy', calories: 75, protein_g: 4, carbs_g: 1, fat_g: 6 },
      { name: 'Whole wheat toast', quantity_description: '2 slices', category: 'grains', calories: 160, protein_g: 8, carbs_g: 30, fat_g: 2 },
    ],
  },

  {
    id: 13,
    name: 'Sunday Beef Ragu',
    serving_count: 8,
    prep_time_minutes: 180,
    tags: ['beef', 'italian', 'stovetop', 'comfort', 'meal-prep', 'weekend-project'],
    photo_path: null,
    notes: 'Low and slow. Brown beef in batches, deglaze with red wine, then 2.5 hr simmer.',
    ingredients: [
      { name: 'Beef chuck, cubed', quantity_description: '3 lb', category: 'protein', calories: 2400, protein_g: 270, carbs_g: 0, fat_g: 144 },
      { name: 'Yellow onion', quantity_description: '2', category: 'produce', calories: 88, protein_g: 2.4, carbs_g: 22, fat_g: 0 },
      { name: 'Carrots', quantity_description: '3', category: 'produce', calories: 75, protein_g: 1.5, carbs_g: 18, fat_g: 0 },
      { name: 'Celery stalks', quantity_description: '3', category: 'produce', calories: 18, protein_g: 1, carbs_g: 4, fat_g: 0 },
      { name: 'Crushed tomatoes', quantity_description: '2 cans', category: 'pantry', calories: 200, protein_g: 10, carbs_g: 44, fat_g: 0 },
      { name: 'Tomato paste', quantity_description: '3 tbsp', category: 'pantry', calories: 60, protein_g: 3, carbs_g: 13, fat_g: 0 },
      { name: 'Red wine', quantity_description: '1.5 cups', category: 'beverages', calories: 300, protein_g: 0, carbs_g: 9, fat_g: 0 },
      { name: 'Pappardelle, dry', quantity_description: '1 lb', category: 'grains', calories: 1600, protein_g: 56, carbs_g: 320, fat_g: 8 },
      { name: 'Parmesan, grated', quantity_description: '4 oz', category: 'dairy', calories: 460, protein_g: 40, carbs_g: 4, fat_g: 32 },
    ],
  },
  {
    id: 14,
    name: 'Slow-Roasted Pork Shoulder',
    serving_count: 8,
    prep_time_minutes: 300,
    tags: ['pork', 'american', 'oven', 'comfort', 'meal-prep', 'weekend-project'],
    photo_path: null,
    notes: 'Dry brine overnight. 4-5 hr at 300°F covered, then 30 min uncovered to crisp.',
    ingredients: [
      { name: 'Pork shoulder, bone-in', quantity_description: '6 lb', category: 'protein', calories: 4800, protein_g: 460, carbs_g: 0, fat_g: 320 },
      { name: 'Kosher salt', quantity_description: '3 tbsp', category: 'pantry', calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0 },
      { name: 'Brown sugar', quantity_description: '2 tbsp', category: 'pantry', calories: 90, protein_g: 0, carbs_g: 24, fat_g: 0 },
      { name: 'Smoked paprika', quantity_description: '2 tbsp', category: 'pantry', calories: 36, protein_g: 2, carbs_g: 7, fat_g: 1 },
      { name: 'Garlic cloves', quantity_description: '8', category: 'produce', calories: 36, protein_g: 1.6, carbs_g: 8, fat_g: 0 },
      { name: 'Apple cider', quantity_description: '2 cups', category: 'beverages', calories: 240, protein_g: 0, carbs_g: 60, fat_g: 0 },
    ],
  },
];

// Compute derived macros for each meal
function computeMealMacros(meal) {
  const t = meal.ingredients.reduce(
    (a, i) => {
      a.cal += +i.calories || 0;
      a.p += +i.protein_g || 0;
      a.c += +i.carbs_g || 0;
      a.f += +i.fat_g || 0;
      return a;
    },
    { cal: 0, p: 0, c: 0, f: 0 }
  );
  const sc = Math.max(1, meal.serving_count || 1);
  return {
    ...meal,
    total_calories: t.cal,
    total_protein_g: t.p,
    total_carbs_g: t.c,
    total_fat_g: t.f,
    per_serving_calories: t.cal / sc,
    per_serving_protein_g: t.p / sc,
    per_serving_carbs_g: t.c / sc,
    per_serving_fat_g: t.f / sc,
  };
}

const INITIAL_MEALS = MEALS.map(computeMealMacros);

const DEFAULT_SETTINGS = {
  defaults: { default_calories: 2200, default_protein_g: 165, default_carbs_g: 240, default_fat_g: 75 },
  per_day: [
    // Mon = training day
    { day_of_week: 0, calories: 2450, protein_g: 175, carbs_g: 290, fat_g: 75 },
    // Wed = training day
    { day_of_week: 2, calories: 2450, protein_g: 175, carbs_g: 290, fat_g: 75 },
    // Fri = training day
    { day_of_week: 4, calories: 2450, protein_g: 175, carbs_g: 290, fat_g: 75 },
    // Sun = rest day, lower
    { day_of_week: 6, calories: 2000, protein_g: 155, carbs_g: 200, fat_g: 75 },
  ],
};

// Today reference — anchor "today" to mid-week (Wed) so the demo always shows
// past + today + future without depending on real-world date. Compute Monday
// of *current* real week so it feels live.
function getStartOfWeek(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = (day + 6) % 7; // Mon = 0
  d.setDate(d.getDate() - diff);
  d.setHours(0, 0, 0, 0);
  return d;
}
const TODAY = new Date();
const WEEK_START = getStartOfWeek(TODAY);
const TODAY_DOW = (TODAY.getDay() + 6) % 7;

function dayDate(idx) {
  const d = new Date(WEEK_START);
  d.setDate(d.getDate() + idx);
  return d;
}

// Build initial week plan — varied meals across the week
// position_in_day is implicit by index order within a day.
const INITIAL_WEEK_PLAN = [
  // Mon (training) - bigger day
  { meal_id: 6, day_of_week: 0 },
  { meal_id: 12, day_of_week: 0 },
  { meal_id: 1, day_of_week: 0 },
  { meal_id: 1, day_of_week: 0 },
  // Tue
  { meal_id: 4, day_of_week: 1 },
  { meal_id: 11, day_of_week: 1 },
  { meal_id: 2, day_of_week: 1 },
  // Wed (training)
  { meal_id: 6, day_of_week: 2 },
  { meal_id: 12, day_of_week: 2 },
  { meal_id: 1, day_of_week: 2 },
  { meal_id: 1, day_of_week: 2 },
  // Thu
  { meal_id: 4, day_of_week: 3 },
  { meal_id: 8, day_of_week: 3 },
  { meal_id: 8, day_of_week: 3 },
  // Fri (training)
  { meal_id: 6, day_of_week: 4 },
  { meal_id: 10, day_of_week: 4 },
  { meal_id: 9, day_of_week: 4 },
  // Sat
  { meal_id: 4, day_of_week: 5 },
  { meal_id: 7, day_of_week: 5 },
  { meal_id: 3, day_of_week: 5 },
  // Sun (rest)
  { meal_id: 11, day_of_week: 6 },
  { meal_id: 3, day_of_week: 6 },
].map((p, i) => ({ ...p, position_in_day: i, _uid: `init-${i}` }));

Object.assign(window, {
  INITIAL_MEALS,
  DEFAULT_SETTINGS,
  INITIAL_WEEK_PLAN,
  WEEK_START,
  TODAY,
  TODAY_DOW,
  dayDate,
  computeMealMacros,
  getStartOfWeek,
  TAGS_POOL,
});
