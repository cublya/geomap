# Troubleshooting

## The map is blank or has zero height

Give the container a resolved height (`min-height: 420px`). Check that
`countries.data.countries` is not empty.

## Countries render with no colors

Default `preset="none"` has no theme. Use `light` or `dark`, or supply fills or
CSS. `undefined` fill uses `landMuted`.

## A country lookup fails

Check spelling, disputed territory folded into another feature, or a small state
missing at low resolution. Prefer ISO codes; see
[Basemap coverage](basemap-coverage.md).

## Markers appear in the wrong place

Tuples are `[longitude, latitude]`. On globes use context `project`, not the raw
projection, to cull the far side.

## Fit or pan does not work with a custom projection

The projection needs `invert` and finite points. Custom camera implementations
must queue `fitTo` calls made before attachment.

## The declarative `fit` does not rerun

It reruns only when the value changes; call `camera.fitTo` to repeat. On globes
`fit="world"` resets, and other targets frame a spherical cap.

## Page scrolling is blocked over the map

Surfaces set `touch-action: none`. Use `wheelZoom={false}`, or
`interactive={false}` to release all gestures.

## A country click clears selection unexpectedly

Clicks from custom children bubble and read as ocean clicks; stop propagation.

## Two tooltips appear

Remove `nativeTitle: true` or your custom tooltip.

## Controls have no hover or focus polish

Import `@cublya/geomap/styles.css`, or style headless controls yourself.

## Globe motion continues or feels excessive

Set `inertia={false}` and omit `autoRotate`. Custom animation must handle reduced
motion itself.

## PNG conversion fails on the server

`svgToPngBlob` needs a browser; return SVG from the server. In the browser, check
for external resources or canvas restrictions.

## Next.js reports a client/server boundary error

Put surfaces and camera hooks in a `"use client"` file.

## A package build works locally but fails when installed

Source aliases hide packaging errors: run `npm run build`, `npx publint` and
`bash scripts/verify-fixtures.sh`.

## Visual snapshots fail unexpectedly

Rebuild Storybook, inspect the diff, separate real change from platform noise.
See [Testing and releases](testing-and-releases.md#storybook-and-visual-tests).

## Reporting an issue

Include versions, surface and projection, minimal data, preset, expected and
actual behaviour, console errors, screenshot, input method and motion setting.
