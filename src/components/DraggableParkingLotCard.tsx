import { Recipe } from "@/data/recipesData";
import { Button } from "@/components/ui/button";
import { GripVertical, X } from "lucide-react";
import { useDrag } from "react-dnd";

interface DraggableParkingLotCardProps {
  recipe: Recipe;
  onRemove: () => void;
  onView: () => void;
}

export const DraggableParkingLotCard = ({
  recipe,
  onRemove,
  onView
}: DraggableParkingLotCardProps) => {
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
  
  return (
    <div 
      ref={drag} 
      className={`relative group p-3 bg-card border-2 border-primary/20 rounded-lg text-sm hover:shadow-md transition-all cursor-move ${isDragging ? "opacity-50" : ""}`}
    >
      <div className="flex items-start gap-2">
        <GripVertical className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
        <img src={recipe.image} alt={recipe.title} className="w-12 h-12 object-cover rounded flex-shrink-0" />
        <div className="flex-1 min-w-0 cursor-pointer" onClick={onView}>
          <div className="font-medium line-clamp-1 hover:text-primary transition-colors">{recipe.title}</div>
          <div className="text-xs text-muted-foreground">{recipe.cookingTime} min · {recipe.difficulty}</div>
        </div>
        <Button 
          size="sm" 
          variant="ghost" 
          className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
          onClick={onRemove}
        >
          <X className="w-3 h-3" />
        </Button>
      </div>
    </div>
  );
};
