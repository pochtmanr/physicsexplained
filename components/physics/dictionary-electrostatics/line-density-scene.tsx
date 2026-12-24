"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawChargeGlyph, drawLabel, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { drawingAndGraph } from "@/components/physics/dictionary-motion/force-graph";
import { evenDirections, linesPerArea, linesPerLength } from "@/lib/physics/field-and-flux-terms";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { TermFigureCards, useDrawing, useTermFigure } from "./field-terms-kit";

/** Lines on the page and lines in space, and the largest distance shown (in units of the starting one). */
const FLAT = 24;
const SPACE = 200;
const FAR = 4;
const onPage = (r: number) => linesPerLength(FLAT, r) / linesPerLength(FLAT, 1);
const inSpace = (r: number) => linesPerArea(SPACE, r) / linesPerArea(SPACE, 1);

/** Why a flat drawing misleads: lines on a page thin out as 1/r, lines in space as 1/r², like the field. */
export function LineDensityScene() {
  const t = useTranslations("scenes.lineDensity");
  const figure = useTermFigure({ ratio: 0.6, maxHeight: 400, minHeight: 400 });
  const { width, height, u, tokens } = figure;
  const [r, setR] = useState(2);
  const directions = useMemo(() => evenDirections(SPACE), []);

  const parts = drawingAndGraph(width, height, tokens.scale);
  const pic = parts.drawing;
  // Two pictures: side by side when stacked over the graph, else one above the other.
  const cells = parts.stacked
    ? [0, 1].map((i) => ({ x: pic.x + (i * pic.w) / 2, y: pic.y, w: pic.w / 2, h: pic.h }))
    : [0, 1].map((i) => ({ x: pic.x, y: pic.y + (i * pic.h) / 2, w: pic.w, h: pic.h / 2 }));
  const name = u(16);
  const centres = cells.map((c) => ({ x: c.x + c.w / 2, y: c.y + name + (c.h - name) / 2 }));
  const full = Math.min(cells[0].w, cells[0].h - name) / 2 - u(4);
  const radius = (full * r) / FAR;
  const g = parts.graph;
  const plot = makePlot({ left: g.x, right: g.x + g.w, top: g.y, bottom: g.y + g.h }, [1, FAR], [0, 1]);

  const { activeKey, pointer } = useSceneHover(figure.canvasRef, (x, y) => {
    if (plot.inside(x, y)) {
      const at = plot.xAt(x);
      if (Math.abs(y - plot.y(onPage(at))) < u(9)) return "page";
      if (Math.abs(y - plot.y(inSpace(at))) < u(9)) return "space";
      return null;
    }
    const i = centres.findIndex((c) => Math.hypot(x - c.x, y - c.y) < full);
    return i < 0 ? null : i === 0 ? "page" : "space";
  });

  useDrawing(figure, (pen) => {
    const { ctx, bounds } = pen;
    const on = (k: string) => activeKey === k;
    const [page, ball] = centres;
    // On the page: a circle crossed by evenly spaced lines.
    ctx.strokeStyle = hexToRgba(tokens.amber, on("page") ? 1 : 0.65);
    ctx.lineWidth = u(on("page") ? 1.8 : 1.2);
    for (let i = 0; i < FLAT; i++) {
      const a = (2 * Math.PI * i) / FLAT;
      line(ctx, page.x + u(9) * Math.cos(a), page.y + u(9) * Math.sin(a), page.x + full * Math.cos(a), page.y + full * Math.sin(a));
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(on("distance") ? 2.5 : 1.3);
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.arc(page.x, page.y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    for (let i = 0; i < FLAT; i++) {
      const a = (2 * Math.PI * i) / FLAT;
      dot(ctx, page.x + radius * Math.cos(a), page.y + radius * Math.sin(a), u(2.4), tokens.amber);
    }
    drawChargeGlyph(ctx, tokens, page.x, page.y, u(8), 1, u(1.4));

    // In space: the near half of a ball, a dot where each line comes out.
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.08);
    ctx.strokeStyle = on("distance") ? tokens.textDim : hexToRgba(tokens.cyan, 0.6);
    ctx.lineWidth = u(on("distance") ? 2.5 : 1.3);
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const tilt = 0.45;
    for (const [x, y, z] of directions) {
      const depth = z * Math.cos(tilt) + y * Math.sin(tilt);
      if (depth <= 0) continue;
      const up = y * Math.cos(tilt) - z * Math.sin(tilt);
      dot(ctx, ball.x + radius * x, ball.y - radius * up, u(on("space") ? 2.4 : 1.8), tokens.cyan);
    }
    const title = { bounds, font: tokens.fontLabel, align: "center", direction: "inherit" } as const;
    drawLabel(ctx, t("page"), page.x, cells[0].y + u(7), { ...title, color: tokens.amber });
    drawLabel(ctx, t("space"), ball.x, cells[1].y + u(7), { ...title, color: tokens.cyan });

    drawFrame(pen, plot, {
      xTicks: [1, 2, 3, 4],
      yTicks: [0, 0.25, 0.5, 0.75, 1],
      xTitle: t("distanceAxis"),
      yTitle: t("densityAxis"),
      direction: "inherit",
    });
    drawCurve(pen, plot, onPage, { color: tokens.amber, width: u(on("page") ? 3.2 : 2.2) });
    drawCurve(pen, plot, inSpace, { color: tokens.cyan, width: u(on("space") ? 3.2 : 2.2) });
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = on("distance") ? u(2) : 1;
    ctx.setLineDash([u(3), u(3)]);
    line(ctx, plot.x(r), plot.top, plot.x(r), plot.bottom);
    ctx.setLineDash([]);
    dot(ctx, plot.x(r), plot.y(onPage(r)), u(4.5), tokens.amber);
    dot(ctx, plot.x(r), plot.y(inSpace(r)), u(4.5), tokens.cyan);
    if (pointer && plot.inside(pointer.x, pointer.y) && (on("page") || on("space"))) {
      const at = plot.xAt(pointer.x);
      const v = (on("page") ? onPage : inSpace)(at);
      drawProbe(pen, plot, at, v, on("page") ? tokens.amber : tokens.cyan, at.toFixed(2), v.toFixed(2));
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("page"), value: onPage(r).toFixed(3), color: "var(--color-amber)", guideKey: "page" },
            { label: t("space"), value: inSpace(r).toFixed(3), color: "var(--color-cyan)", guideKey: "space" },
            { label: t("field"), value: inSpace(r).toFixed(3), guideKey: "field" },
          ]}
        />
      }
    >
      <SceneSlider
        label={t("distance")}
        guideKey="distance"
        value={r}
        min={1}
        max={FAR}
        step={0.1}
        onChange={setR}
        display={`× ${r.toFixed(1)}`}
      />
    </TermFigureCards>
  );
}
