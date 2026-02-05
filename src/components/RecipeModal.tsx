import { Recipe } from "@/data/recipesData";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, ChefHat, Plus, ExternalLink, Youtube } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
interface RecipeModalProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToMealPlan: (recipe: Recipe) => void;
  showAddButton?: boolean;
}
export const RecipeModal = ({
  recipe,
  isOpen,
  onClose,
  onAddToMealPlan,
  showAddButton = true
}: RecipeModalProps) => {
  if (!recipe) return null;
  return <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl">{recipe.title}</DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="max-h-[calc(90vh-120px)]">
          <div className="space-y-6">
            <img src={recipe.image} alt={recipe.title} className="w-full h-64 object-cover rounded-lg" />
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <span>{recipe.cookingTime} minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <ChefHat className="w-5 h-5 text-muted-foreground" />
                <span>{recipe.difficulty}</span>
              </div>
              <Badge>{recipe.cuisine}</Badge>
            </div>
            
            <p className="text-muted-foreground">{recipe.description}</p>
            
            <div className="flex flex-wrap gap-2">
              {recipe.dietaryTags.map(tag => <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>)}
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-3">Ingredients</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {recipe.ingredients.map((ingredient, index) => <li key={index} className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="capitalize">{ingredient}</span>
                  </li>)}
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-3">Instructions</h3>
              {recipe.sourceUrl ? <div className="space-y-3">
                  <p className="text-muted-foreground">
                    This recipe is from an external source. Click below to view the full instructions.
                  </p>
                  <div className="flex gap-2">
                    <Button asChild variant="outline" className="flex-1">
                      <a href={recipe.sourceUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Full Recipe
                      </a>
                    </Button>
                    {recipe.youtubeUrl && <Button asChild variant="outline" className="flex-1">
                        <a href={recipe.youtubeUrl} target="_blank" rel="noopener noreferrer">
                          <Youtube className="w-4 h-4 mr-2" />
                          Watch Video
                        </a>
                      </Button>}
                  </div>
                </div> : <ol className="space-y-3">
                  {recipe.instructions.map((instruction, index) => <li key={index} className="flex gap-3">
                      <span className="font-bold text-primary min-w-[24px]">{index + 1}.</span>
                      <span>{instruction}</span>
                    </li>)}
                </ol>}
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-3">Nutrition (per serving)</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="font-bold text-lg">{recipe.nutrition.calories} kcal</div>
                  <div className="text-sm text-muted-foreground">Calories</div>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="font-bold text-lg">{recipe.nutrition.protein}</div>
                  <div className="text-sm text-muted-foreground">Protein</div>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="font-bold text-lg">{recipe.nutrition.carbs}</div>
                  <div className="text-sm text-muted-foreground">Carbs</div>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="font-bold text-lg">{recipe.nutrition.fat}</div>
                  <div className="text-sm text-muted-foreground">Fat</div>
                </div>
              </div>
            </div>
            
            {showAddButton && (
              <Button 
                onClick={() => onAddToMealPlan(recipe)} 
                className="w-full"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add to Meal Plan
              </Button>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>;
};