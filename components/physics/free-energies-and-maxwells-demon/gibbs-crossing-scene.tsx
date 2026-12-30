"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { hollowDot, signed, strokeLine } from "@/components/physics/dictionary-thermodynamics/heat-kit";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "@/components/physics/dictionary-thermodynamics/m33-kit";
import { drawAxes, ticks, traceIn } from "@/components/physics/dictionary-thermodynamics/m44-kit";
import { MELT_K, freezingPoint, gibbsIce, gibbsWater, meltingLedger } from "@/lib/physics/thermodynamics/phase-free-energy";

/** The slider runs 25 K either way of 0 °C. */
const REACH = 25;
const RANGE = [MELT_K - REACH, MELT_K + REACH] as const;
const STEPS = 100;
const sample = (f: (T: number) => number) =>
  Array.from({ length: STEPS + 1 }, (_, i) => {
    const T = RANGE[0] + (2 * REACH * i) / STEPS;
    return [T, f(T)] as const;
  });
/** Below this many J/mol the two phases count as equal. */
const EVEN = 1;

/**
 * FIG.22a: G of ice and of water against temperature. The lower curve is the
 * stable phase; they cross at 273.15 K, or lower with something dissolved in
 * the water. The graph below shows the difference, ΔG of melting.
 */
export function GibbsCrossingScene() {
  const t = useTranslations("scenes.gibbsCrossing");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66, maxHeight: 460, minHeight: 420, initialWidth: 640, fullView: "fill",
  });
  const [celsius, setCelsius] = useState(-10);
  const [percent, setPercent] = useState(0);

  const T = MELT_K + celsius;
  const x = percent / 100;
  const ice = gibbsIce(T);
  const water = gibbsWater(T, x);
  const { dH, tdS, dG } = meltingLedger(T, x);
  const crossing = freezingPoint(x);
  const winner = Math.abs(dG) < EVEN ? "both" : dG > 0 ? "ice" : "water";

  // ---- Layout: the two curves above, their difference below ----
  const u = (n: number) => n * tokens.scale;
  const left = u(48);
  const right = width - u(12);
  const top = u(30);
  const usable = height - top - u(38) - u(42);
  const curves: Plot = { left, right, top, bottom: top + usable * 0.64, x: RANGE, y: [-2, 1.8] };
  const gap: Plot = { left, right, top: curves.bottom + u(38), bottom: height - u(42), x: RANGE, y: [-900, 600] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (inPlot(gap, px, py)) return "dG";
    if (!inPlot(curves, px, py)) return null;
    if (Math.abs(px - toX(curves, crossing)) < u(8)) return "crossing";
    const at = RANGE[0] + ((px - left) / (right - left)) * 2 * REACH;
    const toIce = Math.abs(py - toY(curves, gibbsIce(at) / 1000));
    const toWater = Math.abs(py - toY(curves, gibbsWater(at, x) / 1000));
    return toIce < toWater ? "ice" : "water";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // ---- Which phase is stable on either side of the crossing ----
    const cross = toX(curves, crossing);
    for (const p of [curves, gap]) {
      ctx.fillStyle = hexToRgba(tokens.blue, 0.07);
      ctx.fillRect(left, p.top, cross - left, p.bottom - p.top);
      ctx.fillStyle = hexToRgba(tokens.amber, 0.07);
      ctx.fillRect(cross, p.top, right - cross, p.bottom - p.top);
    }
    const kelvins = ticks([250, 260, 270, 280, 290]);
    drawAxes(ctx, tokens, curves, { bounds, xTicks: [], yTicks: ticks([-2, -1, 0, 1]), title: t("curvesAxis") });
    drawAxes(ctx, tokens, gap, { bounds, xTicks: kelvins, yTicks: ticks([-800, -400, 0, 400]), title: t("gapAxis"), xTitle: t("tempAxis") });
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    strokeLine(ctx, left, toY(gap, 0), right, toY(gap, 0));

    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("crossing") ? 2 : 1);
    ctx.setLineDash([u(3), u(4)]);
    strokeLine(ctx, cross, curves.top, cross, gap.bottom);
    ctx.setLineDash([]);

    // ---- The two curves: solid for ice, dashed for water ----
    const other = (key: string) => (activeKey === "ice" || activeKey === "water") && !on(key);
    ctx.strokeStyle = hexToRgba(tokens.blue, other("ice") ? 0.35 : 1);
    ctx.lineWidth = u(on("ice") ? 3 : 2);
    traceIn(ctx, curves, sample((K) => gibbsIce(K) / 1000));
    ctx.strokeStyle = hexToRgba(tokens.amber, other("water") ? 0.35 : 1);
    ctx.lineWidth = u(on("water") || on("dissolved") ? 3 : 2);
    ctx.setLineDash([u(8), u(4)]);
    traceIn(ctx, curves, sample((K) => gibbsWater(K, x) / 1000));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(on("dG") ? 3 : 2);
    traceIn(ctx, gap, sample((K) => meltingLedger(K, x).dG));

    const word = { bounds, font: tokens.fontLabel, direction: "inherit" } as const;
    const nameAt = MELT_K - 19;
    drawLabel(ctx, t("water"), toX(curves, nameAt), toY(curves, gibbsWater(nameAt, x) / 1000) - u(5), { ...word, color: tokens.amber, baseline: "bottom" });
    drawLabel(ctx, t("ice"), toX(curves, nameAt), toY(curves, gibbsIce(nameAt) / 1000) + u(7), { ...word, color: tokens.blue, align: "right", baseline: "top" });
    drawLabel(ctx, t("stays"), right - u(5), gap.top + u(9), { ...word, font: tokens.fontHudSmall, color: tokens.textDim, align: "right" });
    drawLabel(ctx, t("melts"), left + u(5), gap.bottom - u(9), { ...word, font: tokens.fontHudSmall, color: tokens.textDim });

    // ---- The chosen temperature: from the higher G down to the lower ----
    const X = toX(curves, T);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(on("temperature") ? 2 : 1);
    strokeLine(ctx, X, curves.top, X, curves.bottom);
    strokeLine(ctx, X, gap.top, X, gap.bottom);
    const yIce = toY(curves, ice / 1000);
    const yWater = toY(curves, water / 1000);
    const [high, low] = dG > 0 ? [yWater, yIce] : [yIce, yWater];
    if (low - high > u(15)) drawArrow(ctx, X, high + u(5), X, low - u(6), tokens.magenta, u(2), u(6));
    const dot = (y: number, color: string, stable: boolean) => {
      hollowDot(ctx, X, y, u(stable ? 5 : 4), color, stable ? color : tokens.bg1, u(2));
    };
    if (dG > 0) {
      dot(yWater, tokens.amber, false);
      dot(yIce, tokens.blue, true);
    } else {
      dot(yIce, tokens.blue, false);
      dot(yWater, tokens.amber, true);
    }
    hollowDot(ctx, X, toY(gap, dG), u(4), tokens.magenta, tokens.bg1, u(2));

    // ---- Measurement at the pointer ----
    if (pointer && (inPlot(gap, pointer.x, pointer.y) || inPlot(curves, pointer.x, pointer.y))) {
      const K = RANGE[0] + ((pointer.x - left) / (right - left)) * 2 * REACH;
      const xText = `${K.toFixed(1)} K`;
      if (inPlot(gap, pointer.x, pointer.y)) {
        const d = meltingLedger(K, x).dG;
        drawGuides(ctx, tokens, gap, { x: K, y: d, xText, yText: `${signed(d, 0)} J/mol` }, tokens.magenta, bounds);
      } else if (activeKey === "ice" || activeKey === "water") {
        const g = (activeKey === "ice" ? gibbsIce(K) : gibbsWater(K, x)) / 1000;
        drawGuides(ctx, tokens, curves, { x: K, y: g, xText, yText: `${signed(g, 2)} kJ/mol` }, activeKey === "ice" ? tokens.blue : tokens.amber, bounds);
      }
    }
  });

  const joules = (value: number) => `${signed(Math.abs(value) < 0.5 ? 0 : value, 0)} J/mol`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("stable"), value: t(winner), color: winner === "ice" ? "var(--color-blue)" : winner === "water" ? "var(--color-amber)" : undefined, guideKey: "stable" },
            { label: <span dir="ltr">ΔH</span>, value: joules(dH), guideKey: "dH" },
            { label: <span dir="ltr">T ΔS</span>, value: joules(tdS), guideKey: "tdS" },
            { label: <span dir="ltr">ΔG</span>, value: joules(dG), color: "var(--color-magenta)", guideKey: "dG" },
            { label: t("crossing"), value: `${crossing.toFixed(2)} K`, color: "var(--color-mint)", guideKey: "crossing" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={celsius} min={-REACH} max={REACH} step={0.5} onChange={setCelsius}
          display={`${T.toFixed(2)} K = ${signed(celsius, 1)} °C`} />
        <SceneSlider label={t("dissolved")} guideKey="dissolved" value={percent} min={0} max={10} step={0.5} onChange={setPercent} display={`${percent.toFixed(1)} %`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
