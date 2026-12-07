"use client";

import "leaflet/dist/leaflet.css";
import {useEffect} from "react";
import {MapContainer, Marker, TileLayer, useMap, useMapEvents} from "react-leaflet";
import {
  CITY_ZOOM,
  type LatLng,
  PIN_ZOOM,
  PROVIDENCE_CENTER,
  TILE_ATTRIBUTION,
  TILE_URL,
  pinIcon,
} from "../../components/map/mapConfig";

type Props = {
  value?: LatLng;
  /** Changes when the map should jump to `value` (e.g. after an address lookup). */
  focusKey: number;
  onPick: (point: LatLng) => void;
};

function ClickToPlace({onPick}: {onPick: Props["onPick"]}) {
  useMapEvents({click: (event) => onPick(event.latlng)});
  return null;
}

function FocusOnValue({value, focusKey}: {value?: LatLng; focusKey: number}) {
  const map = useMap();
  useEffect(() => {
    if (value && focusKey > 0) map.setView(value, PIN_ZOOM);
    // Only refocus when asked to, not on every click or drag.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusKey, map]);
  return null;
}

export default function GeopointMapPicker({value, focusKey, onPick}: Props) {
  return (
    <MapContainer
      center={value ?? PROVIDENCE_CENTER}
      zoom={value ? PIN_ZOOM : CITY_ZOOM}
      style={{height: 320, width: "100%", borderRadius: 4}}
    >
      <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />
      <ClickToPlace onPick={onPick} />
      <FocusOnValue value={value} focusKey={focusKey} />
      {value && (
        <Marker
          position={value}
          icon={pinIcon}
          draggable
          eventHandlers={{dragend: (event) => onPick(event.target.getLatLng())}}
        />
      )}
    </MapContainer>
  );
}
