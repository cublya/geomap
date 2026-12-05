# API design notes

Decisions behind the [API reference](api-reference.md).

## Decisions

- The package owns geometry, projection, camera and interaction, never product
  data, business rules, basemap files or copy.
- GeoJSON `[lon, lat]` order internally; `{ lat, lng }` and `{ lat, lon }` are
  accepted. Headings are degrees, 0 north, clockwise.
- Country `id` is lowercase alpha-2, else numeric, else a name slug.
- Cameras are framework-free stores, shared by SVG and Canvas renderers.
- Pointer capture starts after a 3 px move, so taps still select.
- `GeoView` maps flat centre `[lon, lat]` to globe rotation `[-lon, -lat, 0]`
  and back, remapping zoom between the two ranges.
- Live objects slerp between prop updates on one animation-frame loop
  (`transitionMs`, default 1000).
- Default preset is `none`. Colour mode (`preset`), fill (`palette`) and borders
  (`countries.outline`) are separate axes.
- Presets are OKLCH neutrals with AA ink contrast: no raw `#fff`/`#000`, brand
  colours or product semantics.
- Non-goals: data, fetching, state management, legends, popover content, border
  politics, bundled basemaps.

## Behaviour

- `GeoGlobe`: `autoRotate` is degrees per second, pauses on interaction and is off
  under reduced motion; drag speed scales with zoom; latitude clamps at poles.
- Globe inertia decays by 0.92 per frame. Map `flyTo` defaults to 600 ms.
- Pinch zooms at the midpoint. The root SVG is `role="img"`, `tabIndex={0}`, with
  a focus-visible outline.
- Live objects take the shortest arc for heading; reduced motion jumps.
  `live.renderObject` replaces the default glyph.
- `GeoGlobe` clips at 90 degrees.
- `theme` is a partial merge; `width`/`height` set the viewBox, the element fills
  its container. `interactive`, `wheelZoom` and `keyboard` default to true.
- `resolveOutline` is layer-agnostic so later region or coastline layers can
  reuse it.
- The core runs in Node and workers; components hand it path strings, projected
  points and Canvas-streamable projections.

## Types

Country, layer item and theme shapes live in `src/types.ts` and `src/theme.ts`;
layers are in [Architecture](architecture.md#source-layout).
