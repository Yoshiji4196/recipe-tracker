import React, { useState } from 'react';
import { Ingredient, IngredientPortion, Profile } from '../types';
import { X, Save } from 'lucide-react';

interface IngredientPortionFormProps {
  ingredients: Ingredient[];
  profiles: Profile[];
  currentPortions: { [profileId: string]: IngredientPortion[] };
  onSave: (portions: { [profileId: string]: IngredientPortion[] }) => void;
  onCancel: () => void;
}

export const IngredientPortionForm: React.FC<IngredientPortionFormProps> = ({
  ingredients,
  profiles,
  currentPortions,
  onSave,
  onCancel,
}) => {
  const [portions, setPortions] = useState<{ [profileId: string]: IngredientPortion[] }>(
    currentPortions || {}
  );

  const handlePortionChange = (profileId: string, ingredientId: string, amount: number) => {
    const profilePortions = portions[profileId] || [];
    const existingIndex = profilePortions.findIndex(p => p.ingredientId === ingredientId);
    
    if (existingIndex >= 0) {
      // Update existing portion
      const updatedPortions = [...profilePortions];
      updatedPortions[existingIndex] = {
        ...updatedPortions[existingIndex],
        amount,
      };
      setPortions({
        ...portions,
        [profileId]: updatedPortions,
      });
    } else {
      // Add new portion
      const ingredient = ingredients.find(ing => ing.id === ingredientId);
      if (ingredient) {
        const newPortion: IngredientPortion = {
          ingredientId,
          amount,
          unit: ingredient.unit,
        };
        setPortions({
          ...portions,
          [profileId]: [...profilePortions, newPortion],
        });
      }
    }
  };

  const getPortionAmount = (profileId: string, ingredientId: string): number => {
    const profilePortions = portions[profileId] || [];
    const portion = profilePortions.find(p => p.ingredientId === ingredientId);
    return portion?.amount || 0;
  };

  const calculateProfileMacros = (profileId: string) => {
    const profilePortions = portions[profileId] || [];
    return profilePortions.reduce(
      (total, portion) => {
        const ingredient = ingredients.find(ing => ing.id === portion.ingredientId);
        if (ingredient) {
          const ratio = portion.amount / ingredient.amount;
          return {
            calories: total.calories + (ingredient.macros.calories * ratio),
            protein: total.protein + (ingredient.macros.protein * ratio),
            carbs: total.carbs + (ingredient.macros.carbs * ratio),
            fat: total.fat + (ingredient.macros.fat * ratio),
          };
        }
        return total;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-800">
            Custom Ingredient Portions
          </h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <p className="text-gray-600 mb-6">
            Set custom amounts for each ingredient per profile. Leave at 0 to use the default recipe amount.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left p-3 font-medium text-gray-700">Ingredient</th>
                  <th className="text-left p-3 font-medium text-gray-700">Base Amount</th>
                  {profiles.map(profile => (
                    <th key={profile.id} className="text-left p-3 font-medium text-gray-700">
                      {profile.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ingredients.map(ingredient => (
                  <tr key={ingredient.id} className="border-b border-gray-100">
                    <td className="p-3">
                      <div>
                        <div className="font-medium text-gray-800">{ingredient.name}</div>
                        <div className="text-sm text-gray-600">
                          {ingredient.macros.calories} kcal • P: {ingredient.macros.protein}g • C: {ingredient.macros.carbs}g • F: {ingredient.macros.fat}g
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-gray-600">
                      {ingredient.amount} {ingredient.unit}
                    </td>
                    {profiles.map(profile => (
                      <td key={profile.id} className="p-3">
                        <input
                          type="number"
                          value={getPortionAmount(profile.id, ingredient.id)}
                          onChange={(e) => handlePortionChange(profile.id, ingredient.id, Number(e.target.value) || 0)}
                          className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                          min="0"
                          step="0.1"
                        />
                        <span className="text-sm text-gray-600 ml-1">{ingredient.unit}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Macro Summary */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {profiles.map(profile => {
              const profileMacros = calculateProfileMacros(profile.id);
              return (
                <div key={profile.id} className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-800 mb-2">{profile.name}'s Portion</h4>
                  <div className="text-sm text-gray-600">
                    <div>Calories: {Math.round(profileMacros.calories)} kcal</div>
                    <div>Protein: {Math.round(profileMacros.protein)}g</div>
                    <div>Carbs: {Math.round(profileMacros.carbs)}g</div>
                    <div>Fat: {Math.round(profileMacros.fat)}g</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-3 pt-6">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={() => onSave(portions)}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
            >
              <Save size={16} />
              Save Portions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
