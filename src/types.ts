export interface Profile {
  id: string;
  name: string;
  targetMacros: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export interface Ingredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
  macros: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export interface IngredientDatabase {
  id: string;
  name: string;
  macrosPer100g: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  category?: string;
  commonUnits?: string[];
}

export interface IngredientPortion {
  ingredientId: string;
  amount: number;
  unit: string;
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: Ingredient[];
  totalMacros: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  description?: string;
  baseServings?: number; // Optional for backward compatibility
  portionSizes: {
    [profileId: string]: number; // Custom portion sizes for each profile
  };
  ingredientPortions: {
    [profileId: string]: IngredientPortion[]; // Custom ingredient portions for each profile
  };
}

export interface Meal {
  id: string;
  name: string;
  profileId: string;
  date: string;
  macros: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface DailyMacros {
  profileId: string;
  date: string;
  totalMacros: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  meals: Meal[];
}

export interface MacroProgress {
  current: number;
  target: number;
  percentage: number;
}
