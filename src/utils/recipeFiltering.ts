import { Recipe } from "@/data/recipesData";

/**
 * Recipe Filtering Utility
 * Client-side filtering and matching for recipes based on ingredients
 */

export interface IngredientMatchResult {
  matchingIngredients: string[];
  missingIngredients: string[];
  matchPercentage: number;
}

/**
 * Calculate how well a recipe matches the given ingredients
 * @param recipe - Recipe to check
 * @param userIngredients - User's available ingredients
 * @returns Match result with matching/missing ingredients and percentage
 */
export const calculateIngredientMatch = (
  recipe: Recipe,
  userIngredients: string[]
): IngredientMatchResult => {
  const matchingIngredients: string[] = [];
  const missingIngredients: string[] = [];

  recipe.ingredients.forEach((recipeIng) => {
    const lowerRecipeIng = recipeIng.toLowerCase();
    
    // Check if any user ingredient matches this recipe ingredient
    const hasMatch = userIngredients.some((userIng) => {
      const lowerUserIng = userIng.toLowerCase();
      // Fuzzy match: check if either contains the other
      return (
        lowerRecipeIng.includes(lowerUserIng) ||
        lowerUserIng.includes(lowerRecipeIng)
      );
    });

    if (hasMatch) {
      matchingIngredients.push(recipeIng);
    } else {
      missingIngredients.push(recipeIng);
    }
  });

  const matchPercentage =
    recipe.ingredients.length > 0
      ? (matchingIngredients.length / recipe.ingredients.length) * 100
      : 0;

  return {
    matchingIngredients,
    missingIngredients,
    matchPercentage,
  };
};

/**
 * Filter recipes by minimum ingredient match percentage
 * @param recipes - Array of recipes to filter
 * @param userIngredients - User's available ingredients
 * @param minMatchPercent - Minimum match percentage (0-100)
 * @returns Filtered recipes
 */
export const filterByIngredients = (
  recipes: Recipe[],
  userIngredients: string[],
  minMatchPercent: number = 0
): Recipe[] => {
  return recipes.filter((recipe) => {
    const { matchPercentage } = calculateIngredientMatch(recipe, userIngredients);
    return matchPercentage >= minMatchPercent;
  });
};

/**
 * Sort recipes by ingredient match percentage (descending)
 * @param recipes - Array of recipes to sort
 * @param userIngredients - User's available ingredients
 * @returns Sorted recipes
 */
export const sortByIngredientMatch = (
  recipes: Recipe[],
  userIngredients: string[]
): Recipe[] => {
  return [...recipes].sort((a, b) => {
    const matchA = calculateIngredientMatch(a, userIngredients).matchPercentage;
    const matchB = calculateIngredientMatch(b, userIngredients).matchPercentage;
    return matchB - matchA;
  });
};

/**
 * Deduplicate recipes by ID
 * @param recipes - Array of recipes that may contain duplicates
 * @returns Deduplicated array
 */
export const deduplicateRecipes = (recipes: Recipe[]): Recipe[] => {
  const seen = new Set<string>();
  return recipes.filter((recipe) => {
    if (seen.has(recipe.id)) {
      return false;
    }
    seen.add(recipe.id);
    return true;
  });
};
