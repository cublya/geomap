import type { CountryPattern } from "../types";
import type { CountriesLayerProps, PreparedCountry } from "../types";
import type { ResolvedGeoTheme } from "../theme";
import { resolveOutline, type Outline, type ResolvedOutline } from "./outline";

type CountryStyleInput = Pick<
  CountriesLayerProps,
  "fill" | "outline" | "disabled" | "pattern"
>;

export interface CountryStyle {
  isDisabled: boolean;
  fill: string | undefined;
  outline: ResolvedOutline;
  pattern: CountryPattern | undefined;
}

export function resolveCountryStyle(
  country: PreparedCountry,
  { fill, outline, disabled, pattern }: CountryStyleInput,
  theme: ResolvedGeoTheme,
): CountryStyle {
  const isDisabled = disabled?.(country) ?? false;
  return {
    isDisabled,
    fill: isDisabled
      ? theme.landDisabled
      : fill
        ? (fill(country) ?? theme.landMuted)
        : theme.land,
    outline: resolveOutline(
      typeof outline === "function" ? outline(country) : outline,
      theme,
    ),
    pattern: isDisabled ? undefined : pattern?.(country),
  };
}

export function resolveSelectedOutline(
  selectedOutline: Outline | undefined,
  theme: ResolvedGeoTheme,
): ResolvedOutline {
  return resolveOutline(
    selectedOutline ?? { color: theme.selectedStroke, width: 1.2 },
    theme,
  );
}
