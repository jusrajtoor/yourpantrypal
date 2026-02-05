import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const normalizeIngredient = (name: string): string => {
  const normalizations: Record<string, string> = {
    // ========== VEGETABLES & PRODUCE ==========
    // Tomatoes
    "roma tomatoes": "tomato",
    "cherry tomatoes": "tomato",
    "grape tomatoes": "tomato",
    "beefsteak tomatoes": "tomato",
    "plum tomatoes": "tomato",
    "heirloom tomatoes": "tomato",
    "canned tomatoes": "tomato",
    "diced tomatoes": "tomato",
    "crushed tomatoes": "tomato",
    "tomato paste": "tomato paste",
    "sun-dried tomatoes": "sun-dried tomato",
    "fresh tomatoes": "tomato",
    
    // Potatoes
    "russet potatoes": "potato",
    "red potatoes": "potato",
    "yukon gold potatoes": "potato",
    "baby potatoes": "potato",
    "new potatoes": "potato",
    "fingerling potatoes": "potato",
    "sweet potato": "sweet potato",
    "yam": "sweet potato",
    "mashed potatoes": "potato",
    
    // Leafy Greens
    "romaine lettuce": "lettuce",
    "iceberg lettuce": "lettuce",
    "butter lettuce": "lettuce",
    "arugula": "arugula",
    "rocket": "arugula",
    "mesclun": "mixed greens",
    "mixed greens": "mixed greens",
    "spring mix": "mixed greens",
    "baby spinach": "spinach",
    "fresh spinach": "spinach",
    
    // Squash
    "butternut squash": "butternut squash",
    "acorn squash": "acorn squash",
    "spaghetti squash": "spaghetti squash",
    "yellow squash": "squash",
    "summer squash": "squash",
    "zucchini": "zucchini",
    
    // Other Vegetables
    "baby carrots": "carrot",
    "carrot sticks": "carrot",
    "shredded carrots": "carrot",
    "broccoli florets": "broccoli",
    "broccoli crowns": "broccoli",
    "cauliflower florets": "cauliflower",
    "cauliflower rice": "cauliflower",
    "brussels sprouts": "brussels sprouts",
    "green beans": "green beans",
    "string beans": "green beans",
    
    // Peppers
    "red bell pepper": "bell pepper",
    "green bell pepper": "bell pepper",
    "yellow bell pepper": "bell pepper",
    "orange bell pepper": "bell pepper",
    "bell peppers": "bell pepper",
    "jalapeño": "jalapeño",
    "jalapeño pepper": "jalapeño",
    "serrano pepper": "serrano pepper",
    "poblano pepper": "poblano pepper",
    
    // Onions
    "green onion": "scallion",
    "spring onion": "scallion",
    "red onion": "onion",
    "white onion": "onion",
    "yellow onion": "onion",
    "sweet onion": "onion",
    "vidalia onion": "onion",
    "shallot": "shallot",
    "pearl onions": "pearl onion",
    
    // ========== PROTEINS ==========
    // Chicken
    "chicken breast": "chicken",
    "chicken thigh": "chicken",
    "chicken drumstick": "chicken",
    "chicken wings": "chicken",
    "boneless chicken": "chicken",
    "skinless chicken": "chicken",
    "rotisserie chicken": "chicken",
    "chicken tenders": "chicken",
    "chicken cutlets": "chicken",
    "whole chicken": "chicken",
    
    // Beef
    "ground beef": "beef",
    "beef steak": "beef",
    "ribeye": "beef",
    "sirloin": "beef",
    "chuck roast": "beef",
    "brisket": "beef",
    "flank steak": "beef",
    "skirt steak": "beef",
    "beef mince": "beef",
    "hamburger meat": "beef",
    "stewing beef": "beef",
    "beef short ribs": "beef",
    
    // Pork
    "pork chop": "pork",
    "pork loin": "pork",
    "pork shoulder": "pork",
    "pork belly": "pork",
    "pork ribs": "pork",
    "ground pork": "pork",
    "pork tenderloin": "pork",
    "baby back ribs": "pork",
    
    // Fish
    "salmon fillet": "salmon",
    "fresh salmon": "salmon",
    "cod fillet": "cod",
    "fresh cod": "cod",
    "tilapia": "tilapia",
    "halibut": "halibut",
    "sea bass": "sea bass",
    "trout": "trout",
    "catfish": "catfish",
    "mahi mahi": "mahi mahi",
    "tuna steak": "tuna",
    "fresh tuna": "tuna",
    
    // Seafood
    "jumbo shrimp": "shrimp",
    "prawns": "shrimp",
    "cocktail shrimp": "shrimp",
    "fresh shrimp": "shrimp",
    "king crab": "crab",
    "snow crab": "crab",
    "lump crab meat": "crab",
    "crab meat": "crab",
    "bay scallops": "scallops",
    "sea scallops": "scallops",
    "fresh scallops": "scallops",
    "mussels": "mussels",
    "clams": "clams",
    
    // Deli Meats
    "sliced turkey": "turkey",
    "deli turkey": "turkey",
    "turkey breast": "turkey",
    "ground turkey": "turkey",
    "sliced ham": "ham",
    "honey ham": "ham",
    "black forest ham": "ham",
    "deli ham": "ham",
    "bacon": "bacon",
    "turkey bacon": "turkey bacon",
    "pepperoni": "pepperoni",
    "salami": "salami",
    
    // ========== DAIRY ==========
    // Cheese
    "cheddar cheese": "cheddar",
    "sharp cheddar": "cheddar",
    "mild cheddar": "cheddar",
    "shredded cheese": "cheese",
    "grated cheese": "cheese",
    "monterey jack": "monterey jack",
    "pepper jack": "pepper jack",
    "swiss cheese": "swiss",
    "provolone": "provolone",
    "muenster": "muenster",
    "gouda": "gouda",
    "brie": "brie",
    "camembert": "camembert",
    "blue cheese": "blue cheese",
    "gorgonzola": "gorgonzola",
    "feta cheese": "feta",
    "goat cheese": "goat cheese",
    "ricotta cheese": "ricotta",
    "cottage cheese": "cottage cheese",
    "cream cheese": "cream cheese",
    "american cheese": "american cheese",
    "string cheese": "mozzarella",
    "mozzarella cheese": "mozzarella",
    "fresh mozzarella": "mozzarella",
    "parmesan cheese": "parmesan",
    "grated parmesan": "parmesan",
    
    // Milk & Cream
    "whole milk": "milk",
    "skim milk": "milk",
    "2% milk": "milk",
    "1% milk": "milk",
    "low-fat milk": "milk",
    "non-fat milk": "milk",
    "heavy cream": "cream",
    "heavy whipping cream": "cream",
    "whipping cream": "cream",
    "half and half": "half and half",
    "sour cream": "sour cream",
    
    // Yogurt & Butter
    "greek yogurt": "yogurt",
    "plain yogurt": "yogurt",
    "vanilla yogurt": "yogurt",
    "low-fat yogurt": "yogurt",
    "non-fat yogurt": "yogurt",
    "salted butter": "butter",
    "unsalted butter": "butter",
    "butter sticks": "butter",
    
    // Milk Alternatives
    "almond milk": "almond milk",
    "soy milk": "soy milk",
    "oat milk": "oat milk",
    "coconut milk": "coconut milk",
    
    // ========== GRAINS, PASTA & BREAD ==========
    // Rice
    "white rice": "rice",
    "brown rice": "rice",
    "jasmine rice": "jasmine rice",
    "basmati rice": "basmati rice",
    "long grain rice": "rice",
    "short grain rice": "rice",
    "sticky rice": "rice",
    "arborio rice": "arborio rice",
    "wild rice": "wild rice",
    "rice pilaf": "rice",
    
    // Pasta
    "spaghetti": "pasta",
    "penne": "pasta",
    "rigatoni": "pasta",
    "fusilli": "pasta",
    "linguine": "pasta",
    "fettuccine": "pasta",
    "angel hair": "pasta",
    "macaroni": "pasta",
    "lasagna noodles": "pasta",
    "egg noodles": "pasta",
    "whole wheat pasta": "pasta",
    "elbow macaroni": "pasta",
    
    // Bread
    "white bread": "bread",
    "wheat bread": "bread",
    "whole wheat bread": "bread",
    "sourdough": "sourdough",
    "rye bread": "rye bread",
    "french bread": "french bread",
    "italian bread": "bread",
    "sandwich bread": "bread",
    "bread loaf": "bread",
    "sliced bread": "bread",
    "bagels": "bagel",
    "english muffins": "english muffin",
    
    // Tortillas & Wraps
    "flour tortillas": "tortilla",
    "corn tortillas": "corn tortilla",
    "whole wheat tortillas": "tortilla",
    "burrito tortillas": "tortilla",
    "soft tacos": "tortilla",
    "tortilla wraps": "tortilla",
    
    // ========== BAKING & PANTRY ==========
    // Flour
    "all-purpose flour": "flour",
    "bread flour": "bread flour",
    "cake flour": "cake flour",
    "self-rising flour": "flour",
    "whole wheat flour": "whole wheat flour",
    "almond flour": "almond flour",
    "coconut flour": "coconut flour",
    
    // Sugar
    "white sugar": "sugar",
    "granulated sugar": "sugar",
    "brown sugar": "brown sugar",
    "light brown sugar": "brown sugar",
    "dark brown sugar": "dark brown sugar",
    "powdered sugar": "powdered sugar",
    "confectioners sugar": "powdered sugar",
    "cane sugar": "sugar",
    
    // Baking Agents
    "baking soda": "baking soda",
    "bicarbonate of soda": "baking soda",
    "baking powder": "baking powder",
    "active dry yeast": "yeast",
    "instant yeast": "yeast",
    "rapid rise yeast": "yeast",
    
    // Chocolate
    "chocolate chips": "chocolate chips",
    "semi-sweet chocolate": "chocolate",
    "dark chocolate": "dark chocolate",
    "milk chocolate": "milk chocolate",
    "cocoa powder": "cocoa powder",
    "unsweetened cocoa": "cocoa powder",
    
    // ========== CONDIMENTS & SAUCES ==========
    // Sauces
    "pizza sauce": "tomato sauce",
    "pasta sauce": "tomato sauce",
    "marinara sauce": "tomato sauce",
    "spaghetti sauce": "tomato sauce",
    "ketchup": "ketchup",
    "bbq sauce": "barbecue sauce",
    "barbecue sauce": "barbecue sauce",
    "soy sauce": "soy sauce",
    "teriyaki sauce": "teriyaki sauce",
    "worcestershire sauce": "worcestershire sauce",
    "fish sauce": "fish sauce",
    "hoisin sauce": "hoisin sauce",
    
    // Mayo & Mustard
    "mayonnaise": "mayonnaise",
    "light mayo": "mayonnaise",
    "mayo": "mayonnaise",
    "yellow mustard": "mustard",
    "dijon mustard": "dijon mustard",
    "whole grain mustard": "mustard",
    "spicy mustard": "mustard",
    "honey mustard": "honey mustard",
    
    // Hot Sauce
    "tabasco": "hot sauce",
    "frank's red hot": "hot sauce",
    "sriracha sauce": "sriracha",
    "sriracha": "sriracha",
    "cholula": "hot sauce",
    
    // Dressings
    "ranch dressing": "ranch dressing",
    "italian dressing": "italian dressing",
    "caesar dressing": "caesar dressing",
    "balsamic vinaigrette": "balsamic vinaigrette",
    "vinaigrette": "vinaigrette",
    
    // ========== OILS & FATS ==========
    "olive oil": "olive oil",
    "extra virgin olive oil": "olive oil",
    "light olive oil": "olive oil",
    "vegetable oil": "vegetable oil",
    "canola oil": "canola oil",
    "grapeseed oil": "grapeseed oil",
    "avocado oil": "avocado oil",
    "sesame oil": "sesame oil",
    "peanut oil": "peanut oil",
    "sunflower oil": "sunflower oil",
    "corn oil": "corn oil",
    "coconut oil": "coconut oil",
    "margarine": "margarine",
    "shortening": "shortening",
    
    // ========== SPICES & HERBS ==========
    // Fresh Herbs
    "fresh basil": "basil",
    "dried basil": "basil",
    "fresh parsley": "parsley",
    "dried parsley": "parsley",
    "italian parsley": "parsley",
    "fresh cilantro": "cilantro",
    "dried cilantro": "cilantro",
    "fresh oregano": "oregano",
    "dried oregano": "oregano",
    "fresh thyme": "thyme",
    "dried thyme": "thyme",
    "fresh rosemary": "rosemary",
    "dried rosemary": "rosemary",
    "fresh dill": "dill",
    "dried dill": "dill",
    "fresh mint": "mint",
    "bay leaves": "bay leaf",
    "curry leaves": "curry leaves",
    
    // Garlic & Ginger
    "fresh garlic": "garlic",
    "garlic cloves": "garlic",
    "minced garlic": "garlic",
    "garlic powder": "garlic powder",
    "fresh ginger": "ginger",
    "ginger root": "ginger",
    "ground ginger": "ginger powder",
    
    // Spices
    "ground black pepper": "black pepper",
    "black peppercorns": "black pepper",
    "crushed red pepper": "red pepper flakes",
    "red pepper flakes": "red pepper flakes",
    "chili powder": "chili powder",
    "cayenne pepper": "cayenne pepper",
    "paprika": "paprika",
    "smoked paprika": "smoked paprika",
    "cumin": "cumin",
    "ground cumin": "cumin",
    "coriander": "coriander",
    "ground coriander": "coriander",
    "turmeric": "turmeric",
    "ground turmeric": "turmeric",
    "cinnamon": "cinnamon",
    "ground cinnamon": "cinnamon",
    "cinnamon sticks": "cinnamon",
    "nutmeg": "nutmeg",
    "ground nutmeg": "nutmeg",
    "cloves": "cloves",
    "ground cloves": "cloves",
    
    // ========== CANNED & PACKAGED GOODS ==========
    // Beans
    "black beans": "black beans",
    "kidney beans": "kidney beans",
    "pinto beans": "pinto beans",
    "navy beans": "navy beans",
    "cannellini beans": "white beans",
    "garbanzo beans": "chickpeas",
    "chickpeas": "chickpeas",
    "refried beans": "refried beans",
    "baked beans": "baked beans",
    
    // Canned Vegetables
    "canned corn": "corn",
    "creamed corn": "corn",
    "canned green beans": "green beans",
    
    // Broth & Stock
    "chicken broth": "chicken broth",
    "chicken stock": "chicken broth",
    "beef broth": "beef broth",
    "beef stock": "beef broth",
    "vegetable broth": "vegetable broth",
    "vegetable stock": "vegetable broth",
    
    // ========== FRUITS ==========
    // Berries
    "fresh strawberries": "strawberry",
    "frozen strawberries": "strawberry",
    "fresh blueberries": "blueberry",
    "frozen blueberries": "blueberry",
    "blackberries": "blackberry",
    "raspberries": "raspberry",
    "mixed berries": "berries",
    
    // Citrus
    "navel orange": "orange",
    "blood orange": "orange",
    "key lime": "lime",
    "persian lime": "lime",
    "meyer lemon": "lemon",
    
    // Apples
    "granny smith apples": "apple",
    "gala apples": "apple",
    "honeycrisp apples": "apple",
    "fuji apples": "apple",
    "red delicious": "apple",
    "green apples": "apple",
  };
  
  const lowerName = name.toLowerCase().trim();
  return normalizations[lowerName] || lowerName;
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { image } = await req.json();
    
    if (!image) {
      return new Response(
        JSON.stringify({ error: "Image is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Call Lovable AI with vision capabilities
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: `You are an expert at identifying food ingredients from images and converting them to recipe-friendly names.
Analyze the image and identify all visible ingredients and food items.

IMPORTANT: Use generic ingredient names that would appear in recipes, NOT brand names or overly specific product names.

Examples:
- "pizza sauce" → use "tomato sauce"
- "organic red bell pepper" → use "bell pepper"
- "grilled chicken strips" → use "chicken"
- "shredded mozzarella" → use "mozzarella cheese"
- "fresh basil leaves" → use "basil"

Return ONLY a JSON array of detected items with this exact format:
[
  {"name": "generic ingredient name in lowercase", "confidence": 0.95, "category": "produce/meat/dairy/pantry/frozen/other"},
  ...
]

Only include food ingredients, not utensils or furniture.`
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "What ingredients and food items can you see in this image? Return only the JSON array."
              },
              {
                type: "image_url",
                image_url: {
                  url: image
                }
              }
            ]
          }
        ],
        temperature: 0.2,
        max_tokens: 1000
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI usage limit reached. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error("No response from AI");
    }

    // Parse the JSON response
    let ingredients = [];
    try {
      // Extract JSON from the response (handle markdown code blocks)
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        ingredients = JSON.parse(jsonMatch[0]);
      } else {
        // Try parsing the whole content
        ingredients = JSON.parse(content);
      }
      
      // Normalize ingredient names
      ingredients = ingredients.map((ing: any) => ({
        ...ing,
        name: normalizeIngredient(ing.name)
      }));
    } catch (parseError) {
      console.error("Failed to parse AI response:", content);
      throw new Error("Failed to parse ingredient list from AI response");
    }

    return new Response(
      JSON.stringify({ ingredients }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in scan-ingredients:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "An unexpected error occurred" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
