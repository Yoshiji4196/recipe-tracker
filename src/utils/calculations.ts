import { Meal, MacroProgress } from '../types';

export const calculateDailyMacros = (meals: Meal[]) => {
  return meals.reduce(
    (total, meal) => ({
      calories: total.calories + meal.macros.calories,
      protein: total.protein + meal.macros.protein,
      carbs: total.carbs + meal.macros.carbs,
      fat: total.fat + meal.macros.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
};

export const calculateMacroProgress = (
  current: number,
  target: number
): MacroProgress => {
  const percentage = target > 0 ? Math.min((current / target) * 100, 100) : 0;
  return {
    current,
    target,
    percentage: Math.round(percentage * 10) / 10,
  };
};

export const calculateCaloriesFromMacros = (protein: number, carbs: number, fat: number): number => {
  return protein * 4 + carbs * 4 + fat * 9;
};

export const formatNumber = (num: number): string => {
  // Keep decimal precision for macro values
  return num.toFixed(1).replace(/\.0$/, '');
};

export const formatPercentage = (num: number): string => {
  if (num === 0) return '0';
  
  // Convert to 1 significant figure
  const magnitude = Math.floor(Math.log10(Math.abs(num))) + 1;
  const rounded = Math.round(num / Math.pow(10, magnitude - 1)) * Math.pow(10, magnitude - 1);
  
  // Format based on the magnitude
  if (Math.abs(rounded) >= 100) {
    return Math.round(rounded).toString();
  } else if (Math.abs(rounded) >= 10) {
    return Math.round(rounded).toString();
  } else {
    // For numbers less than 10, show 1 decimal place if needed
    return rounded.toFixed(1).replace(/\.0$/, '');
  }
};
