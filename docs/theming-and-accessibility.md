# Theming and accessibility

## Styling model

| Axis | Values (default first) |
| --- | --- |
| `preset` | `none`, `light`, `dark` |
| `palette` | `filled`, `minimal` |
| `countries.outline` | `line`, `gap`, `raised`, `none` |

| Light preset | Dark preset |
| --- | --- |
| ![Light preset map preview](assets/previews/theme-light.png) | ![Dark preset map preview](assets/previews/theme-dark.png) |

```tsx
<GeoMap
  preset="dark"
  palette="minimal"
  countries={{ data: countries, outline: "gap" }}
/>
```

Precedence, lowest first: preset, palette, `theme`, layer callbacks, item props.
With `preset="none"`, set `theme.markerSelected` to see selection rings.

## Theme tokens and CSS variables

```tsx
<GeoMap
  preset="light"
  theme={{ route: "var(--brand-accent)", marker: "#b91c1c" }}
/>
```

Or for all maps under an ancestor:

```css
.travel-map {
  --geomap-land: oklch(0.88 0.03 155);
  --geomap-route: oklch(0.58 0.18 30);
}
```

`presets` and `resolveTheme` compose themes; do not mutate presets.

## Headless styling

With `preset="none"` nothing is inlined:

| Target | Hooks |
| --- | --- |
| Surface | `.geomap`, `.geomap-map`, `.geomap-globe` |
| Country | `.geomap-country`, `[data-country]` |
| State | `[data-selected]`, `[data-disabled]` |
| Layers | `.geomap-route`, `.geomap-marker` |
| Layers | `.geomap-label`, `.geomap-live` |
| Layers | `.geomap-trail`, `.geomap-graticule` |
| Sphere | `.geomap-sphere` |
| UI | `.geomap-controls*`, `.geomap-tooltip` |
| Toggle | `.geomap-view-toggle*` |
| Parts | `[data-geomap-part]` |
| Layout | `[data-geomap-layout]`, `[data-geomap-orientation]` |

Controls take `classNames` and `icons` slots (no icon dependency). The optional
`@cublya/geomap/styles.css` adds only hover, active and focus-visible polish.

## Country state

Never signal state by colour alone.

```tsx
countries={{
  data: countries,
  fill: countryFill,
  pattern: (country) => wishlist.has(country.id) ? "dots" : undefined,
  disabled: (country) => unavailable.has(country.id),
}}
```

Disabled countries do not hover, select or count as ocean clicks.

## Keyboard and pointer input

| Key | Flat map | Globe |
| --- | --- | --- |
| Arrow keys | Pan | Rotate |
| `+` / `=` | Zoom in | Zoom in |
| `-` / `_` | Zoom out | Zoom out |
| `Home` / `0` | Reset | Reset |

Dragging starts after a small threshold, so taps select. Two pointers pinch.

- `interactive={false}`: static graphic.
- `wheelZoom={false}`: leave the wheel to the page.
- `keyboard={false}`: also leaves the tab order; provide other controls.
- Always pass a data-specific `aria-label`.

## Motion

Tweens, inertia, auto-rotate, hover fades and live motion honour
`prefers-reduced-motion`. Custom layers should use `usePrefersReducedMotion`.

## Tooltips

`onHover` gives viewport coordinates. Hover content is not keyboard reachable:
repeat important values in text, a table or a detail panel.

## Controls and fullscreen

`GeoControls` adds a fullscreen toggle when given `fullscreen`; browsers may deny
it. Customize `labels`; `wrapButton` / `wrapOption` attach your own tooltips
(native titles then turn off).

## Release accessibility checklist

- Keyboard-only pass on every surface; focus visible in all presets.
- 200% zoom and a narrow container.
- Non-colour cue for meaningful state; motion stops under reduced motion.
- Storybook a11y tests, plus a screen reader check of custom detail content.
