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
import { gapCycle, runningSum } from "@/lib/physics/thermodynamics/dictionary-m3-3";
import { hollowDot, signed, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";

const HEAT = 1000;
const X_TICKS = [0, 500, 1000, 1500, 2000] as const;

/**
 * Clausius inequality, dictionary figure: heat over temperature added up round
 * one cycle, twice. With the temperatures of the gas the sum comes back to
 * zero. With those of the reservoirs it ends below zero as soon as a
 * temperature gap drives the heat.
 */
export function ClausiusSumScene() {
  const t = useTranslations("scenes.clausiusSum");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72, maxHeight: 460, minHeight: 390, initialWidth: 640, fullView: "fill",
  });
  const [gap, setGap] = useState(50);
  const [hot, setHot] = useState(600);
  const [cold, setCold] = useState(300);
  const c = gapCycle(HEAT, hot, cold, gap);
  const end = HEAT + c.rejected;

  // ---- Layout: temperatures above, the running sums below, one heat axis ----
  const u = (n: number) => n * tokens.scale;
  const left = u(42);
  const right = width - u(14);
  const upperBottom = u(30) + (height - u(30)) * 0.27;
  const upper: Plot = { left, right, top: u(30), bottom: upperBottom, x: [0, 2000], y: [200, 850] };
  const lower: Plot = { left, right, top: upperBottom + u(50), bottom: height - u(40), x: [0, 2000], y: [-1.2, 3] };
  const reservoirAt = (q: number) => runningSum(c, HEAT, hot, cold, q);
  const gasAt = (q: number) => runningSum(c, HEAT, c.gasHot, c.gasCold, q);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(upper, x, y)) return x < toX(upper, HEAT) ? "hot" : "cold";
    if (!inPlot(lower, x, y)) return null;
    if (Math.abs(x - toX(lower, end)) < u(10) && y > toY(lower, 0) - u(4)) return "made";
    const q = Math.min(end, ((x - left) / (right - left)) * 2000);
    const toGas = Math.abs(y - toY(lower, gasAt(q)));
    const toReservoir = Math.abs(y - toY(lower, reservoirAt(q)));
    if (Math.min(toGas, toReservoir) > u(16)) return null;
    return toReservoir <= toGas ? "sumReservoirs" : "sumGas";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale } as const;
    const reservoirOn = activeKey === "sumReservoirs";
    const gasOn = activeKey === "sumGas";

    // ---- Where the heat crosses ----
    ctx.fillStyle = hexToRgba(tokens.red, activeKey === "hot" ? 0.16 : 0.07);
    ctx.fillRect(left, upper.top, toX(upper, HEAT) - left, upper.bottom - upper.top);
    ctx.fillStyle = hexToRgba(tokens.blue, activeKey === "cold" ? 0.16 : 0.07);
    ctx.fillRect(toX(upper, HEAT), upper.top, toX(upper, end) - toX(upper, HEAT), upper.bottom - upper.top);
    drawPlotFrame(ctx, tokens, upper, { bounds, xTicks: X_TICKS, yTicks: [200, 400, 600, 800], title: t("temperatureAxis") });
    const level = (from: number, to: number, T: number, color: string, dash: boolean, strong: boolean) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong ? 3.5 : 2);
      ctx.setLineDash(dash ? [u(5), u(4)] : []);
      strokeLine(ctx, toX(upper, from), toY(upper, T), toX(upper, to), toY(upper, T));
      ctx.setLineDash([]);
    };
    level(0, HEAT, hot, tokens.amber, false, reservoirOn);
    level(HEAT, end, cold, tokens.amber, false, reservoirOn);
    level(0, HEAT, c.gasHot, tokens.cyan, true, gasOn);
    level(HEAT, end, c.gasCold, tokens.cyan, true, gasOn);

    // ---- The two sums ----
    drawPlotFrame(ctx, tokens, lower, {
      bounds, xTicks: X_TICKS, yTicks: [-1, 0, 1, 2, 3], title: t("sumAxis"), xTitle: t("heatAxis"),
    });
    const curve = (at: (q: number) => number, color: string, dash: boolean, strong: boolean, faint: boolean) => {
      ctx.globalAlpha = faint ? 0.35 : 1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong ? 3.5 : 2.2);
      ctx.lineJoin = "round";
      ctx.setLineDash(dash ? [u(5), u(4)] : []);
      ctx.beginPath();
      [0, HEAT, end].forEach((q, i) => {
        if (i === 0) ctx.moveTo(toX(lower, q), toY(lower, at(q)));
        else ctx.lineTo(toX(lower, q), toY(lower, at(q)));
      });
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    };
    curve(reservoirAt, tokens.amber, false, reservoirOn, gasOn);
    curve(gasAt, tokens.cyan, true, gasOn, reservoirOn);
    const xe = toX(lower, end);
    if (c.made > 0.02) {
      ctx.strokeStyle = tokens.red;
      ctx.lineWidth = u(activeKey === "made" ? 5 : 3);
      strokeLine(ctx, xe, toY(lower, 0), xe, toY(lower, c.sumReservoirs));
      drawLabel(ctx, signed(c.sumReservoirs, 2), xe - u(10), toY(lower, c.sumReservoirs), { ...small, color: tokens.red, align: "right" });
    }
    hollowDot(ctx, xe, toY(lower, 0), u(4.5), tokens.cyan, tokens.bg1, u(2));
    hollowDot(ctx, xe, toY(lower, c.sumReservoirs), u(4.5), tokens.amber, tokens.bg1, u(2));

    if (pointer && (reservoirOn || gasOn) && inPlot(lower, pointer.x, pointer.y)) {
      const q = Math.min(end, ((pointer.x - left) / (right - left)) * 2000);
      const y = reservoirOn ? reservoirAt(q) : gasAt(q);
      drawGuides(ctx, tokens, lower, { x: q, y, xText: `${q.toFixed(0)} J`, yText: `${signed(y, 2)} J/K` },
        reservoirOn ? tokens.amber : tokens.cyan, bounds);
    }
  });

  const kelvin = (v: number) => `${signed(Math.abs(v) < 0.005 ? 0 : v, 2)} J/K`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("sumReservoirs"), value: kelvin(c.sumReservoirs), color: "var(--color-amber)", guideKey: "sumReservoirs" },
            { label: t("sumGas"), value: kelvin(c.sumGas), color: "var(--color-cyan)", guideKey: "sumGas" },
            { label: t("made"), value: kelvin(c.made), color: "var(--color-red)", guideKey: "made" },
            { label: t("work"), value: `${c.work.toFixed(0)} J`, color: "var(--color-mint)", guideKey: "work" },
            { label: t("lost"), value: `${Math.abs(c.workLost).toFixed(0)} J`, guideKey: "lost" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("gap")} guideKey="gap" value={gap} min={0} max={60} step={5} onChange={setGap} display={`${gap} K`} />
        <SceneSlider label={t("hot")} guideKey="hot" value={hot} min={450} max={800} step={10} onChange={setHot} display={`${hot} K`} />
        <SceneSlider label={t("cold")} guideKey="cold" value={cold} min={250} max={320} step={5} onChange={setCold} display={`${cold} K`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
