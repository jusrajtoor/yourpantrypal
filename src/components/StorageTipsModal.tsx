import { IngredientInfo } from "@/data/ingredientsData";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Package, Clock, Snowflake } from "lucide-react";

interface StorageTipsModalProps {
  ingredient: IngredientInfo | null;
  isOpen: boolean;
  onClose: () => void;
}

export const StorageTipsModal = ({ ingredient, isOpen, onClose }: StorageTipsModalProps) => {
  if (!ingredient) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl capitalize">{ingredient.name}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Badge variant="secondary">{ingredient.category}</Badge>
          </div>
          
          <div className="space-y-3">
            <div className="flex gap-3">
              <Package className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Storage Method</h4>
                <p className="text-sm text-muted-foreground">
                  {ingredient.storageTips.method}
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Shelf Life</h4>
                <p className="text-sm text-muted-foreground">
                  {ingredient.storageTips.shelfLife}
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Snowflake className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Freezing Tips</h4>
                <p className="text-sm text-muted-foreground">
                  {ingredient.storageTips.freezing}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
