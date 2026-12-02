export type {
  Coordinate,
  CountriesLayerProps,
  CountryHover,
  CountryHoverAnimation,
  CountrySet,
  GeoBounds,
  GeoRenderer,
  GeoMarker,
  GeoRoute,
  LiveObject,
  LonLat,
  PreparedCountry,
  PreparedFeature,
  Rotation,
} from "./types";

export { CountryPattern, FlatProjectionKind } from "./types";

export {
  cx,
  presets,
  resolveTheme,
  GeoPreset,
  GeoPalette,
  type GeoTheme,
  type ResolvedGeoTheme,
} from "./theme";

export {
  OutlineMode,
  resolveOutline,
  type Outline,
  type OutlineStyle,
  type ResolvedOutline,
} from "./core/outline";

export {
  angularDistance,
  bearingBetween,
  geographicBounds,
  greatCirclePoints,
  haversineKm,
  interpolateGreatCircle,
  shortestAngleDelta,
  sphericalCentroid,
  toLonLat,
} from "./core/coords";

export { lookupIso, normalizeName, resolveCountryName, type IsoCountry } from "./core/iso";
export { ISO_3166_1, type IsoRow } from "./core/iso-data";

export {
  prepareCountries,
  type CountryFeature,
  type CountrySource,
  type PrepareCountriesOptions,
} from "./core/geodata";

export {
  configureGlobe,
  createFlatProjection,
  createGlobeProjection,
  type FlatProjectionOptions,
  type GlobeProjectionResult,
  type ProjectionInput,
  type Size,
} from "./core/projections";

export {
  arcControlPoint,
  arcPath,
  projectRoutePoints,
  routeLineString,
  routePoints,
  screenRoutePath,
  type ScreenPoint,
} from "./core/routes";

export {
  createMapCamera,
  FlyCurve,
  type FitOptions,
  type FitTarget,
  type FlyToOptions,
  type MapCamera,
  type MapCameraOptions,
  type MapView,
} from "./core/camera-map";
export {
  createGlobeCamera,
  type GlobeCamera,
  type GlobeCameraOptions,
  type GlobeView,
} from "./core/camera-globe";

export {
  easeInOutQuad,
  prefersReducedMotion,
  startDecay,
  tween,
  type Cancel,
  type DecayOptions,
  type TweenOptions,
} from "./core/animation";

export { GeoMap, type GeoMapProps } from "./react/GeoMap";
export { GeoGlobe, type GeoGlobeProps } from "./react/GeoGlobe";
export { GeoView, type GeoViewProps } from "./react/GeoView";

export {
  CountriesLayer,
  GraticuleLayer,
  LiveLayer,
  MarkersLayer,
  RoutesLayer,
  type LiveLayerComponentProps,
  type MarkersLayerProps,
  type RoutesLayerProps,
} from "./react/layers";
export { useGeo, type GeoContextValue } from "./react/geo-context";

export {
  GeoControls,
  GeoViewMode,
  GeoViewToggle,
  type CameraControlsHandle,
  type GeoControlButtonSlot,
  type GeoControlKey,
  type GeoControlsProps,
  type GeoControlsClassNames,
  type GeoControlsIcons,
  type FullscreenTarget,
  type GeoViewToggleOptionSlot,
  type GeoViewToggleProps,
  type GeoViewToggleClassNames,
  type GeoViewToggleIcons,
} from "./react/controls";
export {
  flagEmoji,
  GeoFlagStyle,
  GeoTooltip,
  type GeoTooltipProps,
} from "./react/tooltip";

export {
  useGlobeCamera,
  useGlobeView,
  useMapCamera,
  useMapView,
} from "./react/use-cameras";
export { usePrefersReducedMotion } from "./react/use-reduced-motion";
export { clientToViewBox } from "./react/gestures";

export {
  escapeXml,
  renderStaticMapSvg,
  svgToDataUrl,
  svgToPngBlob,
  type PngOptions,
  type StaticMapOptions,
} from "./static/render-svg";
