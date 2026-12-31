"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { answerToAverage, repeatedAnswers, selfConsistent } from "@/lib/physics/thermodynamics/dictionary-m7-3";
import { hollowDot, signed } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes } from "./m43-kit";
import { drawCurve, ticks } from "./m53-kit";

const TAU = { min: 0.3, max: 1.5, step: 0.01, start: 0.8 } as const;
const ROUNDS = 400;
const plusMinus = (v: number) => (v < 0 ? `−${-v}` : String(v));

/**
 * Mean-field theory, dictionary figure: the average a spin takes against the
 * average its neighbours are assumed to have. Where the two agree, the
 * assumption is consistent. The staircase puts each answer back in.
 */
export function SelfConsistentFieldScene() {
  const t = useTranslations("scenes.selfConsistentField");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.66, maxHeight: 460, minHeight: 340, initialWidth: 640, fullView: "fill" });
  const [tau, setTau] = useState<number>(TAU.start);
  const [field, setField] = useState(0);
  const [guess, setGuess] = useState(0.2);
  const solutions = selfConsistent(tau, field);
  const answers = repeatedAnswers(guess, tau, field, ROUNDS);
  const settled = answers[ROUNDS];

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(40), right: width - u(16), top: u(32), bottom: height - u(42), x: [-1.05, 1.05], y: [-1.05, 1.05] };
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    if (Math.hypot(x - toX(plot, settled), y - toY(plot, settled)) < u(12)) return "settled";
    if (solutions.some((m) => Math.hypot(x - toX(plot, m), y - toY(plot, m)) < u(10))) return "solutions";
    return "temperature";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, { bounds, xTicks: ticks(-1, 1, 1, plusMinus), yTicks: ticks(-1, 1, 1, plusMinus), title: t("yAxis"), xTitle: t("xAxis") });
    drawCurve(ctx, plot, (m) => m, { stroke: tokens.textDim, width: u(1.2), dash: [u(5), u(4)] });
    drawCurve(ctx, plot, (m) => answerToAverage(m, tau, field), { stroke: tokens.cyan, width: u(activeKey === "temperature" || activeKey === "field" ? 3.2 : 2.2) });
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "guess" ? 2.4 : 1.4);
    ctx.beginPath();
    ctx.moveTo(toX(plot, guess), plot.bottom);
    for (let i = 0; i < 60; i++) {
      ctx.lineTo(toX(plot, answers[i]), toY(plot, answers[i + 1]));
      ctx.lineTo(toX(plot, answers[i + 1]), toY(plot, answers[i + 1]));
    }
    ctx.stroke();
    hollowDot(ctx, toX(plot, guess), plot.bottom, u(activeKey === "guess" ? 6.5 : 4.5), tokens.magenta, tokens.bg1, u(2));
    for (const m of solutions) hollowDot(ctx, toX(plot, m), toY(plot, m), u(activeKey === "solutions" ? 7 : 5.5), tokens.amber, tokens.bg1, u(2.2));
    hollowDot(ctx, toX(plot, settled), toY(plot, settled), u(activeKey === "settled" ? 7.5 : 6), tokens.textBright, tokens.bg1, u(2.6));
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale, direction: "inherit" } as const;
    drawLabel(ctx, t("same"), toX(plot, 0.5), toY(plot, 0.12), { ...small, color: tokens.textLabel, align: "center" });
    drawLabel(ctx, t("curve"), toX(plot, -0.5), toY(plot, 0.5), { ...small, color: tokens.cyan, align: "center" });
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("settled"), value: signed(Math.abs(settled) < 5e-4 ? 0 : settled, 3), guideKey: "settled" },
            { label: t("solutions"), value: String(solutions.length), color: "var(--color-amber)", guideKey: "solutions" },
            { label: t("slope"), value: (1 / tau).toFixed(2), color: "var(--color-cyan)", guideKey: "slope" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={tau} min={TAU.min} max={TAU.max} step={TAU.step} onChange={setTau} display={`${tau.toFixed(2)} T_c`} />
        <SceneSlider label={t("guess")} guideKey="guess" value={guess} min={-1} max={1} step={0.05} onChange={(v) => setGuess(Math.round(v * 100) / 100)} display={signed(guess, 2)} />
        <SceneSlider label={t("field")} guideKey="field" value={field} min={-0.3} max={0.3} step={0.01} onChange={(v) => setField(Math.round(v * 100) / 100)} display={`${signed(field, 2)} zJ`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
