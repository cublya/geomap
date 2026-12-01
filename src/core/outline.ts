import type { PreparedCountry } from "../types";
import type { ResolvedGeoTheme } from "../theme";

export const OutlineMode = {
  Line: "line",
  Gap: "gap",
  Raised: "raised",
  None: "none",
} as const;
export type OutlineMode = (typeof OutlineMode)[keyof typeof OutlineMode];

export interface OutlineStyle {
  /** Border behaviour. Default `"line"`. */
  mode?: OutlineMode;
  color?: string;
  /** Stroke width in viewBox units. Default `0.5`. */
  width?: number;
  dash?: string;
  /** `"raised"` only: drop-shadow strength (scales the offset + blur). Default `1`. */
  elevation?: number;
}

/** A border spec: a bare mode shorthand or a full {@link OutlineStyle}. */
export type Outline = OutlineMode | OutlineStyle;

export interface ResolvedOutline {
  color: string | undefined;
  /** Stroke width in viewBox units. */
  width: number;
  dash: string | undefined;
  raised: boolean;
  elevation: number;
}

const DEFAULT_WIDTH = 0.5;

function toStyle(outline: Outline | undefined): OutlineStyle {
  if (outline === undefined) return {};
  return typeof outline === "string" ? { mode: outline } : outline;
}

export function resolveOutline(
  outline: Outline | undefined,
  theme: ResolvedGeoTheme,
): ResolvedOutline {
  const style = toStyle(outline);
  const mode = style.mode ?? OutlineMode.Line;
  const derived =
    mode === OutlineMode.None
      ? undefined
      : mode === OutlineMode.Line
        ? theme.landStroke
        :
          theme.ocean;
  return {
    color: style.color ?? derived,
    width: style.width ?? DEFAULT_WIDTH,
    dash: style.dash,
    raised: mode === OutlineMode.Raised,
    elevation: style.elevation ?? 1,
  };
}

/** Drop-shadow geometry (in viewBox units) for the raised-land filter. */
export interface LandShadow {
  dy: number;
  stdDeviation: number;
}

/** Keys off the layer outline: a per-country callback can't drive one group shadow. */
export function resolveLandShadow(
  outline: Outline | ((country: PreparedCountry) => Outline | undefined) | undefined,
  theme: ResolvedGeoTheme,
): LandShadow | undefined {
  const layerOutline = typeof outline === "function" ? undefined : outline;
  const { raised, elevation } = resolveOutline(layerOutline, theme);
  if (!raised || theme.landShadow === undefined) return undefined;
  return { dy: 0.7 * elevation, stdDeviation: 0.9 * elevation };
}
