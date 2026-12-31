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
import { transmittedShare, type LightName } from "@/lib/physics/thermodynamics/dictionary-m7-2";
import { ChoiceRow } from "./m14-choice-row";
import { distanceTo, drawAxes, strokePath, ticks } from "./m72-kit";

const NAMES = ["red", "green", "blue"] as const satisfies readonly LightName[];
const LENGTHS = { "1 mm": 1e-3, "1 cm": 1e-2, "10 cm": 0.1 } as const;
type Length = keyof typeof LENGTHS;
/** The axis and the slider hold −log₁₀ of the distance from T_c in kelvin. */
const NEAR = { min: -1, max: 3 } as const;

const kelvinText = (near: number) => {
  const K = 10 ** -near;
  return K >= 0.9995 ? `${Number(K.toPrecision(2))} K` : `${Number((1000 * K).toPrecision(2))} mK`;
};
const percent = (share: number) => (share < 1e-4 ? "< 0.01 %" : `${Number((100 * share).toPrecision(share > 0.1 ? 3 : 2))} %`);

/**
 * Dictionary figure (critical opalescence): how much light of three
 * wavelengths crosses carbon dioxide unscattered, against the distance from
 * the critical temperature. A strip shows the mixture that comes out.
 */
export function LightThroughFluidScene() {
  const t = useTranslations("scenes.lightThroughFluid");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 400, minHeight: 300, fullView: "fill" });
  const [near, setNear] = useState(1);
  const [length, setLength] = useState<Length>("1 cm");
  const metres = LENGTHS[length];
  const share = (light: LightName, at: number) => transmittedShare(10 ** -at, light, metres);

  const u = (n: number) => n * tokens.scale;
  const strip = { y: u(26), h: u(16) };
  const top = strip.y + strip.h + u(10);
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top,
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - top - u(PLOT_MARGIN.bottom),
    xMin: NEAR.min,
    xMax: NEAR.max,
    yMin: 0,
    yMax: 100,
  };
  const curves = NAMES.map((light) => ({
    light,
    points: Array.from({ length: 101 }, (_, i) => {
      const at = NEAR.min + ((NEAR.max - NEAR.min) * i) / 100;
      return [plotX(plot, at), plotY(plot, 100 * share(light, at))] as const;
    }),
  }));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < plot.left || x > plot.left + plot.width) return null;
    if (y >= strip.y && y <= strip.y + strip.h) return "strip";
    const best = curves
      .map((c) => ({ light: c.light, d: distanceTo(c.points, x, y) }))
      .reduce((a, b) => (b.d < a.d ? b : a));
    return best.d < u(8) ? best.light : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- What comes out of white light: one share for each part of the screen's colours ----
    const cells = 64;
    for (let i = 0; i < cells; i++) {
      const at = NEAR.min + ((NEAR.max - NEAR.min) * (i + 0.5)) / cells;
      const [r, g, b] = NAMES.map((light) => Math.round(255 * share(light, at) ** (1 / 2.2)));
      ctx.fillStyle = `rgb(${r} ${g} ${b})`;
      ctx.fillRect(plot.left + (plot.width * i) / cells, strip.y, plot.width / cells + 1, strip.h);
    }
    ctx.strokeStyle = activeKey === "strip" ? tokens.cyan : tokens.axes;
    ctx.lineWidth = activeKey === "strip" ? u(2) : 1;
    ctx.strokeRect(plot.left, strip.y, plot.width, strip.h);

    drawAxes(ctx, tokens, plot, {
      bounds,
      title: t("axis"),
      titleY: u(13),
      xLabel: "T − T_c",
      xTicks: ticks([-1, 0, 1, 2, 3], kelvinText),
      yTicks: ticks([0, 25, 50, 75, 100], (v) => `${v} %`),
    });
    for (const { light, points } of curves) {
      ctx.strokeStyle = tokens[light];
      ctx.lineWidth = u(activeKey === light ? 4 : 2.25);
      strokePath(ctx, points);
    }
    const x = plotX(plot, near);
    ctx.strokeStyle = activeKey === "distance" ? tokens.textBright : tokens.textLabel;
    ctx.lineWidth = u(1.25);
    ctx.setLineDash([u(4), u(3)]);
    strokePath(ctx, [[x, strip.y], [x, plot.top + plot.height]]);
    ctx.setLineDash([]);
    for (const light of NAMES) drawDot(ctx, x, plotY(plot, 100 * share(light, near)), u(4.5), tokens[light]);

    const at = plotHoverX(plot, pointer);
    if (at !== null && pointer) {
      const light = NAMES.reduce((a, b) =>
        Math.abs(plotY(plot, 100 * share(b, at)) - pointer.y) < Math.abs(plotY(plot, 100 * share(a, at)) - pointer.y) ? b : a,
      );
      const y = 100 * share(light, at);
      drawMeasure(ctx, tokens, plot, { x: at, y, xText: kelvinText(at), yText: `${y.toFixed(0)} %`, color: tokens[light] }, bounds);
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
            items={NAMES.map((light) => ({
              label: t(light),
              value: percent(share(light, near)),
              color: `var(--color-${light})`,
              guideKey: light,
            }))}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={near}
            min={NEAR.min}
            max={NEAR.max}
            step={0.05}
            onChange={setNear}
            display={kelvinText(near)}
          />
          <ChoiceRow
            guideKey="length"
            label={t("length")}
            options={(Object.keys(LENGTHS) as Length[]).map((key) => ({ key, label: key }))}
            value={length}
            onChange={setLength}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
