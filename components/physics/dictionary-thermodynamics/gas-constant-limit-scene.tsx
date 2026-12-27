"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { LIMIT_P_MAX, gasRatio, limitFromTwoReadings } from "@/lib/physics/thermodynamics/dictionary-m5-1";
import { LINE_GASES, type LineGas } from "@/lib/physics/thermodynamics/gas-isobars";
import { R_GAS } from "@/lib/physics/thermodynamics/ideal-gas";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";
import { traceIn } from "./m44-kit";

const SYMBOL: Record<LineGas, string> = { helium: "He", hydrogen: "H₂", nitrogen: "N₂", carbonDioxide: "CO₂" };
const PRESSURES = Array.from({ length: LIMIT_P_MAX }, (_, i) => i + 1);

/**
 * Gas constant, dictionary figure: PV/nT of four real gases at 300 K. None of
 * them gives R at a real pressure; all of them point to it at zero pressure.
 */
export function GasConstantLimitScene() {
  const t = useTranslations("scenes.gasConstantLimit");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 400, minHeight: 300, initialWidth: 640, fullView: "fill",
  });
  const [gas, setGas] = useState<LineGas>("carbonDioxide");
  const [bar, setBar] = useState(20);
  const full = gasRatio(gas, bar);
  const half = gasRatio(gas, bar / 2);
  const zero = limitFromTwoReadings(gas, bar);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(36), right: width - u(14), top: u(30), bottom: height - u(40), x: [0, 41], y: [6.2, 8.8] };
  const barAt = (x: number) =>
    Math.min(LIMIT_P_MAX, Math.max(1, Math.round(((x - plot.left) / (plot.right - plot.left)) * plot.x[1])));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < plot.left - u(8) || !inPlot({ ...plot, left: 0 }, x, y)) return null;
    if (Math.hypot(x - toX(plot, 0), y - toY(plot, zero)) < u(10)) return "zero";
    if (Math.hypot(x - toX(plot, bar), y - toY(plot, full)) < u(9)) return "full";
    if (Math.hypot(x - toX(plot, bar / 2), y - toY(plot, half)) < u(9)) return "half";
    return Math.abs(y - toY(plot, gasRatio(gas, barAt(x)))) < u(9) ? "gas" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const color: Record<LineGas, string> = {
      helium: tokens.cyan, hydrogen: tokens.mint, nitrogen: tokens.amber, carbonDioxide: tokens.magenta,
    };
    const dash: Record<LineGas, number[]> = {
      helium: [], hydrogen: [u(7), u(3)], nitrogen: [u(2), u(3)], carbonDioxide: [u(9), u(3), u(2), u(3)],
    };

    drawPlotFrame(ctx, tokens, plot, {
      bounds, xTicks: [0, 10, 20, 30, 40], yTicks: [6.5, 7, 7.5, 8, 8.5], formatY: (v) => v.toFixed(1),
      title: "PV/nT (J/(mol·K))", xTitle: t("pressureAxis"),
    });
    // The value fixed since 2019.
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "exact" ? 2.4 : 1);
    strokeLine(ctx, plot.left, toY(plot, R_GAS), plot.right, toY(plot, R_GAS));

    for (const g of [...LINE_GASES.filter((k) => k !== gas), gas]) {
      ctx.strokeStyle = hexToRgba(color[g], g === gas ? 1 : 0.5);
      ctx.lineWidth = u(g === gas ? (activeKey === "gas" ? 3.6 : 2.6) : 1.6);
      ctx.setLineDash(dash[g]);
      traceIn(ctx, plot, PRESSURES.map((p) => [p, gasRatio(g, p)] as const));
    }
    // A straight line through two readings, run back to no pressure at all.
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(activeKey === "zero" ? 2.4 : 1.2);
    ctx.setLineDash([u(4), u(4)]);
    strokeLine(ctx, toX(plot, 0), toY(plot, zero), toX(plot, bar), toY(plot, full));
    ctx.setLineDash([]);
    ctx.fillStyle = color[gas];
    for (const [p, v, key] of [[bar, full, "full"], [bar / 2, half, "half"]] as const) {
      ctx.beginPath();
      ctx.arc(toX(plot, p), toY(plot, v), u(activeKey === key ? 7 : 5), 0, Math.PI * 2);
      ctx.fill();
    }
    hollowDot(ctx, toX(plot, 0), toY(plot, zero), u(5), tokens.textBright, tokens.bg1, u(2));

    // Names, in the corner no curve reaches.
    LINE_GASES.forEach((g, i) => {
      const y = plot.bottom - u(12 + 16 * (LINE_GASES.length - 1 - i));
      ctx.strokeStyle = color[g];
      ctx.lineWidth = u(g === gas ? 2.6 : 1.6);
      ctx.setLineDash(dash[g]);
      strokeLine(ctx, plot.left + u(8), y, plot.left + u(30), y);
      ctx.setLineDash([]);
      drawLabel(ctx, SYMBOL[g], plot.left + u(35), y, {
        bounds, font: tokens.fontHudSmall, color: g === gas ? color[g] : tokens.textLabel,
      });
    });

    if (pointer && activeKey === "gas") {
      const p = barAt(pointer.x);
      const v = gasRatio(gas, p);
      drawGuides(ctx, tokens, plot, { x: p, y: v, xText: `${p} bar`, yText: v.toFixed(3) }, color[gas], bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("full", { bar }), value: full.toFixed(3), guideKey: "full" },
            { label: t("half", { bar: bar / 2 }), value: half.toFixed(3), guideKey: "half" },
            { label: t("zero"), value: zero.toFixed(3), color: "var(--color-cyan)", guideKey: "zero" },
            { label: t("exact"), value: R_GAS.toFixed(3), guideKey: "exact" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("pressure")} guideKey="pressure" value={bar} min={2} max={LIMIT_P_MAX} step={2} onChange={setBar} display={`${bar} bar`} />
        <OptionRow guideKey="gas" label={t("gas")} options={LINE_GASES.map((key) => ({ key, label: SYMBOL[key] }))} value={gas} onChange={setGas} />
      </SceneControlGroup>
    </SceneShell>
  );
}
