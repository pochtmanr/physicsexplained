"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { SQUARE_FIXED_POINT, couplingPath, halveSpins, strengthTemperature, type SpinModel } from "@/lib/physics/thermodynamics/dictionary-m7-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes } from "./m43-kit";
import { drawCurve, ticks } from "./m53-kit";

const MODELS: readonly SpinModel[] = ["chain", "square"];
const T = { min: 0.5, max: 6, step: 0.01, start: 3.2 } as const;
const MAX_STEPS = 12;

const kelvin = (v: number) => {
  const temperature = strengthTemperature(v);
  return temperature > 99 ? "> 99 J/k" : `${temperature.toFixed(2)} J/k`;
};

/**
 * Renormalisation group, dictionary figure: the coupling after every second spin
 * is summed over, against the coupling before, with the staircase of repeated steps.
 */
export function CouplingStaircaseScene() {
  const t = useTranslations("scenes.couplingStaircase");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.66, maxHeight: 460, minHeight: 340, initialWidth: 640, fullView: "fill" });
  const [model, setModel] = useState<SpinModel>("square");
  const [temperature, setTemperature] = useState<number>(T.start);
  const [steps, setSteps] = useState(4);
  const path = couplingPath(model, temperature, steps);
  const last = path[steps];
  const fixed = model === "square" ? SQUARE_FIXED_POINT : null;

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(40), right: width - u(16), top: u(32), bottom: height - u(42), x: [0, 1], y: [0, 1] };
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    if (fixed && Math.hypot(x - toX(plot, fixed), y - toY(plot, fixed)) < u(12)) return "fixed";
    if (Math.hypot(x - toX(plot, last), y - toY(plot, last)) < u(12)) return "after";
    return "model";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, { bounds, xTicks: ticks(0, 1, 0.5), yTicks: ticks(0, 1, 0.5), title: t("yAxis"), xTitle: t("xAxis") });
    drawCurve(ctx, plot, (v) => v, { stroke: tokens.textDim, width: u(1.2), dash: [u(5), u(4)] });
    drawCurve(ctx, plot, (v) => halveSpins(model, v), { stroke: tokens.cyan, width: u(activeKey === "model" ? 3.2 : 2.2) });

    // ---- The staircase: up or down to the curve, across to the diagonal ----
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "steps" || activeKey === "after" ? 2.6 : 1.7);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(toX(plot, path[0]), plot.bottom);
    for (let i = 0; i < steps; i++) {
      ctx.lineTo(toX(plot, path[i]), toY(plot, path[i + 1]));
      ctx.lineTo(toX(plot, path[i + 1]), toY(plot, path[i + 1]));
    }
    if (steps === 0) ctx.lineTo(toX(plot, path[0]), toY(plot, path[0]));
    ctx.stroke();
    hollowDot(ctx, toX(plot, path[0]), plot.bottom, u(activeKey === "temperature" ? 6.5 : 4.5), tokens.magenta, tokens.bg1, u(2));
    hollowDot(ctx, toX(plot, last), toY(plot, last), u(activeKey === "after" ? 7 : 5.5), tokens.textBright, tokens.bg1, u(2.4));

    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale, direction: "inherit" } as const;
    if (fixed) {
      const [X, Y] = [toX(plot, fixed), toY(plot, fixed)];
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "fixed" ? 3 : 2);
      const d = u(6);
      strokeLine(ctx, X - d, Y - d, X + d, Y + d);
      strokeLine(ctx, X - d, Y + d, X + d, Y - d);
      drawLabel(ctx, t("fixedName"), X + u(16), Y + u(8), { ...small, color: tokens.amber });
    }
    drawLabel(ctx, t("same"), toX(plot, 0.8), toY(plot, 0.8) + u(model === "square" ? 22 : -18), { ...small, color: tokens.textLabel, align: "center" });
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { model: t(model) })}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("after", { n: steps }), value: kelvin(last), color: "var(--color-magenta)", guideKey: "after" },
            { label: t("fixed"), value: fixed ? kelvin(fixed) : t("none"), color: "var(--color-amber)", guideKey: "fixed" },
            { label: t("spacing"), value: `${2 ** steps}`, guideKey: "spacing" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={temperature} min={T.min} max={T.max} step={T.step} onChange={setTemperature} display={`${temperature.toFixed(2)} J/k`} />
        <SceneSlider label={t("steps")} guideKey="steps" value={steps} min={0} max={MAX_STEPS} step={1} onChange={setSteps} display={String(steps)} />
        <ChoiceRow guideKey="model" label={t("model")} options={MODELS.map((key) => ({ key, label: t(key) }))} value={model} onChange={setModel} />
      </SceneControlGroup>
    </SceneShell>
  );
}
