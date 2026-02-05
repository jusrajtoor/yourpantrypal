import { useEffect, useRef, useState } from "react";
import { GroceryStore } from "@/types/groceryStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface StoreMapProps {
  stores: GroceryStore[];
  userLocation: { lat: number; lng: number };
  onStoreSelect?: (store: GroceryStore) => void;
  selectedStore?: GroceryStore | null;
}

export const StoreMap = ({ stores, userLocation, onStoreSelect, selectedStore }: StoreMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const [mapboxToken, setMapboxToken] = useState<string>("");
  const [showTokenInput, setShowTokenInput] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const initializeMap = async (token: string) => {
    if (!mapContainer.current || !token) return;

    setIsLoading(true);

    try {
      // Dynamically import mapbox-gl
      const mapboxgl = await import("mapbox-gl");
      await import("mapbox-gl/dist/mapbox-gl.css");

      mapboxgl.default.accessToken = token;

      // Initialize map
      map.current = new mapboxgl.default.Map({
        container: mapContainer.current,
        style: "mapbox://styles/mapbox/streets-v12",
        center: [userLocation.lng, userLocation.lat],
        zoom: 12,
      });

      // Add user location marker
      new mapboxgl.default.Marker({ color: "#3b82f6" })
        .setLngLat([userLocation.lng, userLocation.lat])
        .setPopup(
          new mapboxgl.default.Popup().setHTML("<h3>Your Location</h3>")
        )
        .addTo(map.current);

      // Add store markers
      stores.forEach((store, index) => {
        const el = document.createElement("div");
        el.className = "store-marker";
        el.style.backgroundColor = selectedStore?.id === store.id ? "#10b981" : "#ef4444";
        el.style.width = "30px";
        el.style.height = "30px";
        el.style.borderRadius = "50%";
        el.style.border = "3px solid white";
        el.style.cursor = "pointer";
        el.style.display = "flex";
        el.style.alignItems = "center";
        el.style.justifyContent = "center";
        el.style.fontWeight = "bold";
        el.style.color = "white";
        el.style.fontSize = "12px";
        el.textContent = (index + 1).toString();

        el.addEventListener("click", () => {
          if (onStoreSelect) {
            onStoreSelect(store);
          }
        });

        const popup = new mapboxgl.default.Popup({ offset: 25 }).setHTML(
          `<div class="p-2">
            <h3 class="font-semibold">${store.name}</h3>
            <p class="text-sm text-muted-foreground">${store.distance} mi away</p>
            ${store.coverageScore ? `<p class="text-sm font-medium text-primary">${store.coverageScore}% coverage</p>` : ""}
          </div>`
        );

        new mapboxgl.default.Marker(el)
          .setLngLat([store.location.lng, store.location.lat])
          .setPopup(popup)
          .addTo(map.current);
      });

      // Fit bounds to show all markers
      if (stores.length > 0) {
        const bounds = new mapboxgl.default.LngLatBounds();
        bounds.extend([userLocation.lng, userLocation.lat]);
        stores.forEach(store => {
          bounds.extend([store.location.lng, store.location.lat]);
        });
        map.current.fitBounds(bounds, { padding: 50 });
      }

      setShowTokenInput(false);
      toast.success("Map loaded successfully!");
    } catch (error) {
      console.error("Error loading map:", error);
      toast.error("Failed to load map. Please check your Mapbox token.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleTokenSubmit = () => {
    if (mapboxToken.trim()) {
      initializeMap(mapboxToken.trim());
    } else {
      toast.error("Please enter a valid Mapbox token");
    }
  };

  useEffect(() => {
    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, []);

  if (showTokenInput) {
    return (
      <div className="w-full h-full bg-muted rounded-lg flex flex-col items-center justify-center p-8 space-y-4">
        <MapPin className="w-16 h-16 text-muted-foreground" />
        <div className="text-center space-y-2 max-w-md">
          <h3 className="font-semibold">Mapbox Token Required</h3>
          <p className="text-sm text-muted-foreground">
            Enter your Mapbox public token to display the map with store locations.
            Get your token at{" "}
            <a
              href="https://mapbox.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              mapbox.com
            </a>
          </p>
        </div>
        <div className="flex gap-2 w-full max-w-md">
          <Input
            type="text"
            placeholder="pk.eyJ1Ijoi..."
            value={mapboxToken}
            onChange={(e) => setMapboxToken(e.target.value)}
            disabled={isLoading}
          />
          <Button onClick={handleTokenSubmit} disabled={isLoading || !mapboxToken.trim()}>
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Load Map"}
          </Button>
        </div>
      </div>
    );
  }

  return <div ref={mapContainer} className="w-full h-full rounded-lg" />;
};
