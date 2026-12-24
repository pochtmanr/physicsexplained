"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawChargeGlyph,
  drawContour,
  drawFocusRing,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import type { Vec2 } from "@/lib/physics/coulomb";
import { circleMean, linePotential, type LineCharge } from "@/lib/physics/vector-calculus-pictures";
import { CALCULUS_SIZE, CalculusFigure, drawingAndGraph, inside, within } from "./calculus-kit";

/** Two wires seen end on, 5 nC on each metre, of opposite sign. */
const WIRES: readonly LineCharge[] = [
  { lambda: 5e-9, x: -1.2, y: 0.5 },
  { lambda: -5e-9, x: 1.2, y: -0.5 },
];
const HALF_W = 2.1;
const HALF_H = 1.4;
const STEP = 25;
const SAMPLES = 360;
/** The graph is cut off here, V: at a wire the potential has no limit. */
const CAP = 350;
/** A circle drawn through a wire meets a potential without limit. */
const volts = (v: number) => (Math.abs(v) > 1000 ? `${v < 0 ? "−" : ""}∞` : fixed(v, 0));

/** The potential round a circle and at its centre. The mean equals the centre as long as no charge is inside. Static. */
export function CircleMeanScene() {
  const t = useTranslations("scenes.circleMean");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, CALCULUS_SIZE);
  const [centre, setCentre] = useState<Vec2>({ x: -0.3, y: 0 });
  const [radius, setRadius] = useState(0.6);

  const u = (n: number) => n * tokens.scale;
  const { picture, graph } = drawingAndGraph(width, height, tokens.scale);
  const px = Math.min((picture.right - picture.left) / (2 * HALF_W), (picture.bottom - picture.top) / (2 * HALF_H));
  const cx = (picture.left + picture.right) / 2;
  const cy = (picture.top + picture.bottom) / 2;
  const toX = (x: number) => cx + x * px;
  const toY = (y: number) => cy - y * px;

  const onCircle = (deg: number): Vec2 => {
    const a = (deg * Math.PI) / 180;
    return { x: centre.x + radius * Math.cos(a), y: centre.y + radius * Math.sin(a) };
  };
  const around = (deg: number) => linePotential(WIRES, onCircle(deg));
  const values = Array.from({ length: SAMPLES }, (_, i) => around(i));
  const highest = Math.max(...values);
  const lowest = Math.min(...values);
  const atCentre = linePotential(WIRES, centre);
  const mean = circleMean(WIRES, centre, radius);
  const holds = WIRES.every((w) => Math.hypot(w.x - centre.x, w.y - centre.y) > radius);

  const pad = Math.max(8, 0.12 * (Math.min(CAP, highest) - Math.max(-CAP, lowest)));
  const range: [number, number] = [
    Math.max(-CAP, Math.min(lowest, atCentre)) - pad,
    Math.min(CAP, Math.max(highest, atCentre)) + pad,
  ];
  const plot = makePlot(graph, [0, 360], range);

  const contour = useMemo(() => {
    const w = picture.right - picture.left;
    const h = picture.bottom - picture.top;
    const cols = Math.max(40, Math.round(w / 5));
    const rows = Math.max(30, Math.round(h / 5));
    const samples = new Float64Array(cols * rows);
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const v = linePotential(WIRES, { x: ((i / (cols - 1) - 0.5) * w) / px, y: ((0.5 - j / (rows - 1)) * h) / px });
        samples[j * cols + i] = Number.isFinite(v) ? v : Math.sign(v) * 1e4;
      }
    }
    return { samples, cols, rows, w, h };
  }, [picture.left, picture.right, picture.top, picture.bottom, px]);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) return Math.abs(y - plot.y(mean)) < u(6) ? "mean" : "around";
    if (!within(picture, x, y)) return null;
    if (WIRES.some((w) => Math.hypot(x - toX(w.x), y - toY(w.y)) < u(15))) return "wires";
    const r = Math.hypot(x - toX(centre.x), y - toY(centre.y));
    if (r < u(10)) return "centre";
    return Math.abs(r - radius * px) < u(9) ? "around" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const pen = { ctx, tokens, bounds: { width, height } };
    const on = (k: string) => activeKey === k;

    inside(ctx, picture, () => {
      const { samples, cols, rows, w, h } = contour;
      ctx.lineWidth = u(1);
      for (let level = -250; level <= 250; level += STEP) {
        ctx.strokeStyle = hexToRgba(level > 0 ? tokens.red : level < 0 ? tokens.blue : tokens.textDim, 0.4);
        drawContour(ctx, samples, cols, rows, level, (i, j) => ({
          x: picture.left + (i / (cols - 1)) * w,
          y: picture.top + (j / (rows - 1)) * h,
        }));
      }
      for (const w of WIRES) {
        drawChargeGlyph(ctx, tokens, toX(w.x), toY(w.y), u(9), Math.sign(w.lambda), u(1.5));
        if (on("wires")) drawFocusRing(ctx, toX(w.x), toY(w.y), u(15), tokens.cyan, tokens.scale);
      }
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(on("around") || on("radius") ? 3.5 : 2.2);
      ctx.beginPath();
      ctx.arc(toX(centre.x), toY(centre.y), radius * px, 0, Math.PI * 2);
      ctx.stroke();
      for (const v of [highest, lowest]) {
        const p = onCircle(values.indexOf(v));
        dot(ctx, toX(p.x), toY(p.y), u(on("extremes") ? 6 : 4), tokens.bg1, tokens.cyan, u(2));
      }
      dot(ctx, toX(centre.x), toY(centre.y), u(4.5), tokens.amber);
      if (on("centre")) drawFocusRing(ctx, toX(centre.x), toY(centre.y), u(10), tokens.amber, tokens.scale);
    });

    drawFrame(pen, plot, {
      xTicks: [0, 90, 180, 270, 360],
      yTicks: niceTicks(range[0], range[1], 5).ticks,
      xText: (v) => `${v}°`,
      yTitle: t("potentialAxis"),
      xTitle: t("angleAxis"),
      direction: "inherit",
    });
    drawCurve(pen, plot, around, { color: tokens.cyan, width: u(on("around") ? 3 : 2), samples: 360 });
    // Two lines that fall on each other: the mean solid, the centre dashed over it.
    ctx.strokeStyle = hexToRgba(tokens.mint, 0.9);
    ctx.lineWidth = u(on("mean") ? 5 : 3.5);
    line(ctx, plot.left, plot.y(mean), plot.right, plot.y(mean));
    if (atCentre > range[0] && atCentre < range[1]) {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("centre") ? 3 : 1.8);
      ctx.setLineDash([u(7), u(6)]);
      line(ctx, plot.left, plot.y(atCentre), plot.right, plot.y(atCentre));
      ctx.setLineDash([]);
    }
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const deg = plot.xAt(pointer.x);
      drawProbe(pen, plot, deg, around(deg), tokens.cyan, `${fixed(deg, 0)}°`, fixed(around(deg), 0));
      const p = onCircle(deg);
      dot(ctx, toX(p.x), toY(p.y), u(5), tokens.cyan);
    }
  });

  return (
    <CalculusFigure
      containerRef={containerRef}
      canvasRef={canvasRef}
      width={width}
      height={height}
      aria={t("aria")}
      hint={t("hint")}
      onPoint={(x, y) => {
        if (!within(picture, x, y)) return;
        const p = { x: Math.round(((x - cx) / px) * 20) / 20, y: Math.round(((cy - y) / px) * 20) / 20 };
        // At a wire itself the potential has no value.
        if (WIRES.every((w) => Math.hypot(p.x - w.x, p.y - w.y) > 0.12)) setCentre(p);
      }}
      panel={
        <SceneReadout
          items={[
            { label: t("centre"), value: `${fixed(atCentre, 1)} V`, color: "var(--color-amber)", guideKey: "centre" },
            { label: t("mean"), value: `${fixed(mean, 1)} V`, color: "var(--color-mint)", guideKey: "mean" },
            {
              label: t("extremes"),
              value: `${volts(lowest)} … ${volts(highest)} V`,
              color: "var(--color-cyan)",
              guideKey: "extremes",
            },
            { label: t("wires"), value: holds ? t("outside") : t("inside"), guideKey: "wires" },
          ]}
        />
      }
    >
      <SceneSlider
        label={t("radius")}
        guideKey="radius"
        value={radius}
        min={0.2}
        max={1}
        step={0.1}
        onChange={(v) => setRadius(Math.round(v * 10) / 10)}
        display={`${radius.toFixed(1)} m`}
      />
    </CalculusFigure>
  );
}
