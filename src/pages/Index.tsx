import { useState, useEffect } from "react";
import { Recipe, recipesData } from "@/data/recipesData";
import { IngredientInfo, ingredientsDatabase } from "@/data/ingredientsData";
import { IngredientInput } from "@/components/IngredientInput";
import { IngredientScanner } from "@/components/IngredientScanner";
import { RecipeModal } from "@/components/RecipeModal";
import { EnhancedMealCalendar } from "@/components/EnhancedMealCalendar";
import { ShoppingList } from "@/components/ShoppingList";
import { StorageTipsModal } from "@/components/StorageTipsModal";
import { RestrictionsSection } from "@/components/RestrictionsSection";
import { PreferencesSection } from "@/components/PreferencesSection";
import { RecipeResultsTabs } from "@/components/RecipeResultsTabs";
import FoodLoader from "@/components/FoodLoader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { ChefHat, Calendar, ShoppingCart, Download, Copy, Clipboard, Search, Utensils, Plus, Save, Share2 } from "lucide-react";
import { toast } from "sonner";
import { downloadMealPlanPDF, downloadShoppingListPDF } from "@/utils/downloadUtils";
import { searchMultipleProteins, mapDietaryToEdamam, mapMealTypeToEdamam, mapAllergiesToEdamam } from "@/utils/edamamApi";
import { detectProteins } from "@/utils/proteinDetection";
import { deduplicateRecipes, sortByIngredientMatch } from "@/utils/recipeFiltering";
import { adaptEdamamSearchResponse } from "@/utils/edamamAdapter";
import { format, startOfWeek } from "date-fns";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { DraggableParkingLotCard } from "@/components/DraggableParkingLotCard";
import footerImage from "@/assets/footer-ingredients-wide.png";
import heroImage from "@/assets/hero-header.png";
import carrotImage from "@/assets/carrot.png";
interface WeekMealPlan {
  [day: string]: {
    breakfast?: Recipe[];
    lunch?: Recipe[];
    dinner?: Recipe[];
  };
}
interface MealPlan {
  [weekKey: string]: WeekMealPlan;
}
interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  checked: boolean;
}
const Index = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
  const [showAddToMealPlanButton, setShowAddToMealPlanButton] = useState(true);
  const [mealPlan, setMealPlan] = useState<MealPlan>({});
  const [copiedMealPlan, setCopiedMealPlan] = useState<WeekMealPlan | null>(null);
  const [currentWeekKey, setCurrentWeekKey] = useState<string>(format(startOfWeek(new Date(), {
    weekStartsOn: 1
  }), "yyyy-MM-dd"));
  const [parkingLot, setParkingLot] = useState<Recipe[]>([]);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);
  const [selectedIngredientInfo, setSelectedIngredientInfo] = useState<IngredientInfo | null>(null);
  const [isStorageModalOpen, setIsStorageModalOpen] = useState(false);
  const [showShoppingListDialog, setShowShoppingListDialog] = useState(false);
  const [pendingWeekKey, setPendingWeekKey] = useState<string>("");
  const [apiRecipes, setApiRecipes] = useState<Recipe[]>([]);
  const [isLoadingRecipes, setIsLoadingRecipes] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [activeMainTab, setActiveMainTab] = useState("recipes");
  const [mealPlanSearchQuery, setMealPlanSearchQuery] = useState("");
  const [mealPlanSearchResults, setMealPlanSearchResults] = useState<Recipe[]>([]);

  // Basic Filters
  const [dietaryRestrictions, setDietaryRestrictions] = useState<string[]>([]);
  const [cookingTime, setCookingTime] = useState("Any");
  const [difficulty, setDifficulty] = useState("Any");
  const [sortBy, setSortBy] = useState("Match %");

  // Advanced Filters
  const [utensils, setUtensils] = useState<string[]>(["oven", "stovetop", "air fryer", "slow cooker", "microwave", "grill", "instant pot", "blender", "food processor"]);
  const [calorieRange, setCalorieRange] = useState<[number, number]>([0, 1000]);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>(["Italian", "Chinese", "Japanese", "Mexican", "Indian", "French", "American", "Mediterranean", "Korean", "Greek", "South East Asian"]);
  const [mealType, setMealType] = useState("Any");
  const [spiceLevel, setSpiceLevel] = useState("Any");
  const [allergies, setAllergies] = useState<string[]>([]);

  // Fetch recipes from Edamam API when ingredients change
  // Uses multi-protein search to get more diverse results
  useEffect(() => {
    const fetchRecipes = async () => {
      if (ingredients.length === 0) {
        setApiRecipes([]);
        setApiError(null);
        return;
      }
      setIsLoadingRecipes(true);
      setApiError(null);
      try {
        // Detect proteins and separate from other ingredients
        const { proteins, others } = detectProteins(ingredients);
        console.log(`Detected ${proteins.length} proteins:`, proteins);
        console.log(`Other ingredients:`, others);

        // Build base params (filters)
        const baseParams: any = {};
        
        if (dietaryRestrictions.length > 0) {
          baseParams.health = mapDietaryToEdamam(dietaryRestrictions);
        }

        // Add allergy filters (free-from filters)
        if (allergies.length > 0) {
          const allergyFilters = mapAllergiesToEdamam(allergies);
          baseParams.health = baseParams.health ? [...baseParams.health, ...allergyFilters] : allergyFilters;
        }
        if (mealType !== "Any") {
          baseParams.mealType = mapMealTypeToEdamam([mealType]);
        }
        if (selectedCuisines.length > 0) {
          baseParams.cuisineType = selectedCuisines.map(c => c.toLowerCase());
        }
        const min = calorieRange[0];
        const max = calorieRange[1];
        if (min > 0 || max < 1000) {
          baseParams.calories = `${min}-${max}`;
        }
        if (cookingTime === "Under 20 min") {
          baseParams.time = "20";
        } else if (cookingTime === "Under 40 min") {
          baseParams.time = "40";
        } else if (cookingTime === "Under 60 min") {
          baseParams.time = "60";
        }

        // Use multi-protein search for parallel API calls
        const edamamResponse = await searchMultipleProteins(proteins, others, baseParams);
        let edamamResults = adaptEdamamSearchResponse(edamamResponse);
        
        // Deduplicate and sort by ingredient match
        edamamResults = deduplicateRecipes(edamamResults);
        edamamResults = sortByIngredientMatch(edamamResults, ingredients);
        
        setApiRecipes(edamamResults);
        if (edamamResults.length === 0) {
          toast.info("No recipes match your filters. Try adjusting them.");
        } else {
          console.log(`Found ${edamamResults.length} unique recipes from multi-protein search`);
        }
      } catch (error) {
        console.error("Error fetching recipes:", error);
        setApiError("Failed to load recipes from Edamam");
        toast.error("Failed to load recipes. Please try again later.");
      } finally {
        setIsLoadingRecipes(false);
      }
    };

    // Debounce the API call
    const timeoutId = setTimeout(fetchRecipes, 500);
    return () => clearTimeout(timeoutId);
  }, [ingredients, dietaryRestrictions, selectedCuisines, mealType, calorieRange, cookingTime, allergies]);
  const handleAddIngredient = (ingredient: string) => {
    setIngredients(prev => {
      const exists = prev.some(ing => ing.toLowerCase() === ingredient.toLowerCase());
      if (exists) {
        toast.info("Ingredient already added");
        return prev;
      }
      return [...prev, ingredient];
    });
  };
  const handleAddIngredients = (newIngredients: string[]) => {
    setIngredients(prev => {
      const existingNames = prev.map(ing => ing.toLowerCase());
      const uniqueNew = newIngredients.filter(ing => !existingNames.includes(ing.toLowerCase()));
      if (uniqueNew.length < newIngredients.length) {
        const duplicates = newIngredients.length - uniqueNew.length;
        toast.info(`${duplicates} duplicate ingredient${duplicates > 1 ? "s" : ""} skipped`);
      }
      return [...prev, ...uniqueNew];
    });
  };
  const handleRemoveIngredient = (ingredient: string) => {
    setIngredients(ingredients.filter(i => i !== ingredient));
  };
  const handleToggleDietary = (restriction: string) => {
    setDietaryRestrictions(prev => prev.includes(restriction) ? prev.filter(r => r !== restriction) : [...prev, restriction]);
  };
  const handleToggleUtensil = (utensil: string) => {
    setUtensils(prev => prev.includes(utensil) ? prev.filter(u => u !== utensil) : [...prev, utensil]);
  };
  const handleToggleCuisine = (cuisine: string) => {
    setSelectedCuisines(prev => prev.includes(cuisine) ? prev.filter(c => c !== cuisine) : [...prev, cuisine]);
  };
  const handleToggleAllergy = (allergy: string) => {
    setAllergies(prev => prev.includes(allergy) ? prev.filter(a => a !== allergy) : [...prev, allergy]);
  };
  const getFilteredRecipes = () => {
    // Use API recipes if available, otherwise fall back to static data
    let filtered = ingredients.length > 0 && apiRecipes.length > 0 ? apiRecipes : recipesData;

    // Apply client-side filters that weren't handled by API

    // Filter by allergies - exclude recipes containing allergens
    if (allergies.length > 0) {
      filtered = filtered.filter(recipe => {
        const ingredientsList = recipe.ingredients.join(" ").toLowerCase();

        // Allergen keyword mappings
        const allergenKeywords: Record<string, string[]> = {
          Peanuts: ["peanut", "peanuts"],
          "Tree Nuts": ["almond", "cashew", "walnut", "pecan", "hazelnut", "macadamia", "pistachio", "chestnut", "pine nut"],
          Dairy: ["milk", "cheese", "butter", "cream", "yogurt", "yoghurt", "dairy", "whey", "casein", "lactose"],
          Eggs: ["egg", "eggs"],
          Soy: ["soy", "tofu", "edamame", "miso", "tempeh", "soya"],
          "Wheat/Gluten": ["wheat", "flour", "bread", "pasta", "gluten", "barley", "rye", "couscous"],
          Fish: ["fish", "salmon", "tuna", "cod", "halibut", "trout", "bass", "anchovy", "sardine"],
          Shellfish: ["shrimp", "crab", "lobster", "oyster", "clam", "mussel", "scallop", "prawn", "crayfish"],
          Sesame: ["sesame", "tahini"]
        };

        // Check if recipe contains any selected allergens
        return !allergies.some(allergy => {
          const keywords = allergenKeywords[allergy] || [];
          return keywords.some(keyword => ingredientsList.includes(keyword));
        });
      });
    }

    // Filter by difficulty (not handled by Edamam API)
    if (difficulty !== "Any") {
      filtered = filtered.filter(r => r.difficulty === difficulty);
    }

    // Filter by utensils (not provided by Edamam)
    if (utensils.length > 0) {
      filtered = filtered.filter(recipe => utensils.some(utensil => recipe.utensils.includes(utensil)));
    }

    // Filter by spice level (not provided by Edamam)
    if (spiceLevel !== "Any") {
      filtered = filtered.filter(recipe => recipe.spiceLevel === spiceLevel);
    }

    // Sort recipes
    filtered = [...filtered].sort((a, b) => {
      if (sortBy === "Match %") {
        const matchA = ingredients.filter(userIng => a.ingredients.some(recipeIng => recipeIng.toLowerCase().includes(userIng.toLowerCase()) || userIng.toLowerCase().includes(recipeIng.toLowerCase()))).length / a.ingredients.length;
        const matchB = ingredients.filter(userIng => b.ingredients.some(recipeIng => recipeIng.toLowerCase().includes(userIng.toLowerCase()) || userIng.toLowerCase().includes(recipeIng.toLowerCase()))).length / b.ingredients.length;
        return matchB - matchA;
      } else if (sortBy === "Cooking Time") {
        return a.cookingTime - b.cookingTime;
      } else if (sortBy === "Difficulty") {
        const difficultyOrder = {
          Easy: 1,
          Medium: 2,
          Hard: 3
        };
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      }
      return 0;
    });
    return filtered;
  };
  const handleSelectRecipe = (recipe: Recipe, showButton: boolean = true) => {
    setSelectedRecipe(recipe);
    setIsRecipeModalOpen(true);
    setShowAddToMealPlanButton(showButton);
  };
  const handleAddToMealPlan = (recipe: Recipe, weekKey?: string) => {
    // Add recipe to parking lot instead of auto-assigning to a slot
    setParkingLot(prev => {
      // Check if recipe already exists in parking lot
      const exists = prev.some(r => r.id === recipe.id);
      if (exists) {
        toast.info(`${recipe.title} is already in your parking lot`);
        return prev;
      }
      toast.success(`${recipe.title} added to parking lot! Go to Meal Plan to assign it.`);
      setIsRecipeModalOpen(false);
      return [...prev, recipe];
    });
  };
  const handleMealPlanSearch = (query: string) => {
    setMealPlanSearchQuery(query);
    if (query.trim()) {
      const results = recipesData.filter(recipe => recipe.title.toLowerCase().includes(query.toLowerCase()));
      setMealPlanSearchResults(results);
    } else {
      setMealPlanSearchResults([]);
    }
  };
  const handleMealPlanSearchResultClick = (recipe: Recipe) => {
    setMealPlanSearchQuery("");
    setMealPlanSearchResults([]);
    handleSelectRecipe(recipe, true);
  };
  const handleRemoveFromParkingLot = (recipeId: string) => {
    setParkingLot(prev => prev.filter(r => r.id !== recipeId));
    toast.success("Recipe removed from parking lot");
  };
  const handleGenerateShoppingListClick = (weekKey: string) => {
    if (shoppingList.length > 0) {
      setPendingWeekKey(weekKey);
      setShowShoppingListDialog(true);
    } else {
      handleGenerateShoppingList(weekKey, "overwrite");
    }
  };
  const handleGenerateShoppingList = (weekKey: string, mode: "overwrite" | "add") => {
    const allIngredients: string[] = [];
    const weekPlan = mealPlan[weekKey] || {};
    Object.values(weekPlan).forEach(day => {
      Object.values(day).forEach(recipes => {
        if (recipes && Array.isArray(recipes)) {
          recipes.forEach(recipe => {
            allIngredients.push(...recipe.ingredients);
          });
        }
      });
    });
    const uniqueIngredients = Array.from(new Set(allIngredients));
    const newItems: ShoppingItem[] = uniqueIngredients.map(ing => {
      const category = categorizeIngredient(ing);
      return {
        id: Math.random().toString(),
        name: ing,
        category,
        checked: false
      };
    });
    if (mode === "overwrite") {
      setShoppingList(newItems);
      toast.success("Shopping list generated!");
    } else {
      // Add mode - merge with existing items
      const existingNames = shoppingList.map(item => item.name.toLowerCase());
      const itemsToAdd = newItems.filter(item => !existingNames.includes(item.name.toLowerCase()));
      setShoppingList([...shoppingList, ...itemsToAdd]);
      toast.success(`Added ${itemsToAdd.length} new items to shopping list!`);
    }
    setShowShoppingListDialog(false);
  };
  const categorizeIngredient = (ingredient: string): string => {
    const lowerIng = ingredient.toLowerCase();

    // Check exact match in database first
    const exactMatch = ingredientsDatabase.find(i => i.name.toLowerCase() === lowerIng);
    if (exactMatch) return exactMatch.category;

    // Produce keywords
    if (/(vegetable|fruit|lettuce|tomato|pepper|onion|garlic|carrot|broccoli|spinach|cucumber|celery|mushroom|herb|basil|cilantro|parsley|potato|avocado|lemon|lime|orange|apple|banana|berry|greens|kale|cabbage|zucchini|squash|eggplant|cauliflower|asparagus)/.test(lowerIng)) {
      return "Produce";
    }

    // Meat keywords
    if (/(chicken|beef|pork|lamb|turkey|duck|fish|salmon|tuna|shrimp|meat|bacon|sausage|steak|ground|fillet)/.test(lowerIng)) {
      return "Meat";
    }

    // Dairy keywords
    if (/(milk|cheese|butter|cream|yogurt|yoghurt|dairy|egg|mozzarella|parmesan|cheddar|feta|sour cream)/.test(lowerIng)) {
      return "Dairy";
    }

    // Frozen keywords
    if (/(frozen|ice cream|popsicle)/.test(lowerIng)) {
      return "Frozen";
    }

    // Pantry keywords
    if (/(pasta|rice|flour|sugar|salt|pepper|spice|sauce|oil|vinegar|can|dried|grain|bean|lentil|cereal|bread|cracker|chip|cookie|nut|seed|honey|syrup|stock|broth|noodle|quinoa|oat)/.test(lowerIng)) {
      return "Pantry";
    }
    return "Other";
  };
  const handleCopyMealPlan = () => {
    const weekPlan = mealPlan[currentWeekKey] || {};
    setCopiedMealPlan(weekPlan);
    toast.success("Meal plan copied!");
  };
  const handlePasteMealPlan = () => {
    if (copiedMealPlan) {
      setMealPlan(prev => ({
        ...prev,
        [currentWeekKey]: copiedMealPlan
      }));
      toast.success("Meal plan pasted!");
    }
  };
  const handleAddMissingToShoppingList = (missingIngredients: string[]) => {
    setShoppingList(prev => {
      const existingNames = prev.map(item => item.name.toLowerCase());
      const newItems: ShoppingItem[] = missingIngredients.filter(ing => !existingNames.includes(ing.toLowerCase())).map(ing => {
        const category = categorizeIngredient(ing);
        return {
          id: Math.random().toString(),
          name: ing,
          category,
          checked: false
        };
      });
      return [...prev, ...newItems];
    });
  };
  const handleAddShoppingItem = (name: string, category: string) => {
    setShoppingList(prev => {
      // Check if item already exists (case-insensitive)
      const exists = prev.some(item => item.name.toLowerCase() === name.toLowerCase());
      if (exists) {
        toast.info("Item already in shopping list");
        return prev;
      }
      return [...prev, {
        id: Math.random().toString(),
        name,
        category,
        checked: false
      }];
    });
  };
  const handleToggleShoppingItem = (id: string) => {
    setShoppingList(shoppingList.map(item => item.id === id ? {
      ...item,
      checked: !item.checked
    } : item));
  };
  const handleRemoveChecked = () => {
    setShoppingList(shoppingList.filter(item => !item.checked));
    toast.success("Checked items removed");
  };
  const handleRemoveItem = (id: string) => {
    setShoppingList(shoppingList.filter(item => item.id !== id));
    toast.success("Item removed");
  };
  const handleSaveToNotes = async () => {
    const CATEGORIES = ["Produce", "Dairy", "Meat", "Pantry", "Frozen", "Other"];
    const groupedItems = CATEGORIES.map(category => ({
      category,
      items: shoppingList.filter(item => item.category === category)
    })).filter(group => group.items.length > 0);
    let text = "Shopping List\n\n";
    groupedItems.forEach(group => {
      text += `${group.category}:\n`;
      group.items.forEach(item => {
        text += `${item.checked ? "✓" : "○"} ${item.name}\n`;
      });
      text += "\n";
    });
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Shopping List",
          text: text
        });
        toast.success("Shopping list shared successfully!");
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          toast.error("Failed to share shopping list");
        }
      }
    } else {
      toast.error("Sharing not supported on this device");
    }
  };
  const handleShareList = async () => {
    const CATEGORIES = ["Produce", "Dairy", "Meat", "Pantry", "Frozen", "Other"];
    const groupedItems = CATEGORIES.map(category => ({
      category,
      items: shoppingList.filter(item => item.category === category)
    })).filter(group => group.items.length > 0);
    let text = "Shopping List\n\n";
    groupedItems.forEach(group => {
      text += `${group.category}:\n`;
      group.items.forEach(item => {
        text += `${item.checked ? "✓" : "○"} ${item.name}\n`;
      });
      text += "\n";
    });
    const mailtoLink = `mailto:?subject=Shopping List&body=${encodeURIComponent(text)}`;
    window.location.href = mailtoLink;
  };
  const handleShowStorageTips = (ingredientName: string) => {
    const info = ingredientsDatabase.find(i => i.name === ingredientName);
    if (info) {
      setSelectedIngredientInfo(info);
      setIsStorageModalOpen(true);
    } else {
      toast.error("Storage information not available for this ingredient");
    }
  };
  const filteredRecipes = getFilteredRecipes();
  return <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative w-full h-[280px] overflow-hidden">
        <img alt="Pantry Pal Hero" src="/lovable-uploads/f4216fd1-bc99-435b-beef-f3a759c93484.png" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 style={{
          color: "#FEF4E8"
        }} className="font-lora text-5xl mb-4 font-medium text-muted md:text-8xl">
            Pantry Pal
          </h1>
          <p className="font-jakarta text-lg md:text-xl font-medium" style={{
          color: "#F3F381"
        }}>
            Cook delicious meals with ingredients you already have.
          </p>
        </div>
      </div>

      <div className="container mx-auto p-10">
        <Tabs value={activeMainTab} onValueChange={setActiveMainTab} className="component-spacing">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 h-12">
            <TabsTrigger value="recipes" className="gap-2">
              <ChefHat className="w-4 h-4" />
              <span className="hidden sm:inline">Recipes</span>
            </TabsTrigger>
            <TabsTrigger value="meal-plan" className="gap-2">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Meal Plan</span>
            </TabsTrigger>
            <TabsTrigger value="shopping" className="gap-2">
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Shopping</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recipes" className="component-spacing">
            <div className="max-w-4xl mx-auto element-spacing">
              <IngredientInput ingredients={ingredients} onAddIngredient={handleAddIngredient} onAddIngredients={handleAddIngredients} onRemoveIngredient={handleRemoveIngredient} />

              <IngredientScanner onIngredientsDetected={handleAddIngredients} />
            </div>

            {ingredients.length > 0 && <div className="component-spacing">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <RestrictionsSection dietaryRestrictions={dietaryRestrictions} onToggleDietary={handleToggleDietary} allergies={allergies} onToggleAllergy={handleToggleAllergy} />

                  <PreferencesSection cookingTime={cookingTime} onSetCookingTime={setCookingTime} difficulty={difficulty} onSetDifficulty={setDifficulty} sortBy={sortBy} onSetSortBy={setSortBy} utensils={utensils} onToggleUtensil={handleToggleUtensil} calorieRange={calorieRange} onSetCalorieRange={setCalorieRange} selectedCuisines={selectedCuisines} onToggleCuisine={handleToggleCuisine} mealType={mealType} onSetMealType={setMealType} spiceLevel={spiceLevel} onSetSpiceLevel={setSpiceLevel} />
                </div>

                {isLoadingRecipes ? <div className="flex flex-col items-center justify-center py-20 element-spacing">
                    <FoodLoader text="Searching for recipes..." />
                  </div> : <div className="element-spacing">
                    <h2 className="text-3xl font-bold">
                      {filteredRecipes.length} Recipe{filteredRecipes.length !== 1 ? "s" : ""} Found
                    </h2>
                    <RecipeResultsTabs recipes={filteredRecipes} ingredients={ingredients} onSelectRecipe={handleSelectRecipe} onAddMissingToShoppingList={handleAddMissingToShoppingList} onAddToMealPlan={handleAddToMealPlan} />

                    {/* API Attribution */}
                    <div className="mt-8 flex justify-center">
                      <a href="https://www.edamam.com/" target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                        Powered by Edamam
                      </a>
                    </div>
                  </div>}
              </div>}

            {ingredients.length === 0 && <div className="text-center py-[40px]">
                <img src={carrotImage} alt="Carrot" className="w-20 h-30 mx-auto object-contain mb-5" />
                <h3 className="font-jakarta font-semibold text-xl mb-2">Start by adding ingredients</h3>
                <p className="text-muted-foreground max-w-md mx-auto text-base">
                  Tell us what ingredients you have, and we'll show you delicious recipes you can make!
                </p>
              </div>}
          </TabsContent>

          <TabsContent value="meal-plan" className="component-spacing">
            <div className="space-y-3 mb-2">
              <h2>Weekly Meal Plan</h2>
              <p className="text-muted-foreground text-lg">Plan your meals for the week</p>
            </div>

            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/60" />
              <Input placeholder="Search recipes to preview or add to meal plan..." value={mealPlanSearchQuery} onChange={e => handleMealPlanSearch(e.target.value)} className="pl-9 border-2 border-primary/30 bg-card focus-visible:ring-accent" />
              {mealPlanSearchResults.length > 0 && <div className="absolute z-10 w-full mt-2 bg-popover border-2 border-primary/30 rounded-lg shadow-lg max-h-60 overflow-auto">
                  {mealPlanSearchResults.map(recipe => <div key={recipe.id} className="p-3 hover:bg-primary/10 border-b last:border-b-0 transition-colors group">
                      <div className="flex items-center gap-3">
                        <img src={recipe.image} alt={recipe.title} className="w-12 h-12 object-cover rounded cursor-pointer" onClick={() => handleMealPlanSearchResultClick(recipe)} />
                        <div className="flex-1 cursor-pointer" onClick={() => handleMealPlanSearchResultClick(recipe)}>
                          <div className="font-medium text-sm">{recipe.title}</div>
                          <div className="text-xs text-muted-foreground">
                            {recipe.cookingTime} min · {recipe.difficulty}
                          </div>
                        </div>
                        <Button size="sm" variant="ghost" className="h-8 px-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={e => {
                    e.stopPropagation();
                    const exists = parkingLot.some(r => r.id === recipe.id);
                    if (exists) {
                      toast.info(`${recipe.title} is already in your parking lot`);
                    } else {
                      setParkingLot([...parkingLot, recipe]);
                      toast.success(`${recipe.title} added to parking lot!`);
                      handleMealPlanSearch("");
                    }
                  }}>
                          <Plus className="w-3.5 h-3.5 mr-1" />
                          Add
                        </Button>
                      </div>
                    </div>)}
                </div>}
            </div>

            {/* Parking Lot Section */}
            {parkingLot.length > 0 && <DndProvider backend={HTML5Backend}>
                <div className="mb-6 p-4 rounded-xl border-1" style={{
              backgroundColor: "#FFF1AB",
              borderColor: "#D8560E"
            }}>
                  <div className="flex items-center gap-2 mb-3">
                    <Utensils className="w-5 h-5 text-foreground" />
                    <h3 className="font-bold text-foreground">Recipe Parking Lot</h3>
                    <span className="text-xs bg-primary/20 text-foreground px-2 py-0.5 rounded-full font-semibold">
                      {parkingLot.length} recipe{parkingLot.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/80 mb-3">Drag these recipes into your meal plan below</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {parkingLot.map(recipe => <DraggableParkingLotCard key={recipe.id} recipe={recipe} onRemove={() => handleRemoveFromParkingLot(recipe.id)} onView={() => handleSelectRecipe(recipe, true)} />)}
                  </div>
                </div>
              </DndProvider>}

            <EnhancedMealCalendar mealPlan={mealPlan} onUpdateMealPlan={setMealPlan} onDownloadPlan={() => downloadMealPlanPDF(mealPlan[currentWeekKey] || {})} onSelectRecipe={recipe => handleSelectRecipe(recipe, true)} onCopyMealPlan={handleCopyMealPlan} onPasteMealPlan={handlePasteMealPlan} hasCopiedPlan={copiedMealPlan !== null} currentWeekKey={currentWeekKey} onWeekChange={setCurrentWeekKey} parkingLot={parkingLot} onUpdateParkingLot={setParkingLot} onGenerateShoppingList={() => handleGenerateShoppingListClick(currentWeekKey)} />
          </TabsContent>

          <TabsContent value="shopping" className="component-spacing">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <div className="space-y-3">
                <h2>Shopping List</h2>
                <p className="text-muted-foreground text-lg">Manage your shopping items</p>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleSaveToNotes()} variant="outline" size="lg" disabled={shoppingList.length === 0} className="border-2 border-primary/30 font-semibold hover:bg-primary hover:text-primary-foreground">
                  <Save className="w-4 h-4 mr-2" />
                </Button>
                <Button onClick={() => handleShareList()} variant="outline" size="lg" disabled={shoppingList.length === 0} className="border-2 border-primary/30 font-semibold hover:bg-primary hover:text-primary-foreground">
                  <Share2 className="w-4 h-4 mr-2" />
                </Button>
                <Button onClick={() => downloadShoppingListPDF(shoppingList)} variant="outline" size="lg" className="border-2 border-primary/30 font-semibold hover:bg-primary hover:text-primary-foreground">
                  <Download className="w-4 h-4 mr-2" />
                </Button>
              </div>
            </div>
            <ShoppingList items={shoppingList} onAddItem={handleAddShoppingItem} onToggleItem={handleToggleShoppingItem} onRemoveChecked={handleRemoveChecked} onRemoveItem={handleRemoveItem} />
          </TabsContent>
        </Tabs>
      </div>

      <RecipeModal recipe={selectedRecipe} isOpen={isRecipeModalOpen} onClose={() => setIsRecipeModalOpen(false)} onAddToMealPlan={handleAddToMealPlan} showAddButton={showAddToMealPlanButton} />

      <StorageTipsModal ingredient={selectedIngredientInfo} isOpen={isStorageModalOpen} onClose={() => setIsStorageModalOpen(false)} />

      <AlertDialog open={showShoppingListDialog} onOpenChange={setShowShoppingListDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Shopping List Already Exists</AlertDialogTitle>
            <AlertDialogDescription>
              You already have items in your shopping list. Would you like to overwrite the existing list or add the new
              items to it?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => handleGenerateShoppingList(pendingWeekKey, "add")}>
              Add to Existing
            </AlertDialogAction>
            <AlertDialogAction onClick={() => handleGenerateShoppingList(pendingWeekKey, "overwrite")}>
              Overwrite
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Footer with illustrations */}
      <footer className="overflow-hidden">
        <img alt="Food illustrations" className="relative w-full max-h-[400px] overflow-hidden object-contain" src="/lovable-uploads/613f2835-b738-492c-ae76-4766cea87715.png" />
      </footer>
    </div>;
};
export default Index;