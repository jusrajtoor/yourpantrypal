import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import restrictionIcon from "@/assets/restriction-icon.png";

interface RestrictionsSectionProps {
  dietaryRestrictions: string[];
  onToggleDietary: (restriction: string) => void;
  allergies: string[];
  onToggleAllergy: (allergy: string) => void;
}

const DIETARY_OPTIONS = ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Keto", "Paleo"];
const ALLERGY_OPTIONS = ["Peanuts", "Tree Nuts", "Dairy", "Eggs", "Soy", "Wheat/Gluten", "Fish", "Shellfish", "Sesame"];

export const RestrictionsSection = ({
  dietaryRestrictions,
  onToggleDietary,
  allergies,
  onToggleAllergy
}: RestrictionsSectionProps) => {
  return (
    <Card>
      <CardContent className="p-6 md:p-8">
        <div className="flex items-center gap-2 mb-6">
          <img src={restrictionIcon} alt="Restrictions" className="w-7 h-7" />
          <h3 className="text-xl font-jakarta font-semibold text-card-foreground">Restrictions</h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <div className="space-y-3">
            <label className="text-sm font-medium block">Dietary Restrictions</label>
            <div className="flex flex-wrap gap-2">
              {DIETARY_OPTIONS.map(option => (
                <Badge
                  key={option}
                  variant={dietaryRestrictions.includes(option) ? "default" : "outline"}
                  className="cursor-pointer capitalize transition-all hover:scale-105"
                  onClick={() => onToggleDietary(option)}
                >
                  {option}
                </Badge>
              ))}
            </div>
          </div>
          
          <div className="space-y-3">
            <label className="text-sm font-medium block">
              Allergies & Intolerances
              {allergies.length > 0 && (
                <span className="ml-2 text-xs text-destructive font-medium">
                  (Excluding {allergies.length})
                </span>
              )}
            </label>
            <div className="flex flex-wrap gap-2">
              {ALLERGY_OPTIONS.map(allergy => (
                <Badge
                  key={allergy}
                  variant={allergies.includes(allergy) ? "destructive" : "outline"}
                  className="cursor-pointer transition-all hover:scale-105"
                  onClick={() => onToggleAllergy(allergy)}
                >
                  {allergy}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
