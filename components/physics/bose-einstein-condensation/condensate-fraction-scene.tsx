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
  drawFocusRing,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  PLOT_MARGIN,
  drawDot,
  drawMeasure,
  drawPlotFrame,
  plotHoverX,
  plotX,
  plotY,
  powerOfTen,
  type Plot,
} from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { strokePoints } from "@/components/physics/the-third-law/legend";
import {
  JILA_TRAP,
  boxCondensateFraction,
  boxCriticalTemperature,
  trapCondensateFraction,
  trapCriticalTemperature,
} from "@/lib/physics/thermodynamics/bose-condensation";

/** Right end of the temperature axis, nK. */
const T_MAX = 600;
const twoFigures = (x: number) => Number(x.toPrecision(2));
const percent = (share: number) => `${(share * 100).toFixed(share > 0 && share < 0.0995 ? 1 : 0)} %`;
const nK = (kelvin: number) => `${Math.round(kelvin * 1e9)} nK`;

/**
 * FIG.31c — share of an ideal gas of rubidium in its lowest state against
 * temperature, for a box and for a harmonic trap. Each has its own critical
 * temperature and its own power of T/T_c.
 */
export function CondensateFractionScene() {
  const t = useTranslations("scenes.condensateFraction");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.55, maxHeight: 400, minHeight: 290, fullView: "fill" });
  const [temperature, setTemperature] = useState(145);
  const [logDensity, setLogDensity] = useState(13.79);
  const [logAtoms, setLogAtoms] = useState(Math.log10(JILA_TRAP.atoms));
  const [frequency, setFrequency] = useState<number>(JILA_TRAP.frequency);
  const perCm3 = twoFigures(10 ** logDensity);
  const atoms = twoFigures(10 ** logAtoms);
  const boxTc = boxCriticalTemperature(perCm3 * 1e6);
  const trapTc = trapCriticalTemperature(atoms, frequency);
  const box = (x: number) => boxCondensateFraction(x * 1e-9, boxTc);
  const trap = (x: number) => trapCondensateFraction(x * 1e-9, trapTc);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top: u(PLOT_MARGIN.top),
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMax: T_MAX,
    yMin: 0,
    yMax: 1,
  };
  const bottom = plot.top + plot.height;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.abs(y - bottom) < u(9)) {
      if (Math.abs(x - plotX(plot, trapTc * 1e9)) < u(9)) return "trapTc";
      if (Math.abs(x - plotX(plot, boxTc * 1e9)) < u(9)) return "boxTc";
    }
    const at = plotHoverX(plot, { x, y });
    if (at === null) return null;
    const near = { trap: Math.abs(y - plotY(plot, trap(at))), box: Math.abs(y - plotY(plot, box(at))) };
    if (Math.min(near.trap, near.box) < u(9)) return near.trap < near.box ? "trap" : "box";
    return Math.abs(x - plotX(plot, temperature)) < u(8) ? "temperature" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawPlotFrame(ctx, tokens, plot, { bounds, title: t("yAxis"), xLabel: t("xAxis") });

    const samples = Math.max(200, Math.round(plot.width));
    const curve = (f: (x: number) => number) =>
      Array.from({ length: samples + 1 }, (_, i) => {
        const x = (i / samples) * T_MAX;
        return { x: plotX(plot, x), y: plotY(plot, f(x)) };
      });
    const boxOn = activeKey === "box" || activeKey === "density" || activeKey === "boxTc";
    const trapOn = activeKey === "trap" || activeKey === "atoms" || activeKey === "frequency" || activeKey === "trapTc";
    strokePoints(ctx, curve(box), tokens.cyan, u(boxOn ? 3.5 : 2), [u(6), u(3)]);
    strokePoints(ctx, curve(trap), tokens.magenta, u(trapOn ? 3.5 : 2));

    // ---- The two critical temperatures, on the axis ----
    for (const [Tc, color, key] of [[boxTc, tokens.cyan, "boxTc"], [trapTc, tokens.magenta, "trapTc"]] as const) {
      const x = plotX(plot, Tc * 1e9);
      drawDot(ctx, x, bottom, u(4), color);
      if (activeKey === key) drawFocusRing(ctx, x, bottom, u(9), color, tokens.scale);
    }

    // ---- The chosen temperature ----
    const x = plotX(plot, temperature);
    ctx.strokeStyle = activeKey === "temperature" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(activeKey === "temperature" ? 2 : 1);
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(x, plot.top);
    ctx.lineTo(x, bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    drawDot(ctx, x, plotY(plot, box(temperature)), u(5), tokens.cyan);
    drawDot(ctx, x, plotY(plot, trap(temperature)), u(5), tokens.magenta);

    // ---- Names, in the corner that both curves leave free ----
    ([["trapName", tokens.magenta, false], ["boxName", tokens.cyan, true]] as const).forEach(([name, color, dashed], i) => {
      const y = plot.top + u(10 + 17 * i);
      const label = drawLabel(ctx, t(name), plot.left + plot.width - u(4), y, {
        bounds, color, font: tokens.fontHudSmall, align: "right", direction: "inherit", plate: tokens.bg1, scale: tokens.scale,
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.setLineDash(dashed ? [u(6), u(3)] : []);
      ctx.beginPath();
      ctx.moveTo(label.x - u(24), y);
      ctx.lineTo(label.x - u(4), y);
      ctx.stroke();
      ctx.setLineDash([]);
    });

    const at = plotHoverX(plot, pointer);
    if (at !== null && (activeKey === "box" || activeKey === "trap")) {
      const y = activeKey === "box" ? box(at) : trap(at);
      drawMeasure(ctx, tokens, plot, { x: at, y, xText: `${Math.round(at)} nK`, yText: y.toFixed(2), color: activeKey === "box" ? tokens.cyan : tokens.magenta }, bounds);
    }
  });

  const exponent = Math.floor(Math.log10(perCm3) + 1e-9);
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { T: temperature, box: percent(box(temperature)), trap: percent(trap(temperature)) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("box"), value: percent(box(temperature)), color: "var(--color-cyan)", guideKey: "box" },
              { label: t("trap"), value: percent(trap(temperature)), color: "var(--color-magenta)", guideKey: "trap" },
              { label: t("boxTc"), value: nK(boxTc), color: "var(--color-cyan)", guideKey: "boxTc" },
              { label: t("trapTc"), value: nK(trapTc), color: "var(--color-magenta)", guideKey: "trapTc" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("temperature")} guideKey="temperature" value={temperature} min={0} max={T_MAX} step={5} onChange={setTemperature} display={`${temperature} nK`} />
          <SceneSlider
            label={t("density")}
            guideKey="density"
            value={logDensity}
            min={12}
            max={14.2}
            step={0.01}
            onChange={setLogDensity}
            display={`${(perCm3 / 10 ** exponent).toFixed(1)} × ${powerOfTen(exponent)} cm⁻³`}
          />
          <SceneSlider label={t("atoms")} guideKey="atoms" value={logAtoms} min={3} max={5} step={0.01} onChange={setLogAtoms} display={atoms.toLocaleString("en-US")} />
          <SceneSlider label={t("frequency")} guideKey="frequency" value={frequency} min={50} max={250} step={1} onChange={setFrequency} display={`${frequency} Hz`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
