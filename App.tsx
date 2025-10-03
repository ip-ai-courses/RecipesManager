
import React, { useState, useMemo } from 'react';
import { type Recipe } from './types';
import { INITIAL_RECIPES, CookBookIcon } from './constants';
import RecipeList from './components/RecipeList';
import RecipeModal from './components/RecipeModal';
import AddRecipeModal from './components/AddRecipeModal';

const App: React.FC = () => {
  const [recipes, setRecipes] = useState<Recipe[]>(INITIAL_RECIPES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddRecipe = (newRecipe: Omit<Recipe, 'id'>) => {
    setRecipes(prevRecipes => [
      ...prevRecipes,
      { ...newRecipe, id: Date.now() }
    ]);
    setIsAddModalOpen(false);
  };

  const filteredRecipes = useMemo(() => {
    if (!searchQuery) {
      return recipes;
    }
    const lowercasedQuery = searchQuery.toLowerCase();
    return recipes.filter(recipe =>
      recipe.name.toLowerCase().includes(lowercasedQuery) ||
      recipe.ingredients.some(ingredient => ingredient.toLowerCase().includes(lowercasedQuery))
    );
  }, [recipes, searchQuery]);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <CookBookIcon className="h-8 w-8 text-amber-500" />
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Culinary Canvas</h1>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-colors"
            >
              Add Recipe
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-xl mx-auto mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search by recipe name or ingredient..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
            />
          </div>
        </div>

        <RecipeList recipes={filteredRecipes} onRecipeClick={setSelectedRecipe} />
      </main>

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}

      {isAddModalOpen && (
        <AddRecipeModal
          onClose={() => setIsAddModalOpen(false)}
          onAddRecipe={handleAddRecipe}
        />
      )}
    </div>
  );
};

export default App;
