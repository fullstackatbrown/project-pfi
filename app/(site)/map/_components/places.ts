import type {Coordinates, MapPlace} from "../../../../sanity/types";

/** A place that has a map pin. */
export type PinnedPlace = MapPlace & {coordinates: Coordinates};

export function hasPin(place: MapPlace): place is PinnedPlace {
  return typeof place.coordinates?.lat === "number" && typeof place.coordinates?.lng === "number";
}
