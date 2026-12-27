"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { MASS, onePercentFaster } from "@/lib/physics/thermodynamics/dictionary-m5-3";
import { vMostProbable } from "@/lib/physics/thermodynamics/maxwell-boltzmann";
import { hollowDot, signed, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, ticks } from "./m53-kit";

const V_MAX = 1600;
const X_TICKS = ticks(0, V_MAX, 400);
const Y_TICKS = ticks(0, 1, 0.5, (v) => v.toFixed(1));
const M = MASS["N₂"];

/**
 * Most probable speed, dictionary figure: the room for velocities grows as v²,
 * the crowding of molecules falls off, and their product has its top where a
 * step up in speed gains as much from the one as it loses by the other.
 */
export function PeakBalanceScene() {
  const t = useTranslations("scenes.peakBalance");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56, maxHeight: 400, minHeight: 320, initialWidth: 640, fullView: "fill",
  });
  const [T, setT] = useState(300);
  const [v, setV] = useState(250);
  const vp = vMostProbable(T, M);
  const step = onePercentFaster(v, T, M);

  // Each curve on its own scale: the room is 1 at the end of the axis, the
  // crowding 1 at rest, and the number of molecules 1 at its peak.
  const ways = (x: number) => (x / V_MAX) ** 2;
  const crowd = (x: number) => Math.exp(-((x / vp) ** 2));
  const both = (x: number) => (x / vp) ** 2 * Math.exp(1 - (x / vp) ** 2);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(34), right: width - u(14), top: u(34), bottom: height - u(40), x: [0, V_MAX], y: [0, 1.08] };
  const curves = [
    { key: "ways", f: ways, color: tokens.amber, dash: [u(6), u(4)] },
    { key: "crowd", f: crowd, color: tokens.magenta, dash: [u(2), u(3)] },
    { key: "both", f: both, color: tokens.cyan, dash: [] },
  ];

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const at = ((x - plot.left) / (plot.right - plot.left)) * V_MAX;
    const near = curves.map((c) => ({ key: c.key, d: Math.abs(y - toY(plot, c.f(at))) })).sort((a, b) => a.d - b.d)[0];
    if (Math.abs(x - toX(plot, v)) < u(7)) return "speed";
    if (Math.abs(x - toX(plot, vp)) < u(7)) return "peak";
    return near.d < u(10) ? near.key : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawGraphFrame(ctx, tokens, plot, { bounds, xTicks: X_TICKS, yTicks: Y_TICKS, yName: t("yAxis"), xName: t("speedAxis") });
    drawCurve(ctx, plot, both, { fill: hexToRgba(tokens.cyan, 0.13) });
    for (const c of curves) drawCurve(ctx, plot, c.f, { stroke: c.color, width: u(activeKey === c.key ? 3.6 : 2.2), dash: c.dash });

    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "peak" ? 3 : 1.5);
    strokeLine(ctx, toX(plot, vp), plot.bottom, toX(plot, vp), toY(plot, 1));
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(activeKey === "speed" ? 2.5 : 1.25);
    strokeLine(ctx, toX(plot, v), plot.bottom, toX(plot, v), plot.top);
    for (const c of curves) hollowDot(ctx, toX(plot, v), toY(plot, c.f(v)), u(activeKey === c.key ? 6 : 4), c.color, tokens.bg1, u(2));
    // The name moves to the other side of the line near the end of the axis.
    const far = v > V_MAX * 0.8;
    drawLabel(ctx, "v", toX(plot, v) + u(far ? -7 : 7), plot.top + u(4), {
      bounds, font: tokens.fontLabel, color: tokens.textBright, align: far ? "right" : "left", plate: tokens.bg1, scale: tokens.scale,
    });
    drawLabel(ctx, "vₘₚ", toX(plot, vp) + u(6), plot.bottom - u(10), {
      bounds, font: tokens.fontLabel, color: tokens.mint, plate: tokens.bg1, scale: tokens.scale,
    });
  });

  const percent = (x: number) => `${x >= 0.0005 ? "+" : ""}${signed(Math.abs(x) < 0.0005 ? 0 : x * 100, 1)} %`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("ways"), value: percent(step.ways), color: "var(--color-amber)", guideKey: "ways" },
            { label: t("crowd"), value: percent(step.crowd), color: "var(--color-magenta)", guideKey: "crowd" },
            { label: t("both"), value: percent(step.both), color: "var(--color-cyan)", guideKey: "both" },
            { label: t("peak"), value: `${vp.toFixed(0)} m/s`, color: "var(--color-mint)", guideKey: "peak" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("speed")} guideKey="speed" value={v} min={50} max={1500} step={1} onChange={setV} display={`${v} m/s`} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={100} max={900} step={10} onChange={setT} display={`${T} K`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
