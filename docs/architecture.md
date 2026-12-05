# Architecture

## Design goals

The package owns projection, camera state, rendering, interaction and geographic
math. Consumers own basemaps, requests, business data, borders, legends and copy.
`src/index.ts` is the public contract: anything exported there is public;
internal modules may change without a release note.

## Source layout

| Path | Responsibility |
| --- | --- |
| `src/core/` | React-free geometry, projections, camera stores, ISO matching, routes, animation |
| `src/react/` | React surfaces, projected SVG layers, gestures, hooks, controls, context |
| `src/static/` | Standalone SVG strings and browser PNG conversion |
| `src/theme.ts` | Preset tokens, palette resolution, class-name composition |
| `src/types.ts` | Shared public data types |
| `examples/` | Typechecked integration scenarios |
| `stories/` | Interactive feature and accessibility demonstrations |
| `fixtures/` | Packed-package smoke tests for Vite and Next.js |
| `playwright/` | Cross-browser visual regression tests |

## Runtime data flow

1. `prepareCountries` builds a `CountrySet` with identity, centroids and bounds.
2. A surface subscribes to a camera store (`useSyncExternalStore`).
3. It configures a d3 projection; `GeoProvider` publishes helpers and theme.
4. Layers draw; gestures update the camera.

Flat maps pan and zoom with a group transform. Globes reproject, because
hemisphere clipping depends on the projection.

## Camera ownership

Cameras live outside React so they can be shared, tested without rendering and
reused by other renderers. Omit `camera` for component-owned state.
Reading `camera.view` does not subscribe React; use `useMapView` or
`useGlobeView`. `fitTo` calls made before `GeoMap` attaches are queued.

## Rendering and composition

Layer order: definitions, graticule, countries, routes, markers, live objects,
custom children. On flat maps children sit inside the camera transform (use
`counterScale`); on globes use `project` to cull the far side.

Static output is flat only: no interaction, live objects, patterns, selection,
children or custom markers.

## Styling boundary

SVG attributes come from theme tokens; `preset="none"` leaves them unset where
possible. The optional stylesheet only polishes HTML controls and tooltips. This
keeps tree shaking and avoids specificity conflicts with app design systems.

## Data and political boundaries

The package ships ISO identity, not boundaries, and never silently rewrites
borders. Generic reconciliation belongs in `core/iso`, coverage notes in
[basemap coverage](basemap-coverage.md), territory policy in the consuming app
through `patchFeatures`.

## Performance model

- Prepare a dataset once; country paths are memoized.
- Globe rotation snaps updates to about half a screen pixel.
- Live objects share one animation-frame loop per layer.
- Clustering or collision detection should be separate capabilities, not work
  inside every SVG marker.

## Change rules

Before changing a public behavior, answer these questions:

1. Is this geometry/presentation behavior generic, or product policy?
2. Can the core remain React-free?
3. Does it preserve ESM tree shaking and avoid module-level side effects?
4. Does reduced motion change the behavior?
5. Does it work with both an internal and external camera?
6. Does static output need parity?
7. Which public types, examples, docs, and migration guides change?
