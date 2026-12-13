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
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { maxwellBoltzmannSpeed } from "@/lib/physics/thermodynamics/distributions";
import {
  SPECIES,
  fastFraction,
  speciesMass,
  vMean,
  vMostProbable,
  vRms,
} from "@/lib/physics/thermodynamics/maxwell-boltzmann";
import {
  PLOT_MARGIN,
  drawCurve,
  drawDot,
  drawMeasure,
  drawPlotFrame,
  plotHoverX,
  plotX,
  plotY,
  type Plot,
} from "./plot";

/**
 * FIG.16a — the Maxwell–Boltzmann speed distribution f(v).
 *
 * The axes belong to the gas, not to the temperature: they are sized once for
 * the whole temperature range. So heating visibly moves the curve right and
 * flattens it, and a threshold speed stays put while the curve moves past it.
 * A faint curve at 300 K stays behind for comparison.
 */

const T_MIN = 100;
const T_MAX = 1000;
const T_REFERENCE = 300;
/** f(v) is a few thousandths per m/s, so the axis counts in 10⁻³ s/m. */
const UNIT = 1e3;

export function MaxwellBoltzmannScene() {
  const t = useTranslations("scenes.maxwellBoltzmann");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.52,
    maxHeight: SCENE_HEIGHT_DEFAULT,
    minHeight: 270,
    fullView: "fill",
  });
  const [tempK, setTempK] = useState(T_REFERENCE);
  const [gas, setGas] = useState("N₂");
  // A share of the speed axis, so it stays on screen when the gas changes.
  const [threshold, setThreshold] = useState(0.35);

  const u = (n: number) => n * tokens.scale;
  const m = speciesMass(SPECIES.find((s) => s.name === gas) ?? SPECIES[2]);
  const density = (v: number, T = tempK) => UNIT * maxwellBoltzmannSpeed(v, T, m);
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top: u(PLOT_MARGIN.top),
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMax: 2.6 * vRms(T_MAX, m),
    yMin: 0,
    yMax: 1.06 * density(vMostProbable(T_MIN, m), T_MIN),
  };
  const vThreshold = threshold * plot.xMax;
  const speeds = [
    { key: "mostProbable", v: vMostProbable(tempK, m), color: tokens.mint },
    { key: "mean", v: vMean(tempK, m), color: tokens.amber },
    { key: "rms", v: vRms(tempK, m), color: tokens.orange },
  ];

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < plot.top || y > plot.top + plot.height || x < plot.left) return null;
    const reach = u(9);
    if (Math.abs(x - plotX(plot, vThreshold)) < reach) return "threshold";
    const nearest = speeds
      .map((s) => ({ key: s.key, d: Math.abs(x - plotX(plot, s.v)) }))
      .sort((a, b) => a.d - b.d)[0];
    if (nearest.d < reach) return nearest.key;
    if (x > plotX(plot, vThreshold)) return "fast";
    return "temperature";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const floor = plot.top + plot.height;

    drawPlotFrame(ctx, tokens, plot, {
      bounds,
      title: "f(v)  (10⁻³ s/m)",
      xLabel: "v (m/s)",
    });

    if (tempK !== T_REFERENCE) {
      ctx.setLineDash([u(3), u(4)]);
      drawCurve(ctx, plot, (v) => density(v, T_REFERENCE), tokens.axes, u(1.25));
      ctx.setLineDash([]);
    }

    // The fast tail: everything to the right of the threshold.
    const xt = plotX(plot, vThreshold);
    const tailOn = activeKey === "fast" || activeKey === "threshold";
    ctx.fillStyle = hexToRgba(tokens.magenta, tailOn ? 0.4 : 0.24);
    ctx.beginPath();
    ctx.moveTo(xt, floor);
    for (let i = 0; i <= 160; i++) {
      const v = vThreshold + (i / 160) * (plot.xMax - vThreshold);
      ctx.lineTo(plotX(plot, v), plotY(plot, density(v)));
    }
    ctx.lineTo(plot.left + plot.width, floor);
    ctx.closePath();
    ctx.fill();

    drawCurve(ctx, plot, density, tokens.cyan, u(activeKey === "temperature" ? 3 : 2));

    // The three speeds: a line from the axis up to the curve, dot on top.
    // Their names and values are in the readouts, in the same colours.
    for (const { key, v, color } of speeds) {
      const on = activeKey === key;
      const x = plotX(plot, v);
      const y = plotY(plot, density(v));
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? 2 : 1.25);
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(x, floor);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.setLineDash([]);
      drawDot(ctx, x, y, u(on ? 5 : 3.5), color);
    }

    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(tailOn ? 2.5 : 1.75);
    ctx.beginPath();
    ctx.moveTo(xt, plot.top);
    ctx.lineTo(xt, floor);
    ctx.stroke();
    drawLabel(ctx, "v*", xt + u(6), plot.top + u(9), {
      bounds,
      color: tokens.magenta,
      font: tokens.fontLabel,
    });

    const v = plotHoverX(plot, pointer);
    if (v !== null) {
      drawMeasure(
        ctx,
        tokens,
        plot,
        {
          x: v,
          y: density(v),
          xText: `${v.toFixed(0)} m/s`,
          yText: density(v).toFixed(2),
          color: tokens.cyan,
        },
        bounds,
      );
    }
  });

  const speed = (v: number) => `${v.toFixed(0)} m/s`;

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
            items={[
              {
                label: t("mostProbable"),
                value: speed(speeds[0].v),
                color: "var(--color-mint)",
                guideKey: "mostProbable",
              },
              {
                label: t("mean"),
                value: speed(speeds[1].v),
                color: "var(--color-amber)",
                guideKey: "mean",
              },
              {
                label: t("rms"),
                value: speed(speeds[2].v),
                color: "var(--color-orange)",
                guideKey: "rms",
              },
              {
                label: t("fast"),
                value: `${(fastFraction(vThreshold, tempK, m) * 100).toFixed(1)} %`,
                color: "var(--color-magenta)",
                guideKey: "fast",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={tempK}
            min={T_MIN}
            max={T_MAX}
            step={10}
            onChange={setTempK}
            display={`${tempK} K`}
          />
          <SceneSlider
            label={t("threshold")}
            guideKey="threshold"
            value={threshold}
            min={0.02}
            max={0.98}
            step={0.01}
            onChange={setThreshold}
            display={speed(vThreshold)}
          />
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("gas")}>
            {SPECIES.map((s) => (
              <Button key={s.name} active={s.name === gas} onClick={() => setGas(s.name)}>
                {/* Chemical symbols: "He", never "HE". */}
                <span className="normal-case">{s.name}</span>
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
