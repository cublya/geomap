
export const ROUTE_DEFAULTS = {
  /** Stroke width in viewBox units. */
  width: 1.4,
  opacity: 0.9,
  dash: "4 4",
} as const;

export const MARKER_DEFAULTS = {
  /** Circle radius in viewBox units. */
  radius: 3,
  /** Extra radius around selected marker dots, in viewBox units. */
  selectedRingGap: 4,
  haloWidth: 1.5,
  labelHaloWidth: 3,
  labelFontSize: 9,
  labelGap: 3,
} as const;

export const LIVE_DEFAULTS = {
  /** Plane glyph outline (nose up), in viewBox units at counterScale 1. */
  glyph: [
    [0, -7],
    [4.2, 6],
    [0, 3.2],
    [-4.2, 6],
  ] as const,
  haloWidth: 1.6,
  trailCasingWidth: 2.5,
  trailWidth: 1,
  trailOpacity: 0.6,
} as const;

export const LIVE_GLYPH_D =
  LIVE_DEFAULTS.glyph.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ") + " Z";

export const PATTERN_DEFAULTS = {
  hatch: { spacing: 6, strokeWidth: 1.4 },
  dots: { spacing: 7, radius: 1.1, offset: 2 },
} as const;
