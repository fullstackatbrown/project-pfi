import {client} from "../../../sanity/lib/client";
import {mapPlacesQuery} from "../../../sanity/queries";
import type {MapPlace} from "../../../sanity/types";
import {PlacesMap} from "./_components/PlacesMap";
import {hasPin} from "./_components/places";

export const revalidate = 60;

export default async function MapPage() {
  const places = await client.fetch<MapPlace[]>(mapPlacesQuery);
  const pinned = places.filter(hasPin);

  return (
    <main className="page-content">
      <h1>Map</h1>
      <PlacesMap places={pinned} />
      {places.length > 0 ? (
        <div className="location-list">
          {places.map((place) => (
            <article className="location-card" key={place._id}>
              <h2>{place.name}</h2>
              {place.address && <p className="location-card__address">{place.address}</p>}
              {place.description && <p>{place.description}</p>}
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-state">No partner locations have been published yet.</p>
      )}
    </main>
  );
}
