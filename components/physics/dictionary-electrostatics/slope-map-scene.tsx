"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawContour,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import type { Vec2 } from "@/lib/physics/coulomb";
import { landGradient, landHeight, slopeAlong } from "@/lib/physics/vector-calculus-pictures";
import { CALCULUS_SIZE, CalculusFigure, drawingAndGraph, inside, within } from "./calculus-kit";

/** Metres the map always shows across and up. */
const VIEW_W = 900;
const VIEW_H = 560;
/** Metres of height between two contour lines. */
const STEP = 10;
/** Tops of the two hills, for their labels. */
const TOPS: readonly Vec2[] = [
  { x: -170, y: 40 },
  { x: 240, y: -70 },
];
const toRad = (deg: number) => (deg * Math.PI) / 180;

/** A contour map with the gradient at one point; below, the slope met in every direction from there. Static. */
export function SlopeMapScene() {
  const t = useTranslations("scenes.slopeMap");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, CALCULUS_SIZE);
  const [at, setAt] = useState<Vec2>({ x: 0, y: 0 });
  const [heading, setHeading] = useState(60);

  const u = (n: number) => n * tokens.scale;
  const { picture, graph } = drawingAndGraph(width, height, tokens.scale);
  const px = Math.min((picture.right - picture.left) / VIEW_W, (picture.bottom - picture.top) / VIEW_H);
  const cx = (picture.left + picture.right) / 2;
  const cy = (picture.top + picture.bottom) / 2;
  const plot = makePlot(graph, [0, 360], [-55, 55]);

  const g = landGradient(at);
  const steepest = 100 * Math.hypot(g.x, g.y);
  const uphill = ((Math.atan2(g.y, g.x) * 180) / Math.PI + 360) % 360;
  /** Metres up for each 100 m walked in a direction. */
  const slope = (deg: number) => 100 * slopeAlong(g, toRad(deg));
  const point = { x: cx + at.x * px, y: cy - at.y * px };

  const contour = useMemo(() => {
    const w = picture.right - picture.left;
    const h = picture.bottom - picture.top;
    const cols = Math.max(40, Math.round(w / 5));
    const rows = Math.max(30, Math.round(h / 5));
    const samples = new Float64Array(cols * rows);
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        samples[j * cols + i] = landHeight({
          x: ((i / (cols - 1) - 0.5) * w) / px,
          y: ((0.5 - j / (rows - 1)) * h) / px,
        });
      }
    }
    return { samples, cols, rows, w, h };
  }, [picture.left, picture.right, picture.top, picture.bottom, px]);

  const arrow = u(150) / 100; // px for a slope of 1 m in 100 m
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) return "graph";
    if (!within(picture, x, y)) return null;
    if (Math.hypot(x - point.x, y - point.y) < u(10)) return "height";
    if (Math.hypot(x - point.x, y - point.y) < u(40)) {
      const a = Math.atan2(point.y - y, x - point.x);
      const toUphill = Math.abs(Math.sin((a - toRad(uphill)) / 2));
      const toWalk = Math.abs(Math.sin((a - toRad(heading)) / 2));
      if (Math.min(toUphill, toWalk) < 0.25) return toUphill < toWalk ? "gradient" : "slope";
    }
    return "contours";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const pen = { ctx, tokens, bounds };
    const on = (k: string) => activeKey === k;

    inside(ctx, picture, () => {
      const { samples, cols, rows, w, h } = contour;
      const place = (i: number, j: number) => ({
        x: picture.left + (i / (cols - 1)) * w,
        y: picture.top + (j / (rows - 1)) * h,
      });
      for (let level = STEP; level <= 100; level += STEP) {
        const heavy = level % 50 === 0;
        ctx.strokeStyle = hexToRgba(tokens.mint, on("contours") ? 1 : heavy ? 0.9 : 0.5);
        ctx.lineWidth = u(heavy ? 1.7 : 1);
        drawContour(ctx, samples, cols, rows, level, place);
      }
      for (const top of TOPS) {
        drawLabel(ctx, `${fixed(landHeight(top), 0)} m`, cx + top.x * px, cy - top.y * px, {
          bounds,
          color: tokens.textLabel,
          font: tokens.fontHudSmall,
          align: "center",
        });
      }
      const a = toRad(heading);
      const walk = u(38);
      drawArrow(ctx, point.x, point.y, point.x + Math.cos(a) * walk, point.y - Math.sin(a) * walk, tokens.cyan, u(on("slope") || on("heading") ? 3 : 2), u(8));
      const len = steepest * arrow;
      if (len > u(3)) {
        const b = toRad(uphill);
        drawArrow(ctx, point.x, point.y, point.x + Math.cos(b) * len, point.y - Math.sin(b) * len, tokens.amber, u(on("gradient") ? 4 : 2.8), Math.min(u(10), len * 0.6));
      }
      dot(ctx, point.x, point.y, u(4.5), tokens.textBright);
      if (on("height")) drawFocusRing(ctx, point.x, point.y, u(10), tokens.textBright, tokens.scale);
    });

    drawFrame(pen, plot, {
      xTicks: [0, 90, 180, 270, 360],
      yTicks: [-40, -20, 0, 20, 40],
      xText: (v) => `${v}°`,
      yTitle: t("slopeAxis"),
      xTitle: t("directionAxis"),
      direction: "inherit",
    });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("gradient") ? 2.5 : 1.3);
    ctx.setLineDash([u(4), u(4)]);
    if (steepest > 0.2) line(ctx, plot.x(uphill), plot.y(0), plot.x(uphill), plot.y(steepest));
    ctx.setLineDash([]);
    drawCurve(pen, plot, slope, { color: tokens.cyan, width: u(on("graph") || on("slope") ? 3 : 2) });
    if (steepest > 0.2) dot(ctx, plot.x(uphill), plot.y(steepest), u(4.5), tokens.amber);
    dot(ctx, plot.x(heading), plot.y(slope(heading)), u(5), tokens.cyan);
    if (on("heading")) drawFocusRing(ctx, plot.x(heading), plot.y(slope(heading)), u(10), tokens.cyan, tokens.scale);
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const x = plot.xAt(pointer.x);
      drawProbe(pen, plot, x, slope(x), tokens.cyan, `${fixed(x, 0)}°`, fixed(slope(x), 1));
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
        if (within(picture, x, y)) setAt({ x: (x - cx) / px, y: (cy - y) / px });
      }}
      panel={
        <SceneReadout
          items={[
            { label: t("height"), value: `${fixed(landHeight(at), 0)} m`, guideKey: "height" },
            {
              label: t("gradient"),
              value: `${fixed(steepest, 1)} m / 100 m`,
              color: "var(--color-amber)",
              guideKey: "gradient",
            },
            { label: t("uphill"), value: steepest > 0.2 ? `${fixed(uphill, 0)}°` : "—", color: "var(--color-amber)", guideKey: "gradient" },
            { label: t("slope"), value: `${fixed(slope(heading), 1)} m / 100 m`, color: "var(--color-cyan)", guideKey: "slope" },
          ]}
        />
      }
    >
      <SceneSlider
        label={t("heading")}
        guideKey="heading"
        value={heading}
        min={0}
        max={360}
        step={5}
        onChange={setHeading}
        display={`${heading}°`}
      />
    </CalculusFigure>
  );
}
