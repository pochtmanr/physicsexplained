"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  mixHex,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  PLOT_MARGIN,
  drawDot,
  drawMeasure,
  plotHoverX,
  plotX,
  plotY,
  type Plot,
} from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { CO2_CRITICAL } from "@/lib/physics/thermodynamics/critical-figures";
import { co2SaturatedDensities, sealedTube } from "@/lib/physics/thermodynamics/dictionary-m7-2";
import { ZERO_CELSIUS_K } from "@/lib/physics/thermodynamics/water-saturation";
import { ChoiceRow } from "./m14-choice-row";
import { distanceTo, drawAxes, insidePlot, strokePath, ticks } from "./m72-kit";

const T_MAX = 35;
const RHO_MAX = 1000;
const FILLINGS = { little: 330, critical: CO2_CRITICAL.rhoC, much: 600 } as const;
type Filling = keyof typeof FILLINGS;
const TC = CO2_CRITICAL.tcK - ZERO_CELSIUS_K;

/** Temperatures at which the two branches are drawn, close together near T_c. */
const CURVE = Array.from({ length: 81 }, (_, i) => TC * (1 - (1 - i / 80) ** 3));
const kg = (rho: number) => `${rho.toFixed(0)} kg/m³`;

/**
 * Dictionary figure (critical point): a closed tube of carbon dioxide is
 * warmed. The surface of the liquid rises, falls or fades away, depending on
 * how much was filled in. Beside it the two densities close up.
 */
export function SealedTubeScene() {
  const t = useTranslations("scenes.sealedTube");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.55, maxHeight: 380, minHeight: 280, fullView: "fill" });
  const [celsius, setCelsius] = useState(20);
  const [filling, setFilling] = useState<Filling>("critical");
  const mean = FILLINGS[filling];
  const rho = co2SaturatedDensities(ZERO_CELSIUS_K + celsius);
  const tube = sealedTube(ZERO_CELSIUS_K + celsius, mean);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const glass = { x: u(8), y: u(18), w: Math.max(u(70), width * 0.16), h: height - u(36) };
  const left = glass.x + glass.w + u(PLOT_MARGIN.left + 4);
  const plot: Plot = {
    left,
    top: u(PLOT_MARGIN.top),
    width: width - left - u(PLOT_MARGIN.right),
    height: height - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMax: T_MAX,
    yMin: 0,
    yMax: RHO_MAX,
  };
  const branch = (which: "liquid" | "vapour") =>
    CURVE.map((c) => [plotX(plot, c), plotY(plot, co2SaturatedDensities(ZERO_CELSIUS_K + c)?.[which] ?? CO2_CRITICAL.rhoC)] as const);
  const liquid = branch("liquid");
  const vapour = branch("vapour");
  const surface = glass.y + glass.h * (1 - tube.liquidShare);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= glass.x && x <= glass.x + glass.w && y >= glass.y && y <= glass.y + glass.h) return "share";
    if (!insidePlot(plot, x, y)) return null;
    if (distanceTo(liquid, x, y) < u(9)) return "liquid";
    if (distanceTo(vapour, x, y) < u(9)) return "vapour";
    return Math.abs(y - plotY(plot, mean)) < u(8) ? "filling" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const colour = (density: number) => mixHex(tokens.amber, tokens.blue, density / RHO_MAX, 0.5);

    // ---- The tube ----
    const both = tube.state === "two" && rho !== null;
    ctx.fillStyle = colour(both ? rho.vapour : mean);
    ctx.fillRect(glass.x, glass.y, glass.w, glass.h);
    if (both) {
      ctx.fillStyle = colour(rho.liquid);
      ctx.fillRect(glass.x, surface, glass.w, glass.y + glass.h - surface);
      // The curve of the surface goes with the difference between the two.
      const bend = u(9) * ((rho.liquid - rho.vapour) / RHO_MAX);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(activeKey === "share" ? 3 : 1.75);
      ctx.beginPath();
      ctx.moveTo(glass.x, surface - bend);
      ctx.quadraticCurveTo(glass.x + glass.w / 2, surface + bend, glass.x + glass.w, surface - bend);
      ctx.stroke();
    }
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(2);
    ctx.strokeRect(glass.x, glass.y, glass.w, glass.h);
    const inside = {
      bounds,
      align: "center",
      font: tokens.fontHudSmall,
      color: tokens.textBright,
      plate: tokens.bg1,
      scale: tokens.scale,
      direction: "inherit",
    } as const;
    const middle = glass.x + glass.w / 2;
    if (both) {
      drawLabel(ctx, t("vapourName"), middle, (glass.y + surface) / 2, inside);
      drawLabel(ctx, t("liquidName"), middle, (surface + glass.y + glass.h) / 2, inside);
    } else drawLabel(ctx, t(`states.${tube.state}`), middle, glass.y + glass.h / 2, inside);

    // ---- The two densities ----
    drawAxes(ctx, tokens, plot, {
      bounds,
      title: t("densityAxis"),
      xLabel: "T (°C)",
      xTicks: ticks([10, 20, 30]),
      yTicks: ticks([0, 200, 400, 600, 800]),
    });
    for (const [key, points, color] of [["liquid", liquid, tokens.blue], ["vapour", vapour, tokens.amber]] as const) {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(activeKey === key ? 3.5 : 2);
      strokePath(ctx, points);
    }
    const yMean = plotY(plot, mean);
    ctx.strokeStyle = activeKey === "filling" ? tokens.textBright : tokens.textLabel;
    ctx.lineWidth = u(activeKey === "filling" ? 2.5 : 1.25);
    ctx.setLineDash([u(5), u(4)]);
    strokePath(ctx, [[plot.left, yMean], [plot.left + plot.width, yMean]]);
    ctx.setLineDash([]);
    drawDot(ctx, plotX(plot, TC), plotY(plot, CO2_CRITICAL.rhoC), u(3.5), tokens.textBright);

    const x = plotX(plot, celsius);
    if (both) {
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = u(1.5);
      strokePath(ctx, [[x, plotY(plot, rho.liquid)], [x, plotY(plot, rho.vapour)]]);
      drawDot(ctx, x, plotY(plot, rho.liquid), u(5), tokens.blue);
      drawDot(ctx, x, plotY(plot, rho.vapour), u(5), tokens.amber);
    } else drawDot(ctx, x, yMean, u(5), tokens.cyan);

    const c = plotHoverX(plot, pointer);
    const at = c === null ? null : co2SaturatedDensities(ZERO_CELSIUS_K + c);
    if (c !== null && at && pointer) {
      const upper = pointer.y < plotY(plot, CO2_CRITICAL.rhoC);
      const y = upper ? at.liquid : at.vapour;
      drawMeasure(
        ctx,
        tokens,
        plot,
        { x: c, y, xText: c.toFixed(1), yText: y.toFixed(0), color: upper ? tokens.blue : tokens.amber },
        bounds,
      );
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("contents"), value: t(`states.${tube.state}`), guideKey: "contents" },
              { label: t("liquid"), value: rho && tube.state !== "vapour" ? kg(tube.state === "liquid" ? mean : rho.liquid) : "–", color: "var(--color-blue)", guideKey: "liquid" },
              { label: t("vapour"), value: rho && tube.state !== "liquid" ? kg(tube.state === "vapour" ? mean : rho.vapour) : "–", color: "var(--color-amber)", guideKey: "vapour" },
              { label: t("share"), value: rho ? `${(100 * tube.liquidShare).toFixed(0)} %` : "–", guideKey: "share" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={celsius}
            min={0}
            max={T_MAX}
            step={0.1}
            onChange={setCelsius}
            display={`${celsius.toFixed(1)} °C`}
          />
          <ChoiceRow
            guideKey="filling"
            label={t("filling")}
            options={(Object.keys(FILLINGS) as Filling[]).map((key) => ({ key, label: kg(FILLINGS[key]) }))}
            value={filling}
            onChange={setFilling}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
