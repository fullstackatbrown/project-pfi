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
        <>
          <h2 className="page-content__subheading location-list__heading">Our Partners</h2>
          <div className="location-list">
            {places.map((place) => (
              <article className="location-card" id={`place-${place._id}`} key={place._id}>
                <h3>{place.name}</h3>
                {place.address && <p className="location-card__address">{place.address}</p>}
                {place.description && <p>{place.description}</p>}
              </article>
            ))}
          </div>
        </>
      ) : (
        <p className="empty-state">No partner locations have been published yet.</p>
      )}
    </main>
  );
}
