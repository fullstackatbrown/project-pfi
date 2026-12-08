// Shared Leaflet settings for the site map and the Studio pin picker.
// Imports Leaflet, which touches `window` on load: only import this from
// client-only modules (loaded with next/dynamic `ssr: false` or React.lazy).
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

export type LatLng = {lat: number; lng: number};

// Downtown Providence, RI
export const PROVIDENCE_CENTER: LatLng = {lat: 41.824, lng: -71.4128};
export const CITY_ZOOM = 13;
export const PIN_ZOOM = 16;

// tile.openstreetmap.org is volunteer-run and explicitly asks apps embedded in
// other products not to hotlink it directly (it's for OSM's own site / casual use
// only) — ours got rate-limited and blocked for exactly that. CARTO's cleaner
// Voyager basemap requires a free API key (instant, no approval queue, no card):
// https://carto.com/basemaps/apikey/ — set NEXT_PUBLIC_CARTO_API_KEY in .env.local
// once you have one. Without a key we fall back to stock OSM tiles so the map still
// renders, but that fallback can get blocked again under real traffic.
const CARTO_API_KEY = process.env.NEXT_PUBLIC_CARTO_API_KEY;

// Lets the map component apply its OSM-only simplifying CSS filter only when
// we're actually falling back to stock OSM tiles.
export const USING_FALLBACK_OSM_TILES = !CARTO_API_KEY;

export const TILE_URL = CARTO_API_KEY
  ? `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${CARTO_API_KEY}`
  : "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

export const TILE_ATTRIBUTION = CARTO_API_KEY
  ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors ' +
    '&copy; <a href="https://carto.com/attributions">CARTO</a>'
  : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

// Image imports are StaticImageData ({src}) in Next, but a plain URL string in some
// bundlers; accept both.
const url = (image: string | {src: string}) => (typeof image === "string" ? image : image.src);

// Leaflet's default icon paths break under bundlers, so point it at the bundled images.
export const pinIcon = L.icon({
  iconUrl: url(markerIcon),
  iconRetinaUrl: url(markerIcon2x),
  shadowUrl: url(markerShadow),
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});
