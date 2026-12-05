# Getting started

## Requirements

React 18+ with `react-dom`, Node 18+, and a TopoJSON or GeoJSON basemap.

```sh
npm install @cublya/geomap @cublya/world-atlas
```

ESM-only. The optional stylesheet is `@cublya/geomap/styles.css`.

## Render a first map

![Light preset world map preview](assets/previews/theme-light.png)

```tsx
import { GeoMap, prepareCountries } from "@cublya/geomap";
import world from "@cublya/world-atlas/countries-10m.json";
import type { Topology } from "topojson-specification"; // from @types/topojson-specification

const countries = prepareCountries(world as unknown as Topology, { exclude: ["AQ"] });

export function WorldMap() {
  return (
    <div style={{ width: "100%", height: 480 }}>
      <GeoMap
        preset="light"
        countries={{ data: countries }}
        aria-label="World map"
      />
    </div>
  );
}
```

Prepare once, outside render. The container needs a definite height; `width` and
`height` props set the viewBox, not CSS size.

## Add application data

```tsx
const scoreByAlpha2 = new Map([
  ["DE", 0.82],
  ["JP", 0.67],
]);

<GeoMap
  preset="light"
  countries={{
    data: countries,
    fill: (country) => {
      const score = country.alpha2 && scoreByAlpha2.get(country.alpha2);
      return score == null ? undefined : score > 0.75 ? "#166534" : "#86efac";
    },
  }}
  aria-label="Scores by country"
/>
```

`undefined` paints the no-data tone. Join by codes; do not mutate countries.

## Add selection and hover

Selection is controlled; ocean clicks report `null`.

```tsx
import * as React from "react";
import { GeoMap, GeoTooltip, type CountryHover } from "@cublya/geomap";

export function SelectableMap() {
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [hover, setHover] = React.useState<CountryHover | null>(null);

  return (
    <>
      <GeoMap
        preset="light"
        countries={{
          data: countries,
          selectedId,
          onSelect: (country) => setSelectedId(country?.id ?? null),
          onHover: setHover,
        }}
        aria-label="Select a country"
      />
      {hover && (
        <GeoTooltip point={hover.point} preset="light">
          {hover.country.name}
        </GeoTooltip>
      )}
    </>
  );
}
```

`onHover` disables native titles unless `nativeTitle: true`.

## Choose a surface

![Orthographic globe preview](assets/previews/globe-rotatable.png)

| Surface | Use for |
| --- | --- |
| `GeoMap` | Flat map, pan and zoom |
| `GeoGlobe` | Globe, rotation, inertia |
| `GeoView` | User switches between both |

```tsx
<GeoView
  preset="dark"
  defaultMode="map"
  countries={{ data: countries }}
  toggle
  controls
  aria-label="Interactive world view"
/>
```

All accept `renderer="canvas"`.

## Use an external camera

```tsx
import { GeoControls, GeoMap, useMapCamera } from "@cublya/geomap";

function MapWithControls() {
  const camera = useMapCamera({ maxZoom: 10 });

  return (
    <div>
      <GeoMap camera={camera} countries={{ data: countries }} preset="light" />
      <GeoControls camera={camera} preset="light" orientation="horizontal" />
      <button onClick={() => camera.fitTo(countries.get("BR")!)}>
        Show Brazil
      </button>
    </div>
  );
}
```

Outside React use `createMapCamera` or `createGlobeCamera`.

## Framework notes

- Vite: works without configuration, including atlas JSON imports.
- Next.js: render interactive maps in a `"use client"` file. Static SVG works on
  the server; PNG conversion is browser-only.

## Next steps

- [Data and rendering](data-and-rendering.md)
- [API reference](api-reference.md)
- [Theming and accessibility](theming-and-accessibility.md)
