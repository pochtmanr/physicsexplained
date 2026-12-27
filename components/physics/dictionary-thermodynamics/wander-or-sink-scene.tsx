"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  GRAIN_DENSITY, WANDER, evenDiameter, sinkSpeed, wanderDistance, type GrainStuff,
} from "@/lib/physics/thermodynamics/dictionary-m5-5";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawCurve, fromX } from "./m43-kit";

const MICRON = 1e-6;
const X = [-2, 1] as const; // log₁₀ of the diameter in µm
const Y = [-3, 4] as const; // log₁₀ of the distance in µm
const X_TICKS = [-2, -1, 0, 1].map((at) => ({ at, text: String(10 ** at) }));
const Y_TICKS = [
  { at: -2, text: "0.01" }, { at: 0, text: "1" }, { at: 2, text: "100" }, { at: 4, text: "10⁴" },
];

/** Three significant digits for a length given in µm, in mm once it is long. */
const length = (microns: number) => {
  const [v, unit] = microns >= 1000 ? [microns / 1000, "mm"] : [microns, "µm"];
  return `${v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v >= 0.01 ? v.toFixed(2) : v.toPrecision(1)} ${unit}`;
};

/**
 * Brownian motion, dictionary figure: how far a grain wanders and how far it
 * sinks in the same time, against its size. The lines cross near a thousandth
 * of a millimetre, which is why only small grains are seen to dance.
 */
export function WanderOrSinkScene() {
  const t = useTranslations("scenes.wanderOrSink");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 420, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [logSize, setLogSize] = useState(0);
  const [time, setTime] = useState(0);
  const [stuff, setStuff] = useState<GrainStuff>("quartz");
  const seconds = WANDER.times[time];
  const density = GRAIN_DENSITY[stuff];
  const microns = 10 ** logSize;
  const wander = (x: number) => Math.log10(wanderDistance(10 ** x * MICRON, seconds) / MICRON);
  const sink = (x: number) => Math.log10((sinkSpeed(10 ** x * MICRON, density) * seconds) / MICRON);
  const even = evenDiameter(density, seconds) / MICRON;

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(40), right: width - u(16), top: u(32), bottom: height - u(40), x: X, y: Y };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const at = fromX(plot, x);
    const [dw, ds] = [Math.abs(toY(plot, wander(at)) - y), Math.abs(toY(plot, sink(at)) - y)];
    if (dw < u(10) && ds < u(10)) return "even";
    if (Math.min(dw, ds) < u(10)) return dw < ds ? "wander" : "sink";
    return Math.abs(x - toX(plot, logSize)) < u(8) ? "size" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const clip = (inside: () => void) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
      ctx.clip();
      inside();
      ctx.restore();
    };

    // ---- Sizes at which the dance wins ----
    const border = Math.log10(even);
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "even" ? 0.2 : 0.09);
    ctx.fillRect(plot.left, plot.top, toX(plot, Math.min(X[1], Math.max(X[0], border))) - plot.left, plot.bottom - plot.top);
    drawAxes(ctx, tokens, plot, { bounds, xTicks: X_TICKS, yTicks: Y_TICKS, title: t("distanceAxis"), xTitle: t("sizeAxis") });
    clip(() => {
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "wander" ? 3.4 : 2.2);
      drawCurve(ctx, plot, X[0], X[1], wander, 2);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(activeKey === "sink" ? 3.4 : 2.2);
      ctx.setLineDash([u(9), u(4)]);
      drawCurve(ctx, plot, X[0], X[1], sink, 2);
      ctx.setLineDash([]);
    });

    // ---- The chosen grain ----
    const x = toX(plot, logSize);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "size" ? 2 : 1);
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, x, plot.top, x, plot.bottom);
    ctx.setLineDash([]);
    clip(() => {
      hollowDot(ctx, x, toY(plot, sink(logSize)), u(5), tokens.magenta, tokens.bg1, u(2.4));
      hollowDot(ctx, x, toY(plot, wander(logSize)), u(5), tokens.cyan, tokens.bg1, u(2.4));
    });

    // ---- Names of the lines, where they are far apart ----
    const name = { bounds, font: tokens.fontHudSmall, direction: "inherit", plate: tokens.bg, scale: tokens.scale } as const;
    drawLabel(ctx, t("wanderLine"), plot.left + u(8), toY(plot, wander(X[0])) - u(13), { ...name, color: tokens.cyan });
    const at = X[1] - 0.06;
    drawLabel(ctx, t("sinkLine"), plot.right - u(6), Math.max(plot.top + u(9), toY(plot, Math.min(Y[1], sink(at))) - u(14)), {
      ...name, color: tokens.magenta, align: "right",
    });
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const p = fromX(plot, pointer.x);
      const text = `${length(10 ** p)}: ${length(10 ** wander(p))} / ${length(10 ** sink(p))}`;
      drawLabel(ctx, text, pointer.x, plot.bottom - u(10), {
        bounds, font: tokens.fontHudSmall, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, align: "center",
      });
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("wander"), value: length(10 ** wander(logSize)), color: "var(--color-cyan)", guideKey: "wander" },
            { label: t("sink"), value: length(10 ** sink(logSize)), color: "var(--color-magenta)", guideKey: "sink" },
            { label: t("even"), value: `${even.toFixed(2)} µm`, guideKey: "even" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("size")} guideKey="size" value={logSize} min={X[0]} max={X[1]} step={0.05} onChange={setLogSize}
          display={`${microns < 0.1 ? microns.toFixed(3) : microns.toFixed(2)} µm`} />
        <ChoiceRow guideKey="time" label={t("time")} value={String(time)} onChange={(key) => setTime(Number(key))}
          options={["second", "minute", "hour", "day"].map((key, i) => ({ key: String(i), label: t(key) }))} />
        <ChoiceRow<GrainStuff> guideKey="stuff" label={t("stuff")} value={stuff} onChange={setStuff}
          options={(["quartz", "resin", "plastic"] as const).map((key) => ({ key, label: t(key) }))} />
      </SceneControlGroup>
    </SceneShell>
  );
}
