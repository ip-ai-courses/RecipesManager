
import React from 'react';
import { type Recipe } from '../types';
import RecipeCard from './RecipeCard';

interface RecipeListProps {
  recipes: Recipe[];
  onRecipeClick: (recipe: Recipe) => void;
}

const RecipeList: React.FC<RecipeListProps> = ({ recipes, onRecipeClick }) => {
  if (recipes.length === 0) {
    return (
      <div className="text-center py-16">
        <h3 className="text-xl font-medium text-gray-900">No Recipes Found</h3>
        <p className="mt-1 text-sm text-gray-500">Try adjusting your search or adding a new recipe!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {recipes.map(recipe => (
        <RecipeCard key={recipe.id} recipe={recipe} onClick={() => onRecipeClick(recipe)} />
      ))}
    </div>
  );
};

export default RecipeList;
