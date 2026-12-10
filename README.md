# Property Search Map View (React + Redux Toolkit)

An anonymized, production-derived example of a property search map built as a single Create React App application. Screen code lives in `src/app/main/home/`, cross-feature infrastructure in `src/app/shared/`. Product-specific naming, branding, domains, API keys, mock data, linting and every unrelated feature were removed; the login screen is out of scope, so requests reach the API unauthenticated.

## Features

- Property search over a real API, with the map viewport pushed into the request bounds.
- Client-side marker clustering with `supercluster`, recomputed on every viewport change.
- Premium listings masked: obfuscated coordinates plus a 5 km radius overlay.
- Concat pagination in the slice, keyed on the page advance.
- Filter changes debounced 600 ms; every failure mapped to a failure action.
- Map controls driving an imperative `google.maps.Map` ref: zoom in, zoom out, recenter.
- Token refresh interceptor that replays the original request once.
- Lazy-loaded route with a one-shot reload on chunk failure.
- Real API only: no mock mode, no fixtures, no seeded data.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 18, Create React App + CRACO, TypeScript 5.7 |
| Routing | React Router 7 |
| State | Redux Toolkit, redux-observable, RxJS 7 |
| Map | google-map-react, Google Maps JavaScript API, supercluster |
| HTTP | axios, axios-observable |
| Models | class-transformer, reflect-metadata |
| Styling | SCSS |

## Code highlights

- [`src/app/main/home/shared/hooks/use-points.tsx`](src/app/main/home/shared/hooks/use-points.tsx) — custom hook that turns API results into GeoJSON features and clusters them by bounds and zoom.
- [`src/app/main/home/shared/store/`](src/app/main/home/shared/store/) — `redux-observable` epics and the home slice: viewport-driven filters, debounce, concat pagination.
- [`src/app/main/home/shared/components/map/map.tsx`](src/app/main/home/shared/components/map/map.tsx) — declarative `google-map-react` markers over an imperative `google.maps.Map` ref.
- [`src/app/main/home/shared/hooks/use-premium-ranges.ts`](src/app/main/home/shared/hooks/use-premium-ranges.ts) — imperative `google.maps.Circle` overlays, cleared before each redraw.
