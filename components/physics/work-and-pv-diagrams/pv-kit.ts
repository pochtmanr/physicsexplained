"use client";

/** Axes, labels and dragging shared by the PV-plane figures of FIG.07. */
import { useRef, useState, type PointerEvent } from "react";
import { drawLabel, hexToRgba, type DrawLabelOptions, type SceneTokens } from "@/components/physics/_shared";
import { idealTemperature, type PvPoint } from "@/lib/physics/thermodynamics/pv-plot";

export interface PvFrame {
  left: number;
  top: number;
  width: number;
  height: number;
  /** Largest volume (m³) and pressure (Pa) on the axes; both start at zero. */
  vMax: number;
  pMax: number;
  x: (V: number) => number;
  y: (P: number) => number;
  V: (x: number) => number;
  P: (y: number) => number;
  inside: (x: number, y: number) => boolean;
}

export function pvFrame(
  rect: { left: number; top: number; width: number; height: number },
  vMax: number,
  pMax: number,
): PvFrame {
  const { left, top, width, height } = rect;
  return {
    ...rect,
    vMax,
    pMax,
    x: (V) => left + (V / vMax) * width,
    y: (P) => top + height - (P / pMax) * height,
    V: (x) => ((x - left) / width) * vMax,
    P: (y) => ((top + height - y) / height) * pMax,
    inside: (x, y) => x >= left && x <= left + width && y >= top && y <= top + height,
  };
}

/** Grid, axes, numbers in litres and kilopascals, and the axis names. */
export function drawPvAxes(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  f: PvFrame,
  bounds: { width: number; height: number },
) {
  const u = (n: number) => n * tokens.scale;
  const label = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall };
  const bottom = f.top + f.height;
  const pStep = f.height < u(150) ? 200_000 : 100_000;
  ctx.strokeStyle = tokens.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let V = 0.01; V < f.vMax; V += 0.01) {
    ctx.moveTo(f.x(V), f.top);
    ctx.lineTo(f.x(V), bottom);
  }
  for (let P = pStep; P <= f.pMax; P += pStep) {
    ctx.moveTo(f.left, f.y(P));
    ctx.lineTo(f.left + f.width, f.y(P));
  }
  ctx.stroke();
  ctx.strokeStyle = tokens.gridHeavy;
  ctx.beginPath();
  ctx.moveTo(f.left, f.top);
  ctx.lineTo(f.left, bottom);
  ctx.lineTo(f.left + f.width, bottom);
  ctx.stroke();

  const name = drawLabel(ctx, "V (L)", f.left + f.width, bottom + u(12), { ...label, align: "right" });
  for (let i = 0; i * 0.01 < f.vMax; i++) {
    const x = f.x(i * 0.01);
    if (x + u(10) > name.x) break;
    drawLabel(ctx, String(i * 10), x, bottom + u(12), { ...label, align: "center" });
  }
  for (let P = 0; P <= f.pMax; P += pStep) {
    drawLabel(ctx, String(P / 1000), f.left - u(6), f.y(P), { ...label, align: "right" });
  }
  drawLabel(ctx, "P (kPa)", f.left, f.top - u(12), label);
}

export function strokePath(ctx: CanvasRenderingContext2D, f: PvFrame, points: readonly PvPoint[]) {
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(f.x(p.V), f.y(p.P)) : ctx.lineTo(f.x(p.V), f.y(p.P))));
  ctx.stroke();
}

/** Trace the region between a path and the volume axis: its area is the work. */
export function traceUnder(ctx: CanvasRenderingContext2D, f: PvFrame, points: readonly PvPoint[]) {
  ctx.beginPath();
  ctx.moveTo(f.x(points[0].V), f.y(0));
  for (const p of points) ctx.lineTo(f.x(p.V), f.y(p.P));
  ctx.lineTo(f.x(points[points.length - 1].V), f.y(0));
  ctx.closePath();
}

/** Diagonal lines inside the current path, so that an area is known by its texture too. */
export function hatch(ctx: CanvasRenderingContext2D, f: PvFrame, color: string, scale: number) {
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = hexToRgba(color, 0.55);
  ctx.lineWidth = scale;
  ctx.beginPath();
  for (let d = 0; d < f.width + f.height; d += 9 * scale) {
    ctx.moveTo(f.left + d, f.top + f.height);
    ctx.lineTo(f.left + d - f.height, f.top);
  }
  ctx.stroke();
  ctx.restore();
}

/** An arrowhead on a path, pointing along `angle` (radians, canvas axes). */
export function drawHead(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, size: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(size * 0.6, 0);
  ctx.lineTo(-size * 0.4, -size * 0.55);
  ctx.lineTo(-size * 0.4, size * 0.55);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function dot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Draw a label at the first of several places where it lies inside the canvas
 * and clear of the labels already in `taken`. Draws nothing if none is free.
 */
export function placeLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  places: readonly { x: number; y: number; align?: "left" | "center" | "right" }[],
  opts: DrawLabelOptions,
  taken: Box[],
): boolean {
  ctx.save();
  ctx.font = opts.font ?? ctx.font;
  const m = ctx.measureText(text);
  ctx.restore();
  const s = opts.scale ?? 1;
  const w = m.width + 8 * s;
  const h = (m.actualBoundingBoxAscent || 9) + (m.actualBoundingBoxDescent || 3) + 4 * s;
  for (const p of places) {
    const align = p.align ?? "left";
    const x = align === "left" ? p.x : align === "center" ? p.x - w / 2 : p.x - w;
    const y = p.y - h / 2;
    if (x < 2 * s || y < 2 * s || x + w > opts.bounds.width - 2 * s || y + h > opts.bounds.height - 2 * s) continue;
    if (taken.some((b) => x < b.x + b.width && b.x < x + w && y < b.y + b.height && b.y < y + h)) continue;
    taken.push(drawLabel(ctx, text, p.x, p.y, { ...opts, align, baseline: "middle", margin: 2 }));
    return true;
  }
  return false;
}

/** Full view: read off volume, pressure and temperature of the state under the pointer. */
export function drawStateGuides(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  f: PvFrame,
  pointer: { x: number; y: number } | null,
  bounds: { width: number; height: number },
  /** Amount of gas, mol. */
  amount = 1,
) {
  if (!pointer || !f.inside(pointer.x, pointer.y)) return;
  const u = (n: number) => n * tokens.scale;
  const V = f.V(pointer.x);
  const P = f.P(pointer.y);
  ctx.strokeStyle = tokens.textDim;
  ctx.lineWidth = 1;
  ctx.setLineDash([u(4), u(3)]);
  ctx.beginPath();
  ctx.moveTo(f.left, pointer.y);
  ctx.lineTo(pointer.x, pointer.y);
  ctx.lineTo(pointer.x, f.top + f.height);
  ctx.stroke();
  ctx.setLineDash([]);
  const plate = { bounds, color: tokens.textBright, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale };
  drawLabel(ctx, `${(P / 1000).toFixed(0)} kPa`, f.left + u(3), pointer.y - u(10), plate);
  drawLabel(ctx, `${(V * 1000).toFixed(1)} L`, pointer.x, f.top + f.height - u(10), { ...plate, align: "center" });
  drawLabel(ctx, `${idealTemperature(amount, P, V).toFixed(0)} K`, pointer.x + u(10), pointer.y - u(12), plate);
}

/**
 * Pointer handlers for one draggable point of the canvas. `near` says whether
 * a press takes hold of it. A finger may still scroll the page vertically.
 */
export function useCanvasDrag(near: (x: number, y: number) => boolean, move: (x: number, y: number) => void) {
  const held = useRef(false);
  const [over, setOver] = useState(false);
  const at = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };
  const release = () => {
    held.current = false;
  };
  return {
    style: { touchAction: "pan-y" as const, cursor: over ? "grab" : undefined },
    handlers: {
      onPointerDown: (e: PointerEvent<HTMLCanvasElement>) => {
        if (!near(...at(e))) return;
        held.current = true;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        move(...at(e));
      },
      onPointerMove: (e: PointerEvent<HTMLCanvasElement>) => {
        if (held.current) move(...at(e));
        else setOver(near(...at(e)));
      },
      onPointerUp: release,
      onPointerCancel: release,
    },
  };
}

/** "+2286 J", "−789 J", "0 J". */
export function signedJoules(value: number): string {
  const n = Math.round(value);
  return n === 0 ? "0 J" : `${n > 0 ? "+" : "−"}${Math.abs(n)} J`;
}

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
