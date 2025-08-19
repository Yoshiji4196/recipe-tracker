import React, { useState } from 'react';
import { Ingredient, IngredientDatabase, Profile } from '../types';
import { X, Save, Search } from 'lucide-react';

interface IngredientSelectorProps {
  ingredientDatabase: IngredientDatabase[];
  profiles: Profile[];
  onSave: (ingredient: Ingredient, profilePortions: { [profileId: string]: number }) => void;
  onCancel: () => void;
}

export const IngredientSelector: React.FC<IngredientSelectorProps> = ({
  ingredientDatabase,
  profiles,
  onSave,
  onCancel,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIngredient, setSelectedIngredient] = useState<IngredientDatabase | null>(null);
  const [unit, setUnit] = useState('g');
  const [profilePortions, setProfilePortions] = useState<{ [profileId: string]: number }>({});

  const filteredIngredients = ingredientDatabase.filter(ingredient =>
    ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ingredient.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const calculateMacros = (ingredient: IngredientDatabase, amount: number) => {
    const ratio = amount / 100;
    return {
      calories: ingredient.macrosPer100g.calories * ratio,
      protein: ingredient.macrosPer100g.protein * ratio,
      carbs: ingredient.macrosPer100g.carbs * ratio,
      fat: ingredient.macrosPer100g.fat * ratio,
    };
  };

  const handleIngredientSelect = (ingredient: IngredientDatabase) => {
    setSelectedIngredient(ingredient);
    setUnit(ingredient.commonUnits?.[0] || 'g');
    // Initialize profile portions with default amounts
    const initialPortions: { [profileId: string]: number } = {};
    profiles.forEach(profile => {
      initialPortions[profile.id] = 100; // Default to 100g
    });
    setProfilePortions(initialPortions);
  };

  const handlePortionChange = (profileId: string, value: number) => {
    setProfilePortions(prev => ({
      ...prev,
      [profileId]: value,
    }));
  };

  const handleSave = () => {
    if (!selectedIngredient) return;

    // Use the first profile's portion as the base amount for the ingredient
    const firstProfileId = profiles[0]?.id;
    const baseAmount = firstProfileId ? profilePortions[firstProfileId] || 100 : 100;
    
    const baseMacros = calculateMacros(selectedIngredient, baseAmount);
    const ingredient: Ingredient = {
      id: Date.now().toString(),
      name: selectedIngredient.name,
      amount: baseAmount,
      unit,
      macros: baseMacros,
    };

    onSave(ingredient, profilePortions);
  };

  const categories = Array.from(new Set(ingredientDatabase.map(ing => ing.category))).filter(Boolean);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-800">Add Ingredient from Database</h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search ingredients..."
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ingredient Selection */}
            <div>
              <h3 className="font-medium text-gray-800 mb-3">Select Ingredient</h3>
              
              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2 mb-4">
                <button
                  onClick={() => setSearchTerm('')}
                  className={`px-3 py-1 rounded-lg text-sm ${
                    searchTerm === '' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All
                </button>
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSearchTerm(category!)}
                    className={`px-3 py-1 rounded-lg text-sm ${
                      searchTerm === category 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Ingredient List */}
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {filteredIngredients.map(ingredient => (
                  <button
                    key={ingredient.id}
                    onClick={() => handleIngredientSelect(ingredient)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors ${
                      selectedIngredient?.id === ingredient.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium text-gray-800">{ingredient.name}</div>
                    <div className="text-sm text-gray-600">
                      {ingredient.macrosPer100g.calories} kcal • P: {ingredient.macrosPer100g.protein}g • C: {ingredient.macrosPer100g.carbs}g • F: {ingredient.macrosPer100g.fat}g per 100g
                    </div>
                    {ingredient.category && (
                      <div className="text-xs text-gray-500 mt-1">{ingredient.category}</div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Portion Settings */}
            {selectedIngredient && (
              <div>
                <h3 className="font-medium text-gray-800 mb-3">Portions by Profile</h3>
                
                {/* Unit Selection */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Unit
                  </label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {selectedIngredient.commonUnits?.map(u => (
                      <option key={u} value={u}>{u}</option>
                    )) || <option value="g">g</option>}
                  </select>
                </div>

                {/* Profile Portions */}
                <div className="space-y-2">
                  {profiles.map(profile => (
                    <div key={profile.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-800">{profile.name}</span>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={profilePortions[profile.id] || 100}
                          onChange={(e) => handlePortionChange(profile.id, Number(e.target.value) || 0)}
                          className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                          min="0"
                          step="1"
                        />
                        <span className="text-sm text-gray-600">{unit}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Macro Preview */}
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Macro Preview (based on first profile's portion):</div>
                  <div className="text-sm font-medium">
                    {(() => {
                      const firstProfileId = profiles[0]?.id;
                      const baseAmount = firstProfileId ? profilePortions[firstProfileId] || 100 : 100;
                      const macros = calculateMacros(selectedIngredient, baseAmount);
                      return `${macros.calories.toFixed(0)} kcal • P: ${macros.protein.toFixed(1)}g • C: ${macros.carbs.toFixed(1)}g • F: ${macros.fat.toFixed(1)}g`;
                    })()}
                  </div>
                </div>
              </div>
            )}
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
              onClick={handleSave}
              disabled={!selectedIngredient}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Save size={16} />
              Add Ingredient
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
