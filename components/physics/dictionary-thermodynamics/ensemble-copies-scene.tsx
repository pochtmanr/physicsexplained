"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  COPIES, averageOverCopies, averageOverTime, copiesRun, copyStep, countBits,
} from "@/lib/physics/thermodynamics/dictionary-m4-2";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, drawGuides, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";

const EXPECTED = COPIES.molecules / 2;
const ASPECT = 1.7;

/**
 * Ensemble, dictionary figure: many copies of one box with eight molecules,
 * photographed at once. The mean over the copies at one instant is compared
 * with the mean over time of a single copy. With the walls closed they part.
 */
export function EnsembleCopiesScene() {
  const t = useTranslations("scenes.ensembleCopies");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.74, maxHeight: 470, minHeight: 390, initialWidth: 640, fullView: "fill",
  });
  const [wall, setWall] = useState<"open" | "closed">("open");
  const [copies, setCopies] = useState(40);
  const [watched, setWatched] = useState(1);
  const run = useMemo(() => copiesRun(wall === "open"), [wall]);
  const one = Math.min(watched, copies) - 1;
  const overTime = useMemo(() => averageOverTime(run[one]), [run, one]);
  const overCopies = useMemo(() => averageOverCopies(run, copies), [run, copies]);

  // ---- Layout: the copies above, the averages below ----
  const u = (n: number) => n * tokens.scale;
  const grid = { left: u(8), top: u(24), width: width - u(16), height: height * 0.42 - u(24) };
  let columns = 1;
  let cell = 0;
  for (let c = 1; c <= copies; c++) {
    const w = Math.min(grid.width / c, (grid.height / Math.ceil(copies / c)) * ASPECT);
    if (w > cell) {
      cell = w;
      columns = c;
    }
  }
  const boxW = cell * 0.88;
  const boxH = boxW / ASPECT;
  const inset = (grid.width - cell * columns) / 2;
  const plot: Plot = {
    left: u(30), right: width - u(14), top: height * 0.42 + u(32), bottom: height - u(40),
    x: [0, COPIES.duration], y: [0, COPIES.molecules],
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < plot.top - u(24)) return "copies";
    if (!inPlot(plot, x, y)) return null;
    const s = copyStep(((x - plot.left) / (plot.right - plot.left)) * COPIES.duration);
    const near = ([["copyMean", overCopies[s]], ["timeMean", overTime[s]], ["expected", EXPECTED]] as const)
      .map(([key, v]) => ({ key, d: Math.abs(toY(plot, v) - y) }))
      .sort((a, b) => a.d - b.d)[0];
    return near.d < u(9) ? near.key : "now";
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale } as const;
    const step = copyStep(time);

    // ---- Every copy at this instant ----
    drawLabel(ctx, t("snapshot", { count: copies }), u(6), u(11), { ...small, color: tokens.textDim, direction: "inherit" });
    const r = Math.max(1, Math.min(boxW / 18, u(5)));
    for (let c = 0; c < copies; c++) {
      const x = grid.left + inset + (c % columns) * cell + (cell - boxW) / 2;
      const y = grid.top + Math.floor(c / columns) * (cell / ASPECT);
      const mine = c === one;
      if (mine) {
        ctx.fillStyle = hexToRgba(tokens.cyan, 0.18);
        ctx.fillRect(x, y, boxW, boxH);
      }
      ctx.strokeStyle = mine ? tokens.cyan : activeKey === "copies" ? tokens.textDim : tokens.axes;
      ctx.lineWidth = mine ? u(activeKey === "copy" || activeKey === "now" ? 3 : 2) : 1;
      ctx.strokeRect(x, y, boxW, boxH);
      ctx.setLineDash(wall === "open" ? [u(2), u(3)] : []);
      ctx.lineWidth = u(wall === "open" ? 1 : 2);
      ctx.strokeStyle = activeKey === "wall" ? tokens.textBright : tokens.textDim;
      strokeLine(ctx, x + boxW / 2, y, x + boxW / 2, y + boxH);
      ctx.setLineDash([]);
      for (let m = 0; m < COPIES.molecules; m++) {
        const first = (run[c][step] >> m) & 1;
        const px = x + boxW * ((first ? 0 : 0.5) + (m % 2 ? 0.34 : 0.16));
        const py = y + boxH * (0.14 + 0.24 * Math.floor(m / 2));
        ctx.fillStyle = first ? tokens.cyan : tokens.textMute;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // ---- The averages ----
    drawPlotFrame(ctx, tokens, plot, { bounds, xTicks: [0, 5, 10, 15, 20], yTicks: [0, 2, 4, 6, 8], title: t("countAxis"), xTitle: t("timeAxis") });
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "expected" ? 2.5 : 1.2);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, plot.left, toY(plot, EXPECTED), plot.right, toY(plot, EXPECTED));
    ctx.setLineDash([]);
    const xOf = (s: number) => toX(plot, (s / COPIES.steps) * COPIES.duration);
    const trace = (value: (s: number) => number, color: string, w: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(w);
      ctx.lineJoin = "round";
      ctx.beginPath();
      for (let s = 0; s <= step; s++) {
        if (s === 0) ctx.moveTo(xOf(0), toY(plot, value(0)));
        else ctx.lineTo(xOf(s), toY(plot, value(s)));
      }
      ctx.stroke();
    };
    trace((s) => countBits(run[one][s]), hexToRgba(tokens.cyan, activeKey === "now" ? 0.9 : 0.35), 1);
    trace((s) => overCopies[s], tokens.amber, activeKey === "copyMean" ? 3.2 : 2);
    trace((s) => overTime[s], tokens.cyan, activeKey === "timeMean" ? 3.8 : 2.6);
    hollowDot(ctx, xOf(step), toY(plot, overCopies[step]), u(4.5), tokens.amber, tokens.bg1, u(2));
    hollowDot(ctx, xOf(step), toY(plot, overTime[step]), u(4.5), tokens.cyan, tokens.bg1, u(2));
    if (pointer && inPlot(plot, pointer.x, pointer.y) && (activeKey === "timeMean" || activeKey === "copyMean")) {
      const s = Math.min(step, copyStep(((pointer.x - plot.left) / (plot.right - plot.left)) * COPIES.duration));
      const v = (activeKey === "timeMean" ? overTime : overCopies)[s];
      const time_s = (s / COPIES.steps) * COPIES.duration;
      drawGuides(ctx, tokens, plot, { x: time_s, y: v, xText: `${time_s.toFixed(1)} s`, yText: v.toFixed(2) }, activeKey === "timeMean" ? tokens.cyan : tokens.amber, bounds);
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: COPIES.duration });
  const step = copyStep(playback.time);

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" />
        <SceneReadout
          items={[
            { label: t("now"), value: String(countBits(run[one][step])), guideKey: "now" },
            { label: t("timeMean"), value: overTime[step].toFixed(2), color: "var(--color-cyan)", guideKey: "timeMean" },
            { label: t("copyMean"), value: overCopies[step].toFixed(2), color: "var(--color-amber)", guideKey: "copyMean" },
            { label: t("expected"), value: EXPECTED.toFixed(2), color: "var(--color-mint)", guideKey: "expected" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow
          guideKey="wall"
          label={t("wall")}
          options={[{ key: "open", label: t("open") }, { key: "closed", label: t("closed") }]}
          value={wall}
          onChange={setWall}
        />
        <SceneSlider label={t("copies")} guideKey="copies" value={copies} min={5} max={COPIES.max} step={5} onChange={setCopies} />
        <SceneSlider label={t("copy")} guideKey="copy" value={one + 1} min={1} max={copies} step={1} onChange={setWatched} />
      </SceneControlGroup>
    </SceneShell>
  );
}
