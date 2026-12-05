# Architecture

## Design goals

The package owns projection, camera state, rendering, interaction and geographic
math. Consumers own basemaps, requests, business data, borders, legends and copy.
`src/index.ts` is the public contract.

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

Cameras are external stores with immutable snapshots. Reading `camera.view` does
not subscribe React; use `useMapView` or `useGlobeView`. Only `GeoMap` attaches
projection size to a map camera; earlier `fitTo` calls are queued.

## Rendering and composition

Layer order: definitions, graticule, countries, routes, markers, live objects,
custom children. On flat maps children sit inside the camera transform (use
`counterScale`); on globes use `project` to cull the far side.

Static output is flat only: no interaction, live objects, patterns, selection,
children or custom markers.

## Styling boundary

SVG attributes come from theme tokens; `preset="none"` leaves them unset where
possible. The optional stylesheet only polishes HTML controls and tooltips.

## Data and political boundaries

The package ships ISO identity, not boundaries, and never silently rewrites
borders. Generic reconciliation belongs in `core/iso`, coverage notes in
[basemap coverage](basemap-coverage.md), territory policy in the consuming app
through `patchFeatures`.

## Performance model

- Prepare a dataset once; country paths are memoized.
- Globe rotation snaps updates to about half a screen pixel.
- Live objects share one animation-frame loop per layer.
- Clustering or collision detection should be separate capabilities.

## Change rules

- Generic geometry or presentation, not product policy.
- Core stays React-free, tree-shakeable, without module side effects.
- Check reduced motion, internal and external cameras, static parity.
