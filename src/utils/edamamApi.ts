import { supabase } from "@/integrations/supabase/client";
import { EdamamSearchParams, EdamamSearchResponse, EdamamHit } from "@/types/edamam";

/**
 * Search recipes using Edamam API via edge function
 */
export const searchEdamamRecipes = async (
  params: EdamamSearchParams
): Promise<EdamamSearchResponse> => {
  try {
    const { data, error } = await supabase.functions.invoke(
      "search-edamam-recipes",
      {
        body: params,
      }
    );

    if (error) {
      console.error("Error calling Edamam edge function:", error);
      throw new Error(error.message || "Failed to search Edamam recipes");
    }

    if (!data) {
      throw new Error("No data returned from Edamam API");
    }

    return data as EdamamSearchResponse;
  } catch (error) {
    console.error("Error in searchEdamamRecipes:", error);
    throw error;
  }
};

/**
 * Search recipes for multiple proteins in parallel and combine results
 * @param proteins - Array of protein ingredients to search for
 * @param otherIngredients - Non-protein ingredients to include in queries
 * @param baseParams - Base search parameters (filters, etc.)
 * @returns Combined and deduplicated search response
 */
export const searchMultipleProteins = async (
  proteins: string[],
  otherIngredients: string[],
  baseParams: Omit<EdamamSearchParams, "q">
): Promise<EdamamSearchResponse> => {
  if (proteins.length === 0) {
    // No proteins, search with all other ingredients
    return searchEdamamRecipes({
      ...baseParams,
      q: otherIngredients.join(" ") || "recipe",
    });
  }

  // Build query for each protein including other ingredients
  const otherQuery = otherIngredients.slice(0, 3).join(" "); // Limit to 3 other ingredients per query
  
  const searchPromises = proteins.map((protein) => {
    const query = otherQuery ? `${protein} ${otherQuery}` : protein;
    return searchEdamamRecipes({
      ...baseParams,
      q: query,
    }).catch((error) => {
      console.error(`Error searching for protein "${protein}":`, error);
      return null; // Return null for failed searches
    });
  });

  // Wait for all searches to complete
  const results = await Promise.allSettled(searchPromises);

  // Combine all hits from successful searches
  const allHits: EdamamHit[] = [];
  const seenUris = new Set<string>();

  results.forEach((result) => {
    if (result.status === "fulfilled" && result.value) {
      result.value.hits.forEach((hit) => {
        // Deduplicate by recipe URI
        if (!seenUris.has(hit.recipe.uri)) {
          seenUris.add(hit.recipe.uri);
          allHits.push(hit);
        }
      });
    }
  });

  console.log(`Multi-protein search: ${proteins.length} proteins, ${allHits.length} unique recipes`);

  // Return combined response
  return {
    from: 0,
    to: allHits.length,
    count: allHits.length,
    _links: {
      self: { href: "", title: "Combined search results" },
    },
    hits: allHits,
  };
};

/**
 * Map our dietary restrictions to Edamam health labels
 */
export const mapDietaryToEdamam = (
  restrictions: string[]
): string[] => {
  const mapping: Record<string, string> = {
    Vegan: "vegan",
    Vegetarian: "vegetarian",
    "Gluten-Free": "gluten-free",
    "Dairy-Free": "dairy-free",
    "Nut-Free": "tree-nut-free",
    Keto: "keto-friendly",
    Paleo: "paleo",
    Kosher: "kosher",
    Halal: "halal",
  };

  return restrictions
    .map((r) => mapping[r])
    .filter(Boolean);
};

/**
 * Map allergies to Edamam health labels (free-from filters)
 */
export const mapAllergiesToEdamam = (
  allergies: string[]
): string[] => {
  const mapping: Record<string, string> = {
    "Peanuts": "peanut-free",
    "Tree Nuts": "tree-nut-free",
    "Dairy": "dairy-free",
    "Eggs": "egg-free",
    "Soy": "soy-free",
    "Wheat/Gluten": "gluten-free",
    "Fish": "fish-free",
    "Shellfish": "shellfish-free",
    "Sesame": "sesame-free",
  };

  return allergies
    .map((a) => mapping[a])
    .filter(Boolean);
};

/**
 * Map our meal types to Edamam meal types
 */
export const mapMealTypeToEdamam = (
  mealTypes: string[]
): string[] => {
  const mapping: Record<string, string> = {
    Breakfast: "breakfast",
    Lunch: "lunch",
    Dinner: "dinner",
    Snack: "snack",
    Dessert: "teatime",
  };

  return mealTypes
    .map((m) => mapping[m])
    .filter(Boolean);
};
