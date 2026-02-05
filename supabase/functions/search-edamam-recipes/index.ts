import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const {
      q,
      diet,
      health,
      cuisineType,
      mealType,
      dishType,
      calories,
      time,
      excluded,
      imageSize = "REGULAR",
      random = false,
    } = await req.json();

    const EDAMAM_APP_ID = Deno.env.get("EDAMAM_APP_ID")?.trim();
    const EDAMAM_APP_KEY = Deno.env.get("EDAMAM_APP_KEY")?.trim();

    if (!EDAMAM_APP_ID || !EDAMAM_APP_KEY) {
      console.error("Missing Edamam credentials");
      return new Response(
        JSON.stringify({ error: "Edamam API credentials not configured" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Build query parameters
    const params = new URLSearchParams({
      type: "public",
      app_id: EDAMAM_APP_ID,
      app_key: EDAMAM_APP_KEY,
      q: q || "chicken",
      imageSize,
      from: "0",
      to: "50",
    });

    // Add optional filters
    if (diet && Array.isArray(diet)) {
      diet.forEach((d) => params.append("diet", d));
    }
    if (health && Array.isArray(health)) {
      health.forEach((h) => params.append("health", h));
    }
    if (cuisineType && Array.isArray(cuisineType)) {
      cuisineType.forEach((c) => params.append("cuisineType", c));
    }
    if (mealType && Array.isArray(mealType)) {
      mealType.forEach((m) => params.append("mealType", m));
    }
    if (dishType && Array.isArray(dishType)) {
      dishType.forEach((d) => params.append("dishType", d));
    }
    if (calories) {
      params.append("calories", calories);
    }
    if (time) {
      params.append("time", time);
    }
    if (excluded && Array.isArray(excluded)) {
      excluded.forEach((e) => params.append("excluded", e));
    }
    if (random) {
      params.append("random", "true");
    }

    const url = `https://api.edamam.com/api/recipes/v2?${params.toString()}`;
    console.log("Calling Edamam API:", url.replace(EDAMAM_APP_KEY, "***"));

    const response = await fetch(url, {
      headers: {
        "Accept": "application/json",
        "Edamam-Account-User": "lovable-user",
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Edamam API error:", response.status, errorText);
      return new Response(
        JSON.stringify({
          error: `Edamam API error: ${response.status}`,
          details: errorText,
        }),
        {
          status: response.status,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const data = await response.json();
    console.log(`Edamam API returned ${data.hits?.length || 0} recipes`);

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in search-edamam-recipes function:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
