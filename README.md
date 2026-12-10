# Property Search — map view

A minimal, self-contained slice of a property search product: a Google map that loads
properties from the API, clusters them by viewport, and marks premium listings.

Everything not needed by this screen has been removed. All endpoints, keys and domains
are placeholders — see `.env.development`.

## Code samples

Four pieces worth reading first.

### 1. Custom hook — [`src/app/main/home/shared/hooks/use-points.tsx`](src/app/main/home/shared/hooks/use-points.tsx)

Turns a heterogeneous API result (`Property | PropertiesGroup`) into GeoJSON features and
runs them through `use-supercluster` against the current map bounds and zoom. Point
construction is a pure function kept outside the hook, so clustering stays the only
reactive part. Coordinates fall back from real to obfuscated ones, which is how the API
hides exact addresses of premium listings.

### 2. Redux Toolkit logic — [`src/app/main/home/shared/store/`](src/app/main/home/shared/store/)

`redux-observable` epics plus a `createReducer` slice:

- [`epics.ts`](src/app/main/home/shared/store/epics.ts) — `transformParams` strips the
  bounding box in list view and the sorting in map view, so one endpoint serves both;
  filter changes are debounced 600 ms; browser coordinates are injected only for
  `orderBy: 'distance'`; every failure is mapped to a failure action instead of throwing.
- [`reducer.ts`](src/app/main/home/shared/store/reducer.ts) — infinite-scroll pagination
  by comparing `currentPage` before and after, and viewport persistence so the map opens
  where the user left it.
- [`selectors.ts`](src/app/main/home/shared/store/selectors.ts) — `createSelector` memoised
  per slice, including a derived filter counter.

### 3. React component — [`src/app/main/home/shared/components/map/map.tsx`](src/app/main/home/shared/components/map/map.tsx)

The seam between declarative and imperative map APIs. `google-map-react` renders markers as
React children, while a ref holds the underlying `google.maps.Map` for `panTo`/`setZoom`.
Viewport changes are pushed into Redux as filter bounds; markers are memoised so panning
does not rebuild them.

Companion hook [`use-premium-ranges.ts`](src/app/main/home/shared/hooks/use-premium-ranges.ts)
draws `google.maps.Circle` overlays imperatively on the same map instance and removes the
previous ones before redrawing.

## Notes on this slice

- **Authentication is not included.** The session layer (token refresh interceptor, auth
  and profile slices) is present because the data flow depends on it, but there is no
  login screen, so requests reach the API unauthenticated and premium features stay
  locked.
- **No linting or formatting setup** is included; the Create React App ESLint plugin is
  switched off in `craco.config.js`.
- A few code paths survive from the full product but cannot be reached from this screen
  (list-view sorting, navigation to a property page). They were left untouched rather
  than rewritten.
