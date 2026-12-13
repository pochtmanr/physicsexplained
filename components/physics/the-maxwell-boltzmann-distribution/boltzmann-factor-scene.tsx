"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SCENE_HEIGHT_DEFAULT,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { boltzmannFactor } from "@/lib/physics/thermodynamics/distributions";
import {
  PLOT_MARGIN,
  drawCurve,
  drawDot,
  drawMeasure,
  drawPlotFrame,
  formatFraction,
  plotHoverX,
  plotX,
  plotY,
  powerOfTen,
  type Plot,
} from "./plot";

/**
 * FIG.16b — the Boltzmann factor exp(−E/kT) on a logarithmic axis, where each
 * temperature is a straight line of slope −1/kT. The barrier E_a cuts all
 * four lines; the readouts give the factor at each crossing.
 */

/** Joules per electronvolt. */
const EV = 1.602176634e-19;
const E_MAX = 1;
const LOG_MIN = -18;
const LINES = [
  { key: "t300", T: 300, color: "blue" },
  { key: "t600", T: 600, color: "mint" },
  { key: "t1200", T: 1200, color: "amber" },
  { key: "t2400", T: 2400, color: "red" },
] as const;

const factor = (eV: number, T: number) => boltzmannFactor(eV * EV, T);
const logFactor = (eV: number, T: number) => Math.log10(factor(eV, T));

export function BoltzmannFactorScene() {
  const t = useTranslations("scenes.boltzmannFactor");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.52,
    maxHeight: SCENE_HEIGHT_DEFAULT,
    minHeight: 270,
    fullView: "fill",
  });
  const [barrier, setBarrier] = useState(0.4);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top: u(PLOT_MARGIN.top),
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMax: E_MAX,
    yMin: LOG_MIN,
    yMax: 0,
  };

  /** The line nearest to a height on the graph, at energy `eV`. */
  const nearestLine = (eV: number, y: number) =>
    LINES.map((line) => ({ line, d: Math.abs(y - plotY(plot, logFactor(eV, line.T))) })).sort(
      (a, b) => a.d - b.d,
    )[0];

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const eV = plotHoverX(plot, { x, y });
    if (eV === null) return null;
    if (Math.abs(x - plotX(plot, barrier)) < u(9)) return "barrier";
    const near = nearestLine(eV, y);
    return near.d < u(24) ? near.line.key : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    drawPlotFrame(ctx, tokens, plot, {
      bounds,
      title: "e^(−E/kT)",
      xLabel: "E (eV)",
      yTicks: Array.from({ length: 7 }, (_, i) => ({
        value: -3 * i,
        label: i === 0 ? "1" : powerOfTen(-3 * i),
      })),
    });

    const focus = LINES.find((l) => l.key === activeKey);
    for (const line of LINES) {
      ctx.globalAlpha = focus && focus !== line ? 0.35 : 1;
      drawCurve(ctx, plot, (e) => logFactor(e, line.T), tokens[line.color], u(focus === line ? 3 : 2));
    }
    ctx.globalAlpha = 1;

    const bx = plotX(plot, barrier);
    const barrierOn = activeKey === "barrier";
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(barrierOn ? 2.5 : 1.75);
    ctx.beginPath();
    ctx.moveTo(bx, plot.top);
    ctx.lineTo(bx, plot.top + plot.height);
    ctx.stroke();
    for (const { T, color } of LINES) {
      drawDot(ctx, bx, plotY(plot, logFactor(barrier, T)), u(4), tokens[color]);
    }

    // Each line carries its temperature near its right-hand end: the top one
    // above it, the others below, where a falling line leaves clear space.
    for (const { T, color } of LINES) {
      const e = T === 300 ? 0.9 : 0.98;
      const offset = T === 2400 ? -10 : 13;
      drawLabel(ctx, `${T} K`, plotX(plot, e), plotY(plot, logFactor(e, T)) + u(offset), {
        bounds,
        color: tokens[color],
        align: "right",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, "Eₐ", bx + u(7), plot.top + plot.height - u(12), {
      bounds,
      color: tokens.magenta,
      font: tokens.fontLabel,
    });

    const eV = plotHoverX(plot, pointer);
    if (eV !== null && pointer) {
      const { line } = nearestLine(eV, pointer.y);
      drawMeasure(
        ctx,
        tokens,
        plot,
        {
          x: eV,
          y: logFactor(eV, line.T),
          xText: `${eV.toFixed(2)} eV`,
          yText: formatFraction(factor(eV, line.T)),
          color: tokens[line.color],
        },
        bounds,
      );
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={LINES.map(({ key, T, color }) => ({
              label: `${T} K`,
              value: formatFraction(factor(barrier, T)),
              color: `var(--color-${color})`,
              guideKey: key,
            }))}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("barrier")}
            guideKey="barrier"
            value={barrier}
            min={0.02}
            max={E_MAX}
            step={0.01}
            onChange={setBarrier}
            display={`${barrier.toFixed(2)} eV`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
