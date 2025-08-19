import { Profile, Meal, Recipe, IngredientDatabase } from '../types';

const PROFILES_KEY = 'macro-tracker-profiles';
const MEALS_KEY = 'macro-tracker-meals';
const RECIPES_KEY = 'macro-tracker-recipes';
const INGREDIENT_DB_KEY = 'macro-tracker-ingredient-db';

// Default ingredient database
const defaultIngredients: IngredientDatabase[] = [
  {
    id: '1',
    name: 'Chicken Breast',
    macrosPer100g: { calories: 165, protein: 31, carbs: 0, fat: 3.6 },
    category: 'Protein',
    commonUnits: ['g', 'oz', 'piece']
  },
  {
    id: '2',
    name: 'Brown Rice',
    macrosPer100g: { calories: 111, protein: 2.6, carbs: 23, fat: 0.9 },
    category: 'Grains',
    commonUnits: ['g', 'cup', 'tbsp']
  },
  {
    id: '3',
    name: 'Broccoli',
    macrosPer100g: { calories: 34, protein: 2.8, carbs: 7, fat: 0.4 },
    category: 'Vegetables',
    commonUnits: ['g', 'cup', 'piece']
  },
  {
    id: '4',
    name: 'Milk (2%)',
    macrosPer100g: { calories: 50, protein: 3.3, carbs: 4.8, fat: 2 },
    category: 'Dairy',
    commonUnits: ['ml', 'cup', 'tbsp']
  },
  {
    id: '5',
    name: 'Eggs',
    macrosPer100g: { calories: 155, protein: 13, carbs: 1.1, fat: 11 },
    category: 'Protein',
    commonUnits: ['piece', 'g']
  },
  {
    id: '6',
    name: 'Banana',
    macrosPer100g: { calories: 89, protein: 1.1, carbs: 23, fat: 0.3 },
    category: 'Fruits',
    commonUnits: ['piece', 'g']
  },
  {
    id: '7',
    name: 'Oatmeal',
    macrosPer100g: { calories: 68, protein: 2.4, carbs: 12, fat: 1.4 },
    category: 'Grains',
    commonUnits: ['g', 'cup', 'tbsp']
  },
  {
    id: '8',
    name: 'Salmon',
    macrosPer100g: { calories: 208, protein: 25, carbs: 0, fat: 12 },
    category: 'Protein',
    commonUnits: ['g', 'oz', 'piece']
  }
];

export const storage = {
  // Profile management
  getProfiles: (): Profile[] => {
    try {
      const stored = localStorage.getItem(PROFILES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  },

  saveProfiles: (profiles: Profile[]): void => {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  },

  // Meal management
  getMeals: (): Meal[] => {
    try {
      const stored = localStorage.getItem(MEALS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  },

  saveMeals: (meals: Meal[]): void => {
    localStorage.setItem(MEALS_KEY, JSON.stringify(meals));
  },

  // Recipe management
  getRecipes: (): Recipe[] => {
    try {
      const stored = localStorage.getItem(RECIPES_KEY);
      const recipes = stored ? JSON.parse(stored) : [];
      
      let hasChanges = false;
      
      // Filter and fix recipes with invalid mealType
      const fixedRecipes = recipes.filter((recipe: any) => {
        if (!recipe.totalMacros || !recipe.ingredients) {
          return false; // Filter out old format
        }
        
        // Fix invalid mealType values
        if (recipe.mealType === "0" || recipe.mealType === 0) {
          recipe.mealType = 'lunch'; // Default to lunch
          hasChanges = true;
        }
        
        // Ensure mealType is valid
        const validMealTypes = ['breakfast', 'lunch', 'dinner', 'snack'];
        if (!validMealTypes.includes(recipe.mealType)) {
          recipe.mealType = 'lunch'; // Default to lunch
          hasChanges = true;
        }
        
        return true;
      });
      
      // Save the fixed recipes back to localStorage if changes were made
      if (hasChanges) {
        localStorage.setItem(RECIPES_KEY, JSON.stringify(fixedRecipes));
      }
      
      return fixedRecipes;
    } catch {
      return [];
    }
  },

  saveRecipes: (recipes: Recipe[]): void => {
    localStorage.setItem(RECIPES_KEY, JSON.stringify(recipes));
  },

  // Ingredient database management
  getIngredientDatabase: (): IngredientDatabase[] => {
    try {
      const stored = localStorage.getItem(INGREDIENT_DB_KEY);
      if (stored) {
        return JSON.parse(stored);
      } else {
        // Initialize with default ingredients if none exist
        storage.saveIngredientDatabase(defaultIngredients);
        return defaultIngredients;
      }
    } catch {
      return defaultIngredients;
    }
  },

  saveIngredientDatabase: (ingredients: IngredientDatabase[]): void => {
    localStorage.setItem(INGREDIENT_DB_KEY, JSON.stringify(ingredients));
  },

  // Helper functions
  getMealsByDate: (date: string): Meal[] => {
    const meals = storage.getMeals();
    return meals.filter(meal => meal.date === date);
  },

  getMealsByProfileAndDate: (profileId: string, date: string): Meal[] => {
    const meals = storage.getMeals();
    return meals.filter(meal => meal.profileId === profileId && meal.date === date);
  }
};
