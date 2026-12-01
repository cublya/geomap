import * as React from "react";
import type { RefObject } from "react";
import type { GeoPath, GeoProjection } from "d3-geo";
import type { Coordinate } from "../types";
import type { LandShadow } from "../core/outline";
import type { ResolvedGeoTheme } from "../theme";

export interface GeoContextValue {
  projection: GeoProjection;
  path: GeoPath;
  size: { width: number; height: number };
  project: (c: Coordinate) => [number, number] | null;
  isVisible: (c: Coordinate) => boolean;
  counterScale: number;
  theme: ResolvedGeoTheme;
  isDraggingRef: RefObject<boolean>;
  patternIds: { hatch: string; dots: string };
  landFilterId?: string;
  landShadow?: LandShadow;
}

// createContext is missing in the react-server build of React, and server code only needs the core exports.
const GeoContext =
  typeof React.createContext === "function"
    ? React.createContext<GeoContextValue | null>(null)
    : (null as unknown as React.Context<GeoContextValue | null>);

export const GeoProvider = (
  GeoContext ? GeoContext.Provider : null
) as React.Provider<GeoContextValue | null>;

export function useGeo(): GeoContextValue {
  const value = React.useContext(GeoContext);
  if (!value) throw new Error("useGeo must be used inside <GeoMap> or <GeoGlobe>");
  return value;
}
