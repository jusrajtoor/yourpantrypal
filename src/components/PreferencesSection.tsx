import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import preferencesIcon from "@/assets/preferences-icon.png";

interface PreferencesSectionProps {
  cookingTime: string;
  onSetCookingTime: (time: string) => void;
  difficulty: string;
  onSetDifficulty: (level: string) => void;
  sortBy: string;
  onSetSortBy: (sort: string) => void;
  utensils: string[];
  onToggleUtensil: (utensil: string) => void;
  calorieRange: [number, number];
  onSetCalorieRange: (range: [number, number]) => void;
  selectedCuisines: string[];
  onToggleCuisine: (cuisine: string) => void;
  mealType: string;
  onSetMealType: (type: string) => void;
  spiceLevel: string;
  onSetSpiceLevel: (level: string) => void;
}

const TIME_OPTIONS = ["Any", "Under 20 min", "Under 40 min", "Under 60 min"];
const DIFFICULTY_OPTIONS = ["Any", "Easy", "Medium", "Hard"];
const SORT_OPTIONS = ["Match %", "Cooking Time", "Difficulty"];
const UTENSIL_OPTIONS = [
  "oven", "stovetop", "air fryer", "slow cooker", "microwave", 
  "grill", "instant pot", "blender", "food processor"
];
const CUISINE_OPTIONS = [
  "Italian", "Chinese", "Japanese", "Mexican", "Indian", "French", 
  "American", "Mediterranean", "Korean", "Greek", "South East Asian"
];
const MEAL_TYPE_OPTIONS = ["Any", "Breakfast", "Lunch/Dinner", "Snack", "Teatime"];
const SPICE_LEVEL_OPTIONS = ["Any", "Mild", "Medium", "Spicy", "Extra Spicy"];

export const PreferencesSection = ({
  cookingTime,
  onSetCookingTime,
  difficulty,
  onSetDifficulty,
  sortBy,
  onSetSortBy,
  utensils,
  onToggleUtensil,
  calorieRange,
  onSetCalorieRange,
  selectedCuisines,
  onToggleCuisine,
  mealType,
  onSetMealType,
  spiceLevel,
  onSetSpiceLevel
}: PreferencesSectionProps) => {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  return (
    <Card>
      <CardContent className="p-6 md:p-8">
        <div className="flex items-center gap-2 mb-6">
          <img src={preferencesIcon} alt="Preferences" className="w-7 h-7" />
          <h3 className="text-xl font-jakarta font-semibold text-card-foreground">Preferences</h3>
        </div>
        
        <div className="element-spacing">
          {/* Basic Preferences */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium block">Cooking Time</label>
              <select
                value={cookingTime}
                onChange={(e) => onSetCookingTime(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border rounded-md bg-background transition-colors focus:ring-2 focus:ring-ring"
              >
                {TIME_OPTIONS.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium block">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => onSetDifficulty(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border rounded-md bg-background transition-colors focus:ring-2 focus:ring-ring"
              >
                {DIFFICULTY_OPTIONS.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            
            <div className="col-span-2 space-y-2">
              <label className="text-sm font-medium block">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => onSetSortBy(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border rounded-md bg-background transition-colors focus:ring-2 focus:ring-ring"
              >
                {SORT_OPTIONS.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Advanced Filters */}
          <div className="pt-4">
            <Collapsible open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full flex items-center justify-between px-0 hover:bg-transparent">
                  <span className="font-semibold">Advanced Filters</span>
                  {isAdvancedOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </Button>
              </CollapsibleTrigger>
              
              <CollapsibleContent className="space-y-6 mt-4">
                {/* Cooking Utensils */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Available Cooking Equipment</label>
                  <div className="flex flex-wrap gap-2">
                    {UTENSIL_OPTIONS.map(utensil => (
                      <Badge
                        key={utensil}
                        variant={utensils.includes(utensil) ? "default" : "outline"}
                        className="cursor-pointer capitalize transition-all hover:scale-105"
                        onClick={() => onToggleUtensil(utensil)}
                      >
                        {utensil}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Calorie Range */}
                <div>
                  <label className="text-sm font-medium mb-3 block">
                    Calorie Range: {calorieRange[0]} - {calorieRange[1]} per serving
                  </label>
                  <Slider
                    min={0}
                    max={1000}
                    step={50}
                    value={calorieRange}
                    onValueChange={(value) => onSetCalorieRange(value as [number, number])}
                    className="mb-2"
                  />
                </div>

                {/* Cuisine Type */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Cuisine Type</label>
                  <div className="flex flex-wrap gap-2">
                    {CUISINE_OPTIONS.map(cuisine => (
                      <Badge
                        key={cuisine}
                        variant={selectedCuisines.includes(cuisine) ? "default" : "outline"}
                        className="cursor-pointer transition-all hover:scale-105"
                        onClick={() => onToggleCuisine(cuisine)}
                      >
                        {cuisine}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Meal Type and Spice Level */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Meal Type</label>
                    <select
                      value={mealType}
                      onChange={(e) => onSetMealType(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border rounded-md bg-background transition-colors focus:ring-2 focus:ring-ring"
                    >
                      {MEAL_TYPE_OPTIONS.map(option => (
                        <option key={option} value={option} className="capitalize">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Spice Level</label>
                    <select
                      value={spiceLevel}
                      onChange={(e) => onSetSpiceLevel(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border rounded-md bg-background transition-colors focus:ring-2 focus:ring-ring"
                    >
                      {SPICE_LEVEL_OPTIONS.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
