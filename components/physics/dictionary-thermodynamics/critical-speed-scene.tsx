"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  Q_MAX, criticalSpeed, energyOnOffer, excitableRange, excitationEnergy, type Fluid,
} from "@/lib/physics/thermodynamics/dictionary-m8b-1";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, fromX } from "./m43-kit";
import { drawCurve, ticks } from "./m53-kit";

/** Superfluidity, dictionary figure: Landau's test. A body can be slowed only where its line rises above the curve. */
export function CriticalSpeedScene() {
  const t = useTranslations("scenes.criticalSpeed");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 300, initialWidth: 620, fullView: "fill",
  });
  const [speed, setSpeed] = useState(40);
  const [fluid, setFluid] = useState<Fluid>("helium");
  const range = excitableRange(fluid, speed);
  const energy = (Q: number) => excitationEnergy(fluid, Q);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(38), right: width - u(14), top: u(30), bottom: height - u(40), x: [0, Q_MAX], y: [0, 20] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (!inPlot(plot, px, py)) return null;
    const Q = fromX(plot, px);
    if (Math.abs(py - toY(plot, energy(Q))) < u(9)) return "fluid";
    if (Math.abs(py - toY(plot, energyOnOffer(speed, Q))) < u(9)) return "speed";
    return range && Q >= range[0] && Q <= range[1] ? "range" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, { bounds, xTicks: ticks(0, 2.5, 0.5), yTicks: ticks(0, 20, 5), title: t("energyAxis"), xTitle: t("waveAxis") });

    // Where the line is above the curve, the body can give its energy away.
    if (range) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
      ctx.clip();
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const Q = range[0] + ((range[1] - range[0]) * i) / 120;
        ctx.lineTo(toX(plot, Q), toY(plot, energyOnOffer(speed, Q)));
      }
      for (let i = 120; i >= 0; i--) {
        const Q = range[0] + ((range[1] - range[0]) * i) / 120;
        ctx.lineTo(toX(plot, Q), toY(plot, energy(Q)));
      }
      ctx.closePath();
      ctx.fillStyle = hexToRgba(tokens.red, activeKey === "range" ? 0.5 : 0.28);
      ctx.fill();
      ctx.restore();
    }
    const limit = criticalSpeed(fluid);
    if (activeKey === "limit" && limit > 0) {
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(1.5);
      ctx.setLineDash([u(5), u(4)]);
      strokeLine(ctx, plot.left, plot.bottom, plot.right, toY(plot, energyOnOffer(limit, Q_MAX)));
      ctx.setLineDash([]);
    }
    drawCurve(ctx, plot, energy, { stroke: tokens.cyan, width: u(activeKey === "fluid" ? 3.2 : 2.2) });
    drawCurve(ctx, plot, (Q) => energyOnOffer(speed, Q), { stroke: tokens.amber, width: u(activeKey === "speed" ? 3.2 : 2.2) });

    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const opts = { bounds, font: tokens.fontHudSmall, scale: tokens.scale, direction: "inherit" as const, plate: tokens.bg1 };
    if (fluid === "helium") {
      placeLabel(ctx, t("sound"), [{ x: toX(plot, 0.42), y: toY(plot, 5.6) }], { ...opts, color: tokens.cyan }, taken);
      placeLabel(ctx, t("roton"), [{ x: toX(plot, 1.93), y: toY(plot, 12.4), align: "center" }], { ...opts, color: tokens.cyan }, taken);
    } else {
      placeLabel(ctx, t("free"), [{ x: toX(plot, 1.6), y: toY(plot, 18.5), align: "right" }], { ...opts, color: tokens.cyan }, taken);
    }
    const lineY = toY(plot, energyOnOffer(speed, 1.15));
    placeLabel(ctx, t("body", { v: speed }), [
      // Under the line where there is room above the axis, over it at low speeds.
      { x: toX(plot, 1.15), y: lineY + u(16) < plot.bottom - u(8) ? lineY + u(16) : lineY - u(16) },
      { x: toX(plot, 0.9), y: lineY - u(24), align: "center" },
    ], { ...opts, color: tokens.amber }, taken);

    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const Q = fromX(plot, pointer.x);
      const E = energy(Q);
      if (E < 20) drawPlate(ctx, tokens, plot, Q, E, `${Q.toFixed(2)} Å⁻¹, ${E.toFixed(1)} K`, tokens.cyan, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("verdict"), value: range ? t("drag") : t("noDrag"), color: range ? "var(--color-red)" : "var(--color-mint)", guideKey: "range" },
            { label: t("limit"), value: `${criticalSpeed(fluid).toFixed(0)} m/s`, color: "var(--color-magenta)", guideKey: "limit" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("speed")} guideKey="speed" value={speed} min={5} max={100} step={1} onChange={setSpeed} display={`${speed} m/s`} />
        <ChoiceRow guideKey="fluid" label={t("fluid")} value={fluid} onChange={setFluid} options={[{ key: "helium", label: t("helium") }, { key: "free", label: t("freeAtoms") }]} />
      </SceneControlGroup>
    </SceneShell>
  );
}
