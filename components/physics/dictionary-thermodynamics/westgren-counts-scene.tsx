"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover,
  useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { WESTGREN, misplacedShare, poisson, tableMoments } from "@/lib/physics/thermodynamics/dictionary-m6-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";

const { sample: SAMPLE, totals: TOTALS, interval: STEP } = WESTGREN;
const MOMENTS = tableMoments(TOTALS);
const SECONDS = SAMPLE.length * STEP;
const DURATION = 12;
const TIME_TICKS = ticks(0, 100, 25);
const COUNT_TICKS = ticks(0, 4, 2);
const N_TICKS = ticks(0, 7, 1);
const SHARE_TICKS = ticks(0, 40, 20, (v) => `${v}%`);

/**
 * Fluctuation, dictionary figure: gold particles counted in a fixed volume of
 * water every 1.39 s (Westgren), first as they came and then all 1583 counts
 * against the Poisson law.
 */
export function WestgrenCountsScene() {
  const t = useTranslations("scenes.westgrenCounts");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64, maxHeight: 440, minHeight: 370, initialWidth: 640, fullView: "fill",
  });
  const [mean, setMean] = useState<number>(1.4);

  const u = (n: number) => n * tokens.scale;
  const frame = { left: u(42), right: width - u(14) };
  const room = height - u(28 + 42 + 28 + 38);
  const run: Plot = { ...frame, top: u(28), bottom: u(28) + room * 0.38, x: [0, SECONDS], y: [0, 5.6] };
  const table: Plot = { ...frame, top: run.bottom + u(70), bottom: height - u(38), x: [-0.6, 7.6], y: [0, 46] };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(run, x, y)) return "now";
    if (!inPlot(table, x, y)) return null;
    const n = Math.min(7, Math.max(0, Math.round(fromX(table, x))));
    return Math.abs(y - toY(table, 100 * poisson(n, mean))) < u(9) ? "mean" : "counts";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (clock) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const shown = Math.floor((clock / DURATION) * SAMPLE.length);

      // ---- The counts as they came: one column of dots per look ----
      drawAxes(ctx, tokens, run, { bounds, xTicks: TIME_TICKS, yTicks: COUNT_TICKS, title: t("countAxis"), xTitle: t("timeAxis") });
      const r = Math.min(u(4), ((run.right - run.left) / SAMPLE.length) * 0.38);
      for (let i = 0; i < Math.min(shown + 1, SAMPLE.length); i++) {
        const x = toX(run, (i + 0.5) * STEP);
        const last = i === shown;
        ctx.fillStyle = last ? tokens.amber : hexToRgba(tokens.cyan, activeKey === "now" ? 1 : 0.75);
        for (let k = 1; k <= SAMPLE[i]; k++) {
          ctx.beginPath();
          ctx.arc(x, toY(run, k), last ? r * 1.35 : r, 0, 2 * Math.PI);
          ctx.fill();
        }
      }

      // ---- All counts, and the law ----
      drawAxes(ctx, tokens, table, { bounds, xTicks: N_TICKS, yTicks: SHARE_TICKS, title: t("shareAxis"), xTitle: t("numberAxis") });
      const w = (toX(table, 1) - toX(table, 0)) * 0.7;
      TOTALS.forEach((times, n) => {
        const y = toY(table, (100 * times) / MOMENTS.count);
        ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "counts" ? 0.75 : 0.45);
        ctx.fillRect(toX(table, n) - w / 2, y, w, table.bottom - y);
      });
      const strong = activeKey === "mean" || activeKey === "misplaced";
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(strong ? 2.5 : 1.4);
      ctx.beginPath();
      for (let n = 0; n <= 7; n++) ctx.lineTo(toX(table, n), Math.max(table.top, toY(table, 100 * poisson(n, mean))));
      ctx.stroke();
      for (let n = 0; n <= 7; n++) {
        const y = toY(table, 100 * poisson(n, mean));
        if (y >= table.top) hollowDot(ctx, toX(table, n), y, u(strong ? 5.5 : 4), tokens.amber, tokens.bg1, u(2));
      }
      if (pointer && inPlot(table, pointer.x, pointer.y)) {
        const n = Math.min(7, Math.max(0, Math.round(fromX(table, pointer.x))));
        ctx.strokeStyle = tokens.textDim;
        ctx.lineWidth = 1;
        strokeLine(ctx, toX(table, n), table.top + u(16), toX(table, n), table.bottom);
        drawLabel(ctx, t("plate", { times: TOTALS[n], law: Math.round(MOMENTS.count * poisson(n, mean)) }), table.right, table.top + u(6), {
          bounds, font: tokens.fontHudSmall, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, align: "right", direction: "inherit",
        });
      }
    },
  });
  const now = Math.min(SAMPLE.length - 1, Math.floor((playback.time / DURATION) * SAMPLE.length));

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" note={t("speed", { rate: Math.round(SECONDS / DURATION) })} noteKey="run" />
        <SceneReadout
          items={[
            { label: t("now"), value: String(SAMPLE[now]), color: "var(--color-amber)", guideKey: "now" },
            { label: t("counts"), value: MOMENTS.mean.toFixed(2), color: "var(--color-cyan)", guideKey: "counts" },
            { label: t("deviation"), value: MOMENTS.variance.toFixed(2), guideKey: "deviation" },
            { label: t("misplaced"), value: `${(100 * misplacedShare(TOTALS, mean)).toFixed(1)}%`, guideKey: "misplaced" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("mean")} guideKey="mean" value={mean} min={0.5} max={3} step={0.1} onChange={setMean} display={mean.toFixed(1)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
