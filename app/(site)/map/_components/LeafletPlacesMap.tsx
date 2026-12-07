"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import {useEffect} from "react";
import {MapContainer, Marker, Popup, TileLayer, useMap} from "react-leaflet";
import {
  CITY_ZOOM,
  PIN_ZOOM,
  PROVIDENCE_CENTER,
  TILE_ATTRIBUTION,
  TILE_URL,
  directionsUrl,
  pinIcon,
} from "../../../../components/map/mapConfig";
import type {PinnedPlace} from "./places";

function FitToPins({places}: {places: PinnedPlace[]}) {
  const map = useMap();
  useEffect(() => {
    if (places.length === 1) {
      map.setView(places[0].coordinates, PIN_ZOOM - 1);
    } else if (places.length > 1) {
      const bounds = L.latLngBounds(places.map((p) => [p.coordinates.lat, p.coordinates.lng]));
      map.fitBounds(bounds, {padding: [40, 40], maxZoom: PIN_ZOOM - 1});
    }
  }, [map, places]);
  return null;
}

export default function LeafletPlacesMap({places}: {places: PinnedPlace[]}) {
  return (
    <MapContainer
      center={PROVIDENCE_CENTER}
      zoom={CITY_ZOOM}
      // Don't hijack page scrolling; zoom with the +/- buttons or pinch.
      scrollWheelZoom={false}
      className="places-map__leaflet"
    >
      <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />
      <FitToPins places={places} />
      {places.map((place) => (
        <Marker key={place._id} position={place.coordinates} icon={pinIcon} title={place.name} alt={place.name}>
          <Popup>
            <strong className="places-map__name">{place.name}</strong>
            {place.address && <span className="places-map__address">{place.address}</span>}
            <a href={directionsUrl(place.coordinates)} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
