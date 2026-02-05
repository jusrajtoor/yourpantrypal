import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Plus, Search, Drumstick } from "lucide-react";
import { commonIngredients } from "@/data/ingredientsData";
import { isProtein } from "@/utils/proteinDetection";

interface IngredientInputProps {
  ingredients: string[];
  onAddIngredient: (ingredient: string) => void;
  onAddIngredients: (ingredients: string[]) => void;
  onRemoveIngredient: (ingredient: string) => void;
}

export const IngredientInput = ({
  ingredients,
  onAddIngredient,
  onAddIngredients,
  onRemoveIngredient
}: IngredientInputProps) => {
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleInputChange = (value: string) => {
    setInputValue(value);
    if (value.length > 0) {
      const filtered = commonIngredients
        .filter(ing => ing.toLowerCase().includes(value.toLowerCase()) && !ingredients.includes(ing))
        .slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const handleAdd = (ingredient: string) => {
    const trimmedInput = ingredient.trim();

    // Check if input contains common delimiters (comma, semicolon, pipe, newline, tab)
    if (/[,;|\n\t]/.test(trimmedInput)) {
      // Split by multiple delimiters and add each ingredient
      const ingredientsList = trimmedInput
        .split(/[,;|\n\t]+/)
        .map(item => item.trim().toLowerCase())
        .filter(item => item.length > 0 && !ingredients.includes(item));

      // Add all ingredients at once
      if (ingredientsList.length > 0) {
        onAddIngredients(ingredientsList);
      }
      setInputValue("");
      setSuggestions([]);
    } else if (trimmedInput && !ingredients.includes(trimmedInput.toLowerCase())) {
      // Single ingredient
      onAddIngredient(trimmedInput.toLowerCase());
      setInputValue("");
      setSuggestions([]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAdd(inputValue);
    }
  };

  // Separate proteins from other ingredients for display
  const proteinIngredients = ingredients.filter(ing => isProtein(ing));
  const otherIngredients = ingredients.filter(ing => !isProtein(ing));

  return (
    <div className="space-y-4">
      <div className="relative">
        <div className="gap-2 flex flex-col md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/60" />
            <Input
              placeholder="Add ingredients (separate with commas, semicolons, or line breaks)..."
              value={inputValue}
              onChange={e => handleInputChange(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pl-10 h-12 text-base border-2 border-primary/30 bg-card focus-visible:ring-accent"
            />
          </div>
          <Button onClick={() => handleAdd(inputValue)} className="h-12 px-6 shadow-none">
            <Plus className="w-5 h-5 mr-2" />
            Add
          </Button>
        </div>

        {suggestions.length > 0 && (
          <div className="absolute z-10 w-full mt-2 bg-card border-2 border-primary/30 rounded-lg shadow-lg">
            {suggestions.map(suggestion => (
              <button
                key={suggestion}
                onClick={() => handleAdd(suggestion)}
                className="w-full px-4 py-3 text-left hover:bg-primary/10 transition-colors first:rounded-t-lg last:rounded-b-lg font-medium flex items-center gap-2"
              >
                {isProtein(suggestion) && (
                  <Drumstick className="w-4 h-4 text-orange-500" />
                )}
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>

      {ingredients.length > 0 && (
        <div className="space-y-2">
          {/* Protein ingredients with special styling */}
          {proteinIngredients.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {proteinIngredients.map(ingredient => (
                <Badge
                  key={ingredient}
                  variant="secondary"
                  className="text-sm py-2 px-3 pr-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-300 dark:border-orange-700"
                >
                  <Drumstick className="w-3 h-3 mr-1.5" />
                  {ingredient}
                  <button
                    onClick={() => onRemoveIngredient(ingredient)}
                    className="ml-2 hover:bg-orange-200 dark:hover:bg-orange-800 rounded-full p-1 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
          
          {/* Other ingredients */}
          {otherIngredients.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {otherIngredients.map(ingredient => (
                <Badge
                  key={ingredient}
                  variant="secondary"
                  className="text-sm py-2 px-3 pr-1 bg-badge text-badge-foreground"
                >
                  {ingredient}
                  <button
                    onClick={() => onRemoveIngredient(ingredient)}
                    className="ml-2 hover:bg-background/20 rounded-full p-1 transition-colors text-badge-icon"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};