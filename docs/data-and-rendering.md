# Data and rendering

## Coordinate conventions

Tuples are GeoJSON `[longitude, latitude]`; `{ lat, lng }` and `{ lat, lon }`
objects also work. A reversed tuple cannot be detected.

```ts
toLonLat([16.37, 48.2]);
toLonLat({ lat: 48.2, lng: 16.37 });
toLonLat({ lat: 48.2, lon: 16.37 });
// all return [16.37, 48.2]
```

Headings: 0 north, clockwise. Rotations: d3 `[lambda, phi, gamma]` degrees.

## Preparing country geometry

```ts
const countries = prepareCountries(source, {
  object: "countries",
  exclude: ["AQ"],
  patchFeatures: (features) => features,
});
```

| Option | Meaning |
| --- | --- |
| `object` | TopoJSON object, `countries` |
| `exclude` | Any code or name |
| `patchFeatures` | Geometry or border edits |

`patchFeatures` runs after source conversion, before preparation. Features
without ISO identity get a stable fallback ID.
`countries.get("DE" | "deu" | "276" | "Germany")` all work; store one scheme.

## Choosing an atlas resolution

Higher resolution costs bundle size, preparation, path size and render time. Use
the lowest that fits: 110m small overviews (omits small states), 50m general, 10m
large maps and exports. See [basemap coverage](basemap-coverage.md).

## Joining product data

Index records before rendering; keep `fill` cheap and deterministic.

```ts
const values = new Map(records.map((record) => [record.countryCode, record.value]));

const fill = (country: PreparedCountry) => {
  const key = country.alpha2;
  const value = key ? values.get(key) : undefined;
  return value == null ? undefined : scale(value);
};
```

Full walkthrough: [choropleth guide](guides/choropleth-map.md).

## Layer inputs

Markers, routes and live objects are arrays with typed `data`.

```ts
const markers: GeoMarker<{ airportId: number }>[] = [
  {
    id: "vie",
    coordinates: { lat: 48.11, lng: 16.57 },
    kind: "airport",
    label: "VIE",
    data: { airportId: 42 },
  },
];
```

- Routes need two stops; great-circle segments cross the antimeridian cleanly.
- `geometry: "straight"` or `arc` (overrides it) are screen-space and do not
  backface-clip on globes.
- Live objects interpolate between props; the host fetches. Bound trail length.

## Projections

Named: `naturalEarth1` (default), `mercator`, `equalEarth`. Tune with
`projectionOptions`, or pass a factory returning an invertible `GeoProjection`.
`GeoGlobe` is orthographic, clipped at 90 degrees.

```tsx
<GeoMap
  projection="mercator"
  projectionOptions={{ rotate: [-12, 0, 0] }}
  countries={{ data: countries }}
/>
```

Comparison: [Choosing a projection](guides/choosing-a-projection.md).

## Custom layers

```tsx
function Ring({ at }: { at: Coordinate }) {
  const { project, counterScale } = useGeo();
  const point = project(at);
  if (!point) return null;
  return (
    <circle
      cx={point[0]}
      cy={point[1]}
      r={10 * counterScale}
      fill="none"
      stroke="currentColor"
      strokeWidth={2 * counterScale}
    />
  );
}
```

| `useGeo` field | Value |
| --- | --- |
| `projection`, `path` | d3 objects |
| `size` | viewBox size |
| `project(c)` | point, or `null` if hidden |
| `isVisible(c)` | globe-aware |
| `counterScale` | inverse zoom, 1 on globe |
| `theme` | resolved tokens |

`useGeo` throws outside a surface. Custom children do not appear in static output.

## Static rendering

```ts
const svg = renderStaticMapSvg({
  width: 1200,
  height: 630,
  background: "#101418",
  countries: { data: countries, fill },
  routes,
  markers,
  preset: "dark",
});
```

- Use a preset or concrete colours; bare CSS variables may not render.
- `svgToPngBlob` is browser-only; output is `width * scale` (default 2).
- Treat labels as untrusted. The renderer escapes labels and colours; keep XML
  escaping in any post-processing.

## Performance checklist

Prepare countries once, index data by code, keep marker identities stable, and
use `renderer="canvas"` for dense, fast-changing scenes. Bound live trails and
feed frequency; profile with the Performance story and a production build.
