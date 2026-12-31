"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { gapFreePath, gapRadiation, residualGasFlux } from "@/lib/physics/thermodynamics/dictionary-m8a-2";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawCurve, drawPlate, fromX, tenTo } from "./m43-kit";

const [P_LOW, P_HIGH] = [-3, 5];

const flux = (q: number) => `${q >= 100 ? q.toFixed(0) : Number(q.toPrecision(2))} W/m²`;
const length = (m: number) =>
  m >= 1 ? `${Number(m.toPrecision(2))} m` : m >= 1e-3 ? `${Number((1000 * m).toPrecision(2))} mm` : m >= 1e-6 ? `${Number((1e6 * m).toPrecision(2))} µm` : `${(1e9 * m).toFixed(0)} nm`;
const pressure = (p: number) => (p >= 1000 ? `${Number((p / 1000).toPrecision(2))} kPa` : `${Number(p.toPrecision(2))} Pa`);

/**
 * Dewar flask, dictionary figure: heat crossing the gap of a double wall
 * against the pressure of the air left in it, on logarithmic scales.
 */
export function EmptyingGapScene() {
  const t = useTranslations("scenes.emptyingGap");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.6, maxHeight: 410, minHeight: 310, initialWidth: 620, fullView: "fill" });
  const [logP, setLogP] = useState(2);
  const [gap, setGap] = useState(5);
  const [finish, setFinish] = useState<"silver" | "glass">("silver");
  const pascal = 10 ** logP;
  const gas = residualGasFlux(pascal, gap / 1000);
  const radiation = gapRadiation(finish === "silver");

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(42), right: width - u(16), top: u(30), bottom: height - u(40), x: [P_LOW, P_HIGH], y: [-1, 4] };
  const gasLog = (x: number) => Math.log10(residualGasFlux(10 ** x, gap / 1000));
  const totalLog = (x: number) => Math.log10(residualGasFlux(10 ** x, gap / 1000) + radiation);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const at = fromX(plot, x);
    const near = [
      { key: "total", d: Math.abs(y - toY(plot, totalLog(at))) },
      { key: "gas", d: Math.abs(y - toY(plot, gasLog(at))) },
      { key: "radiation", d: Math.abs(y - toY(plot, Math.log10(radiation))) },
    ].sort((a, b) => a.d - b.d)[0];
    return near.d < u(9) ? near.key : Math.abs(x - toX(plot, logP)) < u(7) ? "pressure" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: [-3, -1, 1, 3, 5].map((n) => ({ at: n, text: tenTo(n) })),
      yTicks: [-1, 0, 1, 2, 3, 4].map((n) => ({ at: n, text: n === 0 ? "1" : n === 1 ? "10" : tenTo(n) })),
      title: t("fluxAxis"),
      xTitle: t("pressureAxis"),
    });
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(on("pressure") ? 2 : 1);
    ctx.setLineDash([u(4), u(4)]);
    strokeLine(ctx, toX(plot, logP), plot.top, toX(plot, logP), plot.bottom);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("radiation") ? 3 : 1.8);
    ctx.setLineDash([u(8), u(4)]);
    strokeLine(ctx, plot.left, toY(plot, Math.log10(radiation)), plot.right, toY(plot, Math.log10(radiation)));
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    ctx.setLineDash([u(2), u(4)]);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(on("gas") ? 3.4 : 2.2);
    drawCurve(ctx, plot, P_LOW, P_HIGH, gasLog);
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("total") ? 3.4 : 2.4);
    drawCurve(ctx, plot, P_LOW, P_HIGH, totalLog);
    ctx.restore();
    hollowDot(ctx, toX(plot, logP), toY(plot, totalLog(logP)), u(5.5), tokens.cyan, tokens.bg1, u(2.5));

    // ---- Names, clear of the curves ----
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale, direction: "inherit" as const };
    const yr = toY(plot, Math.log10(radiation));
    const steep = -1.2;
    placeLabel(ctx, t("radiation"), [{ x: plot.right - u(6), y: yr + u(12), align: "right" }, { x: plot.right - u(6), y: yr + u(28), align: "right" }, { x: plot.right - u(6), y: yr - u(12), align: "right" }], { ...plate, color: tokens.amber }, taken);
    placeLabel(ctx, t("gas"), [{ x: toX(plot, steep) + u(14), y: toY(plot, gasLog(steep)) + u(8) }, { x: toX(plot, 0) + u(14), y: toY(plot, gasLog(0)) + u(14) }, { x: plot.right - u(6), y: plot.bottom - u(16), align: "right" }], { ...plate, color: tokens.magenta }, taken);
    placeLabel(ctx, t("total"), [{ x: toX(plot, 3.6), y: toY(plot, totalLog(3.6)) - u(14), align: "center" }, { x: toX(plot, 2), y: toY(plot, totalLog(2)) - u(14), align: "center" }], { ...plate, color: tokens.cyan }, taken);
    if (pointer && (on("gas") || on("total"))) {
      const at = fromX(plot, pointer.x);
      const y = on("gas") ? gasLog(at) : totalLog(at);
      drawPlate(ctx, tokens, plot, at, y, `${pressure(10 ** at)}, ${flux(10 ** y)}`, on("gas") ? tokens.magenta : tokens.cyan, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("gas"), value: flux(gas), color: "var(--color-magenta)", guideKey: "gas" },
            { label: t("radiation"), value: flux(radiation), color: "var(--color-amber)", guideKey: "radiation" },
            { label: t("total"), value: flux(gas + radiation), color: "var(--color-cyan)", guideKey: "total" },
            { label: t("path"), value: length(gapFreePath(pascal)), guideKey: "path" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("pressure")} guideKey="pressure" value={logP} min={P_LOW} max={P_HIGH} step={0.1} onChange={setLogP} display={pressure(pascal)} />
        <SceneSlider label={t("gap")} guideKey="gap" value={gap} min={2} max={20} step={1} onChange={setGap} display={`${gap} mm`} />
        <OptionRow guideKey="finish" label={t("finish")} options={(["silver", "glass"] as const).map((k) => ({ key: k, label: t(k) }))} value={finish} onChange={setFinish} />
      </SceneControlGroup>
    </SceneShell>
  );
}
