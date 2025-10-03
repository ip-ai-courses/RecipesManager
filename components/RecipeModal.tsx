
import React from 'react';
import { type Recipe } from '../types';

interface RecipeModalProps {
  recipe: Recipe;
  onClose: () => void;
}

const RecipeModal: React.FC<RecipeModalProps> = ({ recipe, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img className="w-full h-64 object-cover rounded-t-lg" src={recipe.imageUrl} alt={recipe.name} />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white bg-opacity-70 rounded-full p-2 text-gray-600 hover:text-gray-900 hover:bg-opacity-100 transition-colors focus:outline-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{recipe.name}</h2>
          
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 border-b-2 border-amber-500 pb-2 mb-3">Ingredients</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-800 border-b-2 border-amber-500 pb-2 mb-3">Instructions</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              {recipe.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;
