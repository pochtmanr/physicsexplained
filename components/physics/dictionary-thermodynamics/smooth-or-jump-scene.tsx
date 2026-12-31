"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FLUID_ORDER, NEMATIC_MELTING, fluidOrder, nematicOrder, squareOrder } from "@/lib/physics/thermodynamics/dictionary-m7-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes } from "./m43-kit";
import { ticks } from "./m53-kit";
import { fillDot } from "./m62-kit";

const RANGE = { min: 0.75, max: 1.05, step: 0.001, start: 0.95 } as const;
const CURVES = [
  { key: "magnet", color: "cyan", f: squareOrder },
  { key: "fluid", color: "amber", f: fluidOrder },
  { key: "crystal", color: "magenta", f: nematicOrder },
] as const;

/** Points of each curve below the transition, denser towards it, where two of them are steep. */
const SHAPES = CURVES.map(({ f }) =>
  Array.from({ length: 121 }, (_, i) => {
    const x = Math.min(1 - 1e-12, 1 - (1 - RANGE.min) * (1 - i / 120) ** 4);
    return [x, f(x)] as const;
  }),
);

/**
 * Order parameter, dictionary figure: three order parameters against the
 * temperature. Two fall to zero without a gap, the third one jumps.
 */
export function SmoothOrJumpScene() {
  const t = useTranslations("scenes.smoothOrJump");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.6, maxHeight: 420, minHeight: 330, initialWidth: 640, fullView: "fill" });
  const [ratio, setRatio] = useState<number>(RANGE.start);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(40), right: width - u(14), top: u(32), bottom: height - u(42), x: [RANGE.min, RANGE.max], y: [0, 1.04] };
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const at = plot.x[0] + ((x - plot.left) / (plot.right - plot.left)) * (plot.x[1] - plot.x[0]);
    const best = CURVES.map((c) => ({ key: c.key, d: Math.abs(y - toY(plot, c.f(at))) })).sort((a, b) => a.d - b.d)[0];
    return best.d < u(10) ? best.key : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: ticks(0.8, 1, 0.1, (v) => v.toFixed(1)), yTicks: ticks(0, 1, 0.5), title: t("yAxis"), xTitle: t("xAxis"),
    });
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "temperature" ? 2 : 1);
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, toX(plot, ratio), plot.top, toX(plot, ratio), plot.bottom);
    ctx.setLineDash([]);

    CURVES.forEach(({ key, color, f }, n) => {
      const strong = activeKey === key;
      ctx.globalAlpha = activeKey && !strong && CURVES.some((c) => c.key === activeKey) ? 0.4 : 1;
      ctx.strokeStyle = tokens[color];
      ctx.lineWidth = u(strong ? 3.2 : 2.2);
      ctx.beginPath();
      SHAPES[n].forEach(([x, y], i) => (i === 0 ? ctx.moveTo(toX(plot, x), toY(plot, y)) : ctx.lineTo(toX(plot, x), toY(plot, y))));
      if (key !== "crystal") ctx.lineTo(toX(plot, 1), toY(plot, 0));
      ctx.stroke();
      strokeLine(ctx, toX(plot, 1), plot.bottom, plot.right, plot.bottom);
      if (key === "crystal") {
        ctx.setLineDash([u(3), u(3)]);
        strokeLine(ctx, toX(plot, 1), toY(plot, NEMATIC_MELTING.order), toX(plot, 1), plot.bottom);
        ctx.setLineDash([]);
      }
      if (key === "fluid") for (const [x, y] of FLUID_ORDER) if (x > plot.x[0]) fillDot(ctx, toX(plot, x), toY(plot, y), u(3.4), tokens.amber);
      hollowDot(ctx, toX(plot, ratio), toY(plot, f(ratio)), u(strong ? 6.5 : 5), tokens[color], tokens.bg1, u(2.2));
      ctx.globalAlpha = 1;
    });
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale, direction: "inherit" } as const;
    drawLabel(ctx, t("magnet"), toX(plot, 0.762), toY(plot, 1.0), { ...small, color: tokens.cyan });
    drawLabel(ctx, t("fluid"), toX(plot, 0.762), toY(plot, 0.87), { ...small, color: tokens.amber });
    drawLabel(ctx, t("crystal"), toX(plot, 0.762), toY(plot, 0.64), { ...small, color: tokens.magenta });
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={CURVES.map(({ key, color, f }) => ({ label: t(key), value: f(ratio).toFixed(3), color: `var(--color-${color})`, guideKey: key }))}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={ratio} min={RANGE.min} max={RANGE.max} step={RANGE.step}
          onChange={(v) => setRatio(Math.round(v * 1000) / 1000)} display={ratio.toFixed(3)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
