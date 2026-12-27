"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { THREE_R } from "@/lib/physics/thermodynamics/heat-capacity";
import {
  DEBYE_SOLIDS,
  bestDebyeTemperature,
  debyeCubeRatio,
  debyeData,
  debyeMiss,
  debyeMolarHeat,
  debyeRatio,
  debyeSolid,
  einsteinAgainstDebye,
  type DebyeSolidId,
} from "@/lib/physics/thermodynamics/dictionary-m5-4";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, powerOf10, ticks, traceIn } from "./m44-kit";

/** Ends of the logarithmic slider for the Debye temperature, K. */
const THETA_LO = 40;
const THETA_HI = 2500;
const T_MAX = 300;
type View = "plain" | "cold";
const SAMPLES = 120;
const log = Math.log10;

/**
 * Debye temperature, dictionary figure: one number is turned until Debye's
 * curve meets the heat capacities measured on a solid. Against T/θ_D, on
 * logarithmic scales, all solids share one curve with a T³ start.
 */
export function DebyeFitScene() {
  const t = useTranslations("scenes.debyeFit");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.6, maxHeight: 400, minHeight: 300, fullView: "fill" });
  const [solid, setSolid] = useState<DebyeSolidId>("copper");
  const [theta, setTheta] = useState(150);
  const [view, setView] = useState<View>("plain");
  const best = useMemo(() => bestDebyeTemperature(solid), [solid]);
  const table = debyeSolid(solid).theta;
  const measured = debyeData(solid);
  const last = measured[measured.length - 1];

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const cold = view === "cold";
  const plot: Plot = {
    left: u(cold ? 36 : 28), right: width - u(14), top: u(28), bottom: height - u(42),
    x: cold ? [-2, 0.7] : [0, T_MAX * 1.02],
    y: cold ? [-4, 0.3] : [0, 30],
  };
  /** A temperature and a molar heat of a solid of the given θ, in plot units. */
  const at = (T: number, c: number, th: number): [number, number] => (cold ? [log(T / th), log(c / THREE_R)] : [T, c]);
  const modelAt = (x: number) => (cold ? log(debyeRatio(10 ** x)) : debyeMolarHeat(x, theta));
  const model = useMemo(
    () =>
      Array.from({ length: SAMPLES + 1 }, (_, i) => {
        if (cold) {
          const x = -2 + (2.7 * i) / SAMPLES;
          return [x, log(debyeRatio(10 ** x))] as const;
        }
        const T = (T_MAX * 1.02 * i) / SAMPLES;
        return [T, debyeMolarHeat(T, theta)] as const;
      }),
    [cold, theta],
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    for (const p of measured) {
      const [px, py] = at(p.T, p.c, theta);
      if (Math.hypot(x - toX(plot, px), y - toY(plot, py)) < u(8)) return "measured";
    }
    if (!cold && Math.abs(y - toY(plot, THREE_R)) < u(6)) return "classical";
    return "model";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale } as const;
    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: cold
        ? [0.01, 0.1, 1].map((v) => ({ at: log(v), text: String(v) }))
        : ticks([0, 100, 200, 300]),
      yTicks: cold ? [-4, -3, -2, -1, 0].map((n) => ({ at: n, text: powerOf10(n) })) : ticks([0, 10, 20, 30]),
      title: t(cold ? "shareAxis" : "heatAxis"),
      xTitle: cold ? "T/θ_D" : t("temperatureAxis"),
    });

    // ---- The classical value, or the two laws for the cold ----
    if (cold) {
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(on("cube") ? 2.5 : 1.25);
      ctx.setLineDash([u(6), u(4)]);
      traceIn(ctx, plot, [[-2, log(debyeCubeRatio(0.01))], [0, log(debyeCubeRatio(1))]]);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(on("einstein") ? 3 : 1.5);
      ctx.setLineDash([u(2), u(3)]);
      traceIn(ctx, plot, model.filter(([x]) => x > -1.45).map(([x]) => [x, log(einsteinAgainstDebye(10 ** x))] as const));
      ctx.setLineDash([]);
    } else {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("classical") ? 2.5 : 1.25);
      ctx.setLineDash([u(5), u(4)]);
      strokeLine(ctx, plot.left, toY(plot, THREE_R), plot.right, toY(plot, THREE_R));
      ctx.setLineDash([]);
    }

    // ---- Debye's curve ----
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("model") || on("theta") ? 3.25 : 2.25);
    traceIn(ctx, plot, model);

    // ---- Measured values: in the cold view the other solids too, at their table θ_D ----
    if (cold)
      for (const s of DEBYE_SOLIDS) {
        if (s.id === solid) continue;
        for (const p of debyeData(s.id)) {
          const [x, y] = at(p.T, p.c, s.theta);
          hollowDot(ctx, toX(plot, x), toY(plot, y), u(2.5), tokens.textLabel, tokens.bg, u(1));
        }
      }
    for (const p of measured) {
      const [x, y] = at(p.T, p.c, theta);
      if (x < plot.x[0] || x > plot.x[1]) continue;
      hollowDot(ctx, toX(plot, x), toY(plot, y), u(on("measured") ? 5.5 : 4), tokens.mint, tokens.bg, u(2));
    }

    // ---- Names ----
    if (cold) {
      drawLabel(ctx, "T³", toX(plot, -1.62), toY(plot, -2.35), { ...small, color: tokens.textDim, align: "right" });
      drawLabel(ctx, t("einstein"), toX(plot, -1.05), toY(plot, -3.5), { ...small, color: tokens.magenta, direction: "inherit" });
    } else {
      drawLabel(ctx, `3R = ${THREE_R.toFixed(1)}`, plot.left + u(6), toY(plot, THREE_R) - u(11), { ...small, color: tokens.amber });
    }

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const x = plot.x[0] + ((pointer.x - plot.left) / (plot.right - plot.left)) * (plot.x[1] - plot.x[0]);
      const y = modelAt(x);
      if (y >= plot.y[0])
        drawGuides(
          ctx, tokens, plot,
          { x, y, xText: cold ? (10 ** x).toPrecision(2) : `${x.toFixed(0)} K`, yText: cold ? (10 ** y).toPrecision(2) : y.toFixed(1) },
          tokens.cyan, bounds,
        );
    }
  });

  const span = Math.log(THETA_HI / THETA_LO);
  return (
    <SceneShell containerRef={containerRef} canvasRef={canvasRef} width={width} height={height} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("miss"), value: `${debyeMiss(solid, theta).toFixed(2)} J/(mol·K)`, guideKey: "miss" },
            { label: t("model"), value: `${debyeMolarHeat(last.T, theta).toFixed(1)} J/(mol·K)`, color: "var(--color-cyan)", guideKey: "model" },
            { label: t("measured"), value: `${last.c.toFixed(1)} J/(mol·K)`, color: "var(--color-mint)", guideKey: "measured" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label="θ_D"
          ariaLabel={t("theta")}
          guideKey="theta"
          value={Math.log(theta / THETA_LO) / span}
          min={0}
          max={1}
          step={0.001}
          onChange={(f) => setTheta(Math.round(THETA_LO * Math.exp(f * span)))}
          display={`${theta} K`}
        />
        <ChoiceRow
          guideKey="presets"
          label={t("goTo")}
          value={theta === best ? "best" : theta === table ? "table" : ("" as "table")}
          onChange={(key) => setTheta(key === "best" ? best : table)}
          options={[
            { key: "table", label: t("presets.table", { value: table }) },
            { key: "best", label: t("presets.best", { value: best }) },
          ]}
        />
        <ChoiceRow
          guideKey="solid"
          label={t("solid")}
          value={solid}
          onChange={setSolid}
          options={DEBYE_SOLIDS.map((s) => ({ key: s.id, label: t(`solids.${s.id}`) }))}
        />
        <ChoiceRow
          guideKey="view"
          label={t("view")}
          value={view}
          onChange={setView}
          options={(["plain", "cold"] as const).map((key) => ({ key, label: t(`views.${key}`) }))}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
