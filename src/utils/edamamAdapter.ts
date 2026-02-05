import { Recipe } from "@/data/recipesData";
import { EdamamRecipe, EdamamSearchResponse } from "@/types/edamam";

/**
 * Converts Edamam recipe to our internal Recipe format
 */
export const adaptEdamamRecipe = (edamamRecipe: EdamamRecipe): Recipe => {
  // Extract recipe ID from URI (e.g., "recipe_abc123" from URI)
  const uriParts = edamamRecipe.uri.split("#recipe_");
  const id = uriParts.length > 1 ? uriParts[1] : edamamRecipe.uri;

  // Map dietary labels
  const dietaryTags: string[] = [];
  if (edamamRecipe.healthLabels.includes("Vegan")) dietaryTags.push("vegan");
  if (edamamRecipe.healthLabels.includes("Vegetarian")) dietaryTags.push("vegetarian");
  if (edamamRecipe.healthLabels.includes("Gluten-Free")) dietaryTags.push("gluten-free");
  if (edamamRecipe.healthLabels.includes("Dairy-Free")) dietaryTags.push("dairy-free");

  // Map cuisine type
  const cuisine = edamamRecipe.cuisineType?.[0] || "International";

  // Map meal type
  const mealType = edamamRecipe.mealType || ["lunch"];

  // Get cooking time (Edamam provides totalTime in minutes)
  const cookingTime = edamamRecipe.totalTime || 30;

  // Calculate servings
  const servings = edamamRecipe.yield || 4;

  // Extract key nutrients
  const protein = Math.round(
    edamamRecipe.totalNutrients?.PROCNT?.quantity || 0
  );
  const carbs = Math.round(edamamRecipe.totalNutrients?.CHOCDF?.quantity || 0);
  const fat = Math.round(edamamRecipe.totalNutrients?.FAT?.quantity || 0);

  // Map ingredients from ingredientLines (as strings)
  const ingredients = edamamRecipe.ingredientLines;

  // Create instructions from ingredients (Edamam doesn't provide step-by-step)
  const instructions = [
    "Gather all ingredients as listed.",
    "Follow standard preparation methods for this type of dish.",
    "Cook according to the recipe source for best results.",
    `Recipe serves ${servings} people.`,
  ];

  return {
    id,
    title: edamamRecipe.label,
    image: edamamRecipe.image,
    description: `${edamamRecipe.label} - A delicious ${cuisine.toLowerCase()} recipe with ${Math.round(
      edamamRecipe.calories
    )} calories per serving.`,
    ingredients,
    instructions,
    cookingTime,
    difficulty: cookingTime > 60 ? "Hard" : cookingTime > 30 ? "Medium" : "Easy",
    yield: servings,
    cuisine,
    mealType,
    dietaryTags,
    spiceLevel: edamamRecipe.healthLabels.includes("Sugar-Conscious") ? "Mild" : "Medium",
    nutrition: {
      calories: Math.round(edamamRecipe.calories / servings),
      protein: `${protein}g`,
      carbs: `${carbs}g`,
      fat: `${fat}g`,
    },
    utensils: ["oven", "stove"],
    sourceUrl: edamamRecipe.url,
    youtubeUrl: undefined,
  };
};

/**
 * Converts Edamam search response to array of our Recipe format
 */
export const adaptEdamamSearchResponse = (
  response: EdamamSearchResponse
): Recipe[] => {
  return response.hits.map((hit) => adaptEdamamRecipe(hit.recipe));
};
