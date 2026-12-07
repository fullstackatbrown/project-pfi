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

// OpenStreetMap standard tiles. Policy: https://operations.osmfoundation.org/policies/tiles/
// Attribution must stay visible on the map.
export const TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
export const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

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

/** Google Maps directions link (Maps URLs: no API key needed). */
export function directionsUrl({lat, lng}: LatLng): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat}%2C${lng}`;
}
