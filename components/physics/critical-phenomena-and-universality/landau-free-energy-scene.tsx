"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  PLOT_MARGIN,
  drawCurve,
  drawDot,
  drawPlotFrame,
  plotX,
  plotY,
  type Plot,
} from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { landauBarrier, landauFreeEnergy, landauMinimum } from "@/lib/physics/thermodynamics/critical-figures";

/** Below this canvas width (at scale 1) the two graphs stand one above the other. */
const SIDE_BY_SIDE = 560;

/**
 * FIG.26c — Landau's free energy F − F₀ = a·t·m² + b·m⁴ with a = b = 1, and the
 * equilibrium value of m it leads to at every temperature.
 */
export function LandauFreeEnergyScene() {
  const t = useTranslations("scenes.landauFreeEnergy");
  const { props: wellLink } = useFigureLinkTarget("well", "scene");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: 420,
    minHeight: 400,
    fullView: "fill",
  });
  const [reduced, setReduced] = useState(0.5);
  const [sign, setSign] = useState<1 | -1>(1);
  const size = landauMinimum(reduced);
  const m = size === 0 ? 0 : sign * size;
  const barrier = landauBarrier(reduced);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const beside = width >= u(SIDE_BY_SIDE);
  const boxWidth = beside ? width / 2 : width;
  const boxHeight = beside ? height : height / 2;
  const frame = {
    width: boxWidth - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: boxHeight - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
  };
  const energy: Plot = { ...frame, left: u(PLOT_MARGIN.left), top: u(PLOT_MARGIN.top), xMin: -1.1, xMax: 1.1, yMin: -0.3, yMax: 0.6 };
  const order: Plot = {
    ...frame,
    left: energy.left + (beside ? boxWidth : 0),
    top: energy.top + (beside ? 0 : boxHeight),
    xMin: -1,
    xMax: 1,
    yMin: -1,
    yMax: 1,
  };
  const ball = { x: plotX(energy, m), y: plotY(energy, landauFreeEnergy(m, reduced)) };
  const state = { x: plotX(order, reduced), y: plotY(order, m) };
  const inside = (p: Plot, x: number, y: number) =>
    x >= p.left && x <= p.left + p.width && y >= p.top && y <= p.top + p.height;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - ball.x, y - ball.y) < u(12) || Math.hypot(x - state.x, y - state.y) < u(12)) return "order";
    if (inside(energy, x, y)) {
      const hump = plotY(energy, 0);
      return barrier > 0 && Math.abs(x - plotX(energy, 0)) < u(10) && y >= hump && y <= plotY(energy, -barrier) ? "barrier" : "energy";
    }
    return inside(order, x, y) ? "order" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const clip = (p: Plot, paint: () => void) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(p.left, p.top, p.width, p.height);
      ctx.clip();
      paint();
      ctx.restore();
    };
    const segment = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // ---- Free energy against m ----
    drawPlotFrame(ctx, tokens, energy, { bounds, title: "F − F₀", xLabel: "m" });
    clip(energy, () => {
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.5);
      ctx.lineWidth = 1;
      segment(energy.left, plotY(energy, 0), energy.left + energy.width, plotY(energy, 0));
      segment(plotX(energy, 0), energy.top, plotX(energy, 0), energy.top + energy.height);
      drawCurve(ctx, energy, (x) => landauFreeEnergy(x, 0), hexToRgba(tokens.textLabel, 0.45), u(1.25));
      drawCurve(ctx, energy, (x) => landauFreeEnergy(x, reduced), tokens.cyan, u(activeKey === "energy" ? 3 : 2));
    });
    if (barrier > 0 && activeKey === "barrier") {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(2);
      segment(plotX(energy, 0), plotY(energy, 0), plotX(energy, 0), plotY(energy, -barrier));
      ctx.setLineDash([u(4), u(3)]);
      segment(plotX(energy, -size), plotY(energy, -barrier), plotX(energy, size), plotY(energy, -barrier));
      ctx.setLineDash([]);
    }

    // ---- Equilibrium m against t ----
    drawPlotFrame(ctx, tokens, order, { bounds, title: t("orderAxis"), xLabel: "t = (T − T_c)/T_c" });
    ctx.strokeStyle = hexToRgba(tokens.textLabel, 0.7);
    ctx.lineWidth = u(1.25);
    ctx.setLineDash([u(4), u(4)]);
    segment(order.left, plotY(order, 0), plotX(order, 0), plotY(order, 0));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "order" ? 3 : 2);
    ctx.beginPath();
    // Even steps of m, not of t, keep the steep part near T_c smooth.
    for (let i = -100; i <= 100; i++) {
      const value = (i / 100) * landauMinimum(-1);
      const x = plotX(order, -2 * value * value);
      if (i === -100) ctx.moveTo(x, plotY(order, value));
      else ctx.lineTo(x, plotY(order, value));
    }
    ctx.stroke();
    segment(plotX(order, 0), plotY(order, 0), order.left + order.width, plotY(order, 0));
    ctx.strokeStyle = hexToRgba(tokens.textBright, 0.5);
    ctx.lineWidth = u(activeKey === "temperature" ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    segment(state.x, order.top, state.x, order.top + order.height);
    ctx.setLineDash([]);

    // ---- The state itself, the same in both graphs ----
    for (const p of [ball, state]) {
      drawDot(ctx, p.x, p.y, u(6), tokens.magenta);
      if (activeKey === "order" || activeKey === "well") drawFocusRing(ctx, p.x, p.y, u(11), tokens.textBright, tokens.scale);
    }
    if (size > 0) {
      const other = plotX(energy, -m);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(other, ball.y, u(6), 0, Math.PI * 2);
      ctx.stroke();
    }
    drawLabel(ctx, "t = 0", plotX(energy, 0.98), plotY(energy, 0.42), {
      bounds,
      color: tokens.textLabel,
      font: tokens.fontHudSmall,
      align: "center",
      plate: tokens.bg1,
      scale: tokens.scale,
    });
  });

  const signed = (value: number, digits: number) => `${value < 0 ? "−" : ""}${Math.abs(value).toFixed(digits)}`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t(size > 0 ? "ariaTwo" : "ariaOne", { t: signed(reduced, 2) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("wells"), value: size > 0 ? "2" : "1", color: "var(--color-cyan)", guideKey: "energy" },
              { label: t("order"), value: signed(m, 2), color: "var(--color-magenta)", guideKey: "order" },
              { label: t("barrier"), value: barrier.toFixed(3), guideKey: "barrier" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={reduced}
            min={-1}
            max={1}
            step={0.01}
            onChange={setReduced}
            display={`t = ${signed(reduced, 2)}`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...wellLink}>
            <Button active={sign === 1} aria-pressed={sign === 1} onClick={() => setSign(1)}>
              m &gt; 0
            </Button>
            <Button active={sign === -1} aria-pressed={sign === -1} onClick={() => setSign(-1)}>
              m &lt; 0
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
