import React, { useState } from 'react';
import { Recipe, Ingredient, Profile, IngredientPortion, IngredientDatabase } from '../types';
import { X, Save, Plus, Trash2, Users, Edit, Settings, Database } from 'lucide-react';
import { IngredientForm } from './IngredientForm';
import { IngredientPortionForm } from './IngredientPortionForm';
import { IngredientSelector } from './IngredientSelector';

interface RecipeFormProps {
  recipe?: Recipe;
  profiles: Profile[];
  ingredientDatabase: IngredientDatabase[];
  onSave: (recipe: Omit<Recipe, 'id'>) => void;
  onCancel: () => void;
}

export const RecipeForm: React.FC<RecipeFormProps> = ({
  recipe,
  profiles,
  ingredientDatabase,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState({
    name: recipe?.name || '',
    mealType: recipe?.mealType || 'breakfast',
    description: recipe?.description || '',
  });

  const [ingredients, setIngredients] = useState<Ingredient[]>(recipe?.ingredients || []);
  const [portionSizes, setPortionSizes] = useState<{[profileId: string]: number}>(
    recipe?.portionSizes || {}
  );
  const [ingredientPortions, setIngredientPortions] = useState<{[profileId: string]: IngredientPortion[]}>(
    recipe?.ingredientPortions || {}
  );

  const [showIngredientForm, setShowIngredientForm] = useState(false);
  const [showIngredientPortionForm, setShowIngredientPortionForm] = useState(false);
  const [showIngredientSelector, setShowIngredientSelector] = useState(false);
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | undefined>();

  // Calculate total macros from ingredients
  const totalMacros = ingredients.reduce(
    (total, ingredient) => ({
      calories: total.calories + ingredient.macros.calories,
      protein: total.protein + ingredient.macros.protein,
      carbs: total.carbs + ingredient.macros.carbs,
      fat: total.fat + ingredient.macros.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );



  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: formData.name,
      ingredients,
      totalMacros,
      mealType: formData.mealType as Recipe['mealType'],
      description: formData.description || undefined,
      baseServings: 1, // Default to 1 since we're removing the concept
      portionSizes,
      ingredientPortions,
    });
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: field === 'name' || field === 'description' || field === 'mealType' ? value : (value === '' ? '' : Number(value) || 0),
    }));
  };

  const handleAddIngredient = (ingredientData: Omit<Ingredient, 'id'>) => {
    const newIngredient: Ingredient = {
      id: Date.now().toString(),
      ...ingredientData,
    };
    setIngredients([...ingredients, newIngredient]);
    setShowIngredientForm(false);
    setEditingIngredient(undefined);
  };

  const handleEditIngredient = (ingredient: Ingredient) => {
    setEditingIngredient(ingredient);
    setShowIngredientForm(true);
  };

  const handleUpdateIngredient = (ingredientData: Omit<Ingredient, 'id'>) => {
    const updatedIngredients = ingredients.map(ing => 
      ing.id === editingIngredient?.id 
        ? { ...ing, ...ingredientData }
        : ing
    );
    setIngredients(updatedIngredients);
    setShowIngredientForm(false);
    setEditingIngredient(undefined);
  };

  const handleDeleteIngredient = (ingredientId: string) => {
    setIngredients(ingredients.filter(ing => ing.id !== ingredientId));
  };

  const handlePortionSizeChange = (profileId: string, value: number) => {
    setPortionSizes(prev => ({
      ...prev,
      [profileId]: value,
    }));
  };

  const handleIngredientPortionsSave = (portions: { [profileId: string]: IngredientPortion[] }) => {
    setIngredientPortions(portions);
    setShowIngredientPortionForm(false);
  };

  const handleIngredientFromDatabase = (ingredient: Ingredient, profilePortions: { [profileId: string]: number }) => {
    setIngredients([...ingredients, ingredient]);
    
    // Update ingredient portions for each profile
    const updatedPortions = { ...ingredientPortions };
    Object.keys(profilePortions).forEach(profileId => {
      const existingPortions = updatedPortions[profileId] || [];
      const newPortion: IngredientPortion = {
        ingredientId: ingredient.id,
        amount: profilePortions[profileId],
        unit: ingredient.unit,
      };
      
      // Replace existing portion for this ingredient or add new one
      const existingIndex = existingPortions.findIndex(p => p.ingredientId === ingredient.id);
      if (existingIndex >= 0) {
        existingPortions[existingIndex] = newPortion;
      } else {
        existingPortions.push(newPortion);
      }
      updatedPortions[profileId] = existingPortions;
    });
    
    setIngredientPortions(updatedPortions);
    setShowIngredientSelector(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-800">
            {recipe ? 'Edit Recipe' : 'Save as Recipe'}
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
              Recipe Name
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
              Description (Optional)
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Add cooking notes, ingredients, or instructions..."
              rows={3}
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

          {/* Ingredients Section */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-medium text-gray-700">
                Ingredients
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowIngredientSelector(true)}
                  className="flex items-center gap-2 px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                >
                  <Database size={14} />
                  From Database
                </button>
                <button
                  type="button"
                  onClick={() => setShowIngredientForm(true)}
                  className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                >
                  <Plus size={14} />
                  Custom Ingredient
                </button>
              </div>
            </div>
            
            {ingredients.length === 0 ? (
              <div className="text-center py-4 text-gray-500 bg-gray-50 rounded-lg">
                <p>No ingredients added yet</p>
                <p className="text-sm">Click "Add Ingredient" to get started</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {ingredients.map((ingredient) => (
                  <div
                    key={ingredient.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">
                        {ingredient.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {ingredient.amount} {ingredient.unit} • {ingredient.macros.calories} kcal
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditIngredient(ingredient)}
                        className="p-1 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteIngredient(ingredient.id)}
                        className="p-1 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Macro Summary */}
          {ingredients.length > 0 && (
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-800 mb-2">Recipe Summary</h4>
              <div className="text-sm">
                <span className="text-gray-600">Total Recipe:</span>
                <div className="font-medium">
                  {Math.round(totalMacros.calories)} kcal • P: {Math.round(totalMacros.protein)}g • C: {Math.round(totalMacros.carbs)}g • F: {Math.round(totalMacros.fat)}g
                </div>
              </div>
            </div>
          )}

          {/* Portion Sizes for Profiles */}
          {profiles.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-gray-600" />
                  <label className="block text-sm font-medium text-gray-700">
                    Portion Sizes by Profile
                  </label>
                </div>
                {ingredients.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowIngredientPortionForm(true)}
                    className="flex items-center gap-2 px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                  >
                    <Settings size={14} />
                    Custom Ingredients
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {profiles.map((profile) => (
                  <div key={profile.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-800">{profile.name}</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={portionSizes[profile.id] || 1}
                        onChange={(e) => handlePortionSizeChange(profile.id, Number(e.target.value) || 1)}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                        min="0.1"
                        step="0.1"
                      />
                      <span className="text-sm text-gray-600">servings</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}



          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
            >
              <Save size={16} />
              Save Recipe
            </button>
          </div>
        </form>
      </div>

      {/* Ingredient Form Modal */}
      {showIngredientForm && (
        <IngredientForm
          ingredient={editingIngredient}
          onSave={editingIngredient ? handleUpdateIngredient : handleAddIngredient}
          onCancel={() => {
            setShowIngredientForm(false);
            setEditingIngredient(undefined);
          }}
        />
      )}

      {/* Ingredient Portion Form Modal */}
      {showIngredientPortionForm && (
        <IngredientPortionForm
          ingredients={ingredients}
          profiles={profiles}
          currentPortions={ingredientPortions}
          onSave={handleIngredientPortionsSave}
          onCancel={() => setShowIngredientPortionForm(false)}
        />
      )}

      {/* Ingredient Selector Modal */}
      {showIngredientSelector && (
        <IngredientSelector
          ingredientDatabase={ingredientDatabase}
          profiles={profiles}
          onSave={handleIngredientFromDatabase}
          onCancel={() => setShowIngredientSelector(false)}
        />
      )}
    </div>
  );
};
