"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  WINDOW, countStats, flierAt, inWindow, poisson, windowFliers, windowRun, windowSide,
} from "@/lib/physics/thermodynamics/dictionary-m6-1";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { roundTicks } from "./m61-kit";
import { ticks } from "./m53-kit";

/**
 * Grand canonical ensemble, dictionary figure: an imagined window in a gas.
 * Molecules come and go; their number wavers about a steady mean by about its
 * square root, and the time spent at each number follows Poisson's law.
 */
export function OpenWindowScene() {
  const t = useTranslations("scenes.openWindow");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.74, maxHeight: 480, minHeight: 400, initialWidth: 640, fullView: "fill",
  });
  const [molecules, setMolecules] = useState(400);
  const [percent, setPercent] = useState(5);
  const share = percent / 100;
  const fliers = useMemo(() => windowFliers(molecules), [molecules]);
  const run = useMemo(() => windowRun(fliers, share), [fliers, share]);
  const expected = molecules * share;
  const top = Math.ceil(expected + 5 * Math.sqrt(expected) + 2);

  const u = (n: number) => n * tokens.scale;
  // The box is square in the physics; it is drawn stretched to the width.
  const box = { left: u(8), top: u(8), width: width - u(16), height: height * 0.46 - u(8) };
  const plotTop = box.top + box.height + u(34);
  const split = u(32) + (width - u(32 + 12)) * 0.68;
  const trace: Plot = { left: u(32), right: split, top: plotTop, bottom: height - u(42), x: [0, WINDOW.duration], y: [0, top] };
  const tallyEnd = 1.35 * poisson(Math.floor(expected), expected);
  const tally: Plot = { ...trace, left: split + u(10), right: width - u(12), x: [0, tallyEnd] };
  const side = windowSide(share);
  const pane = { x: box.left + box.width * (0.5 - side / 2), y: box.top + box.height * (0.5 - side / 2), w: box.width * side, h: box.height * side };
  const sampleAt = (time: number) => Math.min(WINDOW.samples, Math.max(0, Math.round((time / WINDOW.duration) * WINDOW.samples)));

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x > pane.x && x < pane.x + pane.w && y > pane.y && y < pane.y + pane.h) return "now";
    if (y < box.top + box.height) return "molecules";
    if (inPlot(tally, x, y)) return "spread";
    if (!inPlot(trace, x, y)) return null;
    return Math.abs(y - toY(trace, expected)) < u(6) ? "mean" : "now";
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const last = sampleAt(time);

    // ---- The gas and the window ----
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.strokeRect(box.left, box.top, box.width, box.height);
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "now" || activeKey === "window" ? 0.22 : 0.1);
    ctx.fillRect(pane.x, pane.y, pane.w, pane.h);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "window" ? 2.5 : 1.3);
    ctx.setLineDash([u(5), u(4)]);
    ctx.strokeRect(pane.x, pane.y, pane.w, pane.h);
    ctx.setLineDash([]);
    for (const f of fliers) {
      const p = flierAt(f, time);
      const inside = inWindow(p, share);
      ctx.fillStyle = inside ? tokens.cyan : activeKey === "molecules" ? tokens.textDim : tokens.textMute;
      ctx.beginPath();
      ctx.arc(box.left + p.x * box.width, box.top + p.y * box.height, u(inside ? 2.6 : 1.7), 0, Math.PI * 2);
      ctx.fill();
    }

    // ---- The count against time, and how often each count came up ----
    const yTicks = roundTicks(0, top, 4);
    drawGraphFrame(ctx, tokens, trace, { bounds, xTicks: ticks(0, WINDOW.duration, 10), yTicks, yName: t("countAxis"), xName: t("timeAxis") });
    drawGraphFrame(ctx, tokens, tally, { bounds, xTicks: [], yTicks: yTicks.map(({ at }) => ({ at, text: "" })), yName: "", xName: t("shareAxis") });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "mean" ? 2.5 : 1.2);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, trace.left, toY(trace, expected), tally.right, toY(trace, expected));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "now" ? 2 : 1.2);
    ctx.beginPath();
    const at = (s: number) => toX(trace, (s / WINDOW.samples) * WINDOW.duration);
    for (let s = 0; s <= last; s++) {
      if (s === 0) ctx.moveTo(at(0), toY(trace, run[0]));
      else ctx.lineTo(at(s), toY(trace, run[s]));
    }
    ctx.stroke();
    hollowDot(ctx, at(last), toY(trace, run[last]), u(4), tokens.cyan, tokens.bg1, u(2));

    const counts = new Array<number>(top + 1).fill(0);
    for (let s = 0; s <= last; s++) if (run[s] <= top) counts[run[s]]++;
    const bar = Math.max(1, Math.abs(toY(tally, 1) - toY(tally, 0)) * 0.8);
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "spread" ? 0.75 : 0.45);
    counts.forEach((c, n) => {
      const length = Math.min(tallyEnd, c / (last + 1));
      ctx.fillRect(tally.left, toY(tally, n) - bar / 2, toX(tally, length) - tally.left, bar);
    });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "root" ? 3 : 1.8);
    ctx.beginPath();
    for (let n = 0; n <= top; n++) {
      const x = toX(tally, poisson(n, expected));
      if (n === 0) ctx.moveTo(x, toY(tally, 0));
      else ctx.lineTo(x, toY(tally, n));
    }
    ctx.stroke();
    drawLabel(ctx, t("law"), tally.right, tally.top - u(12), { bounds, font: tokens.fontHudSmall, color: tokens.amber, align: "right", direction: "inherit" });
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: WINDOW.duration });
  const last = sampleAt(playback.time);
  const stats = countStats(run, last);

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" />
        <SceneReadout
          items={[
            { label: t("now"), value: String(run[last]), color: "var(--color-cyan)", guideKey: "now" },
            { label: t("mean"), value: stats.mean.toFixed(1), guideKey: "mean" },
            { label: t("spread"), value: stats.spread.toFixed(1), color: "var(--color-cyan)", guideKey: "spread" },
            { label: t("root"), value: Math.sqrt(expected).toFixed(1), color: "var(--color-amber)", guideKey: "root" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("window")} guideKey="window" value={percent} min={1} max={10} step={1} onChange={setPercent} display={`${percent} %`} />
        <SceneSlider label={t("molecules")} guideKey="molecules" value={molecules} min={100} max={WINDOW.max} step={50} onChange={setMolecules} display={String(molecules)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
