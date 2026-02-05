export interface IngredientInfo {
  name: string;
  category: string;
  storageTips: {
    method: string;
    shelfLife: string;
    freezing: string;
  };
}

export const ingredientsDatabase: IngredientInfo[] = [
  { name: "chicken breast", category: "Meat", storageTips: { method: "Refrigerate in airtight container", shelfLife: "1-2 days raw, 3-4 days cooked", freezing: "Up to 9 months" } },
  { name: "ground beef", category: "Meat", storageTips: { method: "Refrigerate in original packaging or airtight container", shelfLife: "1-2 days raw, 3-4 days cooked", freezing: "Up to 4 months" } },
  { name: "salmon fillet", category: "Meat", storageTips: { method: "Keep in coldest part of fridge", shelfLife: "1-2 days fresh", freezing: "Up to 3 months" } },
  { name: "whole chicken", category: "Meat", storageTips: { method: "Store on bottom shelf of fridge", shelfLife: "1-2 days raw", freezing: "Up to 1 year" } },
  
  { name: "mozzarella cheese", category: "Dairy", storageTips: { method: "Keep in brine or wrap in plastic", shelfLife: "5-7 days after opening", freezing: "Can freeze but texture changes" } },
  { name: "parmesan cheese", category: "Dairy", storageTips: { method: "Wrap tightly in parchment then foil", shelfLife: "3-4 weeks", freezing: "Up to 6 months" } },
  { name: "feta cheese", category: "Dairy", storageTips: { method: "Store in brine solution", shelfLife: "1 week after opening", freezing: "Not recommended" } },
  { name: "heavy cream", category: "Dairy", storageTips: { method: "Refrigerate in original container", shelfLife: "7-10 days after opening", freezing: "Up to 3 months" } },
  { name: "butter", category: "Dairy", storageTips: { method: "Keep wrapped in fridge", shelfLife: "1-3 months", freezing: "Up to 1 year" } },
  { name: "sour cream", category: "Dairy", storageTips: { method: "Refrigerate sealed", shelfLife: "1-3 weeks", freezing: "Not recommended" } },
  { name: "cheese", category: "Dairy", storageTips: { method: "Wrap in wax paper then plastic", shelfLife: "3-4 weeks", freezing: "Up to 6 months" } },
  { name: "eggs", category: "Dairy", storageTips: { method: "Store in original carton", shelfLife: "3-5 weeks", freezing: "Beat first, up to 1 year" } },
  
  { name: "tomatoes", category: "Produce", storageTips: { method: "Store at room temperature", shelfLife: "3-5 days ripe", freezing: "Dice first, up to 8 months" } },
  { name: "cherry tomatoes", category: "Produce", storageTips: { method: "Keep at room temperature", shelfLife: "3-5 days", freezing: "Not recommended" } },
  { name: "lettuce", category: "Produce", storageTips: { method: "Wrap in paper towel, refrigerate", shelfLife: "7-10 days", freezing: "Not recommended" } },
  { name: "romaine lettuce", category: "Produce", storageTips: { method: "Refrigerate in crisper", shelfLife: "7-10 days", freezing: "Not recommended" } },
  { name: "cucumber", category: "Produce", storageTips: { method: "Refrigerate unwashed", shelfLife: "1 week", freezing: "Not recommended" } },
  { name: "bell peppers", category: "Produce", storageTips: { method: "Refrigerate in crisper drawer", shelfLife: "1-2 weeks", freezing: "Slice first, up to 6 months" } },
  { name: "broccoli", category: "Produce", storageTips: { method: "Refrigerate in perforated bag", shelfLife: "7-10 days", freezing: "Blanch first, up to 1 year" } },
  { name: "carrots", category: "Produce", storageTips: { method: "Remove greens, refrigerate", shelfLife: "2-3 weeks", freezing: "Blanch first, up to 1 year" } },
  { name: "onion", category: "Produce", storageTips: { method: "Store in cool, dark place", shelfLife: "2-3 months", freezing: "Chop first, up to 6 months" } },
  { name: "red onion", category: "Produce", storageTips: { method: "Store in cool, dry place", shelfLife: "1-2 months", freezing: "Chop first, up to 6 months" } },
  { name: "garlic", category: "Produce", storageTips: { method: "Store in cool, dry place", shelfLife: "3-5 months", freezing: "Mince first, up to 1 year" } },
  { name: "ginger", category: "Produce", storageTips: { method: "Refrigerate unpeeled", shelfLife: "2-3 weeks", freezing: "Peel first, up to 6 months" } },
  { name: "asparagus", category: "Produce", storageTips: { method: "Stand in water like flowers", shelfLife: "3-4 days", freezing: "Blanch first, up to 8 months" } },
  { name: "avocado", category: "Produce", storageTips: { method: "Ripen at room temp, then fridge", shelfLife: "3-5 days ripe", freezing: "Mash first, up to 4 months" } },
  { name: "lemon", category: "Produce", storageTips: { method: "Refrigerate in bag", shelfLife: "3-4 weeks", freezing: "Juice first, up to 4 months" } },
  { name: "lime", category: "Produce", storageTips: { method: "Refrigerate in bag", shelfLife: "2-3 weeks", freezing: "Juice first, up to 4 months" } },
  { name: "fresh basil", category: "Produce", storageTips: { method: "Store like flowers in water", shelfLife: "3-5 days", freezing: "Chop first, up to 6 months" } },
  { name: "cilantro", category: "Produce", storageTips: { method: "Refrigerate with stems in water", shelfLife: "5-7 days", freezing: "Chop first, up to 6 months" } },
  { name: "spinach", category: "Produce", storageTips: { method: "Refrigerate in produce bag", shelfLife: "5-7 days", freezing: "Blanch first, up to 1 year" } },
  { name: "potatoes", category: "Produce", storageTips: { method: "Store in cool, dark place", shelfLife: "2-3 months", freezing: "Cook first, up to 1 year" } },
  { name: "cauliflower", category: "Produce", storageTips: { method: "Refrigerate in bag", shelfLife: "1 week", freezing: "Blanch first, up to 1 year" } },
  { name: "mushrooms", category: "Produce", storageTips: { method: "Paper bag in fridge", shelfLife: "7-10 days", freezing: "Cook first, up to 1 year" } },
  { name: "snap peas", category: "Produce", storageTips: { method: "Refrigerate in crisper", shelfLife: "3-5 days", freezing: "Blanch first, up to 8 months" } },
  
  { name: "rice", category: "Pantry", storageTips: { method: "Airtight container in pantry", shelfLife: "2 years white rice", freezing: "Cooked rice up to 6 months" } },
  { name: "arborio rice", category: "Pantry", storageTips: { method: "Sealed container in pantry", shelfLife: "1-2 years", freezing: "Not necessary" } },
  { name: "pasta", category: "Pantry", storageTips: { method: "Sealed container in pantry", shelfLife: "1-2 years dry", freezing: "Cooked pasta up to 2 months" } },
  { name: "noodles", category: "Pantry", storageTips: { method: "Original packaging in pantry", shelfLife: "1-2 years", freezing: "Not necessary" } },
  { name: "quinoa", category: "Pantry", storageTips: { method: "Airtight container", shelfLife: "2-3 years", freezing: "Cooked up to 8 months" } },
  { name: "black beans", category: "Pantry", storageTips: { method: "Cool, dry place", shelfLife: "2-3 years canned", freezing: "Cooked up to 6 months" } },
  { name: "chickpeas", category: "Pantry", storageTips: { method: "Pantry in can or jar", shelfLife: "2-3 years canned", freezing: "Cooked up to 6 months" } },
  { name: "olive oil", category: "Pantry", storageTips: { method: "Dark, cool place", shelfLife: "18-24 months", freezing: "Not recommended" } },
  { name: "sesame oil", category: "Pantry", storageTips: { method: "Refrigerate after opening", shelfLife: "6 months", freezing: "Not necessary" } },
  { name: "soy sauce", category: "Pantry", storageTips: { method: "Pantry or fridge", shelfLife: "2-3 years", freezing: "Not necessary" } },
  { name: "fish sauce", category: "Pantry", storageTips: { method: "Refrigerate", shelfLife: "3-4 years", freezing: "Not necessary" } },
  { name: "honey", category: "Pantry", storageTips: { method: "Room temperature", shelfLife: "Indefinite", freezing: "Not necessary" } },
  { name: "tomato sauce", category: "Pantry", storageTips: { method: "Pantry until opened", shelfLife: "18-24 months", freezing: "Up to 6 months" } },
  { name: "coconut milk", category: "Pantry", storageTips: { method: "Pantry until opened", shelfLife: "2-5 years", freezing: "Up to 2 months" } },
  { name: "curry powder", category: "Pantry", storageTips: { method: "Cool, dark place", shelfLife: "2-3 years", freezing: "Not necessary" } },
  { name: "green curry paste", category: "Pantry", storageTips: { method: "Refrigerate after opening", shelfLife: "6 months", freezing: "Up to 1 year" } },
  { name: "cumin", category: "Pantry", storageTips: { method: "Airtight in pantry", shelfLife: "2-3 years", freezing: "Not necessary" } },
  { name: "oregano", category: "Pantry", storageTips: { method: "Cool, dark place", shelfLife: "1-3 years", freezing: "Not necessary" } },
  { name: "thyme", category: "Pantry", storageTips: { method: "Airtight container", shelfLife: "1-3 years", freezing: "Not necessary" } },
  { name: "rosemary", category: "Pantry", storageTips: { method: "Dry, cool place", shelfLife: "1-3 years dried", freezing: "Fresh up to 2 weeks" } },
  { name: "dill", category: "Pantry", storageTips: { method: "Refrigerate fresh", shelfLife: "1 week fresh", freezing: "Chop first, up to 2 months" } },
  { name: "salt", category: "Pantry", storageTips: { method: "Airtight container", shelfLife: "Indefinite", freezing: "Not necessary" } },
  { name: "black pepper", category: "Pantry", storageTips: { method: "Cool, dark place", shelfLife: "2-3 years", freezing: "Not necessary" } },
  { name: "white wine", category: "Pantry", storageTips: { method: "Cork and refrigerate", shelfLife: "3-5 days opened", freezing: "Can freeze for cooking" } },
  { name: "vegetable broth", category: "Pantry", storageTips: { method: "Pantry until opened", shelfLife: "1-2 years", freezing: "Up to 6 months" } },
  { name: "balsamic vinegar", category: "Pantry", storageTips: { method: "Pantry", shelfLife: "3-5 years", freezing: "Not necessary" } },
  
  { name: "pizza dough", category: "Frozen", storageTips: { method: "Freeze or refrigerate", shelfLife: "3-5 days in fridge", freezing: "Up to 3 months" } },
  { name: "taco shells", category: "Pantry", storageTips: { method: "Sealed in pantry", shelfLife: "8-12 months", freezing: "Not necessary" } },
  { name: "ciabatta bread", category: "Pantry", storageTips: { method: "Room temperature sealed", shelfLife: "2-4 days", freezing: "Up to 3 months" } },
  { name: "croutons", category: "Pantry", storageTips: { method: "Sealed container", shelfLife: "6 months", freezing: "Not necessary" } },
  { name: "corn", category: "Frozen", storageTips: { method: "Freeze or refrigerate", shelfLife: "1-2 days fresh", freezing: "Up to 1 year frozen" } },
  { name: "olives", category: "Pantry", storageTips: { method: "Refrigerate in brine", shelfLife: "18 months", freezing: "Not recommended" } },
  { name: "bamboo shoots", category: "Pantry", storageTips: { method: "Refrigerate after opening", shelfLife: "1 week opened", freezing: "Up to 6 months" } },
  { name: "anchovies", category: "Pantry", storageTips: { method: "Refrigerate after opening", shelfLife: "2 months", freezing: "Not recommended" } }
];

export const commonIngredients = [
  "chicken breast", "ground beef", "salmon", "rice", "pasta", "tomatoes", "onion", 
  "garlic", "bell peppers", "broccoli", "carrots", "olive oil", "butter", "eggs",
  "mozzarella cheese", "parmesan cheese", "lettuce", "cucumber", "lemon", "black beans",
  "quinoa", "soy sauce", "honey", "avocado", "potatoes", "spinach", "mushrooms"
];
