"use client";
import { useMemo, type RefObject } from "react";
import { ISCO, PHOTON_SPHERE, effectivePotential } from "./physics";

const W = 300;
const H = 150;
const PAD = { left: 10, right: 10, top: 12, bottom: 22 };
const R_MIN = 1;
const R_MAX = 30;

const xOf = (r: number) =>
  PAD.left + (Math.log(r / R_MIN) / Math.log(R_MAX / R_MIN)) * (W - PAD.left - PAD.right);

export interface PotentialScale {
  top: number;
  bottom: number;
}

export function potentialScale(L: number, E: number): PotentialScale {
  let peak = 1;
  for (let i = 0; i <= 200; i++) {
    const r = R_MIN * (R_MAX / R_MIN) ** (i / 200);
    peak = Math.max(peak, effectivePotential(r, L));
  }
  const top = Math.min(1.7, Math.max(peak, E * E) * 1.06 + 0.02);
  return { top, bottom: Math.max(0, Math.min(0.75, E * E - 0.15)) };
}

export const yOf = (v: number, scale: PotentialScale) =>
  PAD.top + (1 - (v - scale.bottom) / (scale.top - scale.bottom)) * (H - PAD.top - PAD.bottom);

/** Moves the marker to radius r on the energy line; call every frame. */
export function setPotentialMarker(marker: SVGCircleElement, r: number) {
  const x = xOf(Math.min(R_MAX, Math.max(R_MIN, r)));
  marker.setAttribute("cx", x.toFixed(1));
}

/**
 * The particle's effective potential V(r) = (1 − r_s/r)(1 + L²/r²) and its
 * energy line E². It can only be where the line lies above the curve.
 */
export function PotentialDiagram({
  L,
  E,
  color,
  markerRef,
  labels,
}: {
  L: number;
  E: number;
  color: string;
  markerRef: RefObject<SVGCircleElement | null>;
  labels: { potential: string; energy: string; photonSphere: string; isco: string; radius: string };
}) {
  const scale = useMemo(() => potentialScale(L, E), [L, E]);
  const path = useMemo(() => {
    const parts: string[] = [];
    for (let i = 0; i <= 240; i++) {
      const r = R_MIN * (R_MAX / R_MIN) ** (i / 240);
      const v = Math.max(scale.bottom - 0.2, Math.min(scale.top + 0.2, effectivePotential(r, L)));
      parts.push(`${i === 0 ? "M" : "L"}${xOf(r).toFixed(1)},${yOf(v, scale).toFixed(1)}`);
    }
    return parts.join(" ");
  }, [L, scale]);
  const energyY = yOf(Math.min(E * E, scale.top), scale);
  const floor = H - PAD.bottom;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={labels.potential} className="block h-auto w-full" direction="ltr">
      <defs>
        <clipPath id="bh-potential-clip">
          <rect x={PAD.left} y={PAD.top - 4} width={W - PAD.left - PAD.right} height={H - PAD.top - PAD.bottom + 4} />
        </clipPath>
      </defs>
      <line x1={PAD.left} x2={W - PAD.right} y1={floor} y2={floor} stroke="var(--color-fg-4)" strokeWidth={1} />
      {[
        { r: PHOTON_SPHERE, label: labels.photonSphere, color: "var(--color-magenta)" },
        { r: ISCO, label: labels.isco, color: "var(--color-amber)" },
      ].map((tick) => (
        <g key={tick.r}>
          <line
            x1={xOf(tick.r)}
            x2={xOf(tick.r)}
            y1={PAD.top}
            y2={floor}
            stroke={tick.color}
            strokeOpacity={0.45}
            strokeDasharray="2 3"
          />
          <text x={xOf(tick.r)} y={H - 7} textAnchor="middle" fontSize={9} fill={tick.color} fontFamily="var(--font-mono)">
            {tick.label}
          </text>
        </g>
      ))}
      <text x={W - PAD.right} y={H - 7} textAnchor="end" fontSize={9} fill="var(--color-fg-3)" fontFamily="var(--font-mono)">
        {labels.radius} →
      </text>
      <g clipPath="url(#bh-potential-clip)">
        <path d={path} fill="none" stroke="var(--color-fg-1)" strokeWidth={1.5} />
        <line
          x1={PAD.left}
          x2={W - PAD.right}
          y1={energyY}
          y2={energyY}
          stroke={color}
          strokeWidth={1.25}
          strokeDasharray="5 3"
        />
      </g>
      <text x={PAD.left + 4} y={PAD.top + 8} fontSize={9} fill="var(--color-fg-2)" fontFamily="var(--font-mono)">
        V(r)
      </text>
      <text x={W - PAD.right - 4} y={energyY - 4} textAnchor="end" fontSize={9} fill={color} fontFamily="var(--font-mono)">
        {labels.energy}
      </text>
      <circle ref={markerRef} cx={-20} cy={energyY} r={4.5} fill={color} stroke="var(--color-bg-0)" strokeWidth={1.5} />
    </svg>
  );
}
