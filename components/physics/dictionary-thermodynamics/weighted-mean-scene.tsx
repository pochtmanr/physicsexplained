"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { JOINED, joinBodies, type JoinedCase } from "@/lib/physics/thermodynamics/dictionary-m4-2";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, drawGuides, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";

const CASES: readonly JoinedCase[] = ["temperature", "density", "pressure"];
const LOOK: Record<JoinedCase, { unit: string; size: string; digits: number; step: number; low: number; ticks: readonly number[] }> = {
  temperature: { unit: "°C", size: "kg", digits: 1, step: 5, low: 0, ticks: [0, 25, 50, 75, 100] },
  density: { unit: "kg/L", size: "L", digits: 2, step: 0.01, low: 0.5, ticks: [0, 2, 4, 6, 8] },
  pressure: { unit: "bar", size: "L", digits: 2, step: 0.5, low: 0.5, ticks: [0, 2, 4, 6] },
};

/**
 * Intensive quantity, dictionary figure: two unlike bodies counted as one. The
 * value of the pair lies on the straight line between the two values, at the
 * place set by each body's share of the weight: heat capacity for temperature,
 * volume for density and for pressure.
 */
export function WeightedMeanScene() {
  const t = useTranslations("scenes.weightedMean");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 430, minHeight: 350, initialWidth: 640, fullView: "fill",
  });
  const [kind, setKind] = useState<JoinedCase>("temperature");
  const [sizeA, setSizeA] = useState(1);
  const [sizeB, setSizeB] = useState(1);
  const [b, setB] = useState<number>(JOINED.temperature.b);
  const look = LOOK[kind];
  const { a, min, max } = JOINED[kind];
  const pair = joinBodies(kind, sizeA, sizeB, b);
  const shareA = 100 * (1 - pair.shareB);
  const print = (v: number) => `${v.toFixed(look.digits)} ${look.unit}`;
  const valueAt = (x: number) => b + ((a - b) * x) / 100;

  // ---- Layout: the shares of the weight, and the line on the same axis ----
  const u = (n: number) => n * tokens.scale;
  const left = u(36);
  const right = width - u(16);
  const strip = { top: u(24), bottom: u(24) + Math.max(u(30), height * 0.1) };
  const plot: Plot = { left, right, top: strip.bottom + u(36), bottom: height - u(40), x: [0, 100], y: [min, max] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < strip.bottom + u(4)) return x < toX(plot, shareA) ? "a" : "b";
    if (!inPlot(plot, x, y)) return null;
    if (Math.hypot(x - toX(plot, shareA), y - toY(plot, pair.value)) < u(12)) return "joined";
    if (Math.abs(y - toY(plot, valueAt(((x - left) / (right - left)) * 100))) < u(9)) return "line";
    return Math.abs(y - toY(plot, pair.plainMean)) < u(8) ? "plain" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale } as const;
    const cut = toX(plot, shareA);

    // ---- The two bodies, as long as their shares of the weight ----
    drawLabel(ctx, `A ${print(a)}`, u(6), u(12), { ...small, color: tokens.cyan });
    drawLabel(ctx, `B ${print(b)}`, right, u(12), { ...small, color: tokens.red, align: "right" });
    for (const [x0, x1, color, key] of [[left, cut, tokens.cyan, "a"], [cut, right, tokens.red, "b"]] as const) {
      const lit = activeKey === key || activeKey === "sizes";
      ctx.fillStyle = hexToRgba(color, lit ? 0.5 : 0.28);
      ctx.fillRect(x0, strip.top, x1 - x0, strip.bottom - strip.top);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(lit ? 2.5 : 1.4);
      ctx.strokeRect(x0, strip.top, x1 - x0, strip.bottom - strip.top);
    }

    // ---- The value of the pair for every division of the weight ----
    drawPlotFrame(ctx, tokens, plot, {
      bounds, xTicks: [0, 25, 50, 75, 100], yTicks: look.ticks, title: t(`${kind}Axis`), xTitle: t(`${kind}Share`),
    });
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "plain" ? 2.5 : 1.2);
    ctx.setLineDash([u(3), u(4)]);
    strokeLine(ctx, left, toY(plot, pair.plainMean), right, toY(plot, pair.plainMean));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "line" ? 3.6 : 2.4);
    strokeLine(ctx, left, toY(plot, b), right, toY(plot, a));
    hollowDot(ctx, left, toY(plot, b), u(4), tokens.red, tokens.bg1, u(2));
    hollowDot(ctx, right, toY(plot, a), u(4), tokens.cyan, tokens.bg1, u(2));
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(1.2);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, cut, strip.bottom, cut, plot.bottom);
    ctx.setLineDash([]);
    hollowDot(ctx, cut, toY(plot, pair.value), u(activeKey === "joined" ? 7.5 : 6), tokens.mint, tokens.bg1, u(2.8));
    if (pointer && activeKey === "line" && inPlot(plot, pointer.x, pointer.y)) {
      const x = Math.min(100, Math.max(0, ((pointer.x - left) / (right - left)) * 100));
      drawGuides(ctx, tokens, plot, { x, y: valueAt(x), xText: `${x.toFixed(0)}%`, yText: print(valueAt(x)) }, tokens.amber, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("a"), value: print(a), color: "var(--color-cyan)", guideKey: "a" },
            { label: t("b"), value: print(b), color: "var(--color-red)", guideKey: "b" },
            { label: t("weight"), value: `${shareA.toFixed(1)}%`, guideKey: "weight" },
            { label: t("joined"), value: print(pair.value), color: "var(--color-mint)", guideKey: "joined" },
            { label: t("plain"), value: print(pair.plainMean), guideKey: "plain" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow
          guideKey="quantity"
          label={t("quantity")}
          options={CASES.map((key) => ({ key, label: t(key) }))}
          value={kind}
          onChange={(key) => {
            setKind(key);
            setB(JOINED[key].b);
          }}
        />
        <SceneSlider label={t("sizeA")} guideKey="sizes" value={sizeA} min={1} max={10} step={1} onChange={setSizeA} display={`${sizeA} ${look.size}`} />
        <SceneSlider label={t("sizeB")} guideKey="sizes" value={sizeB} min={1} max={10} step={1} onChange={setSizeB} display={`${sizeB} ${look.size}`} />
        <SceneSlider label={t("valueB")} guideKey="valueB" value={b} min={look.low} max={max} step={look.step} onChange={setB} display={print(b)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
