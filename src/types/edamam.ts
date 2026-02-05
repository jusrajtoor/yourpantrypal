// Edamam API v2 Response Types

export interface EdamamRecipe {
  uri: string;
  label: string;
  image: string;
  images?: {
    THUMBNAIL?: { url: string };
    SMALL?: { url: string };
    REGULAR?: { url: string };
    LARGE?: { url: string };
  };
  source: string;
  url: string;
  shareAs: string;
  yield: number;
  dietLabels: string[];
  healthLabels: string[];
  cautions: string[];
  ingredientLines: string[];
  ingredients: EdamamIngredient[];
  calories: number;
  totalWeight: number;
  totalTime: number;
  cuisineType: string[];
  mealType: string[];
  dishType: string[];
  totalNutrients: {
    [key: string]: EdamamNutrient;
  };
  totalDaily: {
    [key: string]: EdamamNutrient;
  };
  digest: EdamamDigest[];
  co2EmissionsClass?: string;
}

export interface EdamamIngredient {
  text: string;
  quantity: number;
  measure: string;
  food: string;
  weight: number;
  foodCategory?: string;
}

export interface EdamamNutrient {
  label: string;
  quantity: number;
  unit: string;
}

export interface EdamamDigest {
  label: string;
  tag: string;
  schemaOrgTag: string;
  total: number;
  hasRDI: boolean;
  daily: number;
  unit: string;
  sub?: EdamamDigest[];
}

export interface EdamamHit {
  recipe: EdamamRecipe;
  _links: {
    self: {
      href: string;
      title: string;
    };
  };
}

export interface EdamamSearchResponse {
  from: number;
  to: number;
  count: number;
  _links: {
    self: { href: string; title: string };
    next?: { href: string; title: string };
  };
  hits: EdamamHit[];
}

export interface EdamamSearchParams {
  q: string; // search query
  diet?: string[];
  health?: string[];
  cuisineType?: string[];
  mealType?: string[];
  dishType?: string[];
  calories?: string; // e.g., "100-300"
  time?: string; // max cooking time in minutes
  excluded?: string[];
  imageSize?: "THUMBNAIL" | "SMALL" | "REGULAR" | "LARGE";
  random?: boolean;
}
