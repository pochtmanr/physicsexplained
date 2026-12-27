"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { SETTLE, maxwellBins, settleRun, type SettleStart } from "@/lib/physics/thermodynamics/dictionary-m4-4";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, powerOf10, ticks, traceIn } from "./m44-kit";

const SIZES = [200, 1000, 20000] as const;
const TOP = 0.4;
const FLOOR = -4;
const MAXWELL = maxwellBins();
const duration = 14;
const log = (h: number) => Math.max(FLOOR, Math.log10(Math.max(h, 1e-9)));

/**
 * H-theorem, dictionary figure: a gas that starts with one speed, or two,
 * settles into Maxwell's curve while H falls to its lowest value. With few
 * molecules H trembles on the way and at the end.
 */
export function SettlingGasScene() {
  const t = useTranslations("scenes.settlingGas");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5, maxHeight: 420, minHeight: 400, initialWidth: 640, fullView: "fill",
  });
  const [start, setStart] = useState<SettleStart>("one");
  const [size, setSize] = useState<string>("1000");
  const run = useMemo(() => settleRun(Number(size), start), [size, start]);

  // ---- Layout: speeds beside H, or above it on a phone ----
  const u = (n: number) => n * tokens.scale;
  const beside = width >= u(560);
  const speeds: Plot = {
    left: u(38),
    right: beside ? width * 0.47 : width - u(12),
    top: u(28),
    bottom: beside ? height - u(40) : u(28) + (height - u(140)) * 0.5,
    x: [0, SETTLE.bins * SETTLE.binWidth],
    y: [0, TOP],
  };
  const fall: Plot = {
    left: beside ? speeds.right + u(56) : u(38),
    right: width - u(12),
    top: beside ? u(28) : speeds.bottom + u(66),
    bottom: height - u(40),
    x: [0, SETTLE.length],
    y: [FLOOR, 0.6],
  };
  const sampleAt = (x: number) => Math.min(SETTLE.samples, Math.max(0, Math.round((x / SETTLE.length) * SETTLE.samples)));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(speeds, x, y)) return "maxwell";
    if (!inPlot(fall, x, y)) return null;
    return y > toY(fall, log(run.settled + 2 * run.swing)) - u(6) ? "swing" : "h";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = Math.round((time / duration) * SETTLE.samples);
      const counts = run.counts[now];
      const total = Number(size);

      // ---- How the speeds are shared out, with Maxwell's shares as steps ----
      drawAxes(ctx, tokens, speeds, {
        bounds, xTicks: ticks([0, 1, 2, 3, 4, 5]),
        yTicks: [0, 0.2, 0.4].map((at) => ({ at, text: `${Math.round(100 * at)}%` })),
        title: t("speedAxis"), xTitle: t("speed"),
      });
      const w = toX(speeds, SETTLE.binWidth) - toX(speeds, 0);
      for (let i = 0; i < SETTLE.bins; i++) {
        const share = counts[i] / total;
        if (share === 0) continue;
        const x = toX(speeds, i * SETTLE.binWidth);
        const y = toY(speeds, Math.min(TOP, share));
        ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "maxwell" ? 0.3 : 0.5);
        ctx.fillRect(x + 1, y, Math.max(1, w - 2), speeds.bottom - y);
        if (share > TOP) {
          drawLabel(ctx, `${Math.round(100 * share)}%`, x + w + u(3), speeds.top + u(9), {
            bounds, font: tokens.fontHudSmall, color: tokens.cyan,
          });
        }
      }
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "maxwell" ? 3 : 2);
      traceIn(ctx, speeds, MAXWELL.map((p, i) => [(i + 0.5) * SETTLE.binWidth, p] as const));

      // ---- H above its lowest value ----
      drawAxes(ctx, tokens, fall, {
        bounds, xTicks: ticks([0, 3, 6, 9, 12]),
        yTicks: [-4, -3, -2, -1, 0].map((at) => ({ at, text: powerOf10(at) })),
        title: t("hAxis"), xTitle: t("collisions"),
      });
      const lo = toY(fall, log(Math.max(1e-4, run.settled - run.swing)));
      const hi = toY(fall, log(run.settled + run.swing));
      ctx.fillStyle = hexToRgba(tokens.magenta, activeKey === "swing" ? 0.35 : 0.16);
      ctx.fillRect(fall.left, hi, fall.right - fall.left, lo - hi);
      const points = run.h.map((h, i) => [(i * SETTLE.length) / SETTLE.samples, log(h)] as const);
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.35);
      ctx.lineWidth = u(1.5);
      traceIn(ctx, fall, points);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "h" ? 3 : 2.2);
      traceIn(ctx, fall, points.slice(0, now + 1));
      const [px, py] = points[now];
      ctx.strokeStyle = tokens.axes;
      strokeLine(ctx, toX(fall, px), fall.top, toX(fall, px), fall.bottom);
      hollowDot(ctx, toX(fall, px), toY(fall, py), u(4), tokens.cyan, tokens.bg1, u(2));
      if (pointer && inPlot(fall, pointer.x, pointer.y)) {
        const i = sampleAt(((pointer.x - fall.left) / (fall.right - fall.left)) * SETTLE.length);
        drawGuides(ctx, tokens, fall, {
          x: points[i][0], y: points[i][1], xText: points[i][0].toFixed(1), yText: run.h[i].toPrecision(2),
        }, tokens.cyan, bounds);
      }
    },
  });
  const now = Math.round((playback.time / duration) * SETTLE.samples);

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("h"), value: `${run.h[now].toFixed(3)} k`, color: "var(--color-cyan)", guideKey: "h" },
            { label: t("collisions"), value: ((now * SETTLE.length) / SETTLE.samples).toFixed(1), guideKey: "scrub" },
            { label: t("swing"), value: `±${run.swing.toPrecision(1)} k`, color: "var(--color-magenta)", guideKey: "swing" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="start" label={t("start")} value={start} onChange={setStart}
          options={[{ key: "one", label: t("one") }, { key: "two", label: t("two") }]} />
        <ChoiceRow guideKey="size" label={t("size")} value={size} onChange={setSize}
          options={SIZES.map((n) => ({ key: String(n), label: n.toLocaleString("en-US") }))} />
      </SceneControlGroup>
    </SceneShell>
  );
}
