/**
 * Protein Detection Utility
 * Identifies protein ingredients from a list of ingredients
 */

// Comprehensive list of protein keywords
const PROTEIN_KEYWORDS = [
  // Poultry
  "chicken", "turkey", "duck", "goose", "quail", "cornish hen",
  // Red meat
  "beef", "steak", "ground beef", "veal", "lamb", "mutton", "bison", "venison",
  // Pork
  "pork", "bacon", "ham", "sausage", "chorizo", "prosciutto", "pancetta",
  // Seafood - Fish
  "fish", "salmon", "tuna", "cod", "halibut", "tilapia", "trout", "bass", 
  "mackerel", "sardine", "anchovy", "snapper", "swordfish", "mahi", "catfish",
  // Seafood - Shellfish
  "shrimp", "prawn", "crab", "lobster", "scallop", "clam", "mussel", "oyster",
  "calamari", "squid", "octopus", "crawfish", "crayfish",
  // Plant-based proteins
  "tofu", "tempeh", "seitan",
  // Game & Other
  "rabbit", "pheasant", "elk", "wild boar",
];

export interface ProteinDetectionResult {
  proteins: string[];
  others: string[];
}

/**
 * Detects proteins from a list of ingredients
 * @param ingredients - Array of ingredient strings
 * @returns Object with proteins and other ingredients separated
 */
export const detectProteins = (ingredients: string[]): ProteinDetectionResult => {
  const proteins: string[] = [];
  const others: string[] = [];

  ingredients.forEach((ingredient) => {
    const lowerIngredient = ingredient.toLowerCase();
    
    // Check if ingredient contains any protein keyword
    const isProtein = PROTEIN_KEYWORDS.some((keyword) => {
      // Check for whole word match or as part of compound ingredient
      const regex = new RegExp(`\\b${keyword}\\b`, "i");
      return regex.test(lowerIngredient);
    });

    if (isProtein) {
      proteins.push(ingredient);
    } else {
      others.push(ingredient);
    }
  });

  return { proteins, others };
};

/**
 * Check if a single ingredient is a protein
 * @param ingredient - Single ingredient string
 * @returns boolean indicating if it's a protein
 */
export const isProtein = (ingredient: string): boolean => {
  const lowerIngredient = ingredient.toLowerCase();
  return PROTEIN_KEYWORDS.some((keyword) => {
    const regex = new RegExp(`\\b${keyword}\\b`, "i");
    return regex.test(lowerIngredient);
  });
};

/**
 * Get the primary protein keyword from an ingredient string
 * @param ingredient - Ingredient string (e.g., "chicken breast")
 * @returns The matched protein keyword or null
 */
export const getProteinKeyword = (ingredient: string): string | null => {
  const lowerIngredient = ingredient.toLowerCase();
  
  for (const keyword of PROTEIN_KEYWORDS) {
    const regex = new RegExp(`\\b${keyword}\\b`, "i");
    if (regex.test(lowerIngredient)) {
      return keyword;
    }
  }
  
  return null;
};
