import React, { useState } from 'react';
import { IngredientDatabase } from '../types';
import { X, Save, Plus, Edit, Trash2, Search } from 'lucide-react';

interface IngredientDatabaseManagerProps {
  ingredients: IngredientDatabase[];
  onSave: (ingredients: IngredientDatabase[]) => void;
  onCancel: () => void;
}

export const IngredientDatabaseManager: React.FC<IngredientDatabaseManagerProps> = ({
  ingredients,
  onSave,
  onCancel,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingIngredient, setEditingIngredient] = useState<IngredientDatabase | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    category: '',
    commonUnits: ['g'],
  });

  const filteredIngredients = ingredients.filter(ingredient =>
    ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ingredient.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = ['Protein', 'Grains', 'Vegetables', 'Fruits', 'Dairy', 'Nuts & Seeds', 'Oils & Fats', 'Other'];
  const unitOptions = ['g', 'oz', 'cup', 'tbsp', 'tsp', 'ml', 'piece', 'slice', 'tbsp', 'tbsp'];

  const handleAddNew = () => {
    setFormData({
      name: '',
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      category: '',
      commonUnits: ['g'],
    });
    setEditingIngredient(null);
    setShowAddForm(true);
  };

  const handleEdit = (ingredient: IngredientDatabase) => {
    setFormData({
      name: ingredient.name,
      calories: ingredient.macrosPer100g.calories,
      protein: ingredient.macrosPer100g.protein,
      carbs: ingredient.macrosPer100g.carbs,
      fat: ingredient.macrosPer100g.fat,
      category: ingredient.category || '',
      commonUnits: ingredient.commonUnits || ['g'],
    });
    setEditingIngredient(ingredient);
    setShowAddForm(true);
  };

  const handleDelete = (ingredientId: string) => {
    if (window.confirm('Are you sure you want to delete this ingredient?')) {
      const updatedIngredients = ingredients.filter(ing => ing.id !== ingredientId);
      onSave(updatedIngredients);
    }
  };

  const handleSave = () => {
    if (!formData.name.trim()) return;

    const newIngredient: IngredientDatabase = {
      id: editingIngredient?.id || Date.now().toString(),
      name: formData.name.trim(),
      macrosPer100g: {
        calories: formData.calories,
        protein: formData.protein,
        carbs: formData.carbs,
        fat: formData.fat,
      },
      category: formData.category || undefined,
      commonUnits: formData.commonUnits,
    };

    let updatedIngredients;
    if (editingIngredient) {
      // Edit existing ingredient
      updatedIngredients = ingredients.map(ing => 
        ing.id === editingIngredient.id ? newIngredient : ing
      );
    } else {
      // Add new ingredient
      updatedIngredients = [...ingredients, newIngredient];
    }

    onSave(updatedIngredients);
    setShowAddForm(false);
    setEditingIngredient(null);
  };

  const handleUnitChange = (unit: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        commonUnits: [...prev.commonUnits, unit],
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        commonUnits: prev.commonUnits.filter(u => u !== unit),
      }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-800">Ingredient Database Manager</h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {!showAddForm ? (
            // Ingredient List View
            <>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search ingredients..."
                      className="pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <button
                  onClick={handleAddNew}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Plus size={16} />
                  Add Ingredient
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredIngredients.map(ingredient => (
                  <div
                    key={ingredient.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-gray-800">{ingredient.name}</h3>
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleEdit(ingredient)}
                          className="p-1 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(ingredient.id)}
                          className="p-1 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      {ingredient.macrosPer100g.calories} kcal • P: {ingredient.macrosPer100g.protein}g • C: {ingredient.macrosPer100g.carbs}g • F: {ingredient.macrosPer100g.fat}g per 100g
                    </div>
                    {ingredient.category && (
                      <div className="text-xs text-gray-500 mb-2">{ingredient.category}</div>
                    )}
                    {ingredient.commonUnits && ingredient.commonUnits.length > 0 && (
                      <div className="text-xs text-gray-500">
                        Units: {ingredient.commonUnits.join(', ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            // Add/Edit Form
            <div className="max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                {editingIngredient ? 'Edit Ingredient' : 'Add New Ingredient'}
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ingredient Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Sweet Potato, Greek Yogurt"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Category</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Macros per 100g
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Calories</label>
                      <input
                        type="number"
                        value={formData.calories}
                        onChange={(e) => setFormData(prev => ({ ...prev, calories: Number(e.target.value) || 0 }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min="0"
                        step="0.1"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Protein (g)</label>
                      <input
                        type="number"
                        value={formData.protein}
                        onChange={(e) => setFormData(prev => ({ ...prev, protein: Number(e.target.value) || 0 }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min="0"
                        step="0.1"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Carbs (g)</label>
                      <input
                        type="number"
                        value={formData.carbs}
                        onChange={(e) => setFormData(prev => ({ ...prev, carbs: Number(e.target.value) || 0 }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min="0"
                        step="0.1"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Fat (g)</label>
                      <input
                        type="number"
                        value={formData.fat}
                        onChange={(e) => setFormData(prev => ({ ...prev, fat: Number(e.target.value) || 0 }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min="0"
                        step="0.1"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Common Units
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {unitOptions.map(unit => (
                      <label key={unit} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.commonUnits.includes(unit)}
                          onChange={(e) => handleUnitChange(unit, e.target.checked)}
                          className="mr-2"
                        />
                        <span className="text-sm">{unit}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingIngredient(null);
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={!formData.name.trim()}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Save size={16} />
                    {editingIngredient ? 'Update' : 'Add'} Ingredient
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
