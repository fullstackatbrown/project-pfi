# 0001: Map page uses Leaflet + OpenStreetMap, pins stored in Sanity

- **Status:** Accepted
- **Date:** 2026-12-07

## Context

The client wants a map of Providence on `/map` and wants to add points to it
themselves. Content is already edited in Sanity Studio (`partner` and `location`
documents, each with a text `address`).

## Decision

- **Points live in Sanity.** `partner` and `location` both get a `coordinates`
  field (Sanity's built-in `geopoint` type). The site never geocodes at request time.
- **Studio pin picker is our own small input** (`sanity/components/GeopointMapInput.tsx`):
  click the map or drag the pin to set it, or press "Find pin from address" to look up
  the document's `address` once with OpenStreetMap Nominatim.
- **Site map is Leaflet (`react-leaflet` 5) with OpenStreetMap standard tiles**, loaded
  client-only. Each pin's popup links to Google Maps directions.

## Options considered

| Option | Why not chosen |
| --- | --- |
| Google Maps JavaScript API (`@vis.gl/react-google-maps`) | Needs a Google Cloud billing account with a card on file and API keys to restrict and rotate, for no feature the client asked for. Still the right choice if they later want Street View or Google place search. |
| `@sanity/google-maps-input` for the Studio picker | v7 requires `sanity` ^6.27 (we're on 5.31) and a Google API key. |
| `sanity-plugin-leaflet-input` | Last published 2022 (Sanity v2 era); unmaintained. |
| Google My Maps embed | Points would be edited in Google, outside Sanity, so content lives in two places. |

## Usage rules we must keep

- **Tiles** ([OSM tile policy](https://operations.osmfoundation.org/policies/tiles/)):
  HTTPS `tile.openstreetmap.org` URL, visible "© OpenStreetMap contributors"
  attribution, no bulk download or prefetching, don't block the Referer. Fine for
  low-traffic interactive use; no SLA. If traffic grows, switch `TILE_URL` in
  `components/map/mapConfig.ts` to a hosted provider (one-line change).
- **Address lookup** ([Nominatim policy](https://operations.osmfoundation.org/policies/nominatim/)):
  only on an explicit button press, never search-as-you-type, at most 1 request/second.
- **Directions links** ([Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started)):
  `https://www.google.com/maps/dir/?api=1&destination=LAT%2CLNG`; no API key needed.

## Consequences

- No accounts, keys or billing to manage.
- Editors must place a pin for a place to show on the map; places without one
  still appear in the list below the map.
