"use client";

import type { ReactNode } from "react";
import { drawLabel, useFigureLinkTarget, type SceneTokens } from "@/components/physics/_shared";

/** A row of buttons or marks tied to one entry of the guide. */
export function GuideRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

export interface LegendEntry {
  text: string;
  color: string;
  /** Dash pattern in unscaled pixels; none for a solid line. */
  dash?: readonly number[];
}

/** Names of the curves in one centred row at height `y`. */
export function drawLegend(
  ctx: CanvasRenderingContext2D,
  entries: readonly LegendEntry[],
  centre: number,
  y: number,
  tokens: SceneTokens,
  bounds: { width: number; height: number },
) {
  const u = (n: number) => n * tokens.scale;
  ctx.font = tokens.fontHudSmall;
  const mark = u(16);
  const widths = entries.map((e) => mark + u(4) + ctx.measureText(e.text).width);
  const gap = u(12);
  let x = centre - (widths.reduce((a, b) => a + b, 0) + gap * (entries.length - 1)) / 2;
  entries.forEach((e, i) => {
    ctx.strokeStyle = e.color;
    ctx.lineWidth = u(2);
    ctx.setLineDash((e.dash ?? []).map(u));
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + mark, y);
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, e.text, x + mark + u(4), y, {
      bounds,
      color: tokens.textDim,
      font: tokens.fontHudSmall,
      direction: "inherit",
      margin: 0,
    });
    x += widths[i] + gap;
  });
}

/** Small × marks: a field pointing into the page. */
export function drawFieldMark(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x - r, y - r);
  ctx.lineTo(x + r, y + r);
  ctx.moveTo(x + r, y - r);
  ctx.lineTo(x - r, y + r);
  ctx.stroke();
}
