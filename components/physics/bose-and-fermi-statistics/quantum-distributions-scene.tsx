"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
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
  useFigureLinkTarget,
} from "@/components/physics/_shared";
import {
  PLOT_MARGIN,
  drawDot,
  drawMeasure,
  drawPlotFrame,
  formatFraction,
  plotHoverX,
  plotX,
  plotY,
  powerOfTen,
  type Plot,
} from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import {
  boseEinsteinOccupation,
  fermiDiracOccupation,
  maxwellBoltzmannOccupation,
} from "@/lib/physics/thermodynamics/distributions";

/**
 * FIG.24b — mean number of particles in one state against x = (ε − μ)/kT:
 * Bose–Einstein, Fermi–Dirac and their common limit, Maxwell–Boltzmann.
 */

const X_MIN = -4;
const X_MAX = 6;
/** Label place: a point of the curve, on the linear and on the logarithmic axis, and an offset in px. */
const CURVES = [
  { key: "bosons", color: "cyan", f: boseEinsteinOccupation, dash: [], from: 0.001, at: [Math.log(1.5), Math.log(1.25)], dx: 7, dy: 0, align: "left" },
  { key: "classical", color: "amber", f: maxwellBoltzmannOccupation, dash: [6, 4], from: X_MIN, at: [-Math.log(2), -0.92], dx: -7, dy: 0, align: "right" },
  { key: "fermions", color: "magenta", f: fermiDiracOccupation, dash: [], from: X_MIN, at: [-2.65, -2.65], dx: 0, dy: 18, align: "center" },
] as const;

export function QuantumDistributionsScene() {
  const { props: buttonsLink } = useFigureLinkTarget("axis", "scene");
  const t = useTranslations("scenes.quantumDistributions");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.54,
    maxHeight: SCENE_HEIGHT_DEFAULT,
    minHeight: 280,
    fullView: "fill",
  });
  const [x, setX] = useState(1);
  const [log, setLog] = useState(false);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top: u(PLOT_MARGIN.top),
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMin: X_MIN,
    xMax: X_MAX,
    yMin: log ? -3 : 0,
    yMax: log ? 1 : 3,
  };
  const shown = (n: number) => (log ? Math.log10(n) : n);

  const nearest = (at: number, y: number) =>
    CURVES.filter((c) => at >= c.from)
      .map((curve) => ({ curve, d: Math.abs(y - plotY(plot, shown(curve.f(at)))) }))
      .sort((a, b) => a.d - b.d)[0];

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const at = plotHoverX(plot, { x: px, y: py });
    if (at === null) return null;
    const near = nearest(at, py);
    if (near.d < u(12)) return near.curve.key;
    return Math.abs(px - plotX(plot, x)) < u(9) ? "level" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    drawPlotFrame(ctx, tokens, plot, {
      bounds,
      title: "⟨n⟩",
      xLabel: "(ε − μ) / k_B T",
      yTicks: log
        ? [1, 0, -1, -2, -3].map((value) => ({ value, label: value === 0 ? "1" : value === 1 ? "10" : powerOfTen(value) }))
        : [0, 1, 2, 3].map((value) => ({ value, label: String(value) })),
    });

    // The level being read, and the place where it equals the chemical potential.
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(plotX(plot, 0), plot.top);
    ctx.lineTo(plotX(plot, 0), plot.top + plot.height);
    ctx.stroke();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "level" ? 2.5 : 1.25);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(plotX(plot, x), plot.top);
    ctx.lineTo(plotX(plot, x), plot.top + plot.height);
    ctx.stroke();
    ctx.setLineDash([]);

    const picked = CURVES.some((c) => c.key === activeKey);
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.width, plot.height);
    ctx.clip();
    for (const c of CURVES) {
      ctx.globalAlpha = picked && c.key !== activeKey ? 0.35 : 1;
      ctx.strokeStyle = tokens[c.color];
      ctx.lineWidth = u(c.key === activeKey ? 3 : 2);
      ctx.setLineDash(c.dash.map(u));
      ctx.beginPath();
      const steps = Math.max(300, Math.round(plot.width));
      for (let i = 0; i <= steps; i++) {
        const at = c.from + (i / steps) * (X_MAX - c.from);
        const y = Math.max(plot.top - u(40), plotY(plot, shown(c.f(at))));
        if (i === 0) ctx.moveTo(plotX(plot, at), y);
        else ctx.lineTo(plotX(plot, at), y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      if (x >= c.from) drawDot(ctx, plotX(plot, x), plotY(plot, shown(c.f(x))), u(4), tokens[c.color]);
    }
    ctx.restore();
    ctx.globalAlpha = 1;

    for (const c of CURVES) {
      const at = c.at[log ? 1 : 0];
      drawLabel(ctx, t(c.key), plotX(plot, at) + u(c.dx), plotY(plot, shown(c.f(at))) + u(c.dy), {
        bounds,
        color: tokens[c.color],
        align: c.align,
        font: tokens.fontHudSmall,
        direction: "inherit",
      });
    }

    const at = plotHoverX(plot, pointer);
    if (at !== null && pointer) {
      const { curve } = nearest(at, pointer.y);
      const value = curve.f(at);
      if (shown(value) <= plot.yMax && shown(value) >= plot.yMin) {
        drawMeasure(
          ctx,
          tokens,
          plot,
          { x: at, y: shown(value), xText: at.toFixed(1), yText: formatFraction(value), color: tokens[curve.color] },
          bounds,
        );
      }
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
            items={CURVES.map((c) => ({
              label: t(c.key),
              value: x >= c.from ? formatFraction(c.f(x)) : "—",
              color: `var(--color-${c.color})`,
              guideKey: c.key,
            }))}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("level")}
            guideKey="level"
            value={x}
            min={X_MIN}
            max={X_MAX}
            step={0.1}
            onChange={(v) => setX(Math.round(v * 10) / 10)}
            display={`${x.toFixed(1)} k_B T`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...buttonsLink}>
            <Button active={!log} onClick={() => setLog(false)}>{t("linear")}</Button>
            <Button active={log} onClick={() => setLog(true)}>{t("log")}</Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
