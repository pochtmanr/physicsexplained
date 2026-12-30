"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens, type SceneTokens,
} from "@/components/physics/_shared";
import { JOHNSON_READINGS, bestSlope, johnsonPoints, lineMiss, type JohnsonGraph } from "@/lib/physics/thermodynamics/dictionary-m6-3";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes } from "./m43-kit";
import { ticks } from "./m53-kit";

type Mark = "disc" | "ring" | "plus" | "cross" | "triangle" | "target";
type Color = "cyan" | "magenta" | "amber" | "mint" | "purple" | "textBright";

const SERIES: Record<JohnsonGraph, readonly { id: string; mark: Mark; color: Color; name?: string }[]> = {
  resistance: [
    { id: "carbon", mark: "disc", color: "cyan" },
    { id: "wire", mark: "plus", color: "magenta" },
    { id: "copperSulphate", mark: "cross", color: "amber", name: "CuSO₄" },
    { id: "salt", mark: "triangle", color: "mint", name: "NaCl" },
    { id: "chromate", mark: "target", color: "purple", name: "K₂CrO₄" },
    { id: "nitrate", mark: "ring", color: "textBright", name: "Ca(NO₃)₂" },
  ],
  temperature: [
    { id: "r15", mark: "disc", color: "cyan", name: "0.15 MΩ" },
    { id: "r29", mark: "ring", color: "amber", name: "0.29 MΩ" },
    { id: "r44", mark: "plus", color: "magenta", name: "0.44 MΩ" },
  ],
};
const AXES = {
  resistance: { x: [0, 0.54], y: [0, 5.4], xTicks: ticks(0, 0.5, 0.1, (v) => (v === 0 ? "0" : v.toFixed(1))), yTicks: ticks(0, 5, 1), slope: { min: 7, max: 13, step: 0.1, start: 12 }, digits: 1 },
  temperature: { x: [0, 400], y: [0, 14.5], xTicks: ticks(0, 400, 100), yTicks: ticks(0, 12, 4), slope: { min: 0.025, max: 0.045, step: 0.0005, start: 0.042 }, digits: 4 },
} as const;
const POINTS = { resistance: johnsonPoints("resistance"), temperature: johnsonPoints("temperature") };
const LEAST = { resistance: lineMiss(POINTS.resistance, bestSlope(POINTS.resistance)), temperature: lineMiss(POINTS.temperature, bestSlope(POINTS.temperature)) };
const GRAPHS = ["resistance", "temperature"] as const;

function drawMark(ctx: CanvasRenderingContext2D, tokens: SceneTokens, mark: Mark, color: string, x: number, y: number, r: number) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 1.7 * tokens.scale;
  ctx.beginPath();
  if (mark === "disc") {
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fill();
    return;
  }
  if (mark === "ring" || mark === "target") ctx.arc(x, y, mark === "target" ? r * 1.4 : r, 0, 2 * Math.PI);
  if (mark === "plus") {
    ctx.moveTo(x - 1.3 * r, y); ctx.lineTo(x + 1.3 * r, y);
    ctx.moveTo(x, y - 1.3 * r); ctx.lineTo(x, y + 1.3 * r);
  }
  if (mark === "cross") {
    ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r);
    ctx.moveTo(x - r, y + r); ctx.lineTo(x + r, y - r);
  }
  if (mark === "triangle") {
    ctx.moveTo(x, y + 1.2 * r); ctx.lineTo(x - 1.2 * r, y - r); ctx.lineTo(x + 1.2 * r, y - r);
    ctx.closePath();
  }
  ctx.stroke();
  if (mark === "target") {
    ctx.beginPath();
    ctx.arc(x, y, r * 0.5, 0, 2 * Math.PI);
    ctx.fill();
  }
}

/**
 * Johnson noise, dictionary figure: Johnson's readings of 1928, against the
 * resistance and against the temperature. The reader lays a straight line
 * through the origin.
 */
export function JohnsonReadingsScene() {
  const t = useTranslations("scenes.johnsonReadings");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 420, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [graph, setGraph] = useState<JohnsonGraph>("resistance");
  const [slopes, setSlopes] = useState<Record<JohnsonGraph, number>>({ resistance: AXES.resistance.slope.start, temperature: AXES.temperature.slope.start });
  const slope = slopes[graph];
  const axes = AXES[graph];
  const unit = graph === "resistance" ? "× 10⁻¹⁸ V²/Ω" : "× 10⁻¹⁸ V²/(Ω·K)";
  const readings = JOHNSON_READINGS[graph] as Record<string, readonly (readonly [number, number])[]>;

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(34), right: width - u(14), top: u(30), bottom: height - u(40), x: axes.x, y: axes.y };
  const near = (x: number, y: number) =>
    SERIES[graph].flatMap((s) => readings[s.id].map((p) => ({ s, p, d: Math.hypot(x - toX(plot, p[0]), y - toY(plot, p[1])) }))).sort((a, b) => a.d - b.d)[0];
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    if (near(x, y).d < u(10)) return "graph";
    const value = plot.x[1] * ((x - plot.left) / (plot.right - plot.left));
    return Math.abs(y - toY(plot, slope * value)) < u(9) ? "slope" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, { bounds, xTicks: axes.xTicks, yTicks: axes.yTicks, title: t(`${graph}Y`), xTitle: t(`${graph}X`) });
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "slope" || activeKey === "miss" ? 3 : 1.6);
    ctx.beginPath();
    ctx.moveTo(toX(plot, 0), toY(plot, 0));
    ctx.lineTo(toX(plot, plot.x[1]), toY(plot, slope * plot.x[1]));
    ctx.stroke();
    ctx.restore();
    const r = u(activeKey === "graph" ? 5 : 4);
    const list = SERIES[graph];
    list.forEach((s, i) => {
      for (const [x, y] of readings[s.id]) drawMark(ctx, tokens, s.mark, tokens[s.color], toX(plot, x), toY(plot, y), r);
      // The names stand in the empty corner under the line.
      const y = plot.bottom - u(12) - (list.length - 1 - i) * u(15);
      drawMark(ctx, tokens, s.mark, tokens[s.color], plot.right - u(78), y, u(3.6));
      drawLabel(ctx, s.name ?? t(s.id), plot.right - u(66), y, { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" });
    });
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const { p, d } = near(pointer.x, pointer.y);
      if (d < u(14)) {
        drawLabel(ctx, `${p[0]} → ${p[1]}`, toX(plot, p[0]), Math.max(plot.top + u(8), toY(plot, p[1]) - u(18)), {
          bounds, font: tokens.fontHudSmall, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, align: "center",
        });
      }
    }
  });

  const percent = (v: number) => `${(100 * v).toFixed(1)}%`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("miss"), value: percent(lineMiss(POINTS[graph], slope)), guideKey: "miss" },
            { label: t("least"), value: percent(LEAST[graph]), guideKey: "least" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("slope")} guideKey="slope" value={slope} min={axes.slope.min} max={axes.slope.max} step={axes.slope.step}
          onChange={(v) => setSlopes({ ...slopes, [graph]: v })} display={`${slope.toFixed(axes.digits)} ${unit}`}
        />
        <ChoiceRow guideKey="graph" label={t("graph")} options={GRAPHS.map((key) => ({ key, label: t(key) }))} value={graph} onChange={setGraph} />
      </SceneControlGroup>
    </SceneShell>
  );
}
