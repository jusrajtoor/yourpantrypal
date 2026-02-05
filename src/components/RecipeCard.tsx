import { Recipe } from "@/data/recipesData";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, ChefHat, CheckCircle2, Plus, Flame, AlertCircle, ShoppingCart, Calendar, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
interface RecipeCardProps {
  recipe: Recipe;
  matchingIngredients: string[];
  onSelect: (recipe: Recipe) => void;
  onAddToMealPlan?: (recipe: Recipe) => void;
  onAddMissingToShoppingList?: (missingIngredients: string[]) => void;
  showAddButton?: boolean;
  isCookNow?: boolean;
}
export const RecipeCard = ({
  recipe,
  matchingIngredients,
  onSelect,
  onAddToMealPlan,
  onAddMissingToShoppingList,
  showAddButton = true,
  isCookNow = false
}: RecipeCardProps) => {
  const [showAllIngredients, setShowAllIngredients] = useState(false);
  const matchCount = matchingIngredients.filter(userIng => recipe.ingredients.some(recipeIng => recipeIng.toLowerCase().includes(userIng.toLowerCase()) || userIng.toLowerCase().includes(recipeIng.toLowerCase()))).length;
  const totalIngredients = recipe.ingredients.length;
  const matchPercentage = isCookNow ? 100 : totalIngredients > 0 ? Math.round(matchCount / totalIngredients * 100) : 0;
  const missingIngredients = recipe.ingredients.filter(recipeIng => !matchingIngredients.some(userIng => recipeIng.toLowerCase().includes(userIng.toLowerCase()) || userIng.toLowerCase().includes(recipeIng.toLowerCase())));
  const isFullMatch = missingIngredients.length === 0;
  const isAlmostMatch = missingIngredients.length <= 2 && missingIngredients.length > 0;
  return <Card variant="recipe" className={cn("group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 overflow-hidden", isFullMatch && "border-success/50 shadow-success/10", !isFullMatch && "hover:border-primary/20")}>
      {/* Image Section with Overlay */}
      <div className="relative h-64 overflow-hidden" onClick={() => onSelect(recipe)}>
        <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        {/* Match Badge - Top Right */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          {isFullMatch ? <Badge className="text-white shadow-lg backdrop-blur-sm px-3 py-1.5 bg-primary">
              <CheckCircle2 className="w-4 h-4 mr-1.5" />
              Ready to Cook!
            </Badge> : <Badge className="bg-primary/90 hover:bg-primary text-primary-foreground shadow-lg backdrop-blur-sm font-semibold px-3 py-1.5 text-sm">
              {matchPercentage}% Match
            </Badge>}
        </div>

        {/* Recipe Title - Bottom Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-bold text-2xl text-white mb-2 line-clamp-2 drop-shadow-lg">
            {recipe.title}
          </h3>
          <div className="flex items-center gap-3 text-white/90 text-sm">
            <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5" />
              <span className="font-medium">{recipe.cookingTime} min</span>
            </div>
            <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
              <ChefHat className="w-3.5 h-3.5" />
              <span className="font-medium">{recipe.difficulty}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
              <Flame className="w-3.5 h-3.5" />
              <span className="font-medium">{recipe.nutrition.calories} cal</span>
            </div>
          </div>
        </div>
      </div>
      
      <CardContent className="p-5 space-y-4">
        {/* Description */}
        <p className="text-sm line-clamp-2 leading-relaxed text-card-body">
          {recipe.description}
        </p>

        {/* Dietary Tags Section */}
        {recipe.dietaryTags.length > 0 && <div className="flex flex-wrap gap-1.5">
            {recipe.dietaryTags.map(tag => <Badge key={tag} variant="secondary" className="text-xs font-semibold bg-secondary/20 text-foreground border border-secondary/30 hover:bg-secondary/30 transition-colors">
                {tag}
              </Badge>)}
          </div>}

        {/* Missing Ingredients Section */}
        {!isCookNow && missingIngredients.length > 0 && <div className="bg-muted/50 rounded-lg p-3 border border-border pb-[4px]">
            <div className="flex items-start gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-missing-icon mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold mb-1.5">
                  <span className="text-missing-text">Need </span>
                  <span className="text-missing-count">{missingIngredients.length}</span>
                  <span className="text-missing-text"> more ingredient{missingIngredients.length !== 1 ? 's' : ''}:</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(showAllIngredients ? missingIngredients : missingIngredients.slice(0, 3)).map((ingredient, idx) => <span key={idx} className="inline-flex items-center px-2 py-0.5 border border-missing-ingredient-border rounded-full text-xs text-missing-ingredient-text bg-missing-ingredient-bg">
                      {ingredient}
                    </span>)}
                  {missingIngredients.length > 3 && <button onClick={e => {
                e.stopPropagation();
                setShowAllIngredients(!showAllIngredients);
              }} className="inline-flex items-center gap-1 px-2 py-0.5 bg-muted border border-border rounded-full text-xs text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-colors cursor-pointer">
                      {showAllIngredients ? <>
                          <ChevronUp className="w-3 h-3" />
                          Show less
                        </> : <>
                          <ChevronDown className="w-3 h-3" />
                          +{missingIngredients.length - 3} more
                        </>}
                    </button>}
                </div>
              </div>
            </div>
          </div>}

        {/* Action Buttons */}
        {showAddButton && <div className="flex gap-2">
            {onAddToMealPlan && <Button onClick={e => {
          e.stopPropagation();
          onAddToMealPlan(recipe);
        }} className="flex-1 shadow-sm hover:shadow-md transition-all duration-200" size="sm">
                <Calendar className="w-3.5 h-3.5 mr-1.5" />
                Meal Plan
              </Button>}
            {!isCookNow && missingIngredients.length > 0 && onAddMissingToShoppingList && <Button variant="outline" onClick={e => {
          e.stopPropagation();
          onAddMissingToShoppingList(missingIngredients);
        }} size="sm" className="flex-1 transition-all duration-200 text-secondary-foreground bg-secondary shadow-none">
                <ShoppingCart className="w-3.5 h-3.5 mr-1.5" />
                +{missingIngredients.length}
              </Button>}
          </div>}
      </CardContent>
    </Card>;
};