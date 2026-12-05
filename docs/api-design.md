# API design notes

Decisions behind the [API reference](api-reference.md); layers are in
[Architecture](architecture.md).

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

## Layering

| Layer | Contents |
| --- | --- |
| React components | `GeoMap`, `GeoGlobe`, `GeoView` |
| React hooks | cameras, `useGeo`, reduced motion |
| Static output | `renderStaticMapSvg`, `svgToPngBlob` |
| Core (no React) | cameras, projections, geodata, ISO |
| Core (no React) | great circles, coordinates, animation |

## Country shapes

```ts
interface PreparedCountry {
  id: string;                  // canonical: lowercase alpha-2, else numeric, else name slug
  numeric: string | null;      // "840"
  alpha2: string | null;       // "US"
  alpha3: string | null;       // "USA"
  name: string;
  feature: Feature;
  centroid: LonLat;
  bounds: [LonLat, LonLat];    // geographic bbox
}
interface CountrySet {
  countries: PreparedCountry[];
  get(codeOrName: string): PreparedCountry | undefined;  // any code, any case
}
```

## Layer item shapes

```ts
interface GeoMarker<T = unknown> {
  id: string; coordinates: Coordinate;
  kind?: "city" | "airport" | "point" | (string & {});
  label?: string; size?: number; color?: string;
  selected?: boolean; stroke?: string; strokeWidth?: number; data?: T;
}
interface GeoRoute<T = unknown> {
  id: string; stops: Coordinate[];        // ≥2 → multi-stop great-circle chain
  geometry?: "great-circle" | "straight"; arc?: number;
  color?: string; width?: number; dashed?: boolean; opacity?: number; data?: T;
}
interface LiveObject<T = unknown> {
  id: string; coordinates: Coordinate;
  heading?: number;                        // deg, 0 = N, clockwise
  label?: string; color?: string; trail?: Coordinate[]; data?: T;
}
```

## Theme types

```ts
type GeoPreset = "light" | "dark" | "none";           // colour mode
type GeoPalette = "filled" | "minimal";        // fill palette
type OutlineMode = "line" | "gap" | "raised" | "none";        // border behaviour
type Outline = OutlineMode | {
  mode?; color?; width?; dash?; elevation?;            // full style
};
interface GeoTheme {
  ocean; land; landMuted; landDisabled; landHover; landStroke; landShadow;
  selectedStroke; graticule; sphere; marker; markerLabel; markerSelected; halo;
  route; live; trail;
  patternInk; focus; controlBg; controlInk; controlBorder;
  tooltipBg; tooltipInk; tooltipBorder;
}
// exported for composition: index by mode then palette, e.g. presets.dark.minimal
presets: { light: Record<GeoPalette, GeoTheme>;
           dark: Record<GeoPalette, GeoTheme>;
           none: ResolvedGeoTheme };
resolveTheme(preset?, variant?, overrides?): ResolvedGeoTheme; // preset defaults to "none"
resolveOutline(outline?, theme): ResolvedOutline;    // layer-agnostic border resolver
```
