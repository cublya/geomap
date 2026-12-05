<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/public/brand/logo-white.svg">
    <img src="docs/public/brand/logo-black.svg" alt="Geomap" width="160">
  </picture>
</p>

# @cublya/geomap

[![npm](https://img.shields.io/npm/v/@cublya/geomap)](https://www.npmjs.com/package/@cublya/geomap)
[![CI](https://github.com/cublya/geomap/actions/workflows/ci.yml/badge.svg)](https://github.com/cublya/geomap/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

React components for world maps and globes on [d3-geo](https://d3js.org/d3-geo):
ISO country colouring, flat map and rotatable globe, markers, great-circle
routes, live objects and cameras. SVG by default, Canvas optional, static SVG or
PNG export. No tiles, API keys or WebGL; you bring the geometry.

**[Documentation](https://cublya.github.io/geomap/docs/)** ·
**[Storybook](https://cublya.github.io/geomap/storybook/)** ·
**[Project site](https://cublya.github.io/geomap/)**

## Quick start

| Item | Value |
| --- | --- |
| Dev server | `npm run storybook`, port 6006 |
| Docs dev | `npm run docs:dev` |
| Build env | `DOCS_BASE`, `DOCS_ORIGIN`, `STORYBOOK_URL` |
| Site deploy | push to `main` (`deploy-pages.yml`) |
| Live URL | https://cublya.github.io/geomap/ |

## When to use it

| You need | Good fit |
| --- | --- |
| A world or regional choropleth, a globe, travel routes or a share image in a React app | This package |
| Full control over every path, and time to write projection fitting, gestures, ISO joins and accessibility yourself | d3-geo directly (this package exports the pieces it is built from) |
| A quick choropleth inside a dashboard that already uses a chart library | That chart library's geo chart type |
| Streets, buildings and zoom to city level | A tile-based slippy map library |
| 3D scenes, terrain or hundreds of thousands of points | A WebGL globe library |

## Install

```sh
npm install @cublya/geomap
# recommended basemap (the package deliberately ships none):
npm install @cublya/world-atlas
```

React 18+ and `react-dom` are peer dependencies; ESM-only, `sideEffects: false`.

`@cublya/world-atlas` default `countries-*.json` files use a UN-style boundary
view (Crimea in Ukraine, Kosovo in Serbia, Northern Cyprus in Cyprus,
Somaliland in Somalia). 10m and 50m cover all 193 UN members and both observer
states; 110m drops 28 members and the Holy See. See
[basemap coverage](docs/basemap-coverage.md).

## First map

```tsx
import { GeoMap, prepareCountries, type CountrySource } from "@cublya/geomap";
import world from "@cublya/world-atlas/countries-10m.json";

const countries = prepareCountries(world as unknown as CountrySource, { exclude: ["AQ"] });

export function SpendMap() {
  return (
    <GeoMap
      preset="light"   // optional: omit for preset="none" (fully unstyled); no CSS import either way
      countries={{
        data: countries,
        fill: (c) => spendColor(c.alpha2),     // undefined → muted "no data" tone
        selectedId: selected,
        onSelect: (c) => setSelected(c?.id ?? null),  // null = ocean click
        onHover: (h) => setTooltip(h && { name: h.country.name, at: h.point }),
      }}
      fit="world"
      aria-label="Spend by country"
    />
  );
}
```

`GeoGlobe` takes the same props and renders a drag-rotatable orthographic globe:

```tsx
<GeoGlobe countries={{ data: countries, fill }} markers={pins} routes={arcs} autoRotate={4} />
```

`GeoView` adds a map/globe toggle (top-left) and zoom cluster (bottom-right),
keeping centre and zoom across the switch. `toggle={false}` or
`controls={false}` drops either; `<GeoViewToggle mode onModeChange />` works
standalone.

```tsx
import { GeoView } from "@cublya/geomap";

// Uncontrolled: a map with a map⇄globe toggle top-left:
<GeoView preset="light" defaultMode="map" countries={{ data: countries, fill }} markers={pins} />

// Or controlled from your own state:
<GeoView preset="light" mode={mode} onModeChange={setMode} countries={{ data: countries, fill }} />
```

`renderer="canvas"` suits denser scenes; custom React layers then render in an
SVG overlay.

## Country data and ISO identity

`prepareCountries` takes TopoJSON or a GeoJSON FeatureCollection and resolves
features against a bundled ISO 3166-1 table. `lookupIso`,
`resolveCountryName` and `ISO_3166_1` are also exported.

```ts
const world = prepareCountries(topology, {
  object: "countries",      // TopoJSON object name (default)
  exclude: ["AQ"],          // drop by any code or name
  patchFeatures: (fs) => fs // editorial geometry fixes stay in your app
});

world.get("US") === world.get("usa") === world.get("840")
  === world.get("United States of America");

const { id, alpha2, alpha3, numeric, name, centroid, bounds, feature } = world.get("jp")!;
```

## Cameras

```tsx
import { GeoMap, useMapCamera } from "@cublya/geomap";

const camera = useMapCamera({ maxZoom: 8 });

camera.zoomIn();  camera.zoomOut();  camera.reset();
camera.flyTo({ center: [12, 34], zoom: 3 });          // 600 ms eased tween
camera.fitTo(world.get("BR")!);                        // country / coords / bounds / "world"

<GeoMap camera={camera} … />
```

`useGlobeCamera()` adds `focus(coordinate)` and spherical-cap `fitTo`.
`useMapView` / `useGlobeView` give reactive reads; `createMapCamera()` /
`createGlobeCamera()` work outside React. The `fit` prop refits on change.
Motion respects `prefers-reduced-motion`.

## Markers, routes, live objects

```tsx
<GeoMap
  markers={[{ id: "vie", coordinates: { lat: 48.2, lng: 16.37 }, label: "VIE", kind: "airport", selected: true, stroke: "white" }]}
  onMarkerClick={(m) => open(m.id)}
  renderMarker={(m, { counterScale }) => <MyPin scale={counterScale} />}   // optional
  routes={[{ id: "trip", stops: [vienna, tokyo, sydney], dashed: true, arc: 0.18 }]}  // arc is a screen-space bow; "straight" is a true screen polyline
  live={{
    objects: flights.map((f) => ({
      id: f.id,
      coordinates: f.position,        // update as often as your feed ticks
      heading: f.heading,             // degrees, 0 = north, clockwise
      trail: f.track,
      label: f.number,
    })),
    transitionMs: 1000,               // slerp between updates on one shared rAF loop
  }}
/>
```

- Markers stay screen-constant under zoom and hide on the globe's far side.
- Routes default to great-circle; `"straight"` and `arc` do not backface-clip.
- `showMarkerLabels={false}` hides visible labels; SVG hover titles remain.

## Custom SVG layers

Children render in projected space:

```tsx
function Halo({ at }: { at: Coordinate }) {
  const { project, path, counterScale } = useGeo();
  const p = project(at);
  return p && <circle cx={p[0]} cy={p[1]} r={12 * counterScale} className="animate-ping" />;
}

<GeoMap countries={{ data: world }}><Halo at={paris} /></GeoMap>
```

## Presets & theming

No CSS import is required. The default `preset="none"` paints nothing extra.

```tsx
<GeoMap />                                        // preset="none", the default: unstyled, your call
<GeoMap preset="light" />                         // complete light palette, ready to ship
<GeoMap preset="dark" />                          // complete dark palette
<GeoMap preset="light" palette="minimal" /> // hue-less line-art palette
<GeoMap preset="light" countries={{ data, outline: "gap" }} />    // cut-paper: borders in the ocean tone
<GeoMap preset="light" countries={{ data, outline: "raised" }} /> // raised land with a soft shadow
```

| Axis | Values (default first) |
| --- | --- |
| `preset` | `none`, `light`, `dark` |
| `palette` | `filled`, `minimal` |
| `countries.outline` | `line`, `gap`, `raised`, `none` |

`outline` also takes a style object or a per-country callback.

Precedence, lowest first: defaults, preset and palette, `theme` tokens,
per-feature callbacks, direct element props.

```tsx
// 3, partial tokens over any preset:
<GeoMap preset="dark" theme={{ route: "oklch(0.8 0.1 150)" }} />

// exported preset objects compose; index by mode then palette:
import { presets } from "@cublya/geomap";
<GeoMap theme={{ ...presets.dark.minimal, marker: "var(--brand)" }} />
```

Preset values are `var(--geomap-*, fallback)`:

```css
:root { --geomap-land: oklch(0.9 0.02 150); --geomap-route: var(--brand); }
```

Headless styling, controls, tooltips, icons and tooltip-wrapper slots:
[Theming and accessibility](docs/theming-and-accessibility.md).

## Interaction & accessibility

Drag pans or rotates, wheel zooms (`wheelZoom={false}` keeps page scroll),
pinch zooms. Focused: arrows pan or rotate, `+`/`-` zoom, `Home`/`0` reset.
Pass a data-specific `aria-label`.

## Static share images

```ts
import { renderStaticMapSvg, svgToPngBlob } from "@cublya/geomap";

const svg = renderStaticMapSvg({
  width: 1080, height: 1080,
  background: "#0d0f10",
  countries: { data: world, fill: (c) => (visited.has(c.id) ? "#e07a5f" : undefined) },
  routes: [{ id: "trip", stops }],
  theme: { land: "#22262a", landMuted: "#1a1d20" },   // concrete colors for export
});
const blob = await svgToPngBlob(svg, { width: 1080, height: 1080, scale: 2 });
```

## Lower-level utilities

Geometry, projection, route and animation helpers are exported too: see the
[API reference](docs/api-reference.md).

## What this package is not

No product data, fetching, legend, popover content, bundled basemap or border
politics (`patchFeatures` is the hook for editorial geometry).

## Documentation

- [Documentation index](docs/README.md)
- [Choosing a projection](docs/guides/choosing-a-projection.md)
- [Rendering a choropleth map](docs/guides/choropleth-map.md)
- [Examples](examples)

## Development

```sh
npm install
npm run verify             # lint + types + tests + build + publint + pack dry-run
npm run storybook          # :6006
npm run docs:dev
npm run build-site         # Storybook + docs -> storybook-static/
npm run build-pages        # Pages artifact -> site/
npm run test-storybook:ci  # needs build-site
npm run test:e2e           # needs build-site
bash scripts/verify-fixtures.sh
node scripts/generate-iso.mjs
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, the pre-PR check list, and
conventions.

## License

[MIT](LICENSE)
