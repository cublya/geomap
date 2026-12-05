# API reference

Everything is exported from `@cublya/geomap`; the TypeScript declarations are
authoritative.

## React surfaces

### `GeoMap`

Interactive flat map.

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `countries` | `CountriesLayerProps` | - | Prepared country layer and callbacks |
| `markers` | `GeoMarker<T>[]` | - | Projected markers |
| `showMarkerLabels` | `boolean` | `true` | Show visible marker labels (SVG titles remain) |
| `routes` | `GeoRoute<T>[]` | - | Great-circle (default), screen-straight, or bowed multi-stop routes |
| `live` | `LiveLayerComponentProps<T>` | - | Prop-driven moving objects |
| `projection` | `ProjectionInput` | `naturalEarth1` | Named projection or factory |
| `projectionOptions` | `FlatProjectionOptions` | - | Projection tuning |
| `camera` | `MapCamera` | internal | External camera store |
| `fit` | `FitTarget` | - | Reframe when target changes |
| `fitCurve` | `arc \| linear` | `arc` | Declarative fit animation path |
| `interactive` | `boolean` | `true` | Enables pointer interaction |
| `wheelZoom` | `boolean` | `true` | Enables wheel zoom |
| `keyboard` | `boolean` | `true` | Enables keyboard and focusability |
| `graticule` | `boolean` | `false` | Draw coordinate grid |
| `preset` | `GeoPreset` | `none` | `none`, `light`, or `dark` |
| `palette` | `GeoPalette` | `filled` | `filled` or `minimal` |
| `theme` | `Partial<GeoTheme>` | - | Token overrides |
| `width`, `height` | `number` | `960`, `500` | Internal coordinate system |
| `renderer` | `GeoRenderer` | `svg` | `svg` or `canvas` |
| `aria-label` | `string` | `Interactive map` | Use a data-specific label |
| `children` | `ReactNode` | - | Custom projected SVG layers |

- `renderMarker(marker, { position, counterScale })` replaces the default marker.
- `GeoMarker.selected` draws a `theme.markerSelected` ring; `stroke` and
  `strokeWidth` override the casing.
- `GeoRoute.geometry`: `great-circle` (default) or `straight`. `stroke` replaces
  the marker's `halo` casing; selected rings use `--geomap-marker-selected`.
- `GeoRoute.arc` bows each segment (control point offset `arc` x length, so it
  rises about half that) and overrides `geometry`.
- Straight and arc routes do not backface-clip on a globe.
- `showMarkerLabels` also applies to `GeoGlobe`, `GeoView` and static output.

### `GeoGlobe`

Orthographic globe. Shares `GeoMap` props except `projection`,
`projectionOptions` and `fitCurve`.

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `camera` | `GlobeCamera` | internal | External camera |
| `fit` | `FitTarget` | - | Reset or frame target |
| `inertia` | `boolean` | `true` | Post-drag decay |
| `autoRotate` | `number` | - | Degrees per second |
| `graticule` | `boolean` | `true` | Coordinate grid |
| `width`, `height` | `number` | `960`, `540` | SVG viewBox |

### `GeoView`

Switches between map and globe, keeping centre and zoom.

| Prop | Purpose |
| --- | --- |
| `mode`, `onModeChange` | Controlled mode |
| `defaultMode` | Uncontrolled, `map` |
| `mapCamera`, `globeCamera` | External cameras |
| `toggle`, `controls` | `true`, `false` or partial props |

`projection*` applies to map mode only, `inertia` and `autoRotate` to globe mode.
The wrapper fills its container and is positioned for overlays.

## Country layer

`CountriesLayerProps`:

| Field | Purpose |
| --- | --- |
| `data` | Required `CountrySet` |
| `fill(country)` | `undefined` means no data |
| `outline` | Mode, style or callback |
| `selectedOutline` | Selection border |
| `pattern(country)` | `hatch` or `dots` |
| `disabled(country)` | Dim and inert |
| `selectedId` | Controlled selection |
| `onSelect(country)` | `null` for ocean |
| `onHover(hover)` | `null` on leave |
| `hover` | Fade options or `false` |
| `nativeTitle` | Native SVG titles |

`CountriesLayer`, `MarkersLayer`, `RoutesLayer`, `LiveLayer`, `GraticuleLayer`
and `GeoProvider` are exported for custom composition.

## Optional UI

| Component | Notes |
| --- | --- |
| `GeoControls` | Takes a camera handle |
| `GeoViewToggle` | `map`/`globe` radiogroup |
| `GeoTooltip` | Pointer-anchored content |

- `GeoControls`: `orientation` (vertical), `layout` (`separate` or `segmented`),
  `fullscreen` (element, ref or getter), `wrapButton`.
- Both controls take `preset`, `classNames`, `icons`, `labels`, `nativeTitle`;
  the toggle takes `wrapOption`.
- `GeoControls` accepts any handle with `zoomIn`, `zoomOut` and `reset`.
- `flagEmoji(alpha2)` returns a flag; rendering varies by platform, so never use
  it as the only country identifier.

## Cameras

`createMapCamera` / `useMapCamera` and `createGlobeCamera` / `useGlobeCamera`.

| Option | Map | Globe |
| --- | --- | --- |
| Position | `center` | `rotation` |
| `minZoom` / `maxZoom` | 1 / 8 | 1 / 6 |

- Shared: `getView()`, `view`, `subscribe`, `set`, `zoomIn`, `zoomOut`,
  `zoomTo`, `flyTo`, `fitTo`, `reset`, `stopAnimations`.
- Map only: `panBy`, `zoomAtPixel`.
- Globe only: `rotateBy`, `focus`, `startInertia`.
- `FitTarget`: `world`, coordinates, bounds or `PreparedCountry`; `coverage`
  defaults to 0.7.
- `useMapView` / `useGlobeView` give reactive reads.

Signatures: `set(partial)` is immediate; `panBy(dxPx, dyPx)`;
`zoomAtPixel(factor, point)`; `flyTo(view, { durationMs, curve })`;
`fitTo(target, { coverage, maxZoom, curve })`; `reset(options)`;
`rotateBy(dLambda, dPhi)`; `focus(coordinate, options)`;
`startInertia([lambdaVelocity, phiVelocity])`. Globe `fitTo` frames a spherical
cap.

## Geographic data

- `prepareCountries(source, { object, exclude, patchFeatures })` returns a
  `CountrySet` ([details](data-and-rendering.md#preparing-country-geometry)).
- Identity: `lookupIso`, `resolveCountryName`, `normalizeName`, `ISO_3166_1`.
- Types: `Coordinate`, `LonLat`, `GeoBounds`, `Rotation`, `PreparedFeature`,
  `PreparedCountry`, `CountrySet`, `GeoMarker<T>`, `GeoRoute<T>`,
  `LiveObject<T>`.

## Projections and custom layers

`createFlatProjection`, `createGlobeProjection`, `configureGlobe`, `useGeo`,
`clientToViewBox`. Named projections: `naturalEarth1`, `mercator`,
`equalEarth`.

## Geometry utilities

`toLonLat`, `haversineKm`, `angularDistance`, `bearingBetween`,
`interpolateGreatCircle`, `greatCirclePoints`, `sphericalCentroid`,
`geographicBounds`, `shortestAngleDelta`, `routePoints`, `routeLineString`.

## Theme and outline utilities

`presets`, `resolveTheme`, `resolveOutline`, `cx`; types `GeoPreset`,
`GeoPalette`, `GeoTheme`, `ResolvedGeoTheme`, `Outline`, `OutlineMode`,
`OutlineStyle`, `ResolvedOutline`.

## Animation utilities

`tween`, `startDecay` (both return `Cancel`), `easeInOutQuad`,
`prefersReducedMotion`, `usePrefersReducedMotion`.

## Static output

- `renderStaticMapSvg(options)`: standalone flat SVG; `width` and `height`
  required. Optional: countries, markers, routes, projection and options,
  graticule, preset, palette, theme, background.
- `svgToDataUrl(svg)`, `escapeXml(text)`.
- `svgToPngBlob(svg, options)`: browser only; width, height, `scale` (default 2),
  MIME type, quality.
