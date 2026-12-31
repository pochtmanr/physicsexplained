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
  hexToRgba,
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
import { CO2_ISOBARS, isobarDensity, isobarJump } from "@/lib/physics/thermodynamics/dictionary-m7-2";
import { ChoiceRow } from "./m14-choice-row";
import { distanceTo, drawAxes, strokePath, ticks } from "./m72-kit";

const T_MIN = 280;
const T_MAX = 330;
const name = (mpa: number) => String(Number(mpa.toFixed(2)));
const kg = (rho: number) => `${rho.toFixed(0)} kg/m³`;

/**
 * Dictionary figure (critical point): density of carbon dioxide while it is
 * warmed at a fixed pressure. Below the critical pressure the line breaks,
 * above it the line is whole. NIST data.
 */
export function DensityIsobarsScene() {
  const t = useTranslations("scenes.densityIsobars");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 400, minHeight: 290, fullView: "fill" });
  const [kelvin, setKelvin] = useState(290);
  const [chosen, setChosen] = useState(1);
  const isobar = CO2_ISOBARS[chosen];
  const jump = isobarJump(isobar);
  const density = isobarDensity(isobar, kelvin);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top: u(PLOT_MARGIN.top),
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMin: T_MIN,
    xMax: T_MAX,
    yMin: 0,
    yMax: 1100,
  };
  const place = ([T, rho]: readonly [number, number]) => [plotX(plot, T), plotY(plot, rho)] as const;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (jump && distanceTo([place([jump.tempK, jump.liquid]), place([jump.tempK, jump.vapour])], x, y) < u(8)) return "jump";
    return isobar.pieces.some((piece) => distanceTo(piece.map(place), x, y) < u(9)) ? "density" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, {
      bounds,
      title: t("densityAxis"),
      xLabel: "T (K)",
      xTicks: ticks([290, 300, 310, 320]),
      yTicks: ticks([0, 200, 400, 600, 800]),
    });

    CO2_ISOBARS.forEach((other, i) => {
      if (i === chosen) return;
      ctx.strokeStyle = hexToRgba(tokens.textLabel, activeKey === "pressure" ? 0.9 : 0.5);
      ctx.lineWidth = u(1);
      for (const piece of other.pieces) strokePath(ctx, piece.map(place));
    });
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "density" ? 4 : 2.75);
    ctx.lineJoin = "round";
    for (const piece of isobar.pieces) strokePath(ctx, piece.map(place));
    if (jump) {
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(activeKey === "jump" ? 3.5 : 2);
      ctx.setLineDash([u(4), u(3)]);
      strokePath(ctx, [place([jump.tempK, jump.liquid]), place([jump.tempK, jump.vapour])]);
      ctx.setLineDash([]);
    }

    const [cx, cy] = place([CO2_CRITICAL.tcK, CO2_CRITICAL.rhoC]);
    drawDot(ctx, cx, cy, u(4), tokens.textBright);
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
    drawLabel(ctx, t("criticalPoint"), cx - u(7), cy - u(11), { ...plate, color: tokens.textBright, align: "right", direction: "inherit" });
    const [px, py] = place([kelvin, density]);
    drawDot(ctx, px, py, u(5.5), tokens.cyan);
    const late = kelvin > (T_MIN + T_MAX) / 2;
    drawLabel(ctx, `${name(isobar.mpa)} MPa`, px + u(late ? 0 : 8), py - u(15), { ...plate, color: tokens.cyan, align: late ? "center" : "left" });

    const T = plotHoverX(plot, pointer);
    if (T !== null) {
      const rho = isobarDensity(isobar, T);
      drawMeasure(ctx, tokens, plot, { x: T, y: rho, xText: T.toFixed(1), yText: rho.toFixed(0), color: tokens.cyan }, bounds);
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
              { label: t("density"), value: kg(density), color: "var(--color-cyan)", guideKey: "density" },
              { label: t("boils"), value: jump ? `${jump.tempK.toFixed(1)} K` : t("never"), guideKey: "boils" },
              { label: t("jump"), value: jump ? kg(jump.liquid - jump.vapour) : t("none"), color: "var(--color-magenta)", guideKey: "jump" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={kelvin}
            min={T_MIN}
            max={T_MAX}
            step={0.5}
            onChange={setKelvin}
            display={`${kelvin.toFixed(1)} K`}
          />
          <ChoiceRow
            guideKey="pressure"
            label={t("pressure")}
            options={CO2_ISOBARS.map((line, i) => ({ key: String(i), label: name(line.mpa) }))}
            value={String(chosen)}
            onChange={(key) => setChosen(Number(key))}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
