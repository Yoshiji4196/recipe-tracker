import React, { useState, useEffect } from 'react';
import { Profile, Meal, Recipe, IngredientDatabase } from './types';
import { storage } from './utils/storage';
import { calculateDailyMacros } from './utils/calculations';
import { ProfileSelector } from './components/ProfileSelector';
import { MacroSummary } from './components/MacroProgress';
import { MealList } from './components/MealList';
import { MealForm } from './components/MealForm';
import { ProfileForm } from './components/ProfileForm';
import { RecipeForm } from './components/RecipeForm';
import { RecipeList } from './components/RecipeList';
import { IngredientDatabaseManager } from './components/IngredientDatabaseManager';
import { Calendar, Users, BarChart3, BookOpen, Plus, Database } from 'lucide-react';
import { format } from 'date-fns';

function App() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [selectedProfileId, setSelectedProfileId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(format(new Date(), 'yyyy-MM-dd'));
  const [meals, setMeals] = useState<Meal[]>([]);
  const [showMealForm, setShowMealForm] = useState(false);
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [showRecipeForm, setShowRecipeForm] = useState(false);
  const [showRecipeList, setShowRecipeList] = useState(false);
  const [showIngredientDatabaseManager, setShowIngredientDatabaseManager] = useState(false);
  const [editingMeal, setEditingMeal] = useState<Meal | undefined>();
  const [editingProfile, setEditingProfile] = useState<Profile | undefined>();
  const [editingRecipe, setEditingRecipe] = useState<Recipe | undefined>();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [ingredientDatabase, setIngredientDatabase] = useState<IngredientDatabase[]>([]);

  // Load data on component mount
  useEffect(() => {
    const savedProfiles = storage.getProfiles();
    const savedRecipes = storage.getRecipes();
    const savedIngredientDatabase = storage.getIngredientDatabase();
    setProfiles(savedProfiles);
    setRecipes(savedRecipes);
    setIngredientDatabase(savedIngredientDatabase);
    
    if (savedProfiles.length > 0) {
      setSelectedProfileId(savedProfiles[0].id);
    }
  }, []);

  // Load meals when profile or date changes
  useEffect(() => {
    if (selectedProfileId && selectedDate) {
      const profileMeals = storage.getMealsByProfileAndDate(selectedProfileId, selectedDate);
      setMeals(profileMeals);
    }
  }, [selectedProfileId, selectedDate]);

  // Save profiles to localStorage
  const saveProfiles = (newProfiles: Profile[]) => {
    setProfiles(newProfiles);
    storage.saveProfiles(newProfiles);
  };

  // Save meals to localStorage
  const saveMeals = (newMeals: Meal[]) => {
    setMeals(newMeals);
    
    // Get all existing meals from storage
    const allMeals = storage.getMeals();
    
    // Remove meals for the current profile and date
    const otherMeals = allMeals.filter(meal => 
      !(meal.profileId === selectedProfileId && meal.date === selectedDate)
    );
    
    // Combine other meals with the new meals for current profile
    const updatedAllMeals = [...otherMeals, ...newMeals];
    
    storage.saveMeals(updatedAllMeals);
  };

  // Save recipes to localStorage
  const saveRecipes = (newRecipes: Recipe[]) => {
    setRecipes(newRecipes);
    storage.saveRecipes(newRecipes);
  };

  // Save ingredient database to localStorage
  const saveIngredientDatabase = (newIngredients: IngredientDatabase[]) => {
    setIngredientDatabase(newIngredients);
    storage.saveIngredientDatabase(newIngredients);
  };

  // Profile management
  const handleAddProfile = () => {
    setEditingProfile(undefined);
    setShowProfileForm(true);
  };

  const handleEditProfile = (profile: Profile) => {
    setEditingProfile(profile);
    setShowProfileForm(true);
  };

  const handleSaveProfile = (profileData: Omit<Profile, 'id'>) => {
    const newProfiles = [...profiles];
    
    if (editingProfile) {
      // Edit existing profile
      const index = newProfiles.findIndex(p => p.id === editingProfile.id);
      if (index !== -1) {
        newProfiles[index] = { ...editingProfile, ...profileData };
      }
    } else {
      // Add new profile
      const newProfile: Profile = {
        id: Date.now().toString(),
        ...profileData,
      };
      newProfiles.push(newProfile);
      
      // Auto-select the new profile if it's the first one
      if (newProfiles.length === 1) {
        setSelectedProfileId(newProfile.id);
      }
    }
    
    saveProfiles(newProfiles);
    setShowProfileForm(false);
    setEditingProfile(undefined);
  };

  // Meal management
  const handleAddMeal = () => {
    setEditingMeal(undefined);
    setShowMealForm(true);
  };

  const handleEditMeal = (meal: Meal) => {
    setEditingMeal(meal);
    setShowMealForm(true);
  };

  const handleSaveMeal = (mealData: Omit<Meal, 'id'>) => {
    const newMeals = [...meals];
    
    if (editingMeal) {
      // Edit existing meal
      const index = newMeals.findIndex(m => m.id === editingMeal.id);
      if (index !== -1) {
        newMeals[index] = { ...editingMeal, ...mealData };
      }
    } else {
      // Add new meal
      const newMeal: Meal = {
        id: Date.now().toString(),
        ...mealData,
      };
      newMeals.push(newMeal);
    }
    
    saveMeals(newMeals);
    setShowMealForm(false);
    setEditingMeal(undefined);
  };

  const handleDeleteMeal = (mealId: string) => {
    const newMeals = meals.filter(meal => meal.id !== mealId);
    saveMeals(newMeals);
  };

  // Recipe management
  const handleSaveRecipe = (recipeData: Omit<Recipe, 'id'>) => {
    const newRecipes = [...recipes];
    
    if (editingRecipe) {
      // Edit existing recipe
      const index = newRecipes.findIndex(r => r.id === editingRecipe.id);
      if (index !== -1) {
        newRecipes[index] = { ...editingRecipe, ...recipeData };
      }
    } else {
      // Add new recipe
      const newRecipe: Recipe = {
        id: Date.now().toString(),
        ...recipeData,
      };
      newRecipes.push(newRecipe);
    }
    
    saveRecipes(newRecipes);
    setShowRecipeForm(false);
    setEditingRecipe(undefined);
  };

  const handleEditRecipe = (recipe: Recipe) => {
    setEditingRecipe(recipe);
    setShowRecipeForm(true);
  };

  const handleDeleteRecipe = (recipeId: string) => {
    const newRecipes = recipes.filter(recipe => recipe.id !== recipeId);
    saveRecipes(newRecipes);
  };

  const handleAddRecipeToMeal = (recipe: Recipe) => {
    // Check if there are custom ingredient portions for this profile
    const profileIngredientPortions = recipe.ingredientPortions[selectedProfileId] || [];
    
    let adjustedMacros;
    
    if (profileIngredientPortions.length > 0) {
      // Calculate macros based on custom ingredient portions
      adjustedMacros = profileIngredientPortions.reduce(
        (total, portion) => {
          const ingredient = recipe.ingredients.find(ing => ing.id === portion.ingredientId);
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
    } else {
      // Calculate macros based on profile's portion size (fallback)
      const portionSize = recipe.portionSizes[selectedProfileId] || 1;
      
      adjustedMacros = {
        calories: recipe.totalMacros.calories * portionSize,
        protein: recipe.totalMacros.protein * portionSize,
        carbs: recipe.totalMacros.carbs * portionSize,
        fat: recipe.totalMacros.fat * portionSize,
      };
    }

    const newMeal: Meal = {
      id: Date.now().toString(),
      name: recipe.name,
      profileId: selectedProfileId,
      date: selectedDate,
      macros: adjustedMacros,
      mealType: recipe.mealType,
    };
    
    const newMeals = [...meals, newMeal];
    saveMeals(newMeals);
  };

  const handleSaveAsRecipe = (recipeData: Omit<Recipe, 'id'>) => {
    const newRecipe: Recipe = {
      id: Date.now().toString(),
      ...recipeData,
    };
    
    const newRecipes = [...recipes, newRecipe];
    saveRecipes(newRecipes);
    setShowMealForm(false);
    setEditingMeal(undefined);
  };

  // Calculate current macros for selected profile and date
  const currentMacros = calculateDailyMacros(meals);
  const selectedProfile = profiles.find(p => p.id === selectedProfileId);
  const targetMacros = selectedProfile?.targetMacros || { calories: 0, protein: 0, carbs: 0, fat: 0 };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <BarChart3 size={24} className="text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Macro Tracker</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-gray-500" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => setShowRecipeForm(true)}
                className="flex items-center gap-2 px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Plus size={16} />
                Add Recipe
              </button>
              <button
                onClick={() => setShowIngredientDatabaseManager(true)}
                className="flex items-center gap-2 px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Database size={16} />
                Ingredients
              </button>
              <button
                onClick={() => setShowRecipeList(!showRecipeList)}
                className={`flex items-center gap-2 px-3 py-1 rounded-lg transition-colors ${
                  showRecipeList 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <BookOpen size={16} />
                Recipes ({recipes.length})
              </button>

            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {profiles.length === 0 ? (
          // Welcome screen for first-time users
          <div className="text-center py-12">
            <Users size={64} className="mx-auto mb-6 text-gray-300" />
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Welcome to Macro Tracker!
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Track macros for multiple profiles in one place. Perfect for couples or families who want to manage their nutrition together.
            </p>
            <button
              onClick={handleAddProfile}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create Your First Profile
            </button>
          </div>
        ) : (
          // Main app interface
          <div className="space-y-6">
            <ProfileSelector
              profiles={profiles}
              selectedProfileId={selectedProfileId}
              onProfileSelect={setSelectedProfileId}
              onAddProfile={handleAddProfile}
              onEditProfile={handleEditProfile}
            />

            {selectedProfileId && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Macro Summary */}
                <div className="lg:col-span-1">
                  <MacroSummary
                    currentMacros={currentMacros}
                    targetMacros={targetMacros}
                  />
                </div>

                {/* Meal List and Recipe List */}
                <div className="lg:col-span-2 space-y-6">
                  {showRecipeList && (
                    <RecipeList
                      recipes={recipes}
                      onAddRecipeToMeal={handleAddRecipeToMeal}
                      onEditRecipe={handleEditRecipe}
                      onDeleteRecipe={handleDeleteRecipe}
                    />
                  )}
                  <MealList
                    meals={meals}
                    onAddMeal={handleAddMeal}
                    onEditMeal={handleEditMeal}
                    onDeleteMeal={handleDeleteMeal}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Modals */}
      {showMealForm && selectedProfileId && (
        <MealForm
          meal={editingMeal}
          profileId={selectedProfileId}
          date={selectedDate}
          onSave={handleSaveMeal}
          onCancel={() => {
            setShowMealForm(false);
            setEditingMeal(undefined);
          }}
          onSaveAsRecipe={handleSaveAsRecipe}
        />
      )}

      {showProfileForm && (
        <ProfileForm
          profile={editingProfile}
          onSave={handleSaveProfile}
          onCancel={() => {
            setShowProfileForm(false);
            setEditingProfile(undefined);
          }}
        />
      )}

      {showRecipeForm && (
        <RecipeForm
          recipe={editingRecipe}
          profiles={profiles}
          ingredientDatabase={ingredientDatabase}
          onSave={handleSaveRecipe}
          onCancel={() => {
            setShowRecipeForm(false);
            setEditingRecipe(undefined);
          }}
        />
      )}

      {showIngredientDatabaseManager && (
        <IngredientDatabaseManager
          ingredients={ingredientDatabase}
          onSave={saveIngredientDatabase}
          onCancel={() => setShowIngredientDatabaseManager(false)}
        />
      )}
    </div>
  );
}

export default App;
