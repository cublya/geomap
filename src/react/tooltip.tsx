import * as React from "react";
import {
  cx,
  GeoPreset,
  GeoPalette,
  type GeoTheme,
} from "../theme";
import { useControlSurface } from "./use-control-surface";

export const GeoFlagStyle = {
  None: "none",
  Emoji: "emoji",
  Image: "image",
  Icon: "icon",
} as const;
export type GeoFlagStyle = (typeof GeoFlagStyle)[keyof typeof GeoFlagStyle];

/** Default `<img>` source for `flagStyle="image"`, flagcdn.com SVGs. */
const defaultFlagSrc = (alpha2: string) => `https://flagcdn.com/${alpha2}.svg`;

/** Default `<span>` class for `flagStyle="icon"`, the flag-icons convention. */
const defaultFlagClassName = (alpha2: string) => `fi fi-${alpha2}`;

export interface GeoTooltipProps {
  point: [number, number] | null | undefined;
  preset?: GeoPreset;
  palette?: GeoPalette;
  theme?: Partial<GeoTheme>;
  flag?: string;
  flagStyle?: GeoFlagStyle;
  flagSrc?: (alpha2: string) => string;
  flagClassName?: (alpha2: string) => string;
  renderFlag?: (alpha2: string) => React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function flagEmoji(alpha2: string): string {
  const cc = alpha2.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return "";
  return String.fromCodePoint(...[...cc].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65));
}

function flagNodeFor(
  flag: string | undefined,
  flagStyle: GeoFlagStyle,
  flagSrc: (alpha2: string) => string,
  flagClassName: (alpha2: string) => string,
  renderFlag: ((alpha2: string) => React.ReactNode) | undefined,
): React.ReactNode {
  if (!flag) return null;
  const cc = flag.trim().toLowerCase();
  if (!/^[a-z]{2}$/.test(cc)) return null;
  if (renderFlag) return renderFlag(cc);
  if (flagStyle === GeoFlagStyle.Emoji) {
    const emoji = flagEmoji(cc);
    return emoji ? (
      <span data-geomap-part="tooltip-flag" aria-hidden style={{ fontSize: "1.1em", lineHeight: 1 }}>
        {emoji}
      </span>
    ) : null;
  }
  if (flagStyle === GeoFlagStyle.Icon) {
    return (
      <span data-geomap-part="tooltip-flag" aria-hidden className={flagClassName(cc)} />
    );
  }
  if (flagStyle === GeoFlagStyle.Image) {
    return (
      <img
        data-geomap-part="tooltip-flag"
        src={flagSrc(cc)}
        alt=""
        aria-hidden
        style={{ width: "1.25em", height: "auto", borderRadius: 2, display: "block" }}
      />
    );
  }
  return null;
}

export function GeoTooltip({
  point,
  preset = GeoPreset.None,
  palette = GeoPalette.Filled,
  theme,
  flag,
  flagStyle = GeoFlagStyle.None,
  flagSrc = defaultFlagSrc,
  flagClassName = defaultFlagClassName,
  renderFlag,
  children,
  className,
  style,
}: GeoTooltipProps) {
  const { t, styled } = useControlSurface(preset, palette, theme);
  if (!point || children == null) return null;
  const border = t.tooltipBorder ?? "transparent";
  const flagNode = flagNodeFor(flag, flagStyle, flagSrc, flagClassName, renderFlag);
  return (
    <div
      role="tooltip"
      data-geomap-part="tooltip"
      className={cx("geomap-tooltip", className)}
      style={{
        position: "fixed",
        left: point[0],
        top: point[1],
        transform: "translate(-50%, calc(-100% - 10px))",
        pointerEvents: "none",
        zIndex: 50,
        ...(styled && {
          maxWidth: 280,
          padding: "8px 12px",
          border: `1px solid ${border}`,
          borderRadius: 9,
          background: t.tooltipBg,
          color: t.tooltipInk,
          font: "500 13px/1.4 system-ui, -apple-system, sans-serif",
          letterSpacing: "0.01em",
          boxShadow:
            "0 1px 2px oklch(0.15 0.02 260 / 0.10), 0 6px 16px oklch(0.15 0.02 260 / 0.14)",
        }),
        ...style,
      }}
    >
      {flagNode ? (
        <span
          data-geomap-part="tooltip-content"
          style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
        >
          {flagNode}
          {children}
        </span>
      ) : (
        children
      )}
      {styled && (
        <span
          aria-hidden
          data-geomap-part="tooltip-caret"
          style={{
            position: "absolute",
            left: "50%",
            bottom: -5,
            width: 9,
            height: 9,
            background: t.tooltipBg,
            borderRight: `1px solid ${border}`,
            borderBottom: `1px solid ${border}`,
            transform: "translateX(-50%) rotate(45deg)",
          }}
        />
      )}
    </div>
  );
}
