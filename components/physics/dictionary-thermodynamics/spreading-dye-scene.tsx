"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover,
  useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  DIFFUSION, TANK, clearShare, clearShareByFick, crossings, tankConcentration, tankRun,
} from "@/lib/physics/thermodynamics/dictionary-m5-5";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";

const SUBSTANCES = ["oxygenWater", "sugar", "protein"] as const;
type Substance = (typeof SUBSTANCES)[number];
const { grains: GRAINS, bins: BINS, every: EVERY, duration: DURATION, time: TIME } = TANK;
const X_TICKS = [0, 0.25, 0.5, 0.75, 1].map((at) => ({ at, text: String(at) }));
const Y_TICKS = [0, 0.5, 1].map((at) => ({ at, text: `${at * 100}%` }));
/** Heights in the picture: each grain keeps its lane, since only the place along the tank is worked out. */
const lanes = (() => {
  const rng = createRng(26);
  return Array.from({ length: GRAINS[GRAINS.length - 1] }, () => 0.03 + 0.94 * rng());
})();
const minutes = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * Diffusion, dictionary figure: molecules in a small closed tank, all in one
 * half at first. Each wanders at random; the count per slice follows Fick.
 */
export function SpreadingDyeScene() {
  const t = useTranslations("scenes.spreadingDye");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66, maxHeight: 440, minHeight: 370, initialWidth: 640, fullView: "fill",
  });
  const [size, setSize] = useState(1);
  const [substance, setSubstance] = useState<Substance>("sugar");
  const grains = GRAINS[size];
  const D = DIFFUSION[substance];
  const run = useMemo(() => tankRun(D, grains), [D, grains]);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(42), right: width - u(14), top: height * 0.42 + u(26), bottom: height - u(40), x: [0, 1], y: [0, 1.25] };
  const tank = { top: u(8), bottom: height * 0.42 - u(8) };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < plot.left || x > plot.right) return null;
    if (y > tank.top && y < tank.bottom) return Math.abs(x - toX(plot, 0.5)) < u(14) ? "over" : "grains";
    return inPlot(plot, x, y) ? (x > toX(plot, 0.5) ? "clear" : "fick") : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (clock) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const time = (clock / DURATION) * TIME;
      const at = Math.min(TIME / EVERY - 1, Math.floor(time / EVERY));
      const part = time / EVERY - at;
      const place = (i: number) => run[at * grains + i] + part * (run[(at + 1) * grains + i] - run[at * grains + i]);

      // ---- The tank ----
      const middle = toX(plot, 0.5);
      const r = u(grains > 1000 ? 1.4 : grains > 200 ? 2 : 3) + (activeKey === "grains" ? u(0.6) : 0);
      const shares = new Float64Array(BINS);
      ctx.fillStyle = hexToRgba(tokens.cyan, 0.8);
      for (let i = 0; i < grains; i++) {
        const x = place(i);
        shares[Math.min(BINS - 1, Math.floor(x * BINS))] += (BINS / 2) / grains;
        ctx.beginPath();
        ctx.arc(toX(plot, x), tank.top + lanes[i] * (tank.bottom - tank.top), r, 0, 2 * Math.PI);
        ctx.fill();
      }
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      ctx.strokeRect(plot.left, tank.top, plot.right - plot.left, tank.bottom - tank.top);
      ctx.lineWidth = u(activeKey === "over" || activeKey === "back" ? 2.4 : 1);
      ctx.setLineDash([u(5), u(4)]);
      strokeLine(ctx, middle, tank.top, middle, tank.bottom);
      ctx.setLineDash([]);

      // ---- How crowded each slice is ----
      drawAxes(ctx, tokens, plot, { bounds, xTicks: X_TICKS, yTicks: Y_TICKS, title: t("crowdAxis"), xTitle: t("placeAxis") });
      for (let b = 0; b < BINS; b++) {
        const lit = activeKey === "clear" && b >= BINS / 2;
        ctx.fillStyle = hexToRgba(tokens.cyan, lit ? 0.75 : 0.4);
        const y = toY(plot, Math.min(1.25, shares[b]));
        const x0 = toX(plot, b / BINS);
        ctx.fillRect(x0 + 0.5, y, toX(plot, (b + 1) / BINS) - x0 - 1, plot.bottom - y);
      }
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "fick" ? 3.4 : 2.2);
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) ctx.lineTo(toX(plot, i / 200), toY(plot, tankConcentration(i / 200, D, time)));
      ctx.stroke();
      if (pointer && inPlot(plot, pointer.x, pointer.y)) {
        const x = fromX(plot, pointer.x);
        drawLabel(ctx, `${x.toFixed(2)} mm: ${(100 * tankConcentration(x, D, time)).toFixed(0)}%`, pointer.x, plot.bottom - u(10), {
          bounds, font: tokens.fontHudSmall, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, align: "center",
        });
      }
    },
  });
  const time = (playback.time / DURATION) * TIME;
  const step = Math.floor(time / EVERY);
  const { over, back } = crossings(run, grains, step, 60 / EVERY);

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="time" />
        <SceneReadout
          items={[
            { label: t("time"), value: minutes(time), guideKey: "time" },
            { label: t("over"), value: String(over), guideKey: "over" },
            { label: t("back"), value: String(back), guideKey: "back" },
            { label: t("clear"), value: `${(100 * clearShare(run, grains, step)).toFixed(1)}%`, color: "var(--color-cyan)", guideKey: "clear" },
            { label: t("fick"), value: `${(100 * clearShareByFick(D, step * EVERY)).toFixed(1)}%`, color: "var(--color-amber)", guideKey: "fick" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("grains")} guideKey="grains" value={size} min={0} max={GRAINS.length - 1} step={1} onChange={setSize}
          display={String(grains)} />
        <ChoiceRow<Substance> guideKey="substance" label={t("substance")} value={substance} onChange={setSubstance}
          options={SUBSTANCES.map((key) => ({ key, label: t(key) }))} />
      </SceneControlGroup>
    </SceneShell>
  );
}
