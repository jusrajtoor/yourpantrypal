import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { ShoppingCart, Plus, Trash2 } from "lucide-react";
interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  checked: boolean;
}
interface ShoppingListProps {
  items: ShoppingItem[];
  onAddItem: (name: string, category: string) => void;
  onToggleItem: (id: string) => void;
  onRemoveChecked: () => void;
  onRemoveItem: (id: string) => void;
}
const CATEGORIES = ["Produce", "Dairy", "Meat", "Pantry", "Frozen", "Other"];
export const ShoppingList = ({
  items,
  onAddItem,
  onToggleItem,
  onRemoveChecked,
  onRemoveItem
}: ShoppingListProps) => {
  const [newItem, setNewItem] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Other");
  const handleAdd = () => {
    if (newItem.trim()) {
      onAddItem(newItem.trim(), selectedCategory);
      setNewItem("");
    }
  };
  const groupedItems = CATEGORIES.map(category => ({
    category,
    items: items.filter(item => item.category === category)
  })).filter(group => group.items.length > 0);
  return <Card>
      <CardHeader>
        <div className="items-center justify-between flex flex-row">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-primary" />
            <CardTitle>Shopping List</CardTitle>
          </div>
          <Button variant="destructive" size="sm" onClick={onRemoveChecked} disabled={!items.some(item => item.checked)} className="font-semibold shadow-none">
            <Trash2 className="w-4 h-4 md:mr-2" />
            <span className="hidden md:inline">Clear Checked</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="gap-2 flex flex-col md:flex-row">
            <Input placeholder="Add item..." value={newItem} onChange={e => setNewItem(e.target.value)} onKeyPress={e => e.key === "Enter" && handleAdd()} className="border-2 border-primary/30 bg-card focus-visible:ring-accent" />
            <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)} className="px-3 py-2 border-2 border-primary/30 rounded-md bg-card font-semibold focus:outline-none focus:ring-2 focus:ring-accent">
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <Button onClick={handleAdd} className="shadow-md">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {groupedItems.length === 0 ? <div className="text-center py-8 text-card-body">
              Your shopping list is empty. Add items from your meal plan or manually.
            </div> : <div className="space-y-6">
              {groupedItems.map(group => <div key={group.category}>
                  <h4 className="font-bold text-sm text-muted-foreground uppercase mb-2">
                    {group.category}
                  </h4>
                  <div className="space-y-2">
                    {group.items.map(item => <div key={item.id} className="flex items-center gap-3 p-2 rounded hover:bg-muted transition-colors group/item cursor-pointer" onClick={() => onToggleItem(item.id)}>
                        <Checkbox checked={item.checked} onCheckedChange={() => onToggleItem(item.id)} />
                        <span className={`flex-1 ${item.checked ? "line-through text-muted-foreground" : ""}`}>
                          {item.name}
                        </span>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover/item:opacity-100 transition-opacity" onClick={e => {
                  e.stopPropagation();
                  onRemoveItem(item.id);
                }}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>)}
                  </div>
                </div>)}
            </div>}
        </div>
      </CardContent>
    </Card>;
};