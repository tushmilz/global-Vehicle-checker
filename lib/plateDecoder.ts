// lib/plateDecoder.ts

export interface PlateDecodeResult {
  vin: string;
  make: string;
  model: string;
  year: number;
  engine: string;
  body: string;
}

/**
 * Orchestrates cross-continental plate mapping by routing queries
 * to either CarAPI (US/CA) or AutoRef (EU).
 */
export async function decodeLicensePlate(
  plate: string,
  region: string, // "NA" or "EU"
  stateOrCountry: string // e.g., "CA", "TX", "DE", "FR"
): Promise<PlateDecodeResult | null> {
  const cleanPlate = plate.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  const targetRegion = region.toUpperCase();
  const geoSelector = stateOrCountry.toUpperCase();

  if (!cleanPlate) return null;

  try {
    // -------------------------------------------------------------
    // NORTH AMERICA OPERATIONS: CarAPI (United States / Canada)
    // -------------------------------------------------------------
    if (targetRegion === "NA") {
      const response = await fetch("https://carapi.app/api/plate-lookup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.CARAPI_API_KEY}`,
        },
        body: JSON.stringify({
          plate: cleanPlate,
          state: geoSelector, // Expects standard 2-letter codes (e.g., TX, ON)
        }),
        next: { revalidate: 86400 }, // Cache response for 24 hours
      });

      if (!response.ok) throw new Error(`CarAPI responded with status: ${response.status}`);
      const data = await response.json();

      if (!data || !data.vin) return null;

      return {
        vin: data.vin,
        make: data.make || "Unknown Make",
        model: data.model || "Unknown Model",
        year: parseInt(data.year) || 2022,
        engine: data.engine_description || "Standard NA Specs",
        body: data.body_type || "Passenger Vehicle",
      };
    }

    // -------------------------------------------------------------
    // EUROPEAN OPERATIONS: AutoRef (EU Nations)
    // -------------------------------------------------------------
    if (targetRegion === "EU") {
      // AutoRef endpoint typically targets plates via country code segments
      const response = await fetch(
        `https://api.autoref.eu/v1/plate/${geoSelector}/${cleanPlate}`,
        {
          method: "GET",
          headers: {
            "X-API-KEY": process.env.AUTOREF_API_KEY || "",
            "Accept": "application/json",
          },
          next: { revalidate: 86400 },
        }
      );

      if (!response.ok) throw new Error(`AutoRef responded with status: ${response.status}`);
      const data = await response.json();

      if (!data || !data.vin) return null;

      return {
        vin: data.vin,
        make: data.brand || data.make || "Unknown Make",
        model: data.model || "Unknown Model",
        year: parseInt(data.year) || 2022,
        engine: data.engine?.capacity ? `${data.engine.capacity}L ${data.engine.fuel || ""}` : "Standard EU Specs",
        body: data.body_style || "Chassis Model",
      };
    }

    return null;
  } catch (error) {
    console.error("Plate Lookup Engine Exception Raised:", error);
    return null;
  }
}
