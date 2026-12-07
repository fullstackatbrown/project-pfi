"use client";

import dynamic from "next/dynamic";
import type {PinnedPlace} from "./places";

// Leaflet needs `window`, so the map renders in the browser only.
const LeafletPlacesMap = dynamic(() => import("./LeafletPlacesMap"), {
  ssr: false,
  loading: () => <div className="places-map__loading">Loading map…</div>,
});

export function PlacesMap({places}: {places: PinnedPlace[]}) {
  return (
    <section className="places-map" aria-label="Map of PFI partner locations in Providence">
      <LeafletPlacesMap places={places} />
    </section>
  );
}
