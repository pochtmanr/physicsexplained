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
import { LYON, erasureHeat } from "@/lib/physics/thermodynamics/dictionary-m6-2";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, pointedX, ticks } from "./m53-kit";

/**
 * Landauer's principle, second dictionary figure: mean heat of erasing one bit
 * against the time taken. The curve is the fit to the Lyon measurements,
 * ln 2 + B/τ in units of k_BT; the floor is ln 2.
 */
export function ErasureHasteScene() {
  const t = useTranslations("scenes.erasureHaste");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56, maxHeight: 380, minHeight: 290, initialWidth: 640, fullView: "fill",
  });
  const [tau, setTau] = useState(10);
  const [drag, setDrag] = useState(1);
  const heat = erasureHeat(tau, drag);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(30), right: width - u(16), top: u(30), bottom: height - u(40), x: [0, 60], y: [0, 4] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const at = pointedX(plot, { x, y })!;
    if (Math.abs(y - toY(plot, Math.LN2)) < u(7)) return "floor";
    if (Math.abs(x - toX(plot, tau)) < u(7) && y > toY(plot, heat) && y < toY(plot, Math.LN2)) return "extra";
    return at > 1 && Math.abs(y - toY(plot, erasureHeat(at, drag))) < u(12) ? "heat" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    drawGraphFrame(ctx, tokens, plot, { bounds, xTicks: ticks(0, 60, 20), yTicks: ticks(0, 4, 1), yName: t("heatAxis"), xName: t("timeAxis") });
    const f = (x: number) => (x < 0.5 ? 99 : erasureHeat(x, drag));

    // ---- Below the floor: not possible on average ----
    ctx.fillStyle = hexToRgba(tokens.mint, on("floor") ? 0.2 : 0.09);
    ctx.fillRect(plot.left, toY(plot, Math.LN2), plot.right - plot.left, plot.bottom - toY(plot, Math.LN2));
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("floor") ? 3 : 1.6);
    ctx.setLineDash([u(6), u(4)]);
    strokeLine(ctx, plot.left, toY(plot, Math.LN2), plot.right, toY(plot, Math.LN2));
    ctx.setLineDash([]);
    drawLabel(ctx, t("floorName"), plot.right - u(6), (toY(plot, Math.LN2) + plot.bottom) / 2, {
      bounds, font: tokens.fontHudSmall, color: tokens.mint, align: "right", direction: "inherit",
    });

    // ---- The curve: solid where the experiment was done, dashed beyond ----
    if (drag === 1) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(toX(plot, 5), plot.top, toX(plot, LYON.longest) - toX(plot, 5), plot.bottom - plot.top);
      ctx.clip();
      drawCurve(ctx, plot, f, { stroke: hexToRgba(tokens.orange, 0.2), width: toY(plot, 0) - toY(plot, 2 * LYON.error) });
      ctx.restore();
    }
    drawCurve(ctx, plot, f, { stroke: tokens.orange, width: u(on("heat") || on("drag") ? 3.4 : 2.2) });
    const X = toX(plot, tau);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("extra") ? 4 : 2);
    strokeLine(ctx, X, toY(plot, Math.min(plot.y[1], heat)), X, toY(plot, Math.LN2));
    hollowDot(ctx, X, toY(plot, Math.min(plot.y[1], heat)), u(5), tokens.orange, tokens.bg1, u(2.2));

    const at = pointedX(plot, pointer);
    if (at !== null && on("heat") && f(at) <= plot.y[1]) {
      drawGuides(ctx, tokens, plot, { x: at, y: f(at), xText: `${at.toFixed(0)} s`, yText: `${f(at).toFixed(2)} kT` }, tokens.orange, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("heat"), value: `${heat.toFixed(2)} kT`, color: "var(--color-orange)", guideKey: "heat" },
            { label: t("floor"), value: `${Math.LN2.toFixed(2)} kT`, color: "var(--color-mint)", guideKey: "floor" },
            { label: t("extra"), value: `${(heat - Math.LN2).toFixed(2)} kT`, color: "var(--color-amber)", guideKey: "extra" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("time")} guideKey="time" value={tau} min={5} max={60} step={1} onChange={setTau} display={`${tau} s`} />
        <SceneSlider label={t("drag")} guideKey="drag" value={drag} min={0.1} max={2} step={0.1} onChange={setDrag} display={`${drag.toFixed(1)} ×`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
