import type { Feature, Geometry } from "geojson";
import type { Outline } from "./core/outline";

/** GeoJSON coordinate order: [longitude, latitude]. */
export type LonLat = [lon: number, lat: number];

export type Coordinate =
  | LonLat
  | { lat: number; lng: number }
  | { lat: number; lon: number };

export type GeoBounds = [LonLat, LonLat];

export type Rotation = [number, number, number];

export type GeoRenderer = "svg" | "canvas";

export interface PreparedFeature {
  /** Canonical id: lowercase alpha-2 when known, else numeric code, else a name slug. */
  id: string;
  name: string;
  feature: Feature<Geometry, Record<string, unknown>>;
  centroid: LonLat;
  bounds: GeoBounds;
}

export interface PreparedCountry extends PreparedFeature {
  numeric: string | null;
  alpha2: string | null;
  alpha3: string | null;
}

export interface CountrySet {
  countries: readonly PreparedCountry[];
  get(codeOrName: string): PreparedCountry | undefined;
}

export interface GeoMarker<T = unknown> {
  id: string;
  coordinates: Coordinate;
  kind?: "city" | "airport" | "point" | (string & {});
  label?: string;
  /** Radius in viewBox units; default 3. */
  size?: number;
  color?: string;
  selected?: boolean;
  stroke?: string;
  /** Per-marker dot casing width in viewBox units. */
  strokeWidth?: number;
  data?: T;
}

export interface GeoRoute<T = unknown> {
  id: string;
  stops: Coordinate[];
  geometry?: "great-circle" | "straight";
  arc?: number;
  color?: string;
  width?: number;
  dashed?: boolean;
  opacity?: number;
  data?: T;
}

export interface LiveObject<T = unknown> {
  id: string;
  coordinates: Coordinate;
  heading?: number;
  label?: string;
  color?: string;
  trail?: Coordinate[];
  data?: T;
}

export const CountryPattern = {
  Hatch: "hatch",
  Dots: "dots",
} as const;
export type CountryPattern = (typeof CountryPattern)[keyof typeof CountryPattern];

export interface CountryHover {
  country: PreparedCountry;
  point: [x: number, y: number];
}

export interface CountryHoverAnimation {
  /** Fade duration in milliseconds. Default 140. `0` disables the transition. */
  durationMs?: number;
  /** CSS easing function for the fade. Default `"ease-out"`. */
  easing?: string;
}

export interface CountriesLayerProps {
  data: CountrySet;
  fill?: (country: PreparedCountry) => string | undefined;
  outline?: Outline | ((country: PreparedCountry) => Outline | undefined);
  selectedOutline?: Outline;
  pattern?: (country: PreparedCountry) => CountryPattern | undefined;
  disabled?: (country: PreparedCountry) => boolean;
  selectedId?: string | null;
  onSelect?: (country: PreparedCountry | null) => void;
  onHover?: (hover: CountryHover | null) => void;
  hover?: CountryHoverAnimation | false;
  /** Defaults to `true`, except when `onHover` is set, so the browser tooltip doesn't double up with `GeoTooltip`. */
  nativeTitle?: boolean;
}

export interface LiveLayerProps<T = unknown> {
  objects: LiveObject<T>[];
  /** Duration of the tween between successive position updates. Default 1000. */
  transitionMs?: number;
}

export const FlatProjectionKind = {
  NaturalEarth1: "naturalEarth1",
  Mercator: "mercator",
  EqualEarth: "equalEarth",
} as const;
export type FlatProjectionKind = (typeof FlatProjectionKind)[keyof typeof FlatProjectionKind];
