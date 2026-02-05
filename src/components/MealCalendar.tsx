import { Recipe } from "@/data/recipesData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Calendar } from "lucide-react";

interface MealPlan {
  [day: string]: {
    breakfast?: Recipe;
    lunch?: Recipe;
    dinner?: Recipe;
  };
}

interface MealCalendarProps {
  mealPlan: MealPlan;
  onRemoveMeal: (day: string, mealType: string) => void;
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MEAL_TYPES = ["breakfast", "lunch", "dinner"] as const;

export const MealCalendar = ({ mealPlan, onRemoveMeal }: MealCalendarProps) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          <CardTitle>Weekly Meal Plan</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {DAYS.map(day => (
            <div key={day} className="border rounded-lg p-4 bg-card">
              <h4 className="font-bold mb-3">{day}</h4>
              <div className="space-y-3">
                {MEAL_TYPES.map(mealType => {
                  const meal = mealPlan[day]?.[mealType];
                  return (
                    <div key={mealType} className="space-y-1">
                      <div className="text-xs font-semibold text-muted-foreground uppercase">
                        {mealType}
                      </div>
                      {meal ? (
                        <div className="relative group">
                          <div className="p-2 bg-muted rounded border text-sm">
                            <div className="font-medium line-clamp-1">{meal.title}</div>
                            <div className="text-xs text-muted-foreground">{meal.cookingTime} min</div>
                          </div>
                          <button
                            onClick={() => onRemoveMeal(day, mealType)}
                            className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <div className="p-2 border-2 border-dashed rounded text-xs text-muted-foreground text-center">
                          No meal planned
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
