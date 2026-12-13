"use client";

import { useId, useMemo, type CSSProperties, type RefObject } from "react";
import {
  EARTH_RADIUS_KM,
  SPACECRAFT,
  circularPeriodSeconds,
  craftColor,
  eccentricity,
  meanAltitudeKm,
  periodSeconds,
  radiusAtTrueAnomalyKm,
  semiMajorAxisKm,
  type Spacecraft,
  type SpacecraftId,
} from "./spacecraft";
import { useTheme } from "@/lib/theme";

const ELLIPSE_STEPS = 96;
const MONO: CSSProperties = { fontFamily: "var(--font-mono)" };

/** Map orbital polar coords (focus at Earth) into a padded SVG viewBox. */
function ellipsePoint(craft: Spacecraft, trueAnomalyRad: number, scale: number): { x: number; y: number } {
  const r = radiusAtTrueAnomalyKm(craft, trueAnomalyRad) * scale;
  return { x: r * Math.cos(trueAnomalyRad), y: -r * Math.sin(trueAnomalyRad) };
}

function orbitPath(craft: Spacecraft, scale: number): string {
  const parts: string[] = [];
  for (let i = 0; i <= ELLIPSE_STEPS; i++) {
    const nu = (i / ELLIPSE_STEPS) * Math.PI * 2;
    const { x, y } = ellipsePoint(craft, nu, scale);
    parts.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${parts.join(" ")} Z`;
}

/** Matches the SVG scale used by OrbitEllipseDiagram (view units per km). */
export function ellipseScale(craft: Spacecraft): number {
  return 42 / semiMajorAxisKm(craft);
}

export function setEllipseMarker(el: SVGCircleElement, craft: Spacecraft, trueAnomalyRad: number) {
  const { x, y } = ellipsePoint(craft, trueAnomalyRad, ellipseScale(craft));
  el.setAttribute("cx", x.toFixed(2));
  el.setAttribute("cy", y.toFixed(2));
}

function labelY(y: number, below: number, above: number): number {
  return y + (y >= 0 ? below : above);
}

export function OrbitEllipseDiagram({
  craft,
  labels,
  markerRef,
}: {
  craft: Spacecraft;
  labels: { perigee: string; apogee: string; earth: string };
  markerRef: RefObject<SVGCircleElement | null>;
}) {
  const titleId = useId();
  const a = semiMajorAxisKm(craft);
  const e = eccentricity(craft);
  const scale = ellipseScale(craft);
  const color = craftColor(craft, useTheme());
  const earthR = EARTH_RADIUS_KM * scale;
  const path = useMemo(() => orbitPath(craft, scale), [craft, scale]);
  const perigee = ellipsePoint(craft, 0, scale);
  const apogee = ellipsePoint(craft, Math.PI, scale);
  const pad = earthR + 16;
  const minX = Math.min(perigee.x, apogee.x, -earthR) - pad;
  const maxX = Math.max(perigee.x, apogee.x, earthR) + pad;
  const minY = Math.min(perigee.y, apogee.y, -earthR) - pad * 0.6;
  const maxY = Math.max(perigee.y, apogee.y, earthR) + pad * 0.6;

  return (
    <svg
      viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`}
      className="h-auto w-full"
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>
        {labels.perigee} {craft.perigeeKm} · {labels.apogee} {craft.apogeeKm}
      </title>
      <circle
        cx={0}
        cy={0}
        r={earthR}
        fill="color-mix(in srgb, var(--color-cyan) 18%, transparent)"
        stroke="color-mix(in srgb, var(--color-cyan) 55%, var(--color-fg-3))"
        strokeWidth={0.9}
      />
      <text
        x={0}
        y={earthR * 0.18}
        textAnchor="middle"
        fill="var(--color-fg-2)"
        style={{ ...MONO, fontSize: 5.5 }}
      >
        {labels.earth}
      </text>
      <path d={path} fill="none" stroke={color} strokeWidth={1.6} strokeOpacity={0.95} />
      <circle cx={perigee.x} cy={perigee.y} r={2.1} fill={color} opacity={0.85} />
      <circle cx={apogee.x} cy={apogee.y} r={2.1} fill={color} opacity={0.55} />
      <text
        x={perigee.x}
        y={labelY(perigee.y, 9, -5)}
        textAnchor="middle"
        fill="var(--color-fg-2)"
        style={{ ...MONO, fontSize: 5.25 }}
      >
        {labels.perigee}
      </text>
      <text
        x={apogee.x}
        y={labelY(apogee.y, 9, -5)}
        textAnchor="middle"
        fill="var(--color-fg-2)"
        style={{ ...MONO, fontSize: 5.25 }}
      >
        {labels.apogee}
      </text>
      <circle
        ref={markerRef}
        cx={perigee.x}
        cy={perigee.y}
        r={3.4}
        fill={color}
        stroke="var(--color-fg-0)"
        strokeWidth={0.85}
      />
      {e > 0.01 ? (
        <line
          x1={-a * e * scale}
          y1={0}
          x2={0}
          y2={0}
          stroke="var(--color-fg-4)"
          strokeWidth={0.6}
          strokeDasharray="2 2"
        />
      ) : null}
    </svg>
  );
}

/**
 * Inclination as a true geometric angle: equator + orbit plane at inclinationDeg
 * (1:1 in a square viewBox), with a small Earth showing the latitude band the
 * craft can reach (±i°).
 */
export function InclinationDiagram({
  inclinationDeg,
  labels,
}: {
  inclinationDeg: number;
  labels: { equator: string; orbit: string; angle: string; latitudes: string };
}) {
  const reactId = useId().replace(/:/g, "");
  const titleId = `${reactId}-tilt-title`;
  const clipId = `${reactId}-tilt-globe`;
  const size = 200;
  const cx = 108;
  const cy = 108;
  const len = 64;
  const rad = (inclinationDeg * Math.PI) / 180;
  const clamped = Math.min(Math.max(inclinationDeg, 0), 90);
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const arcR = 30;
  const tipX = cx + cos * len;
  const tipY = cy - sin * len;
  const baseX = cx - cos * len;
  const baseY = cy + sin * len;
  const arcEndX = cx + cos * arcR;
  const arcEndY = cy - sin * arcR;
  const labelAngle = rad / 2;
  const labelR = arcR + 16;
  const labelX = cx + Math.cos(labelAngle) * labelR;
  const labelYPos = cy - Math.sin(labelAngle) * labelR;

  // Globe inset: y = −R·sin(lat); band from −i to +i.
  const globeCx = 44;
  const globeCy = 108;
  const globeR = 34;
  const latY = (latDeg: number) => globeCy - Math.sin((latDeg * Math.PI) / 180) * globeR;
  const bandTop = latY(clamped);
  const bandBot = latY(-clamped);
  const bandH = Math.max(2, bandBot - bandTop);

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto h-auto w-full max-w-[16rem]" role="img" aria-labelledby={titleId}>
      <title id={titleId}>
        {labels.angle} {inclinationDeg.toFixed(1)}°
      </title>
      {/* Latitude-band globe */}
      <circle
        cx={globeCx}
        cy={globeCy}
        r={globeR}
        fill="color-mix(in srgb, var(--color-cyan) 14%, transparent)"
        stroke="color-mix(in srgb, var(--color-cyan) 50%, var(--color-fg-3))"
        strokeWidth={1.1}
      />
      <clipPath id={clipId}>
        <circle cx={globeCx} cy={globeCy} r={globeR} />
      </clipPath>
      <rect
        x={globeCx - globeR}
        y={bandTop}
        width={globeR * 2}
        height={bandH}
        fill="color-mix(in srgb, var(--color-cyan) 38%, transparent)"
        clipPath={`url(#${clipId})`}
      />
      <line
        x1={globeCx - globeR + 2}
        y1={globeCy}
        x2={globeCx + globeR - 2}
        y2={globeCy}
        stroke="var(--color-fg-3)"
        strokeWidth={0.9}
        strokeDasharray="2 2"
      />
      <text
        x={globeCx}
        y={globeCy + globeR + 12}
        textAnchor="middle"
        fill="var(--color-fg-3)"
        style={{ ...MONO, fontSize: 8 }}
      >
        {labels.latitudes}
      </text>

      {/* Equator / orbit plane */}
      <line x1={cx - 72} y1={cy} x2={cx + 72} y2={cy} stroke="var(--color-fg-3)" strokeWidth={1.4} />
      <text x={cx + 72} y={cy + 14} textAnchor="end" fill="var(--color-fg-3)" style={{ ...MONO, fontSize: 9 }}>
        {labels.equator}
      </text>
      <line x1={baseX} y1={baseY} x2={tipX} y2={tipY} stroke="var(--color-cyan)" strokeWidth={2.2} strokeLinecap="round" />
      <text
        x={tipX + (cos > 0.2 ? 4 : -4)}
        y={tipY - 6}
        textAnchor={cos > 0.2 ? "start" : "end"}
        fill="var(--color-fg-1)"
        style={{ ...MONO, fontSize: 9 }}
      >
        {labels.orbit}
      </text>
      <path
        d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${arcEndX} ${arcEndY}`}
        fill="none"
        stroke="var(--color-fg-2)"
        strokeWidth={1.4}
      />
      <text
        x={labelX}
        y={labelYPos}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="var(--color-fg-0)"
        style={{ ...MONO, fontSize: 12, fontWeight: 600 }}
      >
        {inclinationDeg.toFixed(1)}°
      </text>
      <circle cx={cx} cy={cy} r={3.2} fill="var(--color-fg-0)" />
    </svg>
  );
}

const CHART_FRAME = {
  width: 280,
  height: 150,
  pad: { l: 36, r: 12, t: 14, b: 28 },
  curveSteps: 40,
} as const;

const CHART_FALLBACK = { altMin: 120, altMax: 1000, periodMin: 84, periodMax: 110 } as const;

function chartBounds(ids: readonly SpacecraftId[]) {
  if (ids.length === 0) return { ...CHART_FALLBACK };

  let altMin = Infinity;
  let altMax = -Infinity;
  let periodMin = Infinity;
  let periodMax = -Infinity;
  for (const id of ids) {
    const craft = SPACECRAFT[id];
    const meanAlt = meanAltitudeKm(craft);
    const periodMinutes = periodSeconds(craft) / 60;
    altMin = Math.min(altMin, meanAlt);
    altMax = Math.max(altMax, meanAlt);
    periodMin = Math.min(periodMin, periodMinutes);
    periodMax = Math.max(periodMax, periodMinutes);
  }
  const altPad = Math.max(80, (altMax - altMin) * 0.18);
  const periodPad = Math.max(4, (periodMax - periodMin) * 0.18);
  return {
    altMin: Math.max(80, altMin - altPad),
    altMax: altMax + altPad,
    periodMin: Math.max(80, periodMin - periodPad),
    periodMax: periodMax + periodPad,
  };
}

export function PeriodAltitudeChart({
  selected,
  ids,
  onSelect,
  labels,
  formatAltitude,
  formatPeriod,
}: {
  selected: SpacecraftId;
  ids: readonly SpacecraftId[];
  onSelect: (id: SpacecraftId) => void;
  labels: { altitude: string; period: string };
  formatAltitude: (km: number) => string;
  formatPeriod: (min: number) => string;
}) {
  const titleId = useId();
  const theme = useTheme();
  const { width, height, pad, curveSteps } = CHART_FRAME;
  const plotW = width - pad.l - pad.r;
  const plotH = height - pad.t - pad.b;
  const bounds = useMemo(() => chartBounds(ids), [ids]);
  const { altMin, altMax, periodMin, periodMax } = bounds;

  const curve = useMemo(() => {
    const parts: string[] = [];
    for (let i = 0; i <= curveSteps; i++) {
      const alt = altMin + ((altMax - altMin) * i) / curveSteps;
      const x = pad.l + ((alt - altMin) / (altMax - altMin)) * plotW;
      const y =
        pad.t +
        (1 - (circularPeriodSeconds(alt) / 60 - periodMin) / (periodMax - periodMin)) * plotH;
      parts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return parts.join(" ");
  }, [altMin, altMax, periodMin, periodMax, curveSteps, pad.l, pad.t, plotW, plotH]);

  const points = ids.map((id) => {
    const craft = SPACECRAFT[id];
    const meanAlt = meanAltitudeKm(craft);
    const periodMinutes = periodSeconds(craft) / 60;
    return {
      id,
      color: craftColor(craft, theme),
      meanAlt,
      periodMinutes,
      x: pad.l + ((meanAlt - altMin) / (altMax - altMin)) * plotW,
      y: pad.t + (1 - (periodMinutes - periodMin) / (periodMax - periodMin)) * plotH,
    };
  });

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-labelledby={titleId}>
      <title id={titleId}>
        {labels.period} · {labels.altitude}
      </title>
      <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + plotH} stroke="var(--color-fg-4)" strokeWidth={1} />
      <line
        x1={pad.l}
        y1={pad.t + plotH}
        x2={pad.l + plotW}
        y2={pad.t + plotH}
        stroke="var(--color-fg-4)"
        strokeWidth={1}
      />
      <text
        x={pad.l + plotW / 2}
        y={height - 6}
        textAnchor="middle"
        fill="var(--color-fg-3)"
        style={{ ...MONO, fontSize: 9 }}
      >
        {labels.altitude}
      </text>
      <text
        x={12}
        y={pad.t + plotH / 2}
        textAnchor="middle"
        transform={`rotate(-90 12 ${pad.t + plotH / 2})`}
        fill="var(--color-fg-3)"
        style={{ ...MONO, fontSize: 9 }}
      >
        {labels.period}
      </text>
      <path
        d={curve}
        fill="none"
        stroke="color-mix(in srgb, var(--color-cyan) 65%, var(--color-fg-3))"
        strokeWidth={1.6}
        strokeOpacity={0.85}
      />
      {points.map((p) => {
        const active = p.id === selected;
        return (
          <circle
            key={p.id}
            cx={p.x}
            cy={p.y}
            r={active ? 7 : 5}
            fill={p.color}
            stroke={active ? "var(--color-fg-0)" : "color-mix(in srgb, var(--color-fg-0) 25%, transparent)"}
            strokeWidth={active ? 1.5 : 1}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`${p.id} ${formatAltitude(p.meanAlt)} ${formatPeriod(p.periodMinutes)}`}
            aria-pressed={active}
            onClick={() => onSelect(p.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect(p.id);
              }
            }}
          />
        );
      })}
    </svg>
  );
}

/** Tiny craft glyphs for photo fallback. */
export function CraftGlyph({ id, color }: { id: SpacecraftId; color: string }) {
  switch (id) {
    case "sputnik-1":
      return (
        <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
          <circle cx="16" cy="16" r="6" fill={color} />
          <line x1="4" y1="8" x2="12" y2="13" stroke={color} strokeWidth="1.5" />
          <line x1="28" y1="8" x2="20" y2="13" stroke={color} strokeWidth="1.5" />
          <line x1="4" y1="24" x2="12" y2="19" stroke={color} strokeWidth="1.5" />
          <line x1="28" y1="24" x2="20" y2="19" stroke={color} strokeWidth="1.5" />
        </svg>
      );
    case "explorer-1":
      return (
        <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
          <rect x="13" y="4" width="6" height="22" rx="2" fill={color} />
          <line x1="6" y1="10" x2="13" y2="12" stroke={color} strokeWidth="1.4" />
          <line x1="26" y1="10" x2="19" y2="12" stroke={color} strokeWidth="1.4" />
          <line x1="6" y1="22" x2="13" y2="20" stroke={color} strokeWidth="1.4" />
          <line x1="26" y1="22" x2="19" y2="20" stroke={color} strokeWidth="1.4" />
        </svg>
      );
    case "tiros-1":
      return (
        <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
          <circle cx="16" cy="16" r="8" fill={color} />
          <circle cx="16" cy="16" r="3.5" fill="var(--color-surface-1)" />
          <rect x="14.5" y="4" width="3" height="4" fill={color} opacity="0.85" />
        </svg>
      );
    case "vostok-1":
      return (
        <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
          <ellipse cx="16" cy="14" rx="7" ry="9" fill={color} />
          <rect x="13" y="22" width="6" height="5" rx="1" fill={color} opacity="0.75" />
        </svg>
      );
    case "telstar-1":
      return (
        <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
          <circle cx="16" cy="16" r="7.5" fill={color} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = ((i * 60 - 90) * Math.PI) / 180;
            return (
              <circle
                key={i}
                cx={16 + Math.cos(a) * 4.2}
                cy={16 + Math.sin(a) * 4.2}
                r="1.1"
                fill="var(--color-surface-1)"
                opacity="0.85"
              />
            );
          })}
        </svg>
      );
    case "hubble":
      return (
        <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
          <rect x="11" y="6" width="10" height="20" rx="3" fill={color} />
          <rect x="4" y="12" width="8" height="3" fill={color} opacity="0.7" />
          <rect x="20" y="12" width="8" height="3" fill={color} opacity="0.7" />
          <circle cx="16" cy="12" r="3" fill="var(--color-surface-1)" />
        </svg>
      );
    case "envisat":
      return (
        <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
          <rect x="7" y="12" width="18" height="8" rx="2" fill={color} />
          <rect x="4" y="9" width="5" height="14" rx="1" fill={color} opacity="0.8" />
          <rect x="23" y="10" width="5" height="12" rx="1" fill={color} opacity="0.75" />
          <rect x="11" y="8" width="10" height="3" rx="1" fill={color} opacity="0.7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
          <rect x="8" y="12" width="16" height="8" rx="2" fill={color} />
          <rect x="6" y="10" width="4" height="12" rx="1" fill={color} opacity="0.8" />
          <rect x="22" y="10" width="4" height="12" rx="1" fill={color} opacity="0.8" />
          <rect x="12" y="8" width="8" height="3" rx="1" fill={color} opacity="0.7" />
        </svg>
      );
  }
}
