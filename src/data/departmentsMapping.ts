// Map ingredient keywords to store departments
export const ingredientToDepartment: Record<string, string[]> = {
  // Produce Department
  "produce": [
    "lettuce", "tomato", "onion", "garlic", "pepper", "carrot", "broccoli",
    "spinach", "cucumber", "celery", "mushroom", "potato", "avocado",
    "lemon", "lime", "orange", "apple", "banana", "berry", "berries",
    "strawberry", "blueberry", "raspberry", "kale", "cabbage", "zucchini",
    "squash", "eggplant", "cauliflower", "asparagus", "herb", "herbs",
    "basil", "cilantro", "parsley", "thyme", "rosemary", "oregano",
    "vegetable", "vegetables", "fruit", "fruits", "greens", "salad"
  ],
  
  // Meat & Seafood Department
  "meat": [
    "chicken", "beef", "pork", "lamb", "turkey", "duck", "fish",
    "salmon", "tuna", "shrimp", "meat", "bacon", "sausage", "steak",
    "ground", "fillet", "breast", "thigh", "drumstick", "wings",
    "ribs", "chop", "roast", "ham", "prosciutto", "chorizo",
    "cod", "halibut", "trout", "bass", "crab", "lobster", "oyster",
    "clam", "mussel", "scallop", "seafood"
  ],
  
  // Dairy Department
  "dairy": [
    "milk", "cheese", "butter", "cream", "yogurt", "yoghurt", "dairy",
    "egg", "eggs", "mozzarella", "parmesan", "cheddar", "feta",
    "sour cream", "cottage cheese", "ricotta", "goat cheese",
    "cream cheese", "whipped cream", "half and half", "buttermilk"
  ],
  
  // Bakery Department
  "bakery": [
    "bread", "roll", "rolls", "bun", "buns", "bagel", "bagels",
    "croissant", "muffin", "muffins", "cake", "pastry", "pastries",
    "cookie", "cookies", "pie", "dough", "tortilla", "tortillas",
    "pita", "naan", "baguette", "ciabatta", "sourdough"
  ],
  
  // Pantry/Dry Goods Department
  "pantry": [
    "pasta", "rice", "flour", "sugar", "salt", "pepper", "spice",
    "spices", "sauce", "oil", "vinegar", "can", "canned", "dried",
    "grain", "grains", "bean", "beans", "lentil", "lentils",
    "cereal", "cracker", "crackers", "chip", "chips", "nut", "nuts",
    "seed", "seeds", "honey", "syrup", "maple syrup", "stock", "broth",
    "noodle", "noodles", "quinoa", "oat", "oats", "barley", "couscous",
    "cornmeal", "breadcrumb", "breadcrumbs", "cornstarch", "baking powder",
    "baking soda", "yeast", "vanilla", "extract", "chocolate", "cocoa"
  ],
  
  // Frozen Department
  "frozen": [
    "frozen", "ice cream", "popsicle", "popsicles", "frozen vegetables",
    "frozen fruit", "frozen pizza", "frozen dinner", "frozen meals",
    "ice", "sorbet", "gelato"
  ],
  
  // Condiments & Sauces
  "condiments": [
    "ketchup", "mustard", "mayonnaise", "mayo", "relish", "pickle",
    "pickles", "hot sauce", "bbq sauce", "barbecue sauce", "salsa",
    "soy sauce", "worcestershire", "teriyaki", "sriracha", "salad dressing",
    "dressing", "marinara", "tomato sauce", "alfredo"
  ],
  
  // Beverages
  "beverages": [
    "juice", "soda", "coffee", "tea", "water", "wine", "beer",
    "alcohol", "liquor", "spirits", "champagne", "cider"
  ]
};

// Get department for a specific ingredient
export const getDepartmentForIngredient = (ingredient: string): string => {
  const lowerIngredient = ingredient.toLowerCase().trim();
  
  for (const [department, keywords] of Object.entries(ingredientToDepartment)) {
    if (keywords.some(keyword => 
      lowerIngredient.includes(keyword) || keyword.includes(lowerIngredient)
    )) {
      return department;
    }
  }
  
  return "other";
};

// Get all departments that a list of ingredients would need
export const getDepartmentsForIngredients = (ingredients: string[]): Map<string, string[]> => {
  const departmentMap = new Map<string, string[]>();
  
  ingredients.forEach(ingredient => {
    const department = getDepartmentForIngredient(ingredient);
    if (!departmentMap.has(department)) {
      departmentMap.set(department, []);
    }
    departmentMap.get(department)?.push(ingredient);
  });
  
  return departmentMap;
};

// Store type to department coverage mapping
export const storeTypeToDepartments: Record<string, string[]> = {
  "supermarket": ["produce", "meat", "dairy", "bakery", "pantry", "frozen", "condiments", "beverages"],
  "grocery_store": ["produce", "meat", "dairy", "bakery", "pantry", "frozen", "condiments", "beverages"],
  "grocery_or_supermarket": ["produce", "meat", "dairy", "bakery", "pantry", "frozen", "condiments", "beverages"],
  "health_food_store": ["produce", "pantry", "frozen", "beverages"],
  "organic_store": ["produce", "meat", "dairy", "bakery", "pantry", "frozen"],
  "farmers_market": ["produce", "meat", "dairy", "bakery"],
  "ethnic_market": ["produce", "meat", "pantry", "condiments"],
  "warehouse_club": ["produce", "meat", "dairy", "bakery", "pantry", "frozen", "condiments", "beverages"],
  "convenience_store": ["dairy", "pantry", "frozen", "beverages"],
  "butcher": ["meat"],
  "bakery": ["bakery"],
};
