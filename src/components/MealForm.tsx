import React, { useState, useEffect } from 'react';
import { Meal, Recipe, Ingredient } from '../types';
import { X, Save, BookOpen } from 'lucide-react';

interface MealFormProps {
  meal?: Meal;
  profileId: string;
  date: string;
  onSave: (meal: Omit<Meal, 'id'>) => void;
  onCancel: () => void;
  onSaveAsRecipe?: (recipe: Omit<Recipe, 'id'>) => void;
}

export const MealForm: React.FC<MealFormProps> = ({
  meal,
  profileId,
  date,
  onSave,
  onCancel,
  onSaveAsRecipe,
}) => {
  const [formData, setFormData] = useState({
    name: meal?.name || '',
    mealType: meal?.mealType || 'breakfast',
    calories: meal?.macros.calories || 0,
    protein: meal?.macros.protein || 0,
    carbs: meal?.macros.carbs || 0,
    fat: meal?.macros.fat || 0,
  });

  const [calculatedCalories, setCalculatedCalories] = useState(0);

  useEffect(() => {
    const calculated = formData.protein * 4 + formData.carbs * 4 + formData.fat * 9;
    setCalculatedCalories(calculated);
  }, [formData.protein, formData.carbs, formData.fat]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: formData.name,
      profileId,
      date,
      mealType: formData.mealType as Meal['mealType'],
      macros: {
        calories: formData.calories,
        protein: formData.protein,
        carbs: formData.carbs,
        fat: formData.fat,
      },
    });
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: field === 'name' || field === 'mealType' ? value : (value === '' ? '' : Number(value) || 0),
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-800">
            {meal ? 'Edit Food' : 'Add Food'}
          </h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Food Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Grilled Chicken Salad"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Meal Type
            </label>
            <select
              value={formData.mealType}
              onChange={(e) => handleInputChange('mealType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
              <option value="snack">Snack</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Protein (g)
              </label>
              <input
                type="number"
                value={formData.protein}
                onChange={(e) => handleInputChange('protein', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                step="0.1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Carbs (g)
              </label>
              <input
                type="number"
                value={formData.carbs}
                onChange={(e) => handleInputChange('carbs', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                step="0.1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fat (g)
              </label>
              <input
                type="number"
                value={formData.fat}
                onChange={(e) => handleInputChange('fat', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                step="0.1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Calories
              </label>
              <input
                type="number"
                value={formData.calories}
                onChange={(e) => handleInputChange('calories', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                step="1"
              />
            </div>
          </div>



          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            {onSaveAsRecipe && (
              <button
                type="button"
                onClick={() => {
                  // Create a simple recipe with one ingredient representing the meal
                  const ingredient: Ingredient = {
                    id: Date.now().toString(),
                    name: formData.name,
                    amount: 1,
                    unit: 'serving',
                    macros: {
                      calories: formData.calories,
                      protein: formData.protein,
                      carbs: formData.carbs,
                      fat: formData.fat,
                    },
                  };
                  
                  onSaveAsRecipe({
                    name: formData.name,
                    ingredients: [ingredient],
                    totalMacros: {
                      calories: formData.calories,
                      protein: formData.protein,
                      carbs: formData.carbs,
                      fat: formData.fat,
                    },
                    mealType: formData.mealType as Meal['mealType'],
                    baseServings: 1,
                    portionSizes: {},
                    ingredientPortions: {},
                  });
                }}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
              >
                <BookOpen size={16} />
                Save as Recipe
              </button>
            )}
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
            >
              <Save size={16} />
              Save Food
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
