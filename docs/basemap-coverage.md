# Basemap coverage

`@cublya/geomap` ships [no basemap](https://github.com/cublya/geomap#install).
This tracks `@cublya/world-atlas` coverage of the 193 UN members and two observer
states (Holy See, Palestine).

The default `countries-*.json` files use the atlas package's UN-style boundary
view:

- Crimea resolves to Ukraine.
- Kosovo resolves to Serbia.
- Northern Cyprus and the Cyprus U.N. Buffer Zone resolve to Cyprus.
- Somaliland resolves to Somalia.
- `W. Sahara` (`EH` / `ESH` / `732`) is separate; much of the territory sits
  inside the Morocco feature (de facto depiction).

`countries-independent-*.json` keeps Kosovo, Northern Cyprus, Somaliland and
similar units separate.

## UN-member coverage by resolution

Last verified 2026-07-08 against `@cublya/world-atlas@3.0.0-beta.0`, by ISO
`ccn3` code. `world-countries` labels Vatican City a UN member; this table
follows the UN.

| File | UN members | Observer states | Missing |
| --- | ---: | ---: | --- |
| `@cublya/world-atlas/countries-10m.json` | 193 / 193 | 2 / 2 | none |
| `@cublya/world-atlas/countries-50m.json` | 193 / 193 | 2 / 2 | none |
| `@cublya/world-atlas/countries-110m.json` | 165 / 193 | 1 / 2 | 28 members + Holy See (see below) |

**Recommendation:** 10m for border detail, 50m for full coverage at smaller size,
110m only for illustrative maps.

### `countries-110m.json`: missing 28 members + 1 observer

Andorra, Antigua and Barbuda, Bahrain, Barbados, Cape Verde, Comoros, Dominica,
Grenada, Kiribati, Liechtenstein, Malta, Maldives, Marshall Islands, Mauritius,
Micronesia, Monaco, Nauru, Palau, Saint Kitts and Nevis, Saint Lucia, Saint
Vincent and the Grenadines, Samoa, San Marino, São Tomé and Príncipe,
Seychelles, Singapore, Tonga, Tuvalu.

Missing observer state: Holy See (Vatican City).

## Maintained alternative

[geoBoundaries](https://www.geoboundaries.org/) `gbOpen` ADM0 (William & Mary
geoLab) covers all UN members and serves simplified GeoJSON/TopoJSON, versioned
with yearly archives, that
`prepareCountries()` accepts. It is **CC BY 4.0**, so attribution is required.
For public-domain data, build from current Natural Earth Admin 0.

## Re-verifying

Re-run after an atlas bump and update the table and date:

```sh
npm install @cublya/world-atlas@latest world-countries --no-save
node -e "
const wc = require('world-countries');
const atlas = require('@cublya/world-atlas/countries-10m.json'); // swap resolution to test
const ids = new Set(atlas.objects.countries.geometries.map((g) => g.id));
const members = wc.filter((c) => c.unMember && c.cca3 !== 'VAT');
const observers = wc.filter((c) => ['PSE', 'VAT'].includes(c.cca3));
console.log('Missing members:', members.filter((c) => !ids.has(c.ccn3)).map((c) => c.name.common));
console.log('Missing observers:', observers.filter((c) => !ids.has(c.ccn3)).map((c) => c.name.common));
console.log('Boundary view:', atlas.objects.countries.geometries[0].properties.boundaryView);
"
```
