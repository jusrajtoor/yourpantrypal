import { GroceryStore } from "@/types/groceryStore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Navigation, Star, Clock, MapPin } from "lucide-react";

interface StoreCardProps {
  store: GroceryStore;
  onGetDetails?: (placeId: string) => void;
  detailsLoading?: boolean;
  storeDetails?: any;
}

export const StoreCard = ({ store, onGetDetails, detailsLoading, storeDetails }: StoreCardProps) => {
  const handleCall = () => {
    const phone = storeDetails?.phoneNumber || store.phoneNumber;
    if (phone) {
      window.open(`tel:${phone}`, "_self");
    }
  };

  const handleDirections = () => {
    // Try Google Maps first, fallback to Apple Maps
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const url = isIOS
      ? `maps://maps.apple.com/?daddr=${store.location.lat},${store.location.lng}`
      : `https://www.google.com/maps/dir/?api=1&destination=${store.location.lat},${store.location.lng}`;
    
    window.open(url, "_blank");
  };

  const coverageScore = store.coverageScore || 0;
  const coveredDepartments = store.coveredDepartments || [];

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-4 space-y-3">
        {/* Header */}
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1">
            <h3 className="font-semibold text-lg line-clamp-1">{store.name}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
              <MapPin className="w-4 h-4" />
              <span>{store.distance} mi</span>
              {store.rating && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{store.rating.toFixed(1)}</span>
                  </div>
                </>
              )}
            </div>
          </div>
          
          {/* Coverage Badge */}
          {coverageScore > 0 && (
            <Badge 
              variant={coverageScore >= 80 ? "default" : coverageScore >= 50 ? "secondary" : "outline"}
              className="shrink-0"
            >
              {coverageScore}% match
            </Badge>
          )}
        </div>

        {/* Address */}
        <p className="text-sm text-muted-foreground line-clamp-2">{store.address}</p>

        {/* Open Status */}
        {store.isOpenNow !== undefined && (
          <div className="flex items-center gap-2 text-sm">
            <Clock className={`w-4 h-4 ${store.isOpenNow ? "text-green-600" : "text-red-600"}`} />
            <span className={store.isOpenNow ? "text-green-600" : "text-red-600"}>
              {store.isOpenNow ? "Open now" : "Closed"}
            </span>
          </div>
        )}

        {/* Department Coverage */}
        {coveredDepartments.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {coveredDepartments.slice(0, 4).map(dept => (
              <Badge key={dept} variant="outline" className="text-xs capitalize">
                {dept}
              </Badge>
            ))}
            {coveredDepartments.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{coveredDepartments.length - 4} more
              </Badge>
            )}
          </div>
        )}

        {/* Opening Hours (if loaded) */}
        {storeDetails?.openingHours?.weekday_text && (
          <div className="text-xs text-muted-foreground space-y-1 max-h-24 overflow-y-auto">
            {storeDetails.openingHours.weekday_text.slice(0, 3).map((hours: string, i: number) => (
              <div key={i}>{hours}</div>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleDirections}
            className="flex-1"
          >
            <Navigation className="w-4 h-4 mr-1" />
            Directions
          </Button>
          
          {(store.phoneNumber || storeDetails?.phoneNumber) && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleCall}
              className="flex-1"
            >
              <Phone className="w-4 h-4 mr-1" />
              Call
            </Button>
          )}
          
          {!storeDetails && onGetDetails && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onGetDetails(store.placeId)}
              disabled={detailsLoading}
            >
              Details
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
