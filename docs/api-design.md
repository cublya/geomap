# API design notes

Design decisions behind the surface listed in the
[API reference](api-reference.md).

## Layers

| Layer | Contents |
| --- | --- |
| React | `GeoMap`, `GeoGlobe`, `GeoView`, hooks |
| Static | `renderStaticMapSvg`, `svgToPngBlob` |
| Core (no React) | cameras, projections, geodata, ISO, routes |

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

## Country shape

```ts
interface PreparedCountry {
  id: string;
  numeric: string | null;      // "840"
  alpha2: string | null;       // "US"
  alpha3: string | null;       // "USA"
  name: string;
  feature: Feature;
  centroid: LonLat;
  bounds: [LonLat, LonLat];
}
```
