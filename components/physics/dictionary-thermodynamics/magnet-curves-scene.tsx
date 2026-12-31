"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { METALS, domainMagnetization, type Metal } from "@/lib/physics/thermodynamics/dictionary-m7-4";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";

const SERIES = [
  { metal: "iron", symbol: "Fe", color: "cyan" },
  { metal: "cobalt", symbol: "Co", color: "magenta" },
  { metal: "nickel", symbol: "Ni", color: "amber" },
  { metal: "gadolinium", symbol: "Gd", color: "mint" },
] as const satisfies readonly { metal: Metal; symbol: string; color: string }[];
const AXES = {
  kelvin: { x: [0, 1500], xTicks: ticks(0, 1500, 500) },
  share: { x: [0, 1.15], xTicks: ticks(0, 1, 0.5) },
} as const;
const M_TICKS = ticks(0, 100, 50, (v) => `${v}%`);

/** Ferromagnet, dictionary figure: the magnetisation of four metals against temperature. */
export function MagnetCurvesScene() {
  const t = useTranslations("scenes.magnetCurves");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.56, maxHeight: 420, minHeight: 300, initialWidth: 640, fullView: "fill" });
  const [T, setT] = useState(300);
  const [axis, setAxis] = useState<keyof typeof AXES>("kelvin");

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(44), right: width - u(14), top: u(30), bottom: height - u(38), x: AXES[axis].x, y: [0, 108] };
  /** Degrees per unit of the axis: 1, or the metal's own Curie temperature. */
  const unit = (metal: Metal) => (axis === "kelvin" ? 1 : METALS[metal].curie);
  const curveAt = (x: number, y: number) =>
    SERIES.map(({ metal }) => {
      const v = fromX(plot, x);
      const foot = METALS[metal].curie / unit(metal);
      const away = v > foot ? Math.hypot(x - toX(plot, foot), y - plot.bottom) : Math.abs(toY(plot, 100 * domainMagnetization(metal, v * unit(metal))) - y);
      return { metal, away: Math.min(away, Math.abs(x - toX(plot, foot)) + (y < toY(plot, 45) ? u(99) : 0)) };
    }).sort((a, b) => a.away - b.away)[0];
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const near = curveAt(x, y);
    if (near.away < u(9)) return near.metal;
    return axis === "kelvin" && Math.abs(x - toX(plot, T)) < u(8) ? "temperature" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: AXES[axis].xTicks, yTicks: M_TICKS, title: t("magnetisationAxis"), xTitle: t(axis === "kelvin" ? "kelvinAxis" : "shareAxis"),
    });
    if (axis === "kelvin") {
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(activeKey === "temperature" ? 2.2 : 1);
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, toX(plot, T), plot.top, toX(plot, T), plot.bottom);
      ctx.setLineDash([]);
    }
    const chosen = SERIES.some((s) => s.metal === activeKey);
    SERIES.forEach(({ metal, symbol, color }, i) => {
      const { curie } = METALS[metal];
      const strong = activeKey === metal;
      ctx.globalAlpha = chosen && !strong ? 0.35 : 1;
      ctx.strokeStyle = tokens[color];
      ctx.lineWidth = u(strong ? 3.2 : 2);
      ctx.beginPath();
      for (let k = 0; k <= 160; k++) {
        // Closer together where the curve is steep.
        const kelvin = curie * (1 - (1 - k / 160) ** 3);
        ctx.lineTo(toX(plot, kelvin / unit(metal)), toY(plot, 100 * domainMagnetization(metal, kelvin)));
      }
      ctx.lineTo(plot.right, plot.bottom);
      ctx.stroke();
      if (T / unit(metal) <= plot.x[1]) {
        hollowDot(ctx, toX(plot, T / unit(metal)), toY(plot, 100 * domainMagnetization(metal, T)), u(strong ? 6 : 4.5), tokens[color], tokens.bg1, u(2.2));
      }
      ctx.globalAlpha = 1;
      // The symbol stands at the foot of its curve, or in a row where all feet coincide.
      const x = axis === "kelvin" ? toX(plot, curie) - u(5) : plot.left + u(26 + 26 * i);
      drawLabel(ctx, symbol, x, toY(plot, 12), { bounds, font: tokens.fontLabel, color: tokens[color], align: "right" });
    });
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const near = curveAt(pointer.x, pointer.y);
      const v = fromX(plot, pointer.x);
      const kelvin = v * unit(near.metal);
      if (near.away < u(9) && kelvin < METALS[near.metal].curie) {
        const m = 100 * domainMagnetization(near.metal, kelvin);
        drawPlate(ctx, tokens, plot, v, m, `${Math.round(kelvin)} K: ${m.toFixed(0)}%`, tokens.textBright, bounds);
      }
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={SERIES.map(({ metal, color }) => ({
            label: t(metal),
            value: T < METALS[metal].curie ? `${(100 * domainMagnetization(metal, T)).toFixed(0)}%` : "0",
            color: `var(--color-${color})`,
            guideKey: metal,
          }))}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={0} max={1500} step={10} onChange={setT} display={`${T} K`} />
        <ChoiceRow guideKey="axis" label={t("axis")} value={axis} onChange={setAxis} options={[{ key: "kelvin", label: t("inKelvin") }, { key: "share", label: t("inShare") }]} />
      </SceneControlGroup>
    </SceneShell>
  );
}
