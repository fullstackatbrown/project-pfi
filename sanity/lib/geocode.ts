// Address lookup for the Studio pin picker, using OpenStreetMap's Nominatim.
// Policy (https://operations.osmfoundation.org/policies/nominatim/): one lookup per
// button press only (no search-as-you-type), at most 1 request per second.
export type GeocodeResult = {lat: number; lng: number; label: string};

// Rough box around Providence, used to prefer local matches (not a hard limit).
const PROVIDENCE_VIEWBOX = "-71.55,41.90,-71.30,41.75";

export async function geocodeAddress(
  address: string,
  fetchImpl: typeof fetch = fetch,
): Promise<GeocodeResult | null> {
  const query = address.trim();
  if (!query) return null;

  const params = new URLSearchParams({
    q: query,
    format: "jsonv2",
    limit: "1",
    countrycodes: "us",
    viewbox: PROVIDENCE_VIEWBOX,
  });
  const response = await fetchImpl(`https://nominatim.openstreetmap.org/search?${params}`, {
    headers: {Accept: "application/json"},
  });
  if (!response.ok) throw new Error(`Address lookup failed (${response.status})`);

  const results = (await response.json()) as Array<{lat: string; lon: string; display_name: string}>;
  const first = results[0];
  if (!first) return null;
  return {lat: Number(first.lat), lng: Number(first.lon), label: first.display_name};
}
