---
date: 2026-10-18
description: Build a world choropleth in React. Join values by ISO code, find the records that silently fail to match, class values with d3-scale, and make the map readable without colour.
---

# Rendering a choropleth map in React

A world choropleth with `@cublya/geomap` and `@cublya/world-atlas`. Geometry
facts were checked against `@cublya/world-atlas` 3.0.0-beta.2.

## 1. Pick the resolution before anything else

110m omits 28 of 193 UN members (Singapore, Bahrain, Malta, Maldives, Mauritius,
Monaco and many island states) and the Holy See; their values vanish silently.
Use 50m (all members and observers), or 10m for zoomable maps
([coverage](../basemap-coverage.md)).

```ts
import { prepareCountries } from "@cublya/geomap";
import world from "@cublya/world-atlas/countries-50m.json";
import type { Topology } from "topojson-specification";

export const countries = prepareCountries(world as unknown as Topology, { exclude: ["AQ"] });
```

Call it once, at module scope or in `useMemo`.

## 2. Join on one code, and check what did not join

`countries.get()` accepts any code and common Natural Earth spellings:

```ts
countries.get("CD") === countries.get("COD");     // true
countries.get("180") === countries.get("Dem. Rep. Congo"); // true
```

For the join, pick your source's code and index once:

```ts
type Row = { iso3: string; rate: number | null };

const byIso3 = new Map(rows.map((r) => [r.iso3.toUpperCase(), r]));

export const rateOf = (alpha3: string | null) =>
  alpha3 ? byIso3.get(alpha3)?.rate ?? null : null;
```

List mismatches in development or a data test:

```ts
const mapAlpha3 = new Set(countries.countries.map((c) => c.alpha3).filter(Boolean));

const unmatchedRows = rows.filter((r) => !mapAlpha3.has(r.iso3.toUpperCase()));
const countriesWithoutRow = countries.countries.filter(
  (c) => c.alpha3 && !byIso3.has(c.alpha3),
);

console.table(unmatchedRows);
console.table(countriesWithoutRow.map((c) => ({ id: c.id, name: c.name })));
```

`unmatchedRows` finds missing microstates, aggregates ("EUU", "WLD") and bad
codes; check each `countriesWithoutRow` entry is really missing.

### Shapes that are not one country

| Case (50m and 10m) | Effect |
| --- | --- |
| France includes overseas departments | `GUF`, `REU` rows never match |
| Ashmore and Cartier use `036` | Coloured as Australia |
| Siachen Glacier, Indian Ocean Territories | No ISO code |
| Bir Tawil, Spratly Islands (10m) | No ISO code |

Default files assign Crimea to Ukraine and Kosovo to Serbia;
`countries-independent-*.json` keeps units separate
([boundary views](https://github.com/cublya/world-atlas#boundary-views)). Make
other editorial changes in `patchFeatures`. Natural Earth draws
de facto boundaries, "who actually controls the situation on the ground", and
offers point-of-view datasets
([Admin 0 countries](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/)).

## 3. Turn values into a few colours

Use a few classes (five is a good start; ColorBrewer has three to nine).

| Method | d3 scale | Use when |
| --- | --- | --- |
| Equal intervals | [`scaleQuantize`](https://d3js.org/d3-scale/quantize) | Even spread |
| Quantiles | [`scaleQuantile`](https://d3js.org/d3-scale/quantile) | Skew, rank matters |
| Thresholds | [`scaleThreshold`](https://d3js.org/d3-scale/threshold) | Meaningful breaks |

On skewed data, equal intervals push nearly everyone into the bottom class;
quantiles can group very different values.

Your app owns scale and palette; for example
[d3-scale](https://d3js.org/d3-scale) with
[d3-scale-chromatic](https://d3js.org/d3-scale-chromatic)
([ColorBrewer](https://colorbrewer2.org/)):

```ts
import { scaleThreshold } from "d3-scale";
import { schemeBlues } from "d3-scale-chromatic";

export const breaks = [5, 10, 20, 40];        // four breaks, five classes
export const PALETTE = schemeBlues[5];
const colour = scaleThreshold<number, string>()
  .domain(breaks)
  .range(PALETTE);

export const fillFor = (alpha3: string | null) => {
  const rate = rateOf(alpha3);
  return rate == null ? undefined : colour(rate);
};
```

Return `undefined` for missing data (a real zero gets a colour) and keep `fill`
cheap. Without d3-scale:

```ts
export const PALETTE = ["#eff3ff", "#bdd7e7", "#6baed6", "#3182bd", "#08519c"];
const classOf = (v: number) => breaks.filter((b) => v >= b).length;
const colour = (v: number) => PALETTE[classOf(v)];
```

## 4. Render it

```tsx
import * as React from "react";
import { GeoMap, GeoTooltip, type CountryHover } from "@cublya/geomap";
import { countries } from "./countries";
import { breaks, fillFor, PALETTE, rateOf } from "./data";
import { Legend } from "./legend"; // your design system's legend

export function RateMap() {
  const [hover, setHover] = React.useState<CountryHover | null>(null);

  return (
    <figure style={{ margin: 0 }}>
      <div style={{ height: 480 }}>
        <GeoMap
          preset="light"
          projection="equalEarth"
          projectionOptions={{ rotate: [-12, 0, 0] }}
          countries={{
            data: countries,
            fill: (c) => fillFor(c.alpha3),
            onHover: setHover,
          }}
          wheelZoom={false}
          aria-label="Rate by country, 2025. Darker blue is higher."
        />
      </div>
      <GeoTooltip point={hover?.point} preset="light">
        {hover && `${hover.country.name}: ${rateOf(hover.country.alpha3) ?? "No data"}`}
      </GeoTooltip>
      <figcaption>
        <Legend breaks={breaks} palette={PALETTE} />
      </figcaption>
    </figure>
  );
}
```

`equalEarth` keeps areas proportional, `[-12, 0, 0]` keeps Russia, Fiji and New
Zealand whole, and `wheelZoom={false}` leaves page scroll alone. The `aria-label`
says what the map shows. Supply your own
legend with a "no data" swatch.

## 5. Make it readable without colour

[WCAG 2.2 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
forbids colour as the only cue.

1. Use a palette that varies in lightness, such as single-hue Blues.
2. Add `hatch` or `dots` for a category:

   ```ts
   countries={{
     data: countries,
     fill: (c) => fillFor(c.alpha3),
     pattern: (c) => (isEstimate(c.alpha3) ? "hatch" : undefined),
   }}
   ```

3. Repeat values in a table or `onSelect` panel; tooltips miss keyboard and
   screen reader users.

## 6. Export it as an image

Same geometry and fills, as SVG or browser-side PNG:

```ts
import { renderStaticMapSvg, svgToPngBlob } from "@cublya/geomap";

const svg = renderStaticMapSvg({
  width: 1200,
  height: 630,
  projection: "equalEarth",
  countries: { data: countries, fill: (c) => fillFor(c.alpha3) },
  preset: "light",
});
const png = await svgToPngBlob(svg, { width: 1200, height: 630 });
```

Use concrete colours; bare CSS variables do not resolve in a standalone file.

## Checklist

- [ ] 50m or 10m geometry, unless every country in the data is in the 110m file.
- [ ] One join key, and an empty `unmatchedRows` (or every entry explained).
- [ ] Overseas territories and shared codes checked against the data's rows.
- [ ] A boundary view chosen on purpose.
- [ ] A handful of classes (five is a good default), with breaks you can explain.
- [ ] `undefined` for missing data; real zeros get a colour.
- [ ] Equal-area projection.
- [ ] Legend with a "no data" swatch.
- [ ] Values available outside the colour: table, panel or pattern.

## Related

- [Choosing a projection](./choosing-a-projection.md)
- [Data and rendering](../data-and-rendering.md)
- [API reference](../api-reference.md)
