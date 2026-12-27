"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  CLOCK, DIFFUSION, diffusionTime, evenDistance, readableTime, type Diffuser,
} from "@/lib/physics/thermodynamics/dictionary-m5-5";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawCurve, fromX } from "./m43-kit";

const SUBSTANCES = Object.keys(DIFFUSION) as Diffuser[];
const [X0, X1] = CLOCK.distance;
const X_TICKS = [
  { at: -6, text: "1 µm" }, { at: -4, text: "0.1 mm" }, { at: -2, text: "1 cm" }, { at: 0, text: "1 m" },
];
const YEAR = 365.25 * 86400;
const TIMES = [1e-6, 1e-3, 1, 3600, YEAR, 1000 * YEAR];

/** Two digits, in the unit that fits: "25 µm". */
function length(m: number) {
  const [size, unit] = m >= 0.995 ? [1, "m"] : m >= 0.00995 ? [1e-2, "cm"] : m >= 0.000995 ? [1e-3, "mm"] : [1e-6, "µm"];
  return `${Number((m / (size as number)).toPrecision(2))} ${unit}`;
}
const speed = (v: number) => (v >= 0.0995 ? `${Number(v.toPrecision(2))} m/s` : v >= 0.000995 ? `${Number((v * 1e3).toPrecision(2))} mm/s` : `${Number((v * 1e6).toPrecision(2))} µm/s`);

/**
 * Diffusion, dictionary figure: the time to spread over a distance, for five
 * cases, beside the time a steady current needs. Both axes are logarithmic.
 */
export function DiffusionClockScene() {
  const t = useTranslations("scenes.diffusionClock");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 430, minHeight: 340, initialWidth: 640, fullView: "fill",
  });
  const [substance, setSubstance] = useState<Diffuser>("oxygenWater");
  const [logL, setLogL] = useState(-4);
  const [logV, setLogV] = useState(-3);
  const D = DIFFUSION[substance];
  const [L, v] = [10 ** logL, 10 ** logV];
  const text = (s: number) => {
    const { n, unit } = readableTime(s);
    const shown = n >= 1e6 ? t("million", { n: Number((n / 1e6).toPrecision(2)) }) : n.toLocaleString("en-US");
    return t(`unit.${unit}`, { n: shown });
  };

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(76), right: width - u(16), top: u(32), bottom: height - u(40), x: CLOCK.distance, y: CLOCK.time };
  const spread = (d: number) => (x: number) => Math.log10(diffusionTime(10 ** x, d));
  const carried = (x: number) => x - logV;
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const at = fromX(plot, x);
    const [a, b] = [Math.abs(toY(plot, spread(D)(at)) - y), Math.abs(toY(plot, carried(at)) - y)];
    if (a < u(10) && b < u(10)) return "even";
    if (Math.min(a, b) < u(10)) return a < b ? "diffusion" : "carried";
    return Math.abs(x - toX(plot, logL)) < u(8) ? "distance" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: X_TICKS, yTicks: TIMES.map((s) => ({ at: Math.log10(s), text: text(s) })), title: t("timeAxis"), xTitle: t("distanceAxis"),
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    ctx.lineWidth = u(1.2);
    ctx.strokeStyle = hexToRgba(tokens.cyan, activeKey === "substance" ? 0.7 : 0.35);
    for (const key of SUBSTANCES) if (key !== substance) drawCurve(ctx, plot, X0, X1, spread(DIFFUSION[key]), 2);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "carried" || activeKey === "current" ? 3.2 : 2);
    ctx.setLineDash([u(8), u(4)]);
    drawCurve(ctx, plot, X0, X1, carried, 2);
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "diffusion" ? 3.8 : 2.8);
    drawCurve(ctx, plot, X0, X1, spread(D), 2);
    const x = toX(plot, logL);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "distance" ? 2 : 1);
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, x, plot.top, x, plot.bottom);
    ctx.setLineDash([]);
    hollowDot(ctx, x, toY(plot, carried(logL)), u(4.5), tokens.amber, tokens.bg1, u(2.2));
    hollowDot(ctx, x, toY(plot, spread(D)(logL)), u(5), tokens.cyan, tokens.bg1, u(2.4));
    if (activeKey === "even") {
      const even = Math.log10(evenDistance(D, v));
      hollowDot(ctx, toX(plot, even), toY(plot, carried(even)), u(7), tokens.textBright, tokens.bg1, u(2));
    }
    ctx.restore();
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const at = fromX(plot, pointer.x);
      drawLabel(ctx, `${length(10 ** at)}: ${text(10 ** spread(D)(at))}`, pointer.x, plot.bottom - u(10), {
        bounds, font: tokens.fontHudSmall, color: tokens.cyan, plate: tokens.bg1, scale: tokens.scale, align: "center", direction: "inherit",
      });
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("diffusion"), value: text(diffusionTime(L, D)), color: "var(--color-cyan)", guideKey: "diffusion" },
            { label: t("carried"), value: text(L / v), color: "var(--color-amber)", guideKey: "carried" },
            { label: t("even"), value: length(evenDistance(D, v)), guideKey: "even" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("distance")} guideKey="distance" value={logL} min={X0} max={X1} step={0.05} onChange={setLogL} display={length(L)} />
        <SceneSlider label={t("current")} guideKey="current" value={logV} min={CLOCK.current[0]} max={CLOCK.current[1]} step={0.1} onChange={setLogV}
          display={speed(v)} />
        <ChoiceRow<Diffuser> guideKey="substance" label={t("substance")} value={substance} onChange={setSubstance}
          options={SUBSTANCES.map((key) => ({ key, label: t(key) }))} />
      </SceneControlGroup>
    </SceneShell>
  );
}
