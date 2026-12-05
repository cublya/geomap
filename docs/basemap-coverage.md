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

10m and 50m hold all UN members and both observer states by ID. 110m omits
microstates (Singapore, Malta and the Holy See among them). Current counts and
checks: [world-atlas coverage](https://github.com/cublya/world-atlas#coverage).

**Recommendation:** 10m for border detail, 50m for full coverage at smaller size,
110m only for illustrative maps.

## Maintained alternative

[geoBoundaries](https://www.geoboundaries.org/) `gbOpen` ADM0 (William & Mary
geoLab) covers all UN members and serves simplified GeoJSON/TopoJSON, versioned
with yearly archives, that
`prepareCountries()` accepts. It is **CC BY 4.0**, so attribution is required.
For public-domain data, build from current Natural Earth Admin 0.

## Re-verifying

To list what a resolution is missing:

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
