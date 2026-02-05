import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { latitude, longitude, radius, type, openNow } = await req.json();

    if (!latitude || !longitude) {
      throw new Error("Latitude and longitude are required");
    }

    // Get Google Places API key from environment
    const apiKey = Deno.env.get("GOOGLE_PLACES_API_KEY");
    
    if (!apiKey) {
      throw new Error("Google Places API key not configured");
    }

    // Build the Google Places API request
    const searchRadius = radius || 8047; // Default 5 miles in meters
    const placeTypes = type || "supermarket|grocery_or_supermarket|grocery_store";
    
    let url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${latitude},${longitude}&radius=${searchRadius}&type=${placeTypes}&key=${apiKey}`;
    
    if (openNow) {
      url += "&opennow=true";
    }

    console.log("Searching for stores near:", latitude, longitude);

    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      console.error("Google Places API error:", data.status, data.error_message);
      throw new Error(data.error_message || `Places API error: ${data.status}`);
    }

    // Transform results to our format
    const stores = (data.results || []).map((place: any) => {
      // Calculate distance (approximate)
      const lat1 = latitude;
      const lon1 = longitude;
      const lat2 = place.geometry.location.lat;
      const lon2 = place.geometry.location.lng;
      
      const R = 3959; // Earth's radius in miles
      const dLat = (lat2 - lat1) * Math.PI / 180;
      const dLon = (lon2 - lon1) * Math.PI / 180;
      const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const distance = R * c;

      return {
        id: place.place_id,
        placeId: place.place_id,
        name: place.name,
        address: place.vicinity || place.formatted_address || "",
        distance: parseFloat(distance.toFixed(2)),
        location: {
          lat: place.geometry.location.lat,
          lng: place.geometry.location.lng,
        },
        rating: place.rating,
        isOpenNow: place.opening_hours?.open_now,
        types: place.types || [],
      };
    });

    // Filter out non-grocery places
    const groceryKeywords = ["supermarket", "grocery", "market", "food"];
    const filteredStores = stores.filter((store: any) => {
      const hasGroceryType = store.types.some((type: string) => 
        groceryKeywords.some(keyword => type.toLowerCase().includes(keyword))
      );
      const hasGroceryName = groceryKeywords.some(keyword => 
        store.name.toLowerCase().includes(keyword)
      );
      
      // Exclude general shopping malls and clothing stores
      const excludeTypes = ["shopping_mall", "clothing_store", "department_store"];
      const hasExcludedType = store.types.some((type: string) => 
        excludeTypes.includes(type.toLowerCase())
      );
      
      return (hasGroceryType || hasGroceryName) && !hasExcludedType;
    });

    console.log(`Found ${filteredStores.length} grocery stores`);

    return new Response(
      JSON.stringify({ stores: filteredStores }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in search-nearby-stores:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
