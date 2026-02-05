import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Filter } from "lucide-react";

interface StoreFiltersProps {
  radius: number;
  onRadiusChange: (value: number) => void;
  openNow: boolean;
  onOpenNowChange: (value: boolean) => void;
  selectedTypes: string[];
  onTypeToggle: (type: string) => void;
}

const STORE_TYPES = [
  { value: "supermarket", label: "Supermarket" },
  { value: "organic_store", label: "Organic Store" },
  { value: "ethnic_market", label: "Ethnic Market" },
  { value: "farmers_market", label: "Farmers Market" },
  { value: "warehouse_club", label: "Warehouse Club" },
];

export const StoreFilters = ({
  radius,
  onRadiusChange,
  openNow,
  onOpenNowChange,
  selectedTypes,
  onTypeToggle,
}: StoreFiltersProps) => {
  return (
    <Card>
      <CardContent className="p-4 space-y-6">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary" />
          <h3 className="font-semibold">Filters</h3>
        </div>

        {/* Distance Slider */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <Label>Search Radius</Label>
            <span className="text-sm text-muted-foreground">{radius} mi</span>
          </div>
          <Slider
            value={[radius]}
            onValueChange={(values) => onRadiusChange(values[0])}
            min={1}
            max={15}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>1 mi</span>
            <span>15 mi</span>
          </div>
        </div>

        {/* Open Now Toggle */}
        <div className="flex items-center justify-between">
          <Label htmlFor="open-now" className="cursor-pointer">
            Open Now Only
          </Label>
          <Switch
            id="open-now"
            checked={openNow}
            onCheckedChange={onOpenNowChange}
          />
        </div>

        {/* Store Type Filters */}
        <div className="space-y-3">
          <Label>Store Types</Label>
          <div className="flex flex-wrap gap-2">
            {STORE_TYPES.map(type => (
              <Badge
                key={type.value}
                variant={selectedTypes.includes(type.value) ? "default" : "outline"}
                className="cursor-pointer select-none"
                onClick={() => onTypeToggle(type.value)}
              >
                {type.label}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
