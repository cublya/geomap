import * as React from "react";
import {
  cx,
  GeoPreset,
  GeoPalette,
  type GeoTheme,
} from "../theme";
import { useControlSurface } from "./use-control-surface";

export interface CameraControlsHandle {
  zoomIn(): void;
  zoomOut(): void;
  reset(): void;
}

export interface GeoControlsClassNames {
  root?: string;
  button?: string;
  /** Applied to the zoom-in button only (after `button`). */
  zoomIn?: string;
  /** Applied to the zoom-out button only (after `button`). */
  zoomOut?: string;
  /** Applied to the reset button only (after `button`). */
  reset?: string;
  /** Applied to the fullscreen button only (after `button`). */
  fullscreen?: string;
}

export interface GeoControlsIcons {
  zoomIn?: React.ReactNode;
  zoomOut?: React.ReactNode;
  reset?: React.ReactNode;
  /** Fullscreen button while not fullscreen (press → enter). */
  fullscreenEnter?: React.ReactNode;
  fullscreenExit?: React.ReactNode;
}

export type GeoControlKey = "zoomIn" | "zoomOut" | "reset" | "fullscreen";

export interface GeoControlButtonSlot {
  key: GeoControlKey;
  part: "zoom-in" | "zoom-out" | "reset" | "fullscreen";
  label: string;
  button: React.ReactElement<React.ButtonHTMLAttributes<HTMLButtonElement>>;
}

export const GeoViewMode = {
  Map: "map",
  Globe: "globe",
} as const;
export type GeoViewMode = (typeof GeoViewMode)[keyof typeof GeoViewMode];

export type FullscreenTarget =
  | React.RefObject<HTMLElement | null>
  | HTMLElement
  | (() => HTMLElement | null);

export interface GeoControlsProps {
  camera?: CameraControlsHandle;
  preset?: GeoPreset;
  palette?: GeoPalette;
  theme?: Partial<GeoTheme>;
  orientation?: "vertical" | "horizontal";
  layout?: "separate" | "segmented";
  fullscreen?: FullscreenTarget;
  classNames?: GeoControlsClassNames;
  icons?: GeoControlsIcons;
  wrapButton?: (slot: GeoControlButtonSlot) => React.ReactNode;
  nativeTitle?: boolean;
  className?: string;
  style?: React.CSSProperties;
  labels?: {
    zoomIn?: string;
    zoomOut?: string;
    reset?: string;
    enterFullscreen?: string;
    exitFullscreen?: string;
  };
}

type IconKind =
  | "zoomIn"
  | "zoomOut"
  | "reset"
  | "fullscreenEnter"
  | "fullscreenExit"
  | "globe"
  | "map";

function Icon({ kind }: { kind: IconKind }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {kind === "zoomIn" && <path d="M8 3.5v9M3.5 8h9" />}
      {kind === "zoomOut" && <path d="M3.5 8h9" />}
      {kind === "reset" && <path d="M12.5 8a4.5 4.5 0 1 1-1.32-3.18M12.5 3.1v2.5H10" />}
      {kind === "fullscreenEnter" && (
        <path d="M6 2.5H3.5a1 1 0 0 0-1 1V6M10 2.5h2.5a1 1 0 0 1 1 1V6M13.5 10v2.5a1 1 0 0 1-1 1H10M6 13.5H3.5a1 1 0 0 1-1-1V10" />
      )}
      {kind === "fullscreenExit" && (
        <path d="M2.5 5.5H5a1 1 0 0 0 1-1V2M10 2v2.5a1 1 0 0 0 1 1h2.5M13.5 10.5H11a1 1 0 0 0-1 1V14M6 14v-2.5a1 1 0 0 0-1-1H2.5" />
      )}
      {kind === "globe" && (
        <>
          <circle cx="8" cy="8" r="5.5" />
          <path d="M2.5 8h11M8 2.5c1.9 1.5 1.9 9.5 0 11M8 2.5c-1.9 1.5-1.9 9.5 0 11" />
        </>
      )}
      {kind === "map" && (
        <path d="M2.5 4.3 6 3l4 1.7 3.5-1.3v8.3L10 13l-4-1.7-3.5 1.3zM6 3v8.3M10 4.7V13" />
      )}
    </svg>
  );
}

const CONTROL_SHADOW =
  "0 1px 2px oklch(0.15 0.02 260 / 0.12), 0 6px 16px oklch(0.15 0.02 260 / 0.1)";

export function GeoControls({
  camera,
  preset = GeoPreset.None,
  palette = GeoPalette.Filled,
  theme,
  orientation = "vertical",
  layout = "separate",
  fullscreen,
  classNames,
  icons,
  wrapButton,
  nativeTitle,
  className,
  style,
  labels,
}: GeoControlsProps) {
  const { t, styled } = useControlSurface(preset, palette, theme);
  const horizontal = orientation === "horizontal";
  const segmented = layout === "segmented";
  const border = t.controlBorder ?? "transparent";
  const showNativeTitle = nativeTitle ?? !wrapButton;

  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const resolveFullscreenTarget = React.useCallback((): HTMLElement | null => {
    if (!fullscreen) return null;
    if (typeof fullscreen === "function") return fullscreen();
    if (typeof HTMLElement !== "undefined" && fullscreen instanceof HTMLElement) return fullscreen;
    return (fullscreen as React.RefObject<HTMLElement | null>).current;
  }, [fullscreen]);

  React.useEffect(() => {
    if (!fullscreen || typeof document === "undefined") return;
    const sync = () => {
      const el = resolveFullscreenTarget();
      setIsFullscreen(document.fullscreenElement != null && (el == null || document.fullscreenElement === el));
    };
    sync();
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, [fullscreen, resolveFullscreenTarget]);

  const toggleFullscreen = React.useCallback(() => {
    if (typeof document === "undefined") return;
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
      return;
    }
    const el = resolveFullscreenTarget();
    void el?.requestFullscreen?.().catch(() => {});
  }, [resolveFullscreenTarget]);

  const buttons: Array<{
    key: GeoControlKey;
    part: GeoControlButtonSlot["part"];
    label: string;
    icon: IconKind;
    action: () => void;
    pressed?: boolean;
  }> = [];
  if (camera) {
    buttons.push(
      { key: "zoomIn", part: "zoom-in", label: labels?.zoomIn ?? "Zoom in", icon: "zoomIn", action: () => camera.zoomIn() },
      { key: "zoomOut", part: "zoom-out", label: labels?.zoomOut ?? "Zoom out", icon: "zoomOut", action: () => camera.zoomOut() },
      { key: "reset", part: "reset", label: labels?.reset ?? "Reset view", icon: "reset", action: () => camera.reset() },
    );
  }
  if (fullscreen) {
    buttons.push({
      key: "fullscreen",
      part: "fullscreen",
      label: isFullscreen
        ? labels?.exitFullscreen ?? "Exit fullscreen"
        : labels?.enterFullscreen ?? "Enter fullscreen",
      icon: isFullscreen ? "fullscreenExit" : "fullscreenEnter",
      action: toggleFullscreen,
      pressed: isFullscreen,
    });
  }

  let rootStyle: React.CSSProperties | undefined = style;
  if (styled) {
    const frame: React.CSSProperties = {
      display: "inline-flex",
      flexDirection: horizontal ? "row" : "column",
    };
    rootStyle = segmented
      ? {
          ...frame,
          background: t.controlBg,
          border: `1px solid ${border}`,
          borderRadius: 10,
          overflow: "hidden",
          boxShadow: CONTROL_SHADOW,
          ...style,
        }
      : { ...frame, gap: 5, ...style };
  }

  return (
    <div
      role="group"
      aria-label="Map controls"
      data-geomap-part="controls"
      data-geomap-orientation={orientation}
      data-geomap-layout={layout}
      className={cx("geomap-controls", classNames?.root, className)}
      style={rootStyle}
    >
      {buttons.map(({ key, part, label, icon, action, pressed }, i) => {
        let buttonStyle: React.CSSProperties | undefined;
        if (styled) {
          const base: React.CSSProperties = {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 30,
            height: 30,
            padding: 0,
            color: t.controlInk,
            cursor: "pointer",
            transition: "background 120ms ease, box-shadow 120ms ease",
          };
          buttonStyle = segmented
            ? {
                ...base,
                border: "none",
                background: "transparent",
                ...(i > 0 &&
                  (horizontal
                    ? { borderLeft: `1px solid ${border}` }
                    : { borderTop: `1px solid ${border}` })),
              }
            : {
                ...base,
                background: t.controlBg,
                border: `1px solid ${border}`,
                borderRadius: 8,
                boxShadow: CONTROL_SHADOW,
              };
        }
        const button = (
          <button
            type="button"
            aria-label={label}
            aria-pressed={pressed}
            title={showNativeTitle ? label : undefined}
            data-geomap-part={part}
            data-geomap-fullscreen={key === "fullscreen" ? (pressed ? "on" : "off") : undefined}
            className={cx("geomap-controls__button", classNames?.button, classNames?.[key])}
            onClick={action}
            style={buttonStyle}
          >
            {icons?.[icon as keyof GeoControlsIcons] ?? <Icon kind={icon} />}
          </button>
        );
        return (
          <React.Fragment key={key}>
            {wrapButton ? wrapButton({ key, part, label, button }) : button}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export interface GeoViewToggleClassNames {
  root?: string;
  option?: string;
  /** The flat-map option only (after `option`). */
  map?: string;
  /** The globe option only (after `option`). */
  globe?: string;
}

/** Per-glyph render slots for {@link GeoViewToggle}; unset slots keep the default SVG. */
export interface GeoViewToggleIcons {
  map?: React.ReactNode;
  globe?: React.ReactNode;
}

export interface GeoViewToggleOptionSlot {
  mode: GeoViewMode;
  part: "view-toggle-map" | "view-toggle-globe";
  label: string;
  active: boolean;
  option: React.ReactElement<React.ButtonHTMLAttributes<HTMLButtonElement>>;
}

export interface GeoViewToggleProps {
  mode: GeoViewMode;
  onModeChange: (mode: GeoViewMode) => void;
  /** Match the map's preset for a consistent look; default "none" renders bare. */
  preset?: GeoPreset;
  palette?: GeoPalette;
  theme?: Partial<GeoTheme>;
  /** Lay the two options in a row (default) or a column. */
  orientation?: "horizontal" | "vertical";
  classNames?: GeoViewToggleClassNames;
  className?: string;
  icons?: GeoViewToggleIcons;
  wrapOption?: (slot: GeoViewToggleOptionSlot) => React.ReactNode;
  nativeTitle?: boolean;
  style?: React.CSSProperties;
  labels?: { map?: string; globe?: string };
}

export function GeoViewToggle({
  mode,
  onModeChange,
  preset = GeoPreset.None,
  palette = GeoPalette.Filled,
  theme,
  orientation = "horizontal",
  classNames,
  className,
  icons,
  wrapOption,
  nativeTitle,
  style,
  labels,
}: GeoViewToggleProps) {
  const { t, styled } = useControlSurface(preset, palette, theme);
  const horizontal = orientation === "horizontal";
  const border = t.controlBorder ?? "transparent";
  const showNativeTitle = nativeTitle ?? !wrapOption;

  const options: Array<{ id: GeoViewMode; label: string; icon: IconKind; slot?: string }> = [
    { id: GeoViewMode.Map, label: labels?.map ?? "Flat map", icon: "map", slot: classNames?.map },
    { id: GeoViewMode.Globe, label: labels?.globe ?? "Globe", icon: "globe", slot: classNames?.globe },
  ];

  let rootStyle: React.CSSProperties | undefined = style;
  if (styled) {
    rootStyle = {
      display: "inline-flex",
      flexDirection: horizontal ? "row" : "column",
      gap: 2,
      padding: 3,
      background: t.controlBg,
      border: `1px solid ${border}`,
      borderRadius: 12,
      boxShadow: CONTROL_SHADOW,
      ...style,
    };
  }

  return (
    <div
      role="radiogroup"
      aria-label="Map view"
      data-geomap-part="view-toggle"
      data-geomap-orientation={orientation}
      data-geomap-view={mode}
      className={cx("geomap-view-toggle", classNames?.root, className)}
      style={rootStyle}
    >
      {options.map(({ id, label, icon, slot }) => {
        const active = id === mode;
        const part = `view-toggle-${id}` as GeoViewToggleOptionSlot["part"];
        let optionStyle: React.CSSProperties | undefined;
        if (styled) {
          optionStyle = {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 30,
            height: 30,
            padding: 0,
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            transition: "background 120ms ease, color 120ms ease",
            color: active ? t.controlInk : `color-mix(in oklch, ${t.controlInk} 55%, transparent)`,
            background: active
              ? `color-mix(in oklch, ${t.controlInk} 12%, ${t.controlBg})`
              : "transparent",
            ...(active && { boxShadow: `inset 0 0 0 1px ${border}` }),
          };
        }
        const option = (
          <button
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={showNativeTitle ? label : undefined}
            data-geomap-part={part}
            data-geomap-active={active ? "" : undefined}
            className={cx("geomap-view-toggle__option", classNames?.option, slot)}
            onClick={() => onModeChange(id)}
            style={optionStyle}
          >
            {icons?.[id] ?? <Icon kind={icon} />}
          </button>
        );
        return (
          <React.Fragment key={id}>
            {wrapOption ? wrapOption({ mode: id, part, label, active, option }) : option}
          </React.Fragment>
        );
      })}
    </div>
  );
}
