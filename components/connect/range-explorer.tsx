"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneSlider } from "@/components/physics/_shared/scene-slider";

/** Standard gravity, the value the connector fills in when none is given. */
const G = 9.80665;

/** The range of a projectile on level ground, in metres; the angle in degrees. */
export const projectileRange = (v0: number, degrees: number): number =>
  (v0 * v0 * Math.sin((2 * degrees * Math.PI) / 180)) / G;

const W = 320;
const H = 140;
const PAD = { l: 34, r: 10, t: 10, b: 22 };

/**
 * The first showcase of /connect: the range of a projectile, and how it
 * depends on the launch angle. The arithmetic is that of `solve_equation`
 * (a test compares the two).
 */
export function RangeExplorer() {
  const t = useTranslations("common.pages.connect.showcase.calculation");
  const [v0, setV0] = useState(20);
  const [angle, setAngle] = useState(45);
  const range = projectileRange(v0, angle);
  const best = projectileRange(v0, 45);
  const top = Math.ceil(best / 10) * 10 || 10;
  const x = (deg: number) => PAD.l + (deg / 90) * (W - PAD.l - PAD.r);
  const y = (m: number) => H - PAD.b - (m / top) * (H - PAD.t - PAD.b);
  const curve = Array.from({ length: 91 }, (_, deg) => `${deg ? "L" : "M"}${x(deg).toFixed(1)} ${y(projectileRange(v0, deg)).toFixed(1)}`).join("");

  return (
    <div className="min-w-0">
      <p className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-sm text-[var(--color-fg-1)]">{t("range")}</span>
        <output dir="ltr" className="font-mono text-2xl tabular-nums text-[var(--color-fg-0)]">
          {range.toFixed(2)} m
        </output>
      </p>
      <p className="mt-1 text-xs text-[var(--color-fg-2)]">{t("ofBest", { percent: Math.round((range / best) * 100) })}</p>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t("chart")} direction="ltr" className="mt-3 block h-auto w-full">
        {[0, 45, 90].map((deg) => (
          <g key={deg}>
            <line x1={x(deg)} x2={x(deg)} y1={PAD.t} y2={H - PAD.b} stroke="var(--color-fg-4)" strokeWidth="0.5" />
            <text x={x(deg)} y={H - 7} textAnchor={deg === 90 ? "end" : "middle"} fontSize="10" fill="var(--color-fg-2)">
              {deg}°
            </text>
          </g>
        ))}
        {[0, top].map((m) => (
          <g key={m}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(m)} y2={y(m)} stroke="var(--color-fg-4)" strokeWidth="0.5" />
            <text x={PAD.l - 5} y={y(m) + 3} textAnchor="end" fontSize="10" fill="var(--color-fg-2)">
              {m}
            </text>
          </g>
        ))}
        <path d={curve} fill="none" stroke="var(--color-cyan)" strokeWidth="1.75" strokeLinejoin="round" />
        <circle cx={x(angle)} cy={y(range)} r="4.5" fill="var(--color-cyan)" />
      </svg>
      <div className="mt-3 flex flex-col gap-3">
        <SceneSlider label={t("speed")} value={v0} min={5} max={40} step={1} onChange={setV0} display={`${v0} m/s`} />
        <SceneSlider label={t("angle")} value={angle} min={0} max={90} step={1} onChange={setAngle} display={`${angle}°`} />
      </div>
    </div>
  );
}
