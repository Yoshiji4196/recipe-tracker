import React from 'react';
import { Recipe } from '../types';

interface DebugInfoProps {
  recipes: Recipe[];
  onClose: () => void;
}

export const DebugInfo: React.FC<DebugInfoProps> = ({ recipes, onClose }) => {
  const localStorageRecipes = localStorage.getItem('macro-tracker-recipes');
  const parsedRecipes = localStorageRecipes ? JSON.parse(localStorageRecipes) : [];

  const deleteRecipeByName = (recipeName: string) => {
    const updatedRecipes = parsedRecipes.filter((recipe: any) => recipe.name !== recipeName);
    localStorage.setItem('macro-tracker-recipes', JSON.stringify(updatedRecipes));
    alert(`Deleted recipe: ${recipeName}`);
    window.location.reload(); // Refresh to update the app state
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-800">Debug Information</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Quick Actions</h3>
            <div className="bg-red-100 p-4 rounded-lg">
              <p className="text-sm text-red-800 mb-2">Delete problematic recipes:</p>
              <button
                onClick={() => deleteRecipeByName('protein shake')}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
              >
                Delete "protein shake" recipe
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Recipes in State:</h3>
            <div className="bg-gray-100 p-4 rounded-lg">
              <pre className="text-sm overflow-auto">
                {JSON.stringify(recipes, null, 2)}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Raw localStorage Data:</h3>
            <div className="bg-gray-100 p-4 rounded-lg">
              <pre className="text-sm overflow-auto">
                {localStorageRecipes || 'No data found'}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Parsed localStorage Data:</h3>
            <div className="bg-gray-100 p-4 rounded-lg">
              <pre className="text-sm overflow-auto">
                {JSON.stringify(parsedRecipes, null, 2)}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Recipe Count:</h3>
            <div className="bg-blue-100 p-4 rounded-lg">
              <p>State recipes: {recipes.length}</p>
              <p>localStorage recipes: {parsedRecipes.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
