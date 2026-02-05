import { Recipe } from "@/data/recipesData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Calendar as CalendarIcon, GripVertical, MoreVertical, Search, Download, Copy, ClipboardPaste, Utensils, Plus, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { recipesData } from "@/data/recipesData";
import { toast } from "sonner";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Calendar } from "@/components/ui/calendar";
import { startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval, isSameWeek, format, addWeeks } from "date-fns";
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
interface EnhancedMealCalendarProps {
  mealPlan: MealPlan;
  onUpdateMealPlan: (plan: MealPlan) => void;
  onDownloadPlan: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
  onCopyMealPlan: () => void;
  onPasteMealPlan: () => void;
  hasCopiedPlan: boolean;
  currentWeekKey: string;
  onWeekChange: (weekKey: string) => void;
  parkingLot: Recipe[];
  onUpdateParkingLot: (recipes: Recipe[]) => void;
  onGenerateShoppingList?: () => void;
}
interface EnhancedMealCalendarState {
  weekMealPlan: WeekMealPlan;
  onUpdateWeekMealPlan: (plan: WeekMealPlan) => void;
}
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MEAL_TYPES = ["breakfast", "lunch", "dinner"] as const;
interface DragItem {
  recipe: Recipe;
  fromDay: string;
  fromMealType: string;
  index: number;
  fromParkingLot?: boolean;
}
const DraggableParkingLotCard = ({
  recipe,
  onRemove,
  onView
}: {
  recipe: Recipe;
  onRemove: () => void;
  onView: () => void;
}) => {
  const [{
    isDragging
  }, drag] = useDrag({
    type: "recipe",
    item: {
      recipe,
      fromDay: "parking-lot",
      fromMealType: "parking-lot",
      index: 0,
      fromParkingLot: true
    },
    collect: monitor => ({
      isDragging: monitor.isDragging()
    })
  });
  return <div ref={drag} className={`relative group p-3 bg-card border-2 border-primary/20 rounded-lg text-sm hover:shadow-md transition-all ${isDragging ? "opacity-50" : ""}`}>
      <div className="flex items-start gap-2">
        <GripVertical className="w-4 h-4 text-muted-foreground mt-0.5 cursor-move flex-shrink-0" />
        <img src={recipe.image} alt={recipe.title} className="w-12 h-12 object-cover rounded flex-shrink-0" />
        <div className="flex-1 min-w-0 cursor-pointer" onClick={onView}>
          <div className="font-medium line-clamp-1 hover:text-primary transition-colors">{recipe.title}</div>
          <div className="text-xs text-muted-foreground">{recipe.cookingTime} min · {recipe.difficulty}</div>
        </div>
        <Button size="sm" variant="ghost" className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" onClick={onRemove}>
          <X className="w-3 h-3" />
        </Button>
      </div>
    </div>;
};
const DraggableRecipeCard = ({
  recipe,
  day,
  mealType,
  index,
  onRemove,
  onCopy,
  onMove,
  onView,
  className
}: {
  recipe: Recipe;
  day: string;
  mealType: string;
  index: number;
  onRemove: () => void;
  onCopy: (toDay: string) => void;
  onMove: (toDay: string) => void;
  onView: () => void;
  className?: string;
}) => {
  const [{
    isDragging
  }, drag] = useDrag({
    type: "recipe",
    item: {
      recipe,
      fromDay: day,
      fromMealType: mealType,
      index
    },
    collect: monitor => ({
      isDragging: monitor.isDragging()
    })
  });
  return <div ref={drag} className={`relative group p-2 bg-muted rounded border text-sm ${isDragging ? "opacity-50" : ""}`}>
      <div className="flex items-start gap-2">
        <GripVertical className="w-3 h-3 text-muted-foreground mt-0.5 cursor-move" />
        <div className="flex-1 min-w-0 cursor-pointer" onClick={onView}>
          <div className="font-medium line-clamp-1 hover:text-primary transition-colors">{recipe.title}</div>
          <div className="text-xs text-muted-foreground">{recipe.cookingTime} min</div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" variant="ghost" className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical className="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-popover">
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                
                Copy to
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent className="bg-popover">
                {DAYS.map(toDay => <DropdownMenuItem key={toDay} onClick={() => onCopy(toDay)}>
                    {toDay}
                  </DropdownMenuItem>)}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                Move to
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent className="bg-popover">
                {DAYS.map(toDay => <DropdownMenuItem key={toDay} onClick={() => onMove(toDay)}>
                    {toDay}
                  </DropdownMenuItem>)}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuItem onClick={onRemove} className="text-destructive">
              <X className="w-3 h-3 mr-2" />
              Remove
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>;
};
const DroppableMealSlot = ({
  day,
  mealType,
  recipes,
  onDrop,
  onRemove,
  onCopy,
  onMove,
  onView
}: {
  day: string;
  mealType: string;
  recipes: Recipe[];
  onDrop: (item: DragItem) => void;
  onRemove: (index: number) => void;
  onCopy: (index: number, toDay: string) => void;
  onMove: (index: number, toDay: string) => void;
  onView: (index: number) => void;
}) => {
  const [{
    isOver
  }, drop] = useDrop({
    accept: "recipe",
    drop: (item: DragItem) => onDrop(item),
    collect: monitor => ({
      isOver: monitor.isOver()
    })
  });
  return <div ref={drop} className={`space-y-2 ${isOver ? "ring-2 ring-primary rounded" : ""}`}>
      <div className="text-xs font-semibold uppercase text-input-placeholder">
        {mealType}
      </div>
      {recipes && recipes.length > 0 ? recipes.map((recipe, index) => <DraggableRecipeCard key={`${recipe.id}-${index}`} recipe={recipe} day={day} mealType={mealType} index={index} onRemove={() => onRemove(index)} onCopy={toDay => onCopy(index, toDay)} onMove={toDay => onMove(index, toDay)} onView={() => onView(index)} className="border-gray-300 text-input-placeholder" />) : <div className="p-2 border-2 border-dashed border-gray-300 rounded text-xs text-input-placeholder text-center">
          Drop recipe here
        </div>}
    </div>;
};
export const EnhancedMealCalendar = ({
  mealPlan,
  onUpdateMealPlan,
  onDownloadPlan,
  onSelectRecipe,
  onCopyMealPlan,
  onPasteMealPlan,
  hasCopiedPlan,
  currentWeekKey,
  onWeekChange,
  parkingLot,
  onUpdateParkingLot,
  onGenerateShoppingList
}: EnhancedMealCalendarProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Recipe[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // Calculate week dates based on selected date
  const weekStart = startOfWeek(selectedDate, {
    weekStartsOn: 1
  });
  const weekEnd = endOfWeek(selectedDate, {
    weekStartsOn: 1
  });
  const weekDates = eachDayOfInterval({
    start: weekStart,
    end: weekEnd
  });

  // Get current week's meal plan
  const weekMealPlan = mealPlan[currentWeekKey] || {};
  const handlePreviousWeek = () => {
    const newDate = addWeeks(selectedDate, -1);
    setSelectedDate(newDate);
    const newWeekKey = format(startOfWeek(newDate, {
      weekStartsOn: 1
    }), "yyyy-MM-dd");
    onWeekChange(newWeekKey);
  };
  const handleNextWeek = () => {
    const newDate = addWeeks(selectedDate, 1);
    setSelectedDate(newDate);
    const newWeekKey = format(startOfWeek(newDate, {
      weekStartsOn: 1
    }), "yyyy-MM-dd");
    onWeekChange(newWeekKey);
  };
  const handleThisWeek = () => {
    const newDate = new Date();
    setSelectedDate(newDate);
    const newWeekKey = format(startOfWeek(newDate, {
      weekStartsOn: 1
    }), "yyyy-MM-dd");
    onWeekChange(newWeekKey);
  };
  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
      const newWeekKey = format(startOfWeek(date, {
        weekStartsOn: 1
      }), "yyyy-MM-dd");
      onWeekChange(newWeekKey);
    }
  };
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = recipesData.filter(recipe => recipe.title.toLowerCase().includes(query.toLowerCase()));
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };
  const handleSearchResultClick = (recipe: Recipe) => {
    setSearchQuery("");
    setSearchResults([]);
    onSelectRecipe(recipe);
  };
  const handleAddRecipe = (recipe: Recipe, day: string, mealType: string) => {
    const updated = {
      ...mealPlan,
      [currentWeekKey]: {
        ...weekMealPlan,
        [day]: {
          ...weekMealPlan[day],
          [mealType]: [...(weekMealPlan[day]?.[mealType] || []), recipe]
        }
      }
    };
    onUpdateMealPlan(updated);
    setSearchQuery("");
    setSearchResults([]);
    toast.success(`Added ${recipe.title} to ${day}'s ${mealType}`);
  };
  const handleAddFromParkingLot = (recipe: Recipe, day: string, mealType: string) => {
    // Add to meal plan
    const updated = {
      ...mealPlan,
      [currentWeekKey]: {
        ...weekMealPlan,
        [day]: {
          ...weekMealPlan[day],
          [mealType]: [...(weekMealPlan[day]?.[mealType] || []), recipe]
        }
      }
    };
    onUpdateMealPlan(updated);

    // Remove from parking lot
    onUpdateParkingLot(parkingLot.filter(r => r.id !== recipe.id));
    toast.success(`Added ${recipe.title} to ${day}'s ${mealType}`);
  };
  const handleRemoveFromParkingLot = (recipeId: string) => {
    onUpdateParkingLot(parkingLot.filter(r => r.id !== recipeId));
    toast.success("Recipe removed from parking lot");
  };
  const handleDrop = (day: string, mealType: string, item: DragItem) => {
    // Check if item is from parking lot
    if (item.fromParkingLot) {
      handleAddFromParkingLot(item.recipe, day, mealType);
      return;
    }
    const updatedWeekPlan = {
      ...weekMealPlan
    };

    // Remove from source
    const sourceMeals = updatedWeekPlan[item.fromDay]?.[item.fromMealType] || [];
    const newSourceMeals = sourceMeals.filter((_, i) => i !== item.index);
    if (!updatedWeekPlan[item.fromDay]) updatedWeekPlan[item.fromDay] = {};
    updatedWeekPlan[item.fromDay][item.fromMealType] = newSourceMeals;

    // Add to target
    if (!updatedWeekPlan[day]) updatedWeekPlan[day] = {};
    const targetMeals = updatedWeekPlan[day][mealType] || [];
    updatedWeekPlan[day][mealType] = [...targetMeals, item.recipe];
    onUpdateMealPlan({
      ...mealPlan,
      [currentWeekKey]: updatedWeekPlan
    });
    toast.success(`Moved ${item.recipe.title} to ${day}'s ${mealType}`);
  };
  const handleRemove = (day: string, mealType: string, index: number) => {
    const updatedWeekPlan = {
      ...weekMealPlan
    };
    const meals = updatedWeekPlan[day]?.[mealType] || [];
    const newMeals = meals.filter((_, i) => i !== index);
    if (!updatedWeekPlan[day]) updatedWeekPlan[day] = {};
    updatedWeekPlan[day][mealType] = newMeals;
    if (newMeals.length === 0) {
      delete updatedWeekPlan[day][mealType];
      if (Object.keys(updatedWeekPlan[day]).length === 0) delete updatedWeekPlan[day];
    }
    onUpdateMealPlan({
      ...mealPlan,
      [currentWeekKey]: updatedWeekPlan
    });
    toast.success("Meal removed");
  };
  const handleCopy = (day: string, mealType: string, index: number, toDay: string) => {
    const recipe = weekMealPlan[day]?.[mealType]?.[index];
    if (recipe) {
      const updatedWeekPlan = {
        ...weekMealPlan
      };
      if (!updatedWeekPlan[toDay]) updatedWeekPlan[toDay] = {};
      const meals = updatedWeekPlan[toDay][mealType] || [];
      updatedWeekPlan[toDay][mealType] = [...meals, recipe];
      onUpdateMealPlan({
        ...mealPlan,
        [currentWeekKey]: updatedWeekPlan
      });
      toast.success(`Copied to ${toDay}'s ${mealType}`);
    }
  };
  const handleMove = (fromDay: string, fromMealType: string, index: number, toDay: string) => {
    const recipe = weekMealPlan[fromDay]?.[fromMealType]?.[index];
    if (recipe) {
      const updatedWeekPlan = {
        ...weekMealPlan
      };

      // Remove from source
      const sourceMeals = updatedWeekPlan[fromDay]?.[fromMealType] || [];
      const newSourceMeals = sourceMeals.filter((_, i) => i !== index);
      updatedWeekPlan[fromDay][fromMealType] = newSourceMeals;

      // Add to same meal type on target day
      if (!updatedWeekPlan[toDay]) updatedWeekPlan[toDay] = {};
      const targetMeals = updatedWeekPlan[toDay][fromMealType] || [];
      updatedWeekPlan[toDay][fromMealType] = [...targetMeals, recipe];
      onUpdateMealPlan({
        ...mealPlan,
        [currentWeekKey]: updatedWeekPlan
      });
      toast.success(`Moved to ${toDay}'s ${fromMealType}`);
    }
  };
  return <DndProvider backend={HTML5Backend}>
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-2">
            <div className="flex flex-row items-center justify-between gap-2">
              <div className="items-center gap-1 flex flex-row">
                <Button variant="outline" size="sm" onClick={handlePreviousWeek} className="hidden md:flex border-2 border-primary/30 font-semibold hover:bg-primary hover:text-primary-foreground h-8 px-2">
                  ←
                </Button>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" size="sm" className="border-2 border-primary/30 font-semibold hover:bg-primary hover:text-primary-foreground h-8 px-2 text-xs">
                      <CalendarIcon className="w-3 h-3 mr-1" />
                      {format(weekStart, "MMM d")} - {format(weekEnd, "MMM d")}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={selectedDate} onSelect={handleDateSelect} className="pointer-events-auto" modifiers={{
                    currentWeek: date => isSameWeek(date, new Date(), {
                      weekStartsOn: 1
                    })
                  }} modifiersClassNames={{
                    currentWeek: "bg-primary/20 font-semibold"
                  }} />
                    <div className="p-3 text-center text-sm text-muted-foreground border-t">
                      Current week: {format(startOfWeek(new Date(), {
                      weekStartsOn: 1
                    }), "MMM d")} - {format(endOfWeek(new Date(), {
                      weekStartsOn: 1
                    }), "MMM d, yyyy")}
                    </div>
                  </PopoverContent>
                </Popover>
                <Button variant="outline" size="sm" onClick={handleNextWeek} className="hidden md:flex border-2 border-primary/30 font-semibold hover:bg-primary hover:text-primary-foreground h-8 px-2">
                  →
                </Button>
                <Button variant="outline" size="sm" onClick={handleThisWeek} className="hidden md:flex border-2 border-primary/30 font-semibold hover:bg-primary hover:text-primary-foreground h-8 px-2 text-xs">
                  Today
                </Button>
              </div>
              <div className="flex items-center gap-1">
                <Button onClick={onCopyMealPlan} variant="outline" size="sm" className="border-2 border-primary/30 font-semibold hover:bg-primary hover:text-primary-foreground h-8 px-2">
                  <Copy className="w-3 h-3" />
                </Button>
                <Button onClick={onPasteMealPlan} variant="outline" size="sm" disabled={!hasCopiedPlan} className="border-2 border-primary/30 font-semibold hover:bg-primary hover:text-primary-foreground h-8 px-2">
                  <ClipboardPaste className="w-3 h-3" />
                </Button>
                <Button onClick={onDownloadPlan} variant="outline" size="sm" className="hidden md:flex border-2 border-primary/30 font-semibold hover:bg-primary hover:text-primary-foreground h-8 px-2">
                  <Download className="w-3 h-3" />
                </Button>
                {onGenerateShoppingList && <Button onClick={onGenerateShoppingList} variant="default" size="sm" className="hidden md:flex font-semibold h-8 px-2 text-xs shadow-none">
                    <ShoppingCart className="w-3 h-3 mr-1" />
                    Generate Shopping List         
                  </Button>}
              </div>
            </div>
            <div className="gap-1 md:hidden flex items-center justify-center">
              <Button onClick={onDownloadPlan} variant="outline" size="sm" className="border-2 border-primary/30 font-semibold hover:bg-primary hover:text-primary-foreground h-8 px-2">
                <Download className="w-3 h-3" />
              </Button>
              {onGenerateShoppingList && <Button onClick={onGenerateShoppingList} variant="default" size="sm" className="shadow-md font-semibold h-8 text-sm px-[12px]">
                  <ShoppingCart className="w-3 h-3 mr-1" />
                  Generate Shopping List         
                </Button>}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {DAYS.map((day, idx) => <div key={day} className="border rounded-lg p-4 bg-card">
                <div className="mb-3">
                  <h4 className="font-bold text-muted-foreground">{day}</h4>
                  <div className="text-xs text-card-body">{format(weekDates[idx], "MMM d")}</div>
                </div>
                <div className="space-y-3">
                  {MEAL_TYPES.map(mealType => <DroppableMealSlot key={mealType} day={day} mealType={mealType} recipes={weekMealPlan[day]?.[mealType] || []} onDrop={item => handleDrop(day, mealType, item)} onRemove={index => handleRemove(day, mealType, index)} onCopy={(index, toDay) => handleCopy(day, mealType, index, toDay)} onMove={(index, toDay) => handleMove(day, mealType, index, toDay)} onView={index => {
                const recipe = weekMealPlan[day]?.[mealType]?.[index];
                if (recipe) onSelectRecipe(recipe);
              }} />)}
                </div>
              </div>)}
          </div>
        </CardContent>
      </Card>
    </DndProvider>;
};