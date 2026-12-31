"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { FLUID_CURVES, WORKING_FLUIDS, boilingAt, curvePoints, type WorkingFluid } from "@/lib/physics/thermodynamics/dictionary-m8a-2";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";

const BARS = [0.01, 0.1, 1, 10, 100];
/** One atmosphere, bar. */
const AIR = 1.01325;
/** Where the name of each curve is tried, °C. */
const NAME_AT: Record<WorkingFluid, readonly number[]> = {
  carbonDioxide: [-38, -20, 0], ammonia: [84, 70, 96], propane: [-40, 70, 84], r134a: [88, 60, 15], isobutane: [-36, 88, 70], water: [30, 60, 45],
};
const celsius = (c: number) => `${String(c).replace("-", "−")} °C`;
const three = (v: number) => (v >= 100 ? v.toFixed(0) : String(Number(v.toPrecision(3))));

/**
 * Refrigerant, dictionary figure: boiling pressure against temperature for six
 * fluids, and the two pressures a machine needs with the chosen one.
 */
export function BoilingPressuresScene() {
  const t = useTranslations("scenes.boilingPressures");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.62, maxHeight: 430, minHeight: 330, initialWidth: 620, fullView: "fill" });
  const [fluid, setFluid] = useState<WorkingFluid>("isobutane");
  const [cold, setCold] = useState(-25);
  const [hot, setHot] = useState(40);
  const low = boilingAt(fluid, cold);
  const high = boilingAt(fluid, hot);
  const curve = FLUID_CURVES[fluid];

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = {
    left: u(38), right: width - u(14), top: u(30), bottom: height - u(40),
    x: [-50, 100], y: [Math.log(0.005), Math.log(160)],
  };
  const X = (c: number) => toX(plot, c);
  const Y = (bar: number) => toY(plot, Math.log(bar));
  /** Pressure on a curve between two of its points, by ln P. */
  const barAt = (f: WorkingFluid, c: number): number | null => {
    const p = curvePoints(f, 100);
    const i = p.findIndex((q) => q.c >= c);
    if (i < 0 || c < p[0].c) return null;
    if (i === 0) return p[0].bar;
    const [a, b] = [p[i - 1], p[i]];
    return a.bar * (b.bar / a.bar) ** ((c - a.c) / (b.c - a.c));
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    if (typeof low === "object" && Math.hypot(x - X(cold), y - Y(low.pressure)) < u(10)) return "low";
    if (typeof high === "object" && Math.hypot(x - X(hot), y - Y(high.pressure)) < u(10)) return "high";
    const bar = barAt(fluid, fromX(plot, x));
    if (bar !== null && Math.abs(y - Y(bar)) < u(9)) return "fluid";
    if (Math.abs(y - Y(AIR)) < u(7)) return "boils";
    if (Math.abs(x - X(cold)) < u(7)) return "cold";
    return Math.abs(x - X(hot)) < u(7) ? "hot" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: ticks(-50, 100, 50, (v) => String(v).replace("-", "−")),
      yTicks: BARS.map((b) => ({ at: Math.log(b), text: String(b) })),
      title: t("pressureAxis"),
      xTitle: t("temperatureAxis"),
    });
    ctx.setLineDash([u(5), u(4)]);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("boils") ? 2.4 : 1.2);
    strokeLine(ctx, plot.left, Y(AIR), plot.right, Y(AIR));
    ctx.strokeStyle = tokens.blue;
    ctx.lineWidth = u(on("cold") ? 2.4 : 1.2);
    strokeLine(ctx, X(cold), plot.top, X(cold), plot.bottom);
    ctx.strokeStyle = tokens.red;
    ctx.lineWidth = u(on("hot") ? 2.4 : 1.2);
    strokeLine(ctx, X(hot), plot.top, X(hot), plot.bottom);
    ctx.setLineDash([]);

    const order = [...WORKING_FLUIDS.filter((f) => f !== fluid), fluid];
    for (const f of order) {
      const mine = f === fluid;
      const points = curvePoints(f, 100);
      ctx.strokeStyle = mine ? tokens.cyan : hexToRgba(tokens.textDim, 0.55);
      ctx.lineWidth = u(mine ? (on("fluid") ? 3.4 : 2.6) : 1.3);
      ctx.beginPath();
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(X(p.c), Y(p.bar)) : ctx.lineTo(X(p.c), Y(p.bar))));
      ctx.stroke();
      if (FLUID_CURVES[f].critical <= 100) {
        const end = points[points.length - 1];
        ctx.fillStyle = mine ? tokens.cyan : tokens.textDim;
        ctx.beginPath();
        ctx.arc(X(end.c), Y(end.bar), u(3), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (typeof low === "object") hollowDot(ctx, X(cold), Y(low.pressure), u(on("low") ? 7 : 5.5), tokens.blue, tokens.bg1, u(2.5));
    if (typeof high === "object") hollowDot(ctx, X(hot), Y(high.pressure), u(on("high") ? 7 : 5.5), tokens.red, tokens.bg1, u(2.5));

    // ---- Names: the chosen curve first, the others where there is room ----
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale } as const;
    if (pointer && on("fluid")) {
      const c = fromX(plot, pointer.x);
      const bar = barAt(fluid, c);
      if (bar !== null) {
        const [px, py] = [X(c), Y(bar)];
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        strokeLine(ctx, plot.left, py, px, py);
        strokeLine(ctx, px, py, px, plot.bottom);
        ctx.setLineDash([]);
        placeLabel(ctx, `${celsius(Math.round(c))}, ${three(bar)} bar`, [{ x: px, y: py - u(16), align: "center" }, { x: px, y: py + u(16), align: "center" }, { x: px + u(12), y: py + u(18) }, { x: px - u(12), y: py + u(18), align: "right" }], { ...plate, plate: tokens.bg1, color: tokens.cyan }, taken);
      }
    }
    for (const f of [...order].reverse()) {
      const places = NAME_AT[f].flatMap((c) => {
        const bar = barAt(f, c);
        if (bar === null) return [];
        return [{ x: X(c), y: Y(bar) - u(11), align: "center" as const }, { x: X(c), y: Y(bar) + u(12), align: "center" as const }];
      });
      placeLabel(ctx, t(`fluids.${f}`), places, { ...plate, color: f === fluid ? tokens.cyan : tokens.textLabel, direction: "inherit" }, taken);
    }
    placeLabel(ctx, t("air"), [{ x: plot.right - u(4), y: Y(AIR) + u(10), align: "right" }, { x: plot.right - u(4), y: Y(AIR) - u(10), align: "right" }], { ...plate, color: tokens.textBright, direction: "inherit" }, taken);
  });

  const state = (s: typeof low) => (typeof s === "object" ? `${three(s.pressure)} bar` : <span dir="auto">{t(s)}</span>);
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("low"), value: state(low), color: "var(--color-blue)", guideKey: "low" },
            { label: t("high"), value: state(high), color: "var(--color-red)", guideKey: "high" },
            { label: t("ratio"), value: typeof low === "object" && typeof high === "object" ? (high.pressure / low.pressure).toFixed(1) : "—", guideKey: "ratio" },
            { label: t("boils"), value: curve.boils === null ? <span dir="auto">{t("never")}</span> : celsius(Math.round(curve.boils)), guideKey: "boils" },
            { label: t("vapour"), value: typeof low === "object" ? `${three(low.vapour)} L/kJ` : "—", guideKey: "vapour" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <OptionRow guideKey="fluid" label={t("fluid")} options={WORKING_FLUIDS.map((k) => ({ key: k, label: t(`fluids.${k}`) }))} value={fluid} onChange={setFluid} />
        <SceneSlider label={t("cold")} guideKey="cold" value={cold} min={-40} max={10} step={5} onChange={setCold} display={celsius(cold)} />
        <SceneSlider label={t("hot")} guideKey="hot" value={hot} min={25} max={60} step={5} onChange={setHot} display={celsius(hot)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
