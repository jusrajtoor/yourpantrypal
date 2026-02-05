import { Recipe } from "@/data/recipesData";
import { RecipeCard } from "@/components/RecipeCard";
import { ShoppingCart, ChefHat } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

interface RecipeResultsTabsProps {
  recipes: Recipe[];
  ingredients: string[];
  onSelectRecipe: (recipe: Recipe) => void;
  onAddMissingToShoppingList: (missingIngredients: string[]) => void;
  onAddToMealPlan?: (recipe: Recipe) => void;
}

export const RecipeResultsTabs = ({
  recipes,
  ingredients,
  onSelectRecipe,
  onAddMissingToShoppingList,
  onAddToMealPlan
}: RecipeResultsTabsProps) => {
  const fullMatchRecipes = recipes.filter(recipe => {
    const missing = recipe.ingredients.filter(recipeIng => 
      !ingredients.some(userIng => 
        recipeIng.toLowerCase().includes(userIng.toLowerCase()) ||
        userIng.toLowerCase().includes(recipeIng.toLowerCase())
      )
    );
    return missing.length === 0;
  });

  const missingIngredientsRecipes = recipes.filter(recipe => {
    const missing = recipe.ingredients.filter(recipeIng => 
      !ingredients.some(userIng => 
        recipeIng.toLowerCase().includes(userIng.toLowerCase()) ||
        userIng.toLowerCase().includes(recipeIng.toLowerCase())
      )
    );
    return missing.length > 0;
  });

  const handleAddMissingWithToast = (missingIngredients: string[]) => {
    onAddMissingToShoppingList(missingIngredients);
    toast.success(`Added ${missingIngredients.length} items to shopping list`);
  };

  return (
    <div className="space-y-8">
      {/* Cook Now Section - Only show if there are recipes */}
      {fullMatchRecipes.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-primary" />
              <CardTitle>Ready to Cook</CardTitle>
              <Badge variant="secondary">{fullMatchRecipes.length} recipes</Badge>
            </div>
            <CardDescription>
              Recipes you can make with your current ingredients
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fullMatchRecipes.map(recipe => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  matchingIngredients={ingredients}
                  onSelect={onSelectRecipe}
                  onAddToMealPlan={onAddToMealPlan}
                  onAddMissingToShoppingList={handleAddMissingWithToast}
                  isCookNow={true}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Missing Ingredients Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-primary" />
            <CardTitle>Almost There</CardTitle>
            <Badge variant="secondary">{missingIngredientsRecipes.length} recipes</Badge>
          </div>
          <CardDescription>
            Recipes you can make with just a few more ingredients
          </CardDescription>
        </CardHeader>
        <CardContent>
          {missingIngredientsRecipes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {missingIngredientsRecipes.map(recipe => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  matchingIngredients={ingredients}
                  onSelect={onSelectRecipe}
                  onAddToMealPlan={onAddToMealPlan}
                  onAddMissingToShoppingList={handleAddMissingWithToast}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No partial matches</h3>
              <p className="text-muted-foreground max-w-md mx-auto text-sm">
                Try different ingredients to discover more recipe options!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
