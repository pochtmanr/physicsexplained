"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { HOME_STEPS, POLYA_3D, returnChance, type Dimension } from "@/lib/physics/thermodynamics/dictionary-m5-5";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";

const KEYS = { 1: "line", 2: "plane", 3: "space" } as const;
const DIMENSIONS: readonly Dimension[] = [1, 2, 3];
const X = [Math.log10(2), Math.log10(HOME_STEPS)] as const;
const X_TICKS = [2, 10, 100, 1000, 10_000].map((n) => ({ at: Math.log10(n), text: n.toLocaleString("en-US") }));
const Y_TICKS = [0, 0.25, 0.5, 0.75, 1].map((at) => ({ at, text: `${at * 100}%` }));
/** The even number of steps nearest to a place on the axis. */
const stepsAt = (x: number) => Math.min(HOME_STEPS, 2 * Math.round(10 ** x / 2));
const percent = (p: number) => `${(100 * p).toFixed(1)}%`;

/**
 * Random walk, dictionary figure: the chance to have been back at the start,
 * against the number of steps, on a line, in a plane and in space.
 */
export function WayHomeScene() {
  const t = useTranslations("scenes.wayHome");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 420, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [logSteps, setLogSteps] = useState(2);
  const steps = stepsAt(logSteps);
  const color = { 1: tokens.cyan, 2: tokens.amber, 3: tokens.magenta };

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(42), right: width - u(24), top: u(32), bottom: height - u(40), x: X, y: [0, 1.04] };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const n = stepsAt(fromX(plot, x));
    const off = (d: Dimension) => Math.abs(toY(plot, returnChance(d, n)) - y);
    const near = [...DIMENSIONS].sort((a, b) => off(a) - off(b))[0];
    if (off(near) < u(12)) return KEYS[near];
    return Math.abs(toY(plot, POLYA_3D) - y) < u(8) ? "limit" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, { bounds, xTicks: X_TICKS, yTicks: Y_TICKS, title: t("chanceAxis"), xTitle: t("stepAxis") });
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "limit" ? 2.2 : 1);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, plot.left, toY(plot, POLYA_3D), plot.right, toY(plot, POLYA_3D));
    ctx.setLineDash([]);
    ctx.lineJoin = "round";
    const small = { bounds, font: tokens.fontHudSmall, direction: "inherit", plate: tokens.bg, scale: tokens.scale } as const;
    for (const d of DIMENSIONS) {
      ctx.strokeStyle = color[d];
      ctx.lineWidth = u(activeKey === KEYS[d] ? 3.6 : 2.2);
      ctx.beginPath();
      for (let i = 0; i <= 160; i++) {
        const n = stepsAt(X[0] + ((X[1] - X[0]) * i) / 160);
        ctx.lineTo(toX(plot, Math.log10(n)), toY(plot, returnChance(d, n)));
      }
      ctx.stroke();
    }
    const x = toX(plot, Math.log10(steps));
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "steps" ? 2 : 1);
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, x, plot.top, x, plot.bottom);
    ctx.setLineDash([]);
    for (const d of DIMENSIONS) hollowDot(ctx, x, toY(plot, returnChance(d, steps)), u(4.5), color[d], tokens.bg1, u(2.2));
    // Below their curves, near the end, where these lie far apart.
    for (const d of DIMENSIONS) {
      const at = plot.right - u(6);
      const y = toY(plot, returnChance(d, HOME_STEPS)) + u(d === 3 ? 20 : 30);
      drawLabel(ctx, t(`${KEYS[d]}Curve`), at, y, { ...small, color: color[d], align: "right" });
    }
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const n = stepsAt(fromX(plot, pointer.x));
      drawLabel(ctx, `N = ${n}: ${DIMENSIONS.map((d) => percent(returnChance(d, n))).join(" · ")}`, pointer.x, plot.bottom - u(10), {
        bounds, font: tokens.fontHudSmall, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, align: "center",
      });
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("line"), value: percent(returnChance(1, steps)), color: "var(--color-cyan)", guideKey: "line" },
            { label: t("plane"), value: percent(returnChance(2, steps)), color: "var(--color-amber)", guideKey: "plane" },
            { label: t("space"), value: percent(returnChance(3, steps)), color: "var(--color-magenta)", guideKey: "space" },
            { label: t("limit"), value: percent(POLYA_3D), guideKey: "limit" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("steps")} guideKey="steps" value={logSteps} min={X[0]} max={X[1]} step={0.01} onChange={setLogSteps}
          display={steps.toLocaleString("en-US")} />
      </SceneControlGroup>
    </SceneShell>
  );
}
