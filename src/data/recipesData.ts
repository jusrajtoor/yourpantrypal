export interface Recipe {
  id: string;
  title: string;
  image: string;
  cookingTime: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  nutrition: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  dietaryTags: string[];
  utensils: string[];
  mealType: string[];
  spiceLevel: "Mild" | "Medium" | "Spicy" | "Extra Spicy";
  sourceUrl?: string;
  youtubeUrl?: string;
  yield?: number;
}

export const recipesData: Recipe[] = [
  {
    id: "1",
    title: "Classic Margherita Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&auto=format&fit=crop",
    cookingTime: 25,
    difficulty: "Easy",
    cuisine: "Italian",
    description: "Simple and delicious homemade pizza with fresh mozzarella and basil",
    ingredients: ["pizza dough", "tomato sauce", "mozzarella cheese", "fresh basil", "olive oil", "salt", "garlic"],
    instructions: [
      "Preheat oven to 475°F (245°C)",
      "Roll out pizza dough on floured surface",
      "Spread tomato sauce evenly",
      "Add mozzarella cheese slices",
      "Drizzle with olive oil and add minced garlic",
      "Bake for 12-15 minutes until crust is golden",
      "Top with fresh basil leaves before serving"
    ],
    nutrition: { calories: 280, protein: "12g", carbs: "35g", fat: "9g" },
    dietaryTags: ["vegetarian"],
    utensils: ["oven"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Mild"
  },
  {
    id: "2",
    title: "Honey Garlic Chicken Stir-Fry",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&auto=format&fit=crop",
    cookingTime: 20,
    difficulty: "Easy",
    cuisine: "Chinese",
    description: "Quick and flavorful chicken stir-fry with vegetables in honey garlic sauce",
    ingredients: ["chicken breast", "broccoli", "bell peppers", "garlic", "honey", "soy sauce", "ginger", "rice", "sesame oil"],
    instructions: [
      "Cut chicken into bite-sized pieces",
      "Heat sesame oil in wok or large pan",
      "Cook chicken until golden brown",
      "Add vegetables and stir-fry for 3-4 minutes",
      "Mix honey, soy sauce, and minced garlic",
      "Pour sauce over chicken and vegetables",
      "Serve over cooked rice"
    ],
    nutrition: { calories: 420, protein: "32g", carbs: "48g", fat: "12g" },
    dietaryTags: ["gluten-free"],
    utensils: ["stovetop"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Mild"
  },
  {
    id: "3",
    title: "Mediterranean Quinoa Bowl",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop",
    cookingTime: 30,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    description: "Healthy and colorful quinoa bowl with fresh vegetables and feta",
    ingredients: ["quinoa", "cucumber", "cherry tomatoes", "red onion", "feta cheese", "olives", "lemon", "olive oil", "chickpeas"],
    instructions: [
      "Cook quinoa according to package directions",
      "Dice cucumber, tomatoes, and red onion",
      "Drain and rinse chickpeas",
      "Mix vegetables with cooked quinoa",
      "Add crumbled feta and sliced olives",
      "Dress with lemon juice and olive oil",
      "Season with salt and pepper"
    ],
    nutrition: { calories: 380, protein: "15g", carbs: "52g", fat: "14g" },
    dietaryTags: ["vegetarian", "gluten-free"],
    utensils: ["stovetop"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Mild"
  },
  {
    id: "4",
    title: "Creamy Tomato Pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&auto=format&fit=crop",
    cookingTime: 25,
    difficulty: "Easy",
    cuisine: "Italian",
    description: "Rich and creamy tomato pasta with fresh basil",
    ingredients: ["pasta", "heavy cream", "tomato sauce", "garlic", "parmesan cheese", "fresh basil", "butter", "onion"],
    instructions: [
      "Cook pasta according to package directions",
      "Sauté diced onion and garlic in butter",
      "Add tomato sauce and simmer for 5 minutes",
      "Stir in heavy cream",
      "Add cooked pasta and toss to coat",
      "Top with parmesan and fresh basil",
      "Serve immediately"
    ],
    nutrition: { calories: 520, protein: "18g", carbs: "62g", fat: "22g" },
    dietaryTags: ["vegetarian"],
    utensils: ["stovetop"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Mild"
  },
  {
    id: "5",
    title: "Grilled Salmon with Asparagus",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&auto=format&fit=crop",
    cookingTime: 20,
    difficulty: "Medium",
    cuisine: "American",
    description: "Perfectly grilled salmon with roasted asparagus and lemon",
    ingredients: ["salmon fillet", "asparagus", "lemon", "olive oil", "garlic", "salt", "black pepper", "dill"],
    instructions: [
      "Preheat grill or oven to 400°F",
      "Season salmon with salt, pepper, and dill",
      "Toss asparagus with olive oil and minced garlic",
      "Grill or bake salmon for 12-15 minutes",
      "Roast asparagus for 10-12 minutes",
      "Squeeze fresh lemon juice over everything",
      "Serve immediately"
    ],
    nutrition: { calories: 340, protein: "34g", carbs: "8g", fat: "19g" },
    dietaryTags: ["gluten-free", "paleo", "keto"],
    utensils: ["grill", "oven"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Mild"
  },
  {
    id: "6",
    title: "Black Bean Tacos",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&auto=format&fit=crop",
    cookingTime: 15,
    difficulty: "Easy",
    cuisine: "Mexican",
    description: "Quick vegetarian tacos with seasoned black beans and fresh toppings",
    ingredients: ["black beans", "taco shells", "avocado", "lettuce", "tomatoes", "lime", "cumin", "cilantro", "cheese"],
    instructions: [
      "Drain and rinse black beans",
      "Heat beans with cumin and salt",
      "Warm taco shells in oven",
      "Mash avocado with lime juice",
      "Chop lettuce and tomatoes",
      "Fill shells with beans and toppings",
      "Garnish with cilantro and cheese"
    ],
    nutrition: { calories: 320, protein: "14g", carbs: "42g", fat: "12g" },
    dietaryTags: ["vegetarian"],
    utensils: ["stovetop", "oven"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Medium"
  },
  {
    id: "7",
    title: "Thai Green Curry",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&auto=format&fit=crop",
    cookingTime: 35,
    difficulty: "Medium",
    cuisine: "Thai",
    description: "Aromatic Thai curry with vegetables in creamy coconut sauce",
    ingredients: ["coconut milk", "green curry paste", "chicken breast", "bell peppers", "bamboo shoots", "basil", "fish sauce", "rice", "lime"],
    instructions: [
      "Heat coconut milk in large pot",
      "Add curry paste and stir",
      "Add sliced chicken and cook through",
      "Add vegetables and bamboo shoots",
      "Simmer for 15 minutes",
      "Season with fish sauce",
      "Serve over rice with lime wedges"
    ],
    nutrition: { calories: 480, protein: "28g", carbs: "52g", fat: "18g" },
    dietaryTags: ["gluten-free"],
    utensils: ["stovetop"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Spicy"
  },
  {
    id: "8",
    title: "Greek Salad",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&auto=format&fit=crop",
    cookingTime: 10,
    difficulty: "Easy",
    cuisine: "Greek",
    description: "Fresh and vibrant Greek salad with feta and olives",
    ingredients: ["cucumber", "tomatoes", "red onion", "feta cheese", "olives", "olive oil", "lemon", "oregano"],
    instructions: [
      "Chop cucumber and tomatoes into chunks",
      "Slice red onion thinly",
      "Combine vegetables in large bowl",
      "Add olives and crumbled feta",
      "Dress with olive oil and lemon juice",
      "Sprinkle with oregano",
      "Toss gently and serve"
    ],
    nutrition: { calories: 220, protein: "8g", carbs: "12g", fat: "16g" },
    dietaryTags: ["vegetarian", "gluten-free", "keto"],
    utensils: [],
    mealType: ["lunch", "snack"],
    spiceLevel: "Mild"
  },
  {
    id: "9",
    title: "Beef Burrito Bowl",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&auto=format&fit=crop",
    cookingTime: 30,
    difficulty: "Medium",
    cuisine: "Mexican",
    description: "Hearty burrito bowl with seasoned beef, rice, and fresh toppings",
    ingredients: ["ground beef", "rice", "black beans", "corn", "lettuce", "tomatoes", "cheese", "sour cream", "avocado", "lime"],
    instructions: [
      "Cook rice according to package",
      "Brown ground beef with taco seasoning",
      "Warm black beans and corn",
      "Chop lettuce and tomatoes",
      "Assemble bowls with rice as base",
      "Add beef, beans, and vegetables",
      "Top with cheese, sour cream, and avocado"
    ],
    nutrition: { calories: 620, protein: "35g", carbs: "58g", fat: "26g" },
    dietaryTags: ["gluten-free"],
    utensils: ["stovetop"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Medium"
  },
  {
    id: "10",
    title: "Mushroom Risotto",
    image: "https://images.unsplash.com/photo-1476124369491-c972f8a16a77?w=800&auto=format&fit=crop",
    cookingTime: 45,
    difficulty: "Hard",
    cuisine: "Italian",
    description: "Creamy Italian risotto with mushrooms and parmesan",
    ingredients: ["arborio rice", "mushrooms", "white wine", "vegetable broth", "parmesan cheese", "butter", "onion", "garlic", "thyme"],
    instructions: [
      "Heat broth and keep warm",
      "Sauté diced onion and garlic in butter",
      "Add mushrooms and cook until golden",
      "Add rice and toast for 2 minutes",
      "Add wine and stir until absorbed",
      "Add broth one ladle at a time, stirring constantly",
      "Finish with butter and parmesan"
    ],
    nutrition: { calories: 420, protein: "14g", carbs: "68g", fat: "12g" },
    dietaryTags: ["vegetarian", "gluten-free"],
    utensils: ["stovetop"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Mild"
  },
  {
    id: "11",
    title: "Chicken Caesar Salad",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&auto=format&fit=crop",
    cookingTime: 20,
    difficulty: "Easy",
    cuisine: "American",
    description: "Classic Caesar salad with grilled chicken and homemade dressing",
    ingredients: ["chicken breast", "romaine lettuce", "parmesan cheese", "croutons", "lemon", "garlic", "olive oil", "anchovies", "eggs"],
    instructions: [
      "Grill or pan-fry chicken breast",
      "Chop romaine lettuce",
      "Make dressing with lemon, garlic, anchovies, and egg",
      "Slice chicken into strips",
      "Toss lettuce with dressing",
      "Top with chicken, parmesan, and croutons",
      "Serve immediately"
    ],
    nutrition: { calories: 450, protein: "38g", carbs: "18g", fat: "26g" },
    dietaryTags: [],
    utensils: ["grill", "stovetop"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Mild"
  },
  {
    id: "12",
    title: "Veggie Stir-Fry Noodles",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop",
    cookingTime: 25,
    difficulty: "Easy",
    cuisine: "Chinese",
    description: "Colorful vegetable noodles with savory Asian sauce",
    ingredients: ["noodles", "broccoli", "carrots", "bell peppers", "snap peas", "soy sauce", "sesame oil", "garlic", "ginger"],
    instructions: [
      "Cook noodles according to package",
      "Heat sesame oil in wok",
      "Add minced garlic and ginger",
      "Stir-fry vegetables until tender-crisp",
      "Add cooked noodles",
      "Toss with soy sauce",
      "Garnish with sesame seeds"
    ],
    nutrition: { calories: 380, protein: "12g", carbs: "62g", fat: "10g" },
    dietaryTags: ["vegan", "vegetarian"],
    utensils: ["stovetop"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Mild"
  },
  {
    id: "13",
    title: "Lemon Herb Roasted Chicken",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&auto=format&fit=crop",
    cookingTime: 60,
    difficulty: "Medium",
    cuisine: "American",
    description: "Juicy roasted chicken with lemon and fresh herbs",
    ingredients: ["whole chicken", "lemon", "rosemary", "thyme", "garlic", "butter", "olive oil", "salt", "black pepper", "potatoes"],
    instructions: [
      "Preheat oven to 425°F",
      "Season chicken inside and out",
      "Stuff with lemon and herbs",
      "Rub with butter and olive oil",
      "Place on roasting pan with potatoes",
      "Roast for 1 hour until golden",
      "Let rest before carving"
    ],
    nutrition: { calories: 520, protein: "42g", carbs: "24g", fat: "28g" },
    dietaryTags: ["gluten-free"],
    utensils: ["oven"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Mild"
  },
  {
    id: "14",
    title: "Vegetable Curry",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&auto=format&fit=crop",
    cookingTime: 40,
    difficulty: "Medium",
    cuisine: "Indian",
    description: "Hearty vegetable curry with warm spices and coconut milk",
    ingredients: ["potatoes", "cauliflower", "chickpeas", "coconut milk", "curry powder", "tomatoes", "onion", "garlic", "ginger", "spinach"],
    instructions: [
      "Sauté onion, garlic, and ginger",
      "Add curry powder and toast spices",
      "Add chopped vegetables",
      "Pour in coconut milk and diced tomatoes",
      "Simmer for 25 minutes",
      "Add chickpeas and spinach",
      "Serve with rice or naan"
    ],
    nutrition: { calories: 360, protein: "14g", carbs: "48g", fat: "14g" },
    dietaryTags: ["vegan", "vegetarian", "gluten-free"],
    utensils: ["stovetop"],
    mealType: ["lunch", "dinner"],
    spiceLevel: "Spicy"
  },
  {
    id: "15",
    title: "Caprese Sandwich",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&auto=format&fit=crop",
    cookingTime: 10,
    difficulty: "Easy",
    cuisine: "Italian",
    description: "Fresh mozzarella, tomato, and basil sandwich with balsamic glaze",
    ingredients: ["ciabatta bread", "mozzarella cheese", "tomatoes", "fresh basil", "balsamic vinegar", "olive oil", "salt", "black pepper"],
    instructions: [
      "Slice ciabatta bread",
      "Slice mozzarella and tomatoes",
      "Layer cheese and tomatoes on bread",
      "Add fresh basil leaves",
      "Drizzle with olive oil and balsamic",
      "Season with salt and pepper",
      "Serve immediately or grill for warm version"
    ],
    nutrition: { calories: 420, protein: "18g", carbs: "38g", fat: "22g" },
    dietaryTags: ["vegetarian"],
    utensils: [],
    mealType: ["breakfast", "lunch", "snack"],
    spiceLevel: "Mild"
  }
];
