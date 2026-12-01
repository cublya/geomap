import * as React from "react";
import {
  resolveTheme,
  GeoPreset,
  type GeoPalette,
  type GeoTheme,
  type ResolvedGeoTheme,
} from "../theme";

export interface ControlSurface {
  t: ResolvedGeoTheme;
  styled: boolean;
}

export function useControlSurface(
  preset: GeoPreset,
  palette: GeoPalette,
  theme: Partial<GeoTheme> | undefined,
): ControlSurface {
  const t = React.useMemo(
    () => resolveTheme(preset, palette, theme),
    [preset, palette, theme],
  );
  return { t, styled: preset !== GeoPreset.None || theme !== undefined };
}
