import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { StoreCard } from "@/components/StoreCard";
import { StoreFilters } from "@/components/StoreFilters";
import { StoreMap } from "@/components/StoreMap";
import { useGeolocation } from "@/hooks/useGeolocation";
import { GroceryStore } from "@/types/groceryStore";
import { sortStoresByCoverage } from "@/utils/coverageCalculator";
import { supabase } from "@/integrations/supabase/client";
import {
  MapPin,
  Loader2,
  AlertCircle,
  Map,
  List,
  Share2,
  Bookmark,
  Navigation as NavigationIcon,
} from "lucide-react";
import { toast } from "sonner";

interface GroceryStoreFinderProps {
  isOpen: boolean;
  onClose: () => void;
  missingItems: string[];
}

export const GroceryStoreFinder = ({
  isOpen,
  onClose,
  missingItems,
}: GroceryStoreFinderProps) => {
  const { latitude, longitude, error: geoError, loading: geoLoading, requestLocation } = useGeolocation(false);
  
  const [stores, setStores] = useState<GroceryStore[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [address, setAddress] = useState("");
  const [radius, setRadius] = useState(5);
  const [openNow, setOpenNow] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedStore, setSelectedStore] = useState<GroceryStore | null>(null);
  const [storeDetails, setStoreDetails] = useState<Record<string, any>>({});
  const [detailsLoading, setDetailsLoading] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const searchStores = async (lat: number, lng: number) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const radiusMeters = radius * 1609.34; // Convert miles to meters
      
      const { data, error: searchError } = await supabase.functions.invoke(
        "search-nearby-stores",
        {
          body: {
            latitude: lat,
            longitude: lng,
            radius: radiusMeters,
            type: selectedTypes.length > 0 ? selectedTypes.join("|") : undefined,
            openNow: openNow || undefined,
          },
        }
      );

      if (searchError) {
        throw searchError;
      }

      if (data.error) {
        throw new Error(data.error);
      }

      // Sort stores by coverage
      const sortedStores = sortStoresByCoverage(data.stores || [], missingItems);
      setStores(sortedStores);

      if (sortedStores.length === 0) {
        // No stores found, try widening radius
        if (radius < 15) {
          toast.info(`No stores found within ${radius} miles. Try increasing the search radius.`);
        } else {
          toast.info("No stores found. Try entering a different location.");
        }
      } else {
        toast.success(`Found ${sortedStores.length} grocery stores nearby`);
      }
    } catch (err: any) {
      console.error("Error searching stores:", err);
      setError(err.message || "Failed to search for stores");
      toast.error("Failed to search for stores. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGeocodeAddress = async () => {
    if (!address.trim()) {
      toast.error("Please enter an address or ZIP code");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data, error: geocodeError } = await supabase.functions.invoke(
        "geocode-address",
        {
          body: { address: address.trim() },
        }
      );

      if (geocodeError) {
        throw geocodeError;
      }

      if (data.error) {
        throw new Error(data.error);
      }

      toast.success(`Location found: ${data.formattedAddress}`);
      await searchStores(data.latitude, data.longitude);
    } catch (err: any) {
      console.error("Error geocoding address:", err);
      setError(err.message || "Failed to find location");
      toast.error("Failed to find location. Please try a different address.");
    } finally {
      setLoading(false);
    }
  };

  const handleGetStoreDetails = async (placeId: string) => {
    if (storeDetails[placeId]) return;

    setDetailsLoading(placeId);

    try {
      const { data, error: detailsError } = await supabase.functions.invoke(
        "get-store-details",
        {
          body: { placeId },
        }
      );

      if (detailsError) {
        throw detailsError;
      }

      setStoreDetails(prev => ({ ...prev, [placeId]: data }));
    } catch (err: any) {
      console.error("Error fetching store details:", err);
      toast.error("Failed to load store details");
    } finally {
      setDetailsLoading(null);
    }
  };

  const handleBuildRoute = () => {
    if (stores.length === 0) return;

    const topStores = stores.slice(0, 3);
    const waypoints = topStores.map(s => `${s.location.lat},${s.location.lng}`).join("/");
    
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const url = isIOS
      ? `maps://maps.apple.com/?daddr=${waypoints}`
      : `https://www.google.com/maps/dir/?api=1&waypoints=${waypoints}`;
    
    window.open(url, "_blank");
    toast.success("Opening route with top 3 stores");
  };

  const handleShare = async () => {
    const shareText = `Found ${stores.length} grocery stores:\n\n${stores
      .slice(0, 5)
      .map((s, i) => `${i + 1}. ${s.name} (${s.distance} mi, ${s.coverageScore}% match)`)
      .join("\n")}`;

    if (navigator.share) {
      try {
        await navigator.share({ text: shareText, title: "Nearby Grocery Stores" });
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      navigator.clipboard.writeText(shareText);
      toast.success("Store list copied to clipboard");
    }
  };

  useEffect(() => {
    if (isOpen && !hasSearched) {
      requestLocation();
    }
  }, [isOpen]);

  useEffect(() => {
    if (latitude && longitude && !hasSearched) {
      searchStores(latitude, longitude);
    }
  }, [latitude, longitude]);

  const uncheckedItems = missingItems.filter(item => item);
  const hasLocation = latitude !== null && longitude !== null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[90vh] flex flex-col p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b">
          <DialogTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Find Nearby Grocery Stores
          </DialogTitle>
          <p className="text-sm text-muted-foreground mt-1">
            {uncheckedItems.length} items to shop for • Location used for this search only
          </p>
        </DialogHeader>

        <div className="flex-1 overflow-hidden px-6">
          {/* Location Input Section */}
          {!hasLocation && (
            <div className="space-y-4 py-4">
              {geoLoading && (
                <Alert>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <AlertDescription>Getting your location...</AlertDescription>
                </Alert>
              )}

              {geoError && (
                <Alert variant="destructive">
                  <AlertCircle className="w-4 h-4" />
                  <AlertDescription>{geoError}</AlertDescription>
                </Alert>
              )}

              <div className="flex gap-2">
                <Input
                  placeholder="Enter address or ZIP code"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleGeocodeAddress()}
                  disabled={loading}
                />
                <Button onClick={handleGeocodeAddress} disabled={loading || !address.trim()}>
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Search"}
                </Button>
              </div>

              <div className="text-center">
                <Button variant="outline" onClick={requestLocation} disabled={geoLoading}>
                  <MapPin className="w-4 h-4 mr-2" />
                  Use My Location
                </Button>
              </div>
            </div>
          )}

          {/* Results Section */}
          {hasLocation && (
            <div className="flex flex-col h-full py-4">
              {/* Filters and Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <div className="flex-1">
                  <StoreFilters
                    radius={radius}
                    onRadiusChange={(val) => {
                      setRadius(val);
                      if (hasSearched) searchStores(latitude!, longitude!);
                    }}
                    openNow={openNow}
                    onOpenNowChange={(val) => {
                      setOpenNow(val);
                      if (hasSearched) searchStores(latitude!, longitude!);
                    }}
                    selectedTypes={selectedTypes}
                    onTypeToggle={(type) => {
                      setSelectedTypes(prev =>
                        prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
                      );
                    }}
                  />
                </div>

                {stores.length > 0 && (
                  <div className="flex sm:flex-col gap-2">
                    <Button variant="outline" size="sm" onClick={handleBuildRoute}>
                      <NavigationIcon className="w-4 h-4 mr-2" />
                      Route
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleShare}>
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                )}
              </div>

              {/* Loading State */}
              {loading && (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
                    <p className="text-muted-foreground">Searching for stores...</p>
                  </div>
                </div>
              )}

              {/* Error State */}
              {error && !loading && (
                <Alert variant="destructive">
                  <AlertCircle className="w-4 h-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Results */}
              {!loading && !error && stores.length > 0 && (
                <Tabs defaultValue="list" className="flex-1 flex flex-col">
                  <TabsList className="grid w-full max-w-md grid-cols-2">
                    <TabsTrigger value="list" className="gap-2">
                      <List className="w-4 h-4" />
                      List
                    </TabsTrigger>
                    <TabsTrigger value="map" className="gap-2">
                      <Map className="w-4 h-4" />
                      Map
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="list" className="flex-1 mt-4">
                    <ScrollArea className="h-[calc(90vh-400px)]">
                      <div className="space-y-4 pr-4">
                        {stores.map((store) => (
                          <StoreCard
                            key={store.id}
                            store={store}
                            onGetDetails={handleGetStoreDetails}
                            detailsLoading={detailsLoading === store.placeId}
                            storeDetails={storeDetails[store.placeId]}
                          />
                        ))}
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="map" className="flex-1 mt-4">
                    <div className="h-[calc(90vh-400px)]">
                      <StoreMap
                        stores={stores}
                        userLocation={{ lat: latitude!, lng: longitude! }}
                        onStoreSelect={setSelectedStore}
                        selectedStore={selectedStore}
                      />
                    </div>
                  </TabsContent>
                </Tabs>
              )}

              {/* Empty State */}
              {!loading && !error && hasSearched && stores.length === 0 && (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center space-y-4 max-w-md">
                    <MapPin className="w-16 h-16 text-muted-foreground mx-auto" />
                    <h3 className="text-lg font-semibold">No Stores Found</h3>
                    <p className="text-sm text-muted-foreground">
                      Try increasing the search radius or entering a different location.
                    </p>
                    <Button onClick={() => searchStores(latitude!, longitude!)}>
                      Try Again
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
