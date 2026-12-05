---
date: 2026-10-18
description: Mercator, Natural Earth, Equal Earth or an orthographic globe? Measured area distortion on real country polygons, the antimeridian seam, and how to pass a custom d3-geo projection.
---

# Choosing a projection for a world map

| Map purpose | Use |
| --- | --- |
| Choropleth by quantity | Equal Earth |
| General reference | Natural Earth |
| Local shapes, web tile match | Mercator |
| Sense of place | Orthographic globe |

## What each projection preserves

No flat map keeps area, shape and distance correct at once.

| Projection | Preserves | Distorts | d3-geo factory |
| --- | --- | --- | --- |
| Mercator | Local angles and shapes (conformal) | Area, increasingly toward the poles; clipped near ±85° | [`geoMercator`](https://d3js.org/d3-geo/cylindrical#geoMercator) |
| Natural Earth | Nothing exactly; a compromise | Area and shape, moderately | [`geoNaturalEarth1`](https://d3js.org/d3-geo/cylindrical#geoNaturalEarth1) |
| Equal Earth | Area (equal-area) | Shape, especially near the edges | [`geoEqualEarth`](https://d3js.org/d3-geo/cylindrical#geoEqualEarth) |
| Orthographic | The look of a globe seen from space | Everything near the rim; hides the far side | [`geoOrthographic`](https://d3js.org/d3-geo/azimuthal#geoOrthographic) |

The d3-geo docs call Natural Earth "neither conformal nor equal-area, but
appealing to the eye for small-scale maps of the whole world". Equal Earth is by Šavrič, Patterson and Jenny (2018,
[doi:10.1080/13658816.2018.1504949](https://doi.org/10.1080/13658816.2018.1504949)).

## How much area distortion, measured

Each country's area divided by DR Congo's:

| Country | True area ratio | Mercator | Natural Earth | Equal Earth |
| --- | ---: | ---: | ---: | ---: |
| Greenland | 0.92 | 15.00 | 1.96 | 0.92 |
| Russia | 7.22 | 35.13 | 11.14 | 7.22 |
| Canada | 4.23 | 21.57 | 6.45 | 4.23 |
| Norway | 0.16 | 1.46 | 0.29 | 0.16 |
| Brazil | 3.64 | 3.82 | 3.71 | 3.64 |
| Nigeria | 0.39 | 0.40 | 0.39 | 0.39 |

On Mercator, Greenland covers 15 times DR Congo's screen area though it is
slightly smaller. Natural Earth still doubles it; Equal Earth matches.

Method: `countries-50m.json`, d3
[`geoArea`](https://d3js.org/d3-geo/math#geoArea) against
[`path.area`](https://d3js.org/d3-geo/path#path_area), fitted to 960 by 500
(Mercator scaled to the same width). Script:
[`projection-areas.mjs`](https://github.com/cublya/geomap/blob/main/scripts/measure/projection-areas.mjs).

For choropleths of rates or totals, use an equal-area projection so visual weight
stays honest. Natural Earth is fine for categories.

## Setting the projection in React

The default is `naturalEarth1`:

```tsx
import { GeoMap, prepareCountries, type PreparedCountry } from "@cublya/geomap";
import world from "@cublya/world-atlas/countries-50m.json";
import type { Topology } from "topojson-specification";

const countries = prepareCountries(world as unknown as Topology, { exclude: ["AQ"] });

export function RateMap({ fill }: { fill: (c: PreparedCountry) => string | undefined }) {
  return (
    <div style={{ height: 480 }}>
      <GeoMap
        preset="light"
        projection="equalEarth"
        countries={{ data: countries, fill }}
        aria-label="Rate by country"
      />
    </div>
  );
}
```

Named projections are fitted to the sphere with an 8-unit inset
(`projectionOptions.padding`). `exclude: ["AQ"]` saves a wide band at the bottom.

## Moving the seam at 180° longitude

Flat maps cut opposite the projection centre, 180° by default. In the 50m file
this splits Russia, Fiji, New Zealand, the United States, Kiribati and
Antarctica. `[-12, 0, 0]` moves the cut to 168° west, in the Bering Strait:

```tsx
<GeoMap
  projection="equalEarth"
  projectionOptions={{ rotate: [-12, 0, 0] }}
  countries={{ data: countries, fill }}
/>
```

Only the United States (Aleutians), Kiribati and Antarctica stay split; `-10` is
not enough for Russia. Avoid large rotations: `-150` splits Greenland, South
Georgia, France, the Netherlands and Portugal (overseas territories). Rotation
follows d3 [`projection.rotate`](https://d3js.org/d3-geo/projection#projection_rotate).
[`antimeridian-seam.mjs`](https://github.com/cublya/geomap/blob/main/scripts/measure/antimeridian-seam.mjs)
lists splits per rotation.

## Custom projections

A factory receives the viewBox size and returns a fitted `GeoProjection`:

```tsx
import { geoConicEqualArea } from "d3-geo";
import type { Size } from "@cublya/geomap";

// Frame a longitude/latitude box rather than a set of countries.
const europeFrame = {
  type: "MultiPoint" as const,
  coordinates: [[-11, 35], [10, 35], [32, 35], [-11, 71], [32, 71]],
};

const europeProjection = ({ width, height }: Size) =>
  geoConicEqualArea()
    .parallels([43, 62])
    .rotate([-10, 0])
    .fitExtent([[8, 8], [width - 8, height - 8]], europeFrame);

<GeoMap projection={europeProjection} countries={{ data: countries, fill }} />;
```

Fit to a box, not to features: the France feature includes French Guiana,
Martinique, Réunion and Mayotte. The extra point at 10° east keeps the arced 35th
parallel inside the frame.

1. Fit it yourself ([`fitExtent`](https://d3js.org/d3-geo/projection#projection_fitExtent)
   or `fitSize`).
2. Return an invertible projection ([`invert`](https://d3js.org/d3-geo/projection#projection_invert));
   pan, zoom and `fitTo` need it. Some third-party projections are not.
3. Define it at module scope or memoize it.

Add `d3-geo` to your own `package.json` before importing it: pnpm and Yarn PnP
refuse undeclared imports.

## When to use a globe instead

`GeoGlobe` shows one hemisphere: good for orientation, bad for comparison.
`GeoView` offers both:

```tsx
<GeoView preset="light" defaultMode="map" countries={{ data: countries, fill }} />
```

## Related

- [Rendering a choropleth map](./choropleth-map.md)
- [Data and rendering](../data-and-rendering.md)
- [API reference](../api-reference.md)
