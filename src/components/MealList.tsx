import React from 'react';
import { Meal } from '../types';
import { Plus, Edit, Trash2, Coffee, Utensils, Moon, Apple } from 'lucide-react';
import { formatNumber } from '../utils/calculations';

interface MealListProps {
  meals: Meal[];
  onAddMeal: () => void;
  onEditMeal: (meal: Meal) => void;
  onDeleteMeal: (mealId: string) => void;
}

const getMealTypeIcon = (mealType: Meal['mealType']) => {
  switch (mealType) {
    case 'breakfast':
      return <Coffee size={16} className="text-orange-500" />;
    case 'lunch':
      return <Utensils size={16} className="text-blue-500" />;
    case 'dinner':
      return <Moon size={16} className="text-purple-500" />;
    case 'snack':
      return <Apple size={16} className="text-green-500" />;
    default:
      return <Utensils size={16} />;
  }
};

const getMealTypeLabel = (mealType: Meal['mealType']) => {
  return mealType.charAt(0).toUpperCase() + mealType.slice(1);
};

export const MealList: React.FC<MealListProps> = ({
  meals,
  onAddMeal,
  onEditMeal,
  onDeleteMeal,
}) => {
  const groupedMeals = meals.reduce((groups, meal) => {
    if (!groups[meal.mealType]) {
      groups[meal.mealType] = [];
    }
    groups[meal.mealType].push(meal);
    return groups;
  }, {} as Record<string, Meal[]>);

  const mealTypeOrder = ['breakfast', 'lunch', 'dinner', 'snack'];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Food</h3>
        <button
          onClick={onAddMeal}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          Add Food
        </button>
      </div>

      {meals.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Utensils size={48} className="mx-auto mb-4 text-gray-300" />
          <p>No food added yet</p>
          <p className="text-sm">Click "Add Food" to get started</p>
        </div>
      ) : (
        <div className="space-y-6">
          {mealTypeOrder.map((mealType) => {
            const typeMeals = groupedMeals[mealType];
            if (!typeMeals || typeMeals.length === 0) return null;

            return (
              <div key={mealType} className="border-b border-gray-100 pb-4 last:border-b-0">
                <div className="flex items-center gap-2 mb-3">
                  {getMealTypeIcon(mealType as Meal['mealType'])}
                  <h4 className="font-medium text-gray-700">
                    {getMealTypeLabel(mealType as Meal['mealType'])}
                  </h4>
                </div>
                <div className="space-y-3">
                  {typeMeals.map((meal) => (
                    <div
                      key={meal.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex-1">
                        <h5 className="font-medium text-gray-800">{meal.name}</h5>
                        <div className="flex gap-4 text-sm text-gray-600 mt-1">
                          <span>{formatNumber(meal.macros.calories)} kcal</span>
                          <span>P: {formatNumber(meal.macros.protein)}g</span>
                          <span>C: {formatNumber(meal.macros.carbs)}g</span>
                          <span>F: {formatNumber(meal.macros.fat)}g</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => onEditMeal(meal)}
                          className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => onDeleteMeal(meal.id)}
                          className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
