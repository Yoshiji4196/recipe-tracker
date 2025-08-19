import React, { useState } from 'react';
import { Recipe } from '../types';
import { BookOpen, Plus, Edit, Trash2, Coffee, Utensils, Moon, Apple } from 'lucide-react';
import { formatNumber } from '../utils/calculations';

interface RecipeListProps {
  recipes: Recipe[];
  onAddRecipeToMeal: (recipe: Recipe) => void;
  onEditRecipe: (recipe: Recipe) => void;
  onDeleteRecipe: (recipeId: string) => void;
}

const getMealTypeIcon = (mealType: Recipe['mealType']) => {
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

const getMealTypeLabel = (mealType: Recipe['mealType']) => {
  return mealType.charAt(0).toUpperCase() + mealType.slice(1);
};

export const RecipeList: React.FC<RecipeListProps> = ({
  recipes,
  onAddRecipeToMeal,
  onEditRecipe,
  onDeleteRecipe,
}) => {
  const [selectedMealType, setSelectedMealType] = useState<string>('all');

  const filteredRecipes = selectedMealType === 'all' 
    ? recipes 
    : recipes.filter(recipe => recipe.mealType === selectedMealType);

  const groupedRecipes = filteredRecipes.reduce((groups, recipe) => {
    if (!groups[recipe.mealType]) {
      groups[recipe.mealType] = [];
    }
    groups[recipe.mealType].push(recipe);
    return groups;
  }, {} as Record<string, Recipe[]>);

  const mealTypeOrder = ['breakfast', 'lunch', 'dinner', 'snack'];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <BookOpen size={20} className="text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-800">Saved Recipes</h3>
        </div>
        <div className="flex gap-2">
          <select
            value={selectedMealType}
            onChange={(e) => setSelectedMealType(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="snack">Snack</option>
          </select>
        </div>
      </div>

      {recipes.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <BookOpen size={48} className="mx-auto mb-4 text-gray-300" />
          <p>No recipes saved yet</p>
          <p className="text-sm">Save frequently used meals as recipes for quick access</p>
        </div>
      ) : filteredRecipes.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No recipes found for the selected meal type</p>
        </div>
      ) : (
        <div className="space-y-6">
          {mealTypeOrder.map((mealType) => {
            const typeRecipes = groupedRecipes[mealType];
            if (!typeRecipes || typeRecipes.length === 0) return null;

            return (
              <div key={mealType} className="border-b border-gray-100 pb-4 last:border-b-0">
                <div className="flex items-center gap-2 mb-3">
                  {getMealTypeIcon(mealType as Recipe['mealType'])}
                  <h4 className="font-medium text-gray-700">
                    {getMealTypeLabel(mealType as Recipe['mealType'])}
                  </h4>
                </div>
                <div className="space-y-3">
                  {typeRecipes.map((recipe) => (
                    <div
                      key={recipe.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex-1">
                        <h5 className="font-medium text-gray-800">{recipe.name}</h5>
                        {recipe.description && (
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                            {recipe.description}
                          </p>
                        )}
                        <div className="flex gap-4 text-sm text-gray-600 mt-2">
                          <span>{formatNumber(recipe.totalMacros.calories)} kcal</span>
                          <span>P: {formatNumber(recipe.totalMacros.protein)}g</span>
                          <span>C: {formatNumber(recipe.totalMacros.carbs)}g</span>
                          <span>F: {formatNumber(recipe.totalMacros.fat)}g</span>
                        </div>
                        {(recipe.ingredients?.length || 0) > 0 && (
                          <div className="text-xs text-gray-500 mt-1">
                            {recipe.ingredients?.length || 0} ingredient{(recipe.ingredients?.length || 0) !== 1 ? 's' : ''}
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => onAddRecipeToMeal(recipe)}
                          className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Add to today's meals"
                        >
                          <Plus size={16} />
                        </button>
                        <button
                          onClick={() => onEditRecipe(recipe)}
                          className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit recipe"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => onDeleteRecipe(recipe.id)}
                          className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete recipe"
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
