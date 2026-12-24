"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls,
  SceneReadout,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { dot, line } from "@/components/physics/term-plot-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { EARTH_RADIUS_M } from "@/lib/physics/constants";
import { LIGHT_TARGETS, lightTime, type LightTarget } from "@/lib/physics/relativity/frame-terms";

/** Seconds of real time shown in one second of the figure. */
const RATE: Record<LightTarget, number> = { satellite: 1 / 20, moon: 1, sun: 100 };
/** Marks on the distance scale, km. */
const MARKS: Record<LightTarget, readonly number[]> = {
  satellite: [0, 10_000, 20_000, 30_000],
  moon: [0, 100_000, 200_000, 300_000],
  sun: [0, 50_000_000, 100_000_000],
};
/** Speed of an airliner for comparison, m/s. */
const AIRLINER = 250;
const TARGETS = Object.keys(RATE) as LightTarget[];

/** A flash of light on its way from the Earth, with sizes and distances to scale. */
export function LightTravelScene() {
  const t = useTranslations("scenes.lightTravel");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.36,
    maxHeight: 250,
    minHeight: 190,
    initialWidth: 680,
    fullView: "fill",
  });
  const [target, setTarget] = useState<LightTarget>("moon");
  const { distance, radius } = LIGHT_TARGETS[target];
  const whole = lightTime(distance);

  const u = (n: number) => n * tokens.scale;
  const left = u(44);
  const right = width - u(44);
  const mid = height * 0.44;
  const scaleY = height - u(44);
  const px = (right - left) / distance;
  // The satellite's distance is counted from the ground, the others between centres.
  const earthR = EARTH_RADIUS_M * px;
  const earthX = target === "satellite" ? left - earthR : left;
  const targetR = Math.max(radius * px, u(2.5));

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y > scaleY - u(12)) return "distance";
    if (Math.hypot(x - earthX, y - mid) < Math.max(earthR, u(12))) return "earth";
    if (Math.hypot(x - right, y - mid) < targetR + u(12)) return "target";
    return Math.abs(y - mid) < u(14) ? "elapsed" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: whole / RATE[target],
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const elapsed = Math.min(time * RATE[target], whole);
      const x = left + (elapsed / whole) * (right - left);

      // ---- The Earth and the target ----
      ctx.fillStyle = hexToRgba(tokens.blue, 0.85);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(earthX, mid, Math.max(earthR, u(1.5)), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === "earth") ctx.stroke();
      const color = target === "sun" ? tokens.amber : tokens.textDim;
      dot(ctx, right, mid, targetR, color, activeKey === "target" ? tokens.textBright : undefined, u(2));
      const name = { bounds, font: tokens.fontHudLarge, color: tokens.textBright, align: "center", direction: "inherit" } as const;
      drawLabel(ctx, t("earth"), Math.max(earthX, u(24)), mid - Math.min(Math.max(earthR, u(2)), mid - u(24)) - u(14), name);
      drawLabel(ctx, t(`targets.${target}`), right, mid - targetR - u(14), name);

      // ---- The flash ----
      const trail = ctx.createLinearGradient(left, 0, x + 0.01, 0);
      trail.addColorStop(0, hexToRgba(tokens.amber, 0.12));
      trail.addColorStop(1, tokens.amber);
      ctx.strokeStyle = trail;
      ctx.lineWidth = u(activeKey === "elapsed" ? 4 : 2.5);
      line(ctx, left, mid, x, mid);
      ctx.save();
      ctx.shadowColor = tokens.amber;
      ctx.shadowBlur = u(12);
      dot(ctx, x, mid, u(4.5), tokens.amber);
      ctx.restore();

      // ---- Distance, km ----
      ctx.strokeStyle = activeKey === "distance" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(activeKey === "distance" ? 2 : 1);
      line(ctx, left, scaleY, right, scaleY);
      for (const km of MARKS[target]) {
        const at = left + km * 1000 * px;
        line(ctx, at, scaleY, at, scaleY + u(5));
        // On a narrow screen the long numbers of the Sun's scale would touch.
        if (km === 50_000_000 && km * 1000 * px < u(76)) continue;
        drawLabel(ctx, km.toLocaleString("en-US"), at, scaleY + u(15), {
          bounds,
          color: tokens.textLabel,
          font: tokens.fontHudSmall,
          align: "center",
        });
      }
      drawLabel(ctx, t("distanceAxis"), width / 2, scaleY + u(32), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        align: "center",
        direction: "inherit",
      });
    },
  });

  const elapsed = Math.min(playback.time * RATE[target], whole);
  const digits = target === "sun" ? 0 : target === "moon" ? 2 : 3;
  const flight = distance / AIRLINER / 86400;
  return (
    <FigureShell
      containerRef={containerRef}
      canvasRef={canvasRef}
      width={width}
      height={height}
      aria={t("aria")}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t(`rates.${target}`)} noteKey="rate" />
          <SceneReadout
            items={[
              { label: t("elapsed"), value: `${elapsed.toFixed(digits)} s`, color: "var(--color-amber)", guideKey: "elapsed" },
              { label: t("whole"), value: `${whole.toFixed(digits)} s`, guideKey: "whole" },
              { label: t("distance"), value: `${Math.round(distance / 1000).toLocaleString("en-US")} km`, guideKey: "distance" },
              {
                label: t("airliner"),
                value: flight > 365 ? t("years", { n: (flight / 365.25).toFixed(0) }) : t("days", { n: flight.toFixed(1) }),
                guideKey: "airliner",
              },
            ]}
          />
        </>
      }
    >
      <ChoiceRow
        guideKey="target"
        value={target}
        onChange={setTarget}
        options={TARGETS.map((id) => ({ id, label: t(`targets.${id}`) }))}
      />
    </FigureShell>
  );
}
