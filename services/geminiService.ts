
import { GoogleGenAI, Type } from "@google/genai";
import { type Recipe } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    name: {
      type: Type.STRING,
      description: 'The name of the recipe.'
    },
    ingredients: {
      type: Type.ARRAY,
      description: 'A list of all ingredients with quantities.',
      items: {
        type: Type.STRING
      }
    },
    instructions: {
      type: Type.ARRAY,
      description: 'The step-by-step instructions for preparing the recipe.',
      items: {
        type: Type.STRING
      }
    }
  },
  required: ['name', 'ingredients', 'instructions']
};


export const generateRecipe = async (prompt: string): Promise<Omit<Recipe, 'id' | 'imageUrl'>> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a recipe based on the following prompt: "${prompt}". Provide a creative but realistic recipe.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const text = response.text.trim();
    const parsedJson = JSON.parse(text);

    // Basic validation to ensure the response matches the expected structure.
    if (parsedJson.name && Array.isArray(parsedJson.ingredients) && Array.isArray(parsedJson.instructions)) {
      return parsedJson;
    } else {
      throw new Error("AI response did not match the expected recipe format.");
    }

  } catch (error) {
    console.error("Error generating recipe with Gemini:", error);
    throw new Error("Failed to generate recipe. Please check your prompt or API key.");
  }
};
