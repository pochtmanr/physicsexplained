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
import { XENON_POINTS, xenonCurve } from "@/lib/physics/thermodynamics/dictionary-m7-2";
import { ChoiceRow } from "./m14-choice-row";
import { distanceTo, drawAxes, strokePath, ticks } from "./m72-kit";

const LOG_X = [0.004, 0.4] as const;
const LOG_Y = [0.25, 4] as const;
const X_MAX = 0.32;
type Axes = "plain" | "log";

/**
 * Dictionary figure (critical exponent): the reader sets the exponent of a
 * power law and lays the curve through the densities of xenon, on plain and on
 * logarithmic axes. NIST data, the same points as in FIG.26b.
 */
export function ExponentDialScene() {
  const t = useTranslations("scenes.exponentDial");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 400, minHeight: 280, fullView: "fill" });
  const [beta, setBeta] = useState(0.5);
  const [axes, setAxes] = useState<Axes>("plain");
  const curve = xenonCurve(beta);
  const log = axes === "log";
  const f = (x: number) => curve.amplitude * x ** beta;

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top: u(PLOT_MARGIN.top),
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMin: log ? Math.log10(LOG_X[0]) : 0,
    xMax: log ? Math.log10(LOG_X[1]) : X_MAX,
    yMin: log ? Math.log10(LOG_Y[0]) : 0,
    yMax: log ? Math.log10(LOG_Y[1]) : 3,
  };
  const scale = (v: number) => (log ? Math.log10(v) : v);
  const place = (x: number, y: number) => [plotX(plot, scale(x)), plotY(plot, scale(y))] as const;
  const line = Array.from({ length: 121 }, (_, i) => {
    const x = log ? LOG_X[0] * (LOG_X[1] / LOG_X[0]) ** (i / 120) : Math.max(1e-9, X_MAX * (i / 120) ** 4);
    return place(x, f(x));
  });
  const dots = XENON_POINTS.map((p) => place(p.distance, p.reducedGap));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (dots.some(([px, py]) => Math.hypot(px - x, py - y) < u(8))) return "points";
    return distanceTo(line, x, y) < u(8) ? "curve" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const number = (v: number) => String(Number((10 ** v).toPrecision(3)));
    drawAxes(ctx, tokens, plot, {
      bounds,
      title: "(ρ_liq − ρ_gas)/ρ_c",
      xLabel: "(T_c − T)/T_c",
      xTicks: log ? ticks([0.005, 0.02, 0.1, 0.3].map(Math.log10), number) : ticks([0, 0.1, 0.2, 0.3]),
      yTicks: log ? ticks([0.3, 0.5, 1, 2, 3].map(Math.log10), number) : ticks([1, 2, 3]),
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.width, plot.height);
    ctx.clip();
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "curve" || activeKey === "beta" ? 3.5 : 2.25);
    strokePath(ctx, line);
    ctx.restore();
    for (const [x, y] of dots) drawDot(ctx, x, y, u(activeKey === "points" ? 6 : 4.5), tokens.cyan);

    const at = plotHoverX(plot, pointer);
    if (at !== null) {
      const x = log ? 10 ** at : at;
      const y = f(x);
      if (scale(Math.max(y, 1e-9)) >= plot.yMin && scale(y) <= plot.yMax) {
        drawMeasure(
          ctx,
          tokens,
          plot,
          { x: at, y: scale(y), xText: x.toPrecision(2), yText: y.toFixed(2), color: tokens.magenta },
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
            aria-label={t("aria", { beta: beta.toFixed(3) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("curve"), value: `${curve.amplitude.toFixed(2)} · x^${beta.toFixed(3)}`, color: "var(--color-magenta)", guideKey: "curve" },
              { label: t("miss"), value: `${(100 * curve.miss).toFixed(1)} %`, guideKey: "miss" },
              { label: t("tenfold"), value: `× ${(10 ** -beta).toFixed(2)}`, guideKey: "tenfold" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="β"
            ariaLabel={t("beta")}
            guideKey="beta"
            value={beta}
            min={0.1}
            max={1}
            step={0.001}
            onChange={setBeta}
            display={beta.toFixed(3)}
          />
          <ChoiceRow
            guideKey="axes"
            label={t("axes")}
            options={(["plain", "log"] as const).map((key) => ({ key, label: t(key) }))}
            value={axes}
            onChange={setAxes}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
