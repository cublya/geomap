export interface GeoTheme {
  ocean: string;
  land: string;
  landMuted: string;
  landDisabled: string;
  landHover: string;
  landStroke: string;
  landShadow: string;
  selectedStroke: string;
  graticule: string;
  sphere: string;
  marker: string;
  markerLabel: string;
  markerSelected: string;
  halo: string;
  route: string;
  live: string;
  trail: string;
  patternInk: string;
  focus: string;
  controlBg: string;
  controlInk: string;
  controlBorder: string;
  tooltipBg: string;
  tooltipInk: string;
  tooltipBorder: string;
}

export type ResolvedGeoTheme = { readonly [K in keyof GeoTheme]?: string | undefined };

export const GeoPreset = {
  Light: "light",
  Dark: "dark",
  None: "none",
} as const;
export type GeoPreset = (typeof GeoPreset)[keyof typeof GeoPreset];

export const GeoPalette = {
  Filled: "filled",
  Minimal: "minimal",
} as const;
export type GeoPalette = (typeof GeoPalette)[keyof typeof GeoPalette];

const CSS_VAR_NAMES: Record<keyof GeoTheme, string> = {
  ocean: "ocean",
  land: "land",
  landMuted: "land-muted",
  landDisabled: "land-disabled",
  landHover: "land-hover",
  landStroke: "land-stroke",
  landShadow: "land-shadow",
  selectedStroke: "selected-stroke",
  graticule: "graticule",
  sphere: "sphere",
  marker: "marker",
  markerLabel: "marker-label",
  markerSelected: "marker-selected",
  halo: "halo",
  route: "route",
  live: "live",
  trail: "trail",
  patternInk: "pattern-ink",
  focus: "focus",
  controlBg: "control-bg",
  controlInk: "control-ink",
  controlBorder: "control-border",
  tooltipBg: "tooltip-bg",
  tooltipInk: "tooltip-ink",
  tooltipBorder: "tooltip-border",
};

function withVars(fallbacks: Record<keyof GeoTheme, string>): GeoTheme {
  const theme = {} as Record<keyof GeoTheme, string>;
  for (const key of Object.keys(CSS_VAR_NAMES) as (keyof GeoTheme)[]) {
    theme[key] = `var(--geomap-${CSS_VAR_NAMES[key]}, ${fallbacks[key]})`;
  }
  return theme;
}

type Fallbacks = Record<keyof GeoTheme, string>;

const lightBase: Fallbacks = {
  ocean: "oklch(0.97 0.006 90)",
  land: "oklch(0.32 0.012 90)",
  landMuted: "oklch(0.86 0.006 90)",
  landDisabled: "oklch(0.91 0.004 90)",
  landHover: "oklch(0.99 0.02 90 / 0.18)",
  landStroke: "oklch(0.97 0.006 90 / 0.7)",
  landShadow: "oklch(0.2 0.01 90 / 0.28)",
  selectedStroke: "oklch(0.22 0.01 90)",
  graticule: "oklch(0.3 0.01 90 / 0.09)",
  sphere: "oklch(0.3 0.01 90 / 0.22)",
  marker: "oklch(0.35 0.015 260)",
  markerLabel: "oklch(0.3 0.01 90)",
  markerSelected: "oklch(0.62 0.19 255 / 0.22)",
  halo: "oklch(0.98 0.006 90 / 0.9)",
  route: "oklch(0.4 0.02 260)",
  live: "oklch(0.4 0.02 260)",
  trail: "oklch(0.4 0.02 260 / 0.45)",
  patternInk: "oklch(0.25 0.01 90 / 0.55)",
  focus: "oklch(0.55 0.17 255)",
  controlBg: "oklch(0.985 0.002 90)",
  controlInk: "oklch(0.3 0.01 90)",
  controlBorder: "oklch(0.25 0.01 90 / 0.2)",
  tooltipBg: "oklch(0.985 0.002 90)",
  tooltipInk: "oklch(0.3 0.01 90)",
  tooltipBorder: "oklch(0.25 0.01 90 / 0.16)",
};

const darkBase: Fallbacks = {
  ocean: "oklch(0.21 0.008 250)",
  land: "oklch(0.9 0.008 250)",
  landMuted: "oklch(0.4 0.008 250)",
  landDisabled: "oklch(0.3 0.006 250)",
  landHover: "oklch(0.2 0.02 250 / 0.18)",
  landStroke: "oklch(0.21 0.008 250 / 0.7)",
  landShadow: "oklch(0.08 0.008 250 / 0.55)",
  selectedStroke: "oklch(0.25 0.01 250)",
  graticule: "oklch(0.95 0.01 90 / 0.08)",
  sphere: "oklch(0.95 0.01 90 / 0.22)",
  marker: "oklch(0.87 0.02 260)",
  markerLabel: "oklch(0.93 0.005 90)",
  markerSelected: "oklch(0.72 0.15 255 / 0.30)",
  halo: "oklch(0.16 0.008 250 / 0.85)",
  route: "oklch(0.83 0.03 260)",
  live: "oklch(0.83 0.03 260)",
  trail: "oklch(0.83 0.03 260 / 0.45)",
  patternInk: "oklch(0.95 0.01 90 / 0.5)",
  focus: "oklch(0.72 0.15 255)",
  controlBg: "oklch(0.27 0.008 250)",
  controlInk: "oklch(0.93 0.005 90)",
  controlBorder: "oklch(0.95 0.01 90 / 0.18)",
  tooltipBg: "oklch(0.27 0.008 250)",
  tooltipInk: "oklch(0.93 0.005 90)",
  tooltipBorder: "oklch(0.95 0.01 90 / 0.16)",
};

const lightMinimal: Fallbacks = {
  ...lightBase,
  ocean: "transparent",
  land: "oklch(0.955 0 0)",
  landMuted: "oklch(0.97 0 0)",
  landDisabled: "oklch(0.975 0 0)",
  landHover: "oklch(0.2 0 0 / 0.06)",
  landStroke: "oklch(0.2 0 0 / 0.35)",
  selectedStroke: "oklch(0.2 0 0)",
  graticule: "oklch(0.2 0 0 / 0.06)",
  sphere: "oklch(0.2 0 0 / 0.3)",
  marker: "oklch(0.25 0 0)",
  markerLabel: "oklch(0.25 0 0)",
  route: "oklch(0.25 0 0)",
  live: "oklch(0.25 0 0)",
  trail: "oklch(0.25 0 0 / 0.4)",
  patternInk: "oklch(0.2 0 0 / 0.5)",
  controlBg: "oklch(0.99 0 0)",
  controlInk: "oklch(0.25 0 0)",
  controlBorder: "oklch(0.2 0 0 / 0.25)",
  tooltipBg: "oklch(0.99 0 0)",
  tooltipInk: "oklch(0.25 0 0)",
  tooltipBorder: "oklch(0.2 0 0 / 0.2)",
};

const darkMinimal: Fallbacks = {
  ...darkBase,
  ocean: "transparent",
  land: "oklch(0.28 0 0)",
  landMuted: "oklch(0.24 0 0)",
  landDisabled: "oklch(0.22 0 0)",
  landHover: "oklch(0.95 0 0 / 0.08)",
  landStroke: "oklch(0.95 0 0 / 0.3)",
  selectedStroke: "oklch(0.95 0 0)",
  graticule: "oklch(0.95 0 0 / 0.06)",
  sphere: "oklch(0.95 0 0 / 0.25)",
  marker: "oklch(0.9 0 0)",
  markerLabel: "oklch(0.9 0 0)",
  route: "oklch(0.9 0 0)",
  live: "oklch(0.9 0 0)",
  trail: "oklch(0.9 0 0 / 0.4)",
  patternInk: "oklch(0.9 0 0 / 0.5)",
  controlBg: "oklch(0.22 0 0)",
  controlInk: "oklch(0.9 0 0)",
  controlBorder: "oklch(0.95 0 0 / 0.22)",
  tooltipBg: "oklch(0.22 0 0)",
  tooltipInk: "oklch(0.9 0 0)",
  tooltipBorder: "oklch(0.95 0 0 / 0.2)",
};

const styledPresets: Record<
  Exclude<GeoPreset, "none">,
  Record<GeoPalette, GeoTheme>
> = {
  light: {
    filled: withVars(lightBase),
    minimal: withVars(lightMinimal),
  },
  dark: {
    filled: withVars(darkBase),
    minimal: withVars(darkMinimal),
  },
};

const none: ResolvedGeoTheme = {};

export const presets: {
  light: Record<GeoPalette, GeoTheme>;
  dark: Record<GeoPalette, GeoTheme>;
  none: ResolvedGeoTheme;
} = { ...styledPresets, none };

export function resolveTheme(
  preset: GeoPreset = GeoPreset.None,
  palette: GeoPalette = GeoPalette.Filled,
  overrides?: Partial<GeoTheme>,
): ResolvedGeoTheme {
  const base = preset === GeoPreset.None ? none : styledPresets[preset][palette];
  return overrides ? { ...base, ...overrides } : base;
}

export function cx(...names: Array<string | false | null | undefined>): string {
  return names.filter(Boolean).join(" ");
}
