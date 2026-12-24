"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls,
  SceneReadout,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { GRID_N, gridFixed, neighbourMean, relaxGrid, type GridSetup } from "@/lib/physics/vector-calculus-pictures";
import { CALCULUS_SIZE, CalculusFigure, drawingAndGraph, within } from "./calculus-kit";

const SWEEPS = 60;
/** Sweeps in a second. */
const RATE = 4;
/** Sweeps that leave nothing to change in the numbers shown. */
const SETTLED = 600;
const MIDDLE = (GRID_N * GRID_N - 1) / 2;
/** The point watched at first: the middle, or halfway from the core to a wall. */
const START: Readonly<Record<GridSetup, number>> = { side: MIDDLE, core: MIDDLE - 2 * GRID_N };

/** Laplace's equation on a grid: every free point becomes the mean of its four neighbours, again and again. */
export function RelaxationGridScene() {
  const t = useTranslations("scenes.relaxationGrid");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ...CALCULUS_SIZE, ratio: 0.9, maxHeight: 560, minHeight: 470 });
  const [setup, setSetup] = useState<GridSetup>("side");
  const [watched, setWatched] = useState(START);
  const k = watched[setup];

  const fixedAt = useMemo(() => gridFixed(setup), [setup]);
  const history = useMemo(() => relaxGrid(setup, SETTLED), [setup]);
  const settled = history[SETTLED][k];

  const u = (n: number) => n * tokens.scale;
  const { picture, graph } = drawingAndGraph(width, height, tokens.scale, 0.62);
  const cell = Math.min(picture.right - picture.left, picture.bottom - picture.top) / GRID_N;
  const x0 = (picture.left + picture.right - cell * GRID_N) / 2;
  const y0 = (picture.top + picture.bottom - cell * GRID_N) / 2;
  const place = (i: number) => ({ x: x0 + ((i % GRID_N) + 0.5) * cell, y: y0 + (Math.floor(i / GRID_N) + 0.5) * cell });
  const cellAt = (x: number, y: number): number | null => {
    const i = Math.floor((x - x0) / cell);
    const j = Math.floor((y - y0) / cell);
    return i < 0 || j < 0 || i >= GRID_N || j >= GRID_N ? null : j * GRID_N + i;
  };
  const top = Math.max(20, Math.ceil(settled / 10) * 10 + 5);
  const plot = makePlot(graph, [0, SWEEPS], [0, top]);
  const sweepAt = (time: number) => Math.min(SWEEPS, Math.floor(time * RATE + 1e-6));
  const neighbours = [k - 1, k + 1, k - GRID_N, k + GRID_N];

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) return Math.abs(y - plot.y(settled)) < u(6) ? "settled" : "value";
    if (!within(picture, x, y)) return null;
    const i = cellAt(x, y);
    if (i === null) return null;
    if (i === k) return "value";
    if (neighbours.includes(i)) return "mean";
    return fixedAt[i] === null ? "change" : "walls";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: SWEEPS / RATE,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      const on = (key: string) => activeKey === key;
      const sweep = sweepAt(time);
      const v = history[sweep];
      const numbers = cell >= u(23);

      v.forEach((value, i) => {
        const p = place(i);
        const held = fixedAt[i] !== null;
        ctx.fillStyle = hexToRgba(tokens.amber, 0.03 + 0.0055 * value);
        ctx.fillRect(p.x - cell / 2, p.y - cell / 2, cell, cell);
        ctx.strokeStyle = held ? (on("walls") ? tokens.textBright : tokens.axes) : tokens.grid;
        ctx.lineWidth = held && on("walls") ? u(1.8) : 1;
        ctx.strokeRect(p.x - cell / 2 + 0.5, p.y - cell / 2 + 0.5, cell - 1, cell - 1);
        if (numbers) {
          drawLabel(ctx, fixed(value, 0), p.x, p.y, {
            bounds,
            color: held ? tokens.textLabel : tokens.textBright,
            font: tokens.fontHudSmall,
            align: "center",
          });
        }
      });
      // The watched point and the four it averages.
      ctx.lineWidth = u(on("mean") ? 3 : 1.6);
      ctx.strokeStyle = tokens.cyan;
      for (const i of neighbours) {
        const p = place(i);
        ctx.strokeRect(p.x - cell / 2 + u(2), p.y - cell / 2 + u(2), cell - u(4), cell - u(4));
      }
      const p = place(k);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(on("value") ? 4 : 2.6);
      ctx.strokeRect(p.x - cell / 2 + u(1), p.y - cell / 2 + u(1), cell - u(2), cell - u(2));

      drawFrame(pen, plot, {
        xTicks: [0, 20, 40, 60],
        yTicks: [0, 0.5, 1].map((f) => Math.round((f * (top - 5)) / 5) * 5),
        yTitle: t("valueAxis"),
        xTitle: t("sweepAxis"),
        yColor: tokens.magenta,
        direction: "inherit",
      });
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(on("settled") ? 2.5 : 1.2);
      ctx.setLineDash([u(6), u(4)]);
      line(ctx, plot.left, plot.y(settled), plot.right, plot.y(settled));
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(on("value") ? 3 : 2);
      ctx.beginPath();
      for (let s = 0; s <= sweep; s++) ctx.lineTo(plot.x(s), plot.y(history[s][k]));
      ctx.stroke();
      dot(ctx, plot.x(sweep), plot.y(v[k]), u(4.5), tokens.magenta);
      if (on("scrub")) drawFocusRing(ctx, plot.x(sweep), plot.y(v[k]), u(10), tokens.magenta, tokens.scale);
      if (pointer && plot.inside(pointer.x, pointer.y)) {
        const s = Math.min(sweep, Math.round(plot.xAt(pointer.x)));
        drawProbe(pen, plot, s, history[s][k], tokens.magenta, `${s}`, fixed(history[s][k], 1));
      }
    },
  });

  const sweep = sweepAt(playback.time);
  const v = history[sweep];
  const change = sweep === 0 ? null : Math.max(...v.map((value, i) => Math.abs(value - history[sweep - 1][i])));

  return (
    <CalculusFigure
      containerRef={containerRef}
      canvasRef={canvasRef}
      width={width}
      height={height}
      aria={t("aria")}
      hint={t("hint")}
      onPoint={(x, y) => {
        const i = cellAt(x, y);
        if (i !== null && fixedAt[i] === null) setWatched((prev) => ({ ...prev, [setup]: i }));
      }}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("sweep"), value: `${sweep}`, guideKey: "scrub" },
              { label: t("value"), value: `${fixed(v[k], 1)} V`, color: "var(--color-magenta)", guideKey: "value" },
              { label: t("mean"), value: `${fixed(neighbourMean(v, k), 1)} V`, color: "var(--color-cyan)", guideKey: "mean" },
              { label: t("settled"), value: `${fixed(settled, 1)} V`, guideKey: "settled" },
              { label: t("change"), value: change === null ? "—" : `${fixed(change, 2)} V`, guideKey: "change" },
            ]}
          />
        </>
      }
    >
      <ChoiceRow
        guideKey="walls"
        value={setup}
        onChange={(id) => {
          setSetup(id);
          if (playback.status === "ended") playback.replay();
        }}
        options={(["side", "core"] as const).map((id) => ({ id, label: t(`setups.${id}`) }))}
      />
    </CalculusFigure>
  );
}
