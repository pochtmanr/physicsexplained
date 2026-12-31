"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  SULPHUR_MEASURED, changeEntropy, changeHeat, changePoint, changeWork,
} from "@/lib/physics/thermodynamics/dictionary-m8a-3";
import { hollowDot, signed, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate } from "./m43-kit";
import { drawCurve, pointedX, ticks } from "./m53-kit";

const T_TOP = 500;

/**
 * Nernst's theorem, dictionary figure: his own picture for the two crystals of
 * sulphur. Heat fixes one curve. The other could leave the same starting point
 * at any slope; the theorem says that it leaves level.
 */
export function NernstTangentScene() {
  const t = useTranslations("scenes.nernstTangent");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 410, minHeight: 310, initialWidth: 620, fullView: "fill",
  });
  /** Entropy difference left at absolute zero, in hundredths of J/(mol·K). */
  const [hundredths, setHundredths] = useState(0);
  const left = hundredths / 100;
  const point = changePoint(left);
  const work = (T: number) => changeWork(T, left);
  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(44), right: width - u(16), top: u(30), bottom: height - u(40), x: [0, T_TOP], y: [-220, 660] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    if (Math.hypot(x - toX(plot, point), y - toY(plot, 0)) < u(12)) return "point";
    const T = ((x - plot.left) / (plot.right - plot.left)) * T_TOP;
    if (Math.abs(y - toY(plot, work(T))) < u(9)) return "work";
    if (Math.abs(y - toY(plot, changeHeat(T))) < u(9)) return "heat";
    return Math.abs(x - toX(plot, SULPHUR_MEASURED)) < u(7) ? "measured" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: ticks(0, T_TOP, 100), yTicks: ticks(-200, 600, 200, (v) => signed(v, 0)), title: t("energyAxis"), xTitle: "T (K)",
    });
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    strokeLine(ctx, plot.left, toY(plot, 0), plot.right, toY(plot, 0));

    // The band of slopes that the first two laws allow, and Nernst's own curve.
    if (left !== 0) {
      drawCurve(ctx, plot, (T) => changeWork(T), { stroke: hexToRgba(tokens.cyan, 0.45), width: u(1.4), dash: [u(3), u(4)] });
    }
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("measured") ? 2.8 : 1.4);
    ctx.setLineDash([u(6), u(4)]);
    strokeLine(ctx, toX(plot, SULPHUR_MEASURED), plot.bottom, toX(plot, SULPHUR_MEASURED), toY(plot, 200));
    ctx.setLineDash([]);
    drawCurve(ctx, plot, changeHeat, { stroke: hexToRgba(tokens.amber, on("work") ? 0.35 : 1), width: u(on("heat") ? 3.2 : 2) });
    drawCurve(ctx, plot, work, { stroke: hexToRgba(tokens.cyan, on("heat") ? 0.35 : 1), width: u(on("work") || on("left") ? 3.2 : 2) });
    if (on("left") || on("slope")) {
      // The direction in which the work curve leaves absolute zero.
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(1.8);
      strokeLine(ctx, plot.left, toY(plot, work(0)), toX(plot, 170), toY(plot, work(0) - 170 * left));
    }
    if (point <= T_TOP) {
      hollowDot(ctx, toX(plot, point), toY(plot, 0), u(5.5), tokens.magenta, tokens.bg1, u(2.5));
      if (on("point")) drawFocusRing(ctx, toX(plot, point), toY(plot, 0), u(9), tokens.magenta, tokens.scale);
    }

    const taken = [{ x: toX(plot, point) - u(7), y: toY(plot, 0) - u(7), width: u(14), height: u(14) }];
    const opts = { bounds, font: tokens.fontHudSmall, scale: tokens.scale, plate: tokens.bg, direction: "inherit" as const };
    placeLabel(ctx, t("heatTag"), [{ x: toX(plot, 300), y: toY(plot, changeHeat(300)) - u(26), align: "right" }], { ...opts, color: tokens.amber }, taken);
    placeLabel(ctx, `${point.toFixed(0)} K`, [{ x: toX(plot, point) - u(8), y: toY(plot, 0) + u(17), align: "right" }], { ...opts, color: tokens.magenta }, taken);
    placeLabel(
      ctx, t("workTag"),
      [{ x: plot.left + u(6), y: toY(plot, -60) }, { x: plot.left + u(6), y: toY(plot, 60) }],
      { ...opts, color: tokens.cyan }, taken,
    );
    const T = pointedX(plot, pointer);
    if (T !== null && (on("heat") || on("work"))) {
      const f = on("heat") ? changeHeat : work;
      if (f(T) > plot.y[0]) drawPlate(ctx, tokens, plot, T, f(T), `${T.toFixed(0)} K, ${signed(f(T), 0)} J/mol`, on("heat") ? tokens.amber : tokens.cyan, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("point"), value: `${point.toFixed(1)} K`, color: "var(--color-magenta)", guideKey: "point" },
            { label: t("measured"), value: `${SULPHUR_MEASURED} K`, color: "var(--color-mint)", guideKey: "measured" },
            { label: t("heat"), value: `${changeHeat(300).toFixed(0)} J/mol`, color: "var(--color-amber)", guideKey: "heat" },
            { label: t("work"), value: `${signed(work(300), 0)} J/mol`, color: "var(--color-cyan)", guideKey: "work" },
            { label: t("slope"), value: `${signed(changeEntropy(300, left), 2)} J/(mol·K)`, guideKey: "slope" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("left")} guideKey="left" value={hundredths} min={-30} max={60} step={5} onChange={setHundredths} display={`${signed(left, 2)} J/(mol·K)`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
