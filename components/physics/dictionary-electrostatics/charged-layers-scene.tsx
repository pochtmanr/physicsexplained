"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { EPSILON_0 } from "@/lib/physics/constants";
import { LAYER, layerDensity, layerField } from "@/lib/physics/vector-calculus-pictures";
import { CalculusFigure } from "./calculus-kit";

const CM = 0.01;
/** Half the width shown, cm. */
const HALF = 2.5;
const MICRO = 1e-6;
/** Half the length of the piece of slope drawn at the marked place, cm. */
const PIECE = 0.45;

/** Two flat layers of charge above, the field across them below: its slope is ρ/ε₀. Static. */
export function ChargedLayersScene() {
  const t = useTranslations("scenes.chargedLayers");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: 440,
    minHeight: 370,
    initialWidth: 640,
    fullView: "fill",
  });
  const [first, setFirst] = useState(1);
  const [second, setSecond] = useState(-1);
  const [at, setAt] = useState(-0.55); // cm; steps of 0.1 never land on a boundary

  const u = (n: number) => n * tokens.scale;
  const left = u(48);
  const right = width - u(16);
  const split = height * 0.36;
  const plot = makePlot({ left, right, top: split + u(26), bottom: height - u(38) }, [-HALF, HALF], [-2.6, 2.6]);
  const bandTop = u(10);
  const bandBottom = split - u(6);
  const mid = (bandTop + bandBottom) / 2;

  /** Field in kV/m at x cm. */
  const field = (x: number) => layerField(x * CM, first * MICRO, second * MICRO) / 1000;
  const density = layerDensity(at * CM, first * MICRO, second * MICRO);
  /** Slope in kV/m for each cm. */
  const slope = ((density / EPSILON_0) * CM) / 1000;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) {
      const v = plot.xAt(x);
      return Math.abs(v - at) < PIECE && Math.abs(y - plot.y(field(v))) < u(12) ? "slope" : "field";
    }
    if (y < split && x > left && x < right) {
      const v = plot.xAt(x);
      return Math.abs(v) > LAYER / CM ? "field" : v < 0 ? "first" : "second";
    }
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const pen = { ctx, tokens, bounds };
    const on = (k: string) => activeKey === k;

    // The layers, seen edge on, with one sign for each half µC/m³.
    const edge = LAYER / CM;
    ([
      ["first", -edge, 0, first],
      ["second", 0, edge, second],
    ] as const).forEach(([key, a, b, rho]) => {
      const color = rho > 0 ? tokens.red : rho < 0 ? tokens.blue : tokens.textMute;
      const x0 = plot.x(a);
      const w = plot.x(b) - x0;
      for (const [top, bottom] of [[bandTop, bandBottom], [plot.top, plot.bottom]]) {
        ctx.fillStyle = hexToRgba(color, top === bandTop ? 0.12 + 0.12 * Math.abs(rho) : 0.07);
        ctx.fillRect(x0, top, w, bottom - top);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on(key) || on("density") ? 2.5 : 1);
      ctx.strokeRect(x0, bandTop, w, bandBottom - bandTop);
      const count = Math.round(Math.abs(rho) * 2);
      for (let i = 0; i < count; i++) {
        for (const y of [bandTop + (bandBottom - bandTop) * 0.2, bandTop + (bandBottom - bandTop) * 0.8]) {
          drawLabel(ctx, rho > 0 ? "+" : "−", x0 + (w * (i + 0.5)) / count, y, {
            bounds,
            color,
            font: tokens.fontHudLarge,
            align: "center",
          });
        }
      }
    });
    // The field through the middle, all arrows on one scale.
    const cell = plot.x(0.5) - plot.x(0);
    for (let x = -HALF + 0.25; x < HALF; x += 0.5) {
      const len = (field(x) / 2.3) * cell * 0.92;
      if (Math.abs(len) < 1) continue;
      drawArrow(ctx, plot.x(x) - len / 2, mid, plot.x(x) + len / 2, mid, tokens.cyan, u(on("field") ? 2.8 : 2), Math.min(u(7), Math.abs(len) * 0.6));
    }

    drawFrame(pen, plot, {
      xTicks: [-2, -1, 0, 1, 2],
      yTicks: [-2, -1, 0, 1, 2],
      yTitle: t("fieldAxis"),
      xTitle: t("placeAxis"),
      yColor: tokens.cyan,
      direction: "inherit",
    });
    drawCurve(pen, plot, field, { color: tokens.cyan, width: u(on("field") ? 3 : 2) });
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(2), u(3)]);
    line(ctx, plot.x(at), bandTop, plot.x(at), plot.bottom);
    ctx.setLineDash([]);
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("slope") ? 4 : 2.5);
    line(ctx, plot.x(at - PIECE), plot.y(field(at) - slope * PIECE), plot.x(at + PIECE), plot.y(field(at) + slope * PIECE));
    ctx.restore();
    dot(ctx, plot.x(at), plot.y(field(at)), u(4.5), tokens.amber);
    if (on("place")) drawFocusRing(ctx, plot.x(at), plot.y(field(at)), u(11), tokens.amber, tokens.scale);
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const x = plot.xAt(pointer.x);
      drawProbe(pen, plot, x, field(x), tokens.cyan, `${fixed(x, 2)} cm`, fixed(field(x), 2));
    }
  });

  const snap = (x: number) => Math.max(-2.45, Math.min(2.45, Math.round((x - 0.05) * 10) / 10 + 0.05));
  const rho = (v: number) => `${fixed(v, 1)} µC/m³`;

  return (
    <CalculusFigure
      containerRef={containerRef}
      canvasRef={canvasRef}
      width={width}
      height={height}
      aria={t("aria")}
      onPoint={(x) => setAt(snap(plot.xAt(x)))}
      panel={
        <SceneReadout
          items={[
            { label: t("density"), value: rho(density / MICRO), guideKey: "density" },
            { label: t("field"), value: `${fixed(field(at), 2)} kV/m`, color: "var(--color-cyan)", guideKey: "field" },
            { label: t("slope"), value: `${fixed(slope, 2)} kV/m / cm`, color: "var(--color-amber)", guideKey: "slope" },
          ]}
        />
      }
    >
      <SceneSlider label={t("first")} guideKey="first" value={first} min={-2} max={2} step={0.5} onChange={setFirst} display={rho(first)} />
      <SceneSlider label={t("second")} guideKey="second" value={second} min={-2} max={2} step={0.5} onChange={setSecond} display={rho(second)} />
      <SceneSlider
        label={t("place")}
        guideKey="place"
        value={at}
        min={-2.45}
        max={2.45}
        step={0.1}
        onChange={(v) => setAt(snap(v))}
        display={`${fixed(at, 2)} cm`}
      />
    </CalculusFigure>
  );
}
