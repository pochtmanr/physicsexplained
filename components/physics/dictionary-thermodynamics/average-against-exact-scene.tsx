"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { LATTICES, criticalShare, meanFieldMagnetisation, type LatticeKind } from "@/lib/physics/thermodynamics/dictionary-m7-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";

const KINDS: readonly LatticeKind[] = ["chain", "square", "cubic"];
const COLOR = { chain: "magenta", square: "cyan", cubic: "amber" } as const;
const X_MAX = 1.1;
const TAU = { min: 0.1, max: 1.1, step: 0.005, start: 0.6 } as const;
const truth = (kind: LatticeKind, tau: number) => LATTICES[kind].m(tau * LATTICES[kind].neighbours);

/** m against τ, denser towards the temperature where it vanishes. */
const shape = (f: (tau: number) => number, end: number) =>
  Array.from({ length: 141 }, (_, i) => Math.min(end * (1 - 1e-12), end - (end - 0.02) * (1 - i / 140) ** 4)).map((x) => [x, f(x)] as const);
const MEAN_FIELD_SHAPE = shape(meanFieldMagnetisation, 1);
const TRUE_SHAPE = { square: shape((x) => truth("square", x), criticalShare("square")), cubic: shape((x) => truth("cubic", x), criticalShare("cubic")) };

/**
 * Mean-field theory, dictionary figure: its magnetisation against the true one of
 * the chain, the square and the cubic lattice, on one scale of temperature.
 */
export function AverageAgainstExactScene() {
  const t = useTranslations("scenes.averageAgainstExact");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.6, maxHeight: 420, minHeight: 330, initialWidth: 640, fullView: "fill" });
  const [kind, setKind] = useState<LatticeKind>("square");
  const [tau, setTau] = useState<number>(TAU.start);
  const theory = meanFieldMagnetisation(tau);
  const real = truth(kind, tau);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(40), right: width - u(14), top: u(32), bottom: height - u(42), x: [0, X_MAX], y: [0, 1.04] };
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const at = Math.max(0.02, fromX(plot, x));
    if (Math.abs(y - toY(plot, meanFieldMagnetisation(at))) < u(9)) return "theory";
    return Math.abs(y - toY(plot, truth(kind, at))) < u(9) ? "real" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, { bounds, xTicks: ticks(0, 1, 0.5), yTicks: ticks(0, 1, 0.5), title: t("yAxis"), xTitle: t("xAxis") });
    const stroke = (points: readonly (readonly [number, number])[], end: number) => {
      ctx.beginPath();
      points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(toX(plot, x), toY(plot, y)) : ctx.lineTo(toX(plot, x), toY(plot, y))));
      ctx.lineTo(toX(plot, end), toY(plot, 0));
      ctx.lineTo(plot.right, plot.bottom);
      ctx.stroke();
    };
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "theory" ? 3.2 : 2);
    ctx.setLineDash([u(7), u(4)]);
    stroke(MEAN_FIELD_SHAPE, 1);
    ctx.setLineDash([]);
    for (const k of KINDS) {
      const chosen = k === kind;
      ctx.globalAlpha = chosen ? 1 : 0.35;
      ctx.strokeStyle = tokens[COLOR[k]];
      ctx.lineWidth = u(chosen ? (activeKey === "real" ? 3.4 : 2.6) : 1.6);
      if (k === "chain") {
        strokeLine(ctx, plot.left, plot.bottom, plot.right, plot.bottom);
        // Ordered at T = 0 only.
        hollowDot(ctx, plot.left, toY(plot, 1), u(3.5), tokens[COLOR[k]], tokens[COLOR[k]], u(1));
      } else stroke(TRUE_SHAPE[k], criticalShare(k));
      ctx.globalAlpha = 1;
    }
    const X = toX(plot, tau);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "gap" || activeKey === "temperature" ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    strokeLine(ctx, X, toY(plot, theory), X, plot.bottom);
    ctx.setLineDash([]);
    hollowDot(ctx, X, toY(plot, theory), u(5), tokens.textBright, tokens.bg1, u(2.2));
    hollowDot(ctx, X, toY(plot, real), u(5.5), tokens[COLOR[kind]], tokens.bg1, u(2.4));
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale, direction: "inherit" } as const;
    drawLabel(ctx, t("theoryName"), toX(plot, 0.98), toY(plot, 0.72), { ...small, color: tokens.textLabel, align: "center" });
    drawLabel(ctx, t(kind), toX(plot, 0.3), toY(plot, kind === "chain" ? 0.12 : 0.72), { ...small, color: tokens[COLOR[kind]], align: "center" });
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { kind: t(kind) })}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("theory"), value: theory.toFixed(3), guideKey: "theory" },
            { label: t("real"), value: real.toFixed(3), color: `var(--color-${COLOR[kind]})`, guideKey: "real" },
            { label: t("trueTc"), value: kind === "chain" ? "0" : criticalShare(kind).toFixed(3), guideKey: "trueTc" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={tau} min={TAU.min} max={TAU.max} step={TAU.step} onChange={(v) => setTau(Math.round(v * 1000) / 1000)} display={`${tau.toFixed(3)} zJ/k`} />
        <ChoiceRow guideKey="lattice" label={t("lattice")} options={KINDS.map((key) => ({ key, label: t(key) }))} value={kind} onChange={setKind} />
      </SceneControlGroup>
    </SceneShell>
  );
}
