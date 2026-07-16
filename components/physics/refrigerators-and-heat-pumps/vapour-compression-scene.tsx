"use client";

import { useEffect, useRef, useState } from "react";
import {
  FONT_HUD_SMALL,
  SCENE_CANVAS_CLASS,
  SCENE_HEIGHT_TALL,
  applyDpr,
  drawArrow,
  drawSectionTitle,
  hexToRgba,
  useSceneSize,
  useSceneTick,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import {
  REFRIGERANT_CLASSES,
  VAPOUR_COMPRESSION_STAGES,
  refrigerantByKey,
  type RefrigerantClass,
  type VapourStageInfo,
} from "@/lib/physics/thermodynamics/refrigeration";

/**
 * FIG.25b — the household fridge, opened up.
 *
 * The four components sit at the corners of a closed loop: compressor (work
 * in), condenser (Q_h out, vapour → liquid), throttle (the pressure drop),
 * evaporator (Q_c in, liquid → vapour). Particles circulate around the loop
 * and take their colour from the fluid's phase — CYAN vapour, BLUE liquid,
 * and a blend through the two-phase legs — so the phase changes are visible
 * as colour changes at the condenser and the evaporator.
 *
 * The left half of the loop is inside the cold box; the right half is in the
 * kitchen. Buttons switch the refrigerant class and swap the annotation.
 */

const PAD = 16;
/** Particles circulating the loop. */
const N_PARTICLES = 26;
/** Seconds for one full circuit. */
const LAP_SECONDS = 9;

type Phase = "vapour" | "liquid" | "mixture";

/** Semantic roles: hot side red, cold side cyan, work amber, liquid blue. */
function roles(tokens: SceneTokens) {
  return {
    hot: tokens.red,
    cold: tokens.cyan,
    work: tokens.amber,
    liquid: tokens.blue,
    vapour: tokens.cyan,
  };
}

export function VapourCompressionScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const tickRef = useSceneTick(true);
  const [refrigerantKey, setRefrigerantKey] =
    useState<RefrigerantClass["key"]>("co2");

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: SCENE_HEIGHT_TALL,
    minHeight: 340,
  });

  const refrigerant = refrigerantByKey(refrigerantKey);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;

    let raf = 0;
    const loop = () => {
      draw(ctx, tokens, width, height, tickRef.current / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [tokens, width, height, tickRef]);

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height }}
        className={SCENE_CANVAS_CLASS}
        aria-label="Schematic of a household refrigerator's vapour-compression loop. The refrigerant circulates through four components: the compressor raises the vapour's pressure and temperature, the condenser releases heat to the kitchen as the vapour becomes liquid, the throttle valve drops the pressure and temperature, and the evaporator absorbs heat from inside the cold box as the liquid boils back to vapour."
      />

      <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs">
        <span className="text-[var(--color-fg-3)]">refrigerant:</span>
        {REFRIGERANT_CLASSES.map((r) => {
          const active = r.key === refrigerantKey;
          return (
            <button
              key={r.key}
              type="button"
              onClick={() => setRefrigerantKey(r.key)}
              className={`cursor-pointer border px-2 py-1 ${
                active
                  ? "border-[var(--color-cyan)] text-[var(--color-cyan)]"
                  : "border-[var(--color-fg-4)] text-[var(--color-fg-3)]"
              }`}
            >
              {r.label}
            </button>
          );
        })}
      </div>

      <div className="mt-3 border border-[var(--color-fg-4)] p-3 font-mono text-xs">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="text-[var(--color-fg-1)]">{refrigerant.example}</span>
          <span className="text-[var(--color-fg-3)]">{refrigerant.era}</span>
          <span className="text-[var(--color-fg-3)]">
            ozone-depletion potential{" "}
            <span
              className={
                refrigerant.odp > 0
                  ? "text-[var(--color-red)]"
                  : "text-[var(--color-mint)]"
              }
            >
              {refrigerant.odp}
            </span>
          </span>
          <span className="text-[var(--color-fg-3)]">
            100-yr warming potential{" "}
            <span
              className={
                refrigerant.gwp > 1000
                  ? "text-[var(--color-red)]"
                  : refrigerant.gwp > 10
                    ? "text-[var(--color-amber)]"
                    : "text-[var(--color-mint)]"
              }
            >
              {refrigerant.gwp.toLocaleString()}×
            </span>
          </span>
        </div>
        <p className="mt-2 leading-relaxed text-[var(--color-fg-2)]">
          {refrigerant.note}
        </p>
      </div>
    </div>
  );
}

/**
 * The loop as a rectangle, parameterised by arc length. Each side carries one
 * component; corners are the plumbing between them.
 *
 * The layout is dictated by where each component physically lives. Only the
 * evaporator is inside the cold box; the compressor and condenser are out in
 * the kitchen, and the throttle sits on the boundary feeding the evaporator.
 * So the loop is arranged with the cold box on the left:
 *
 *   left edge, bottom → top     : EVAPORATOR (inside the box, drinking Q_c)
 *   top edge, left → right      : COMPRESSOR (out in the kitchen, taking W)
 *   right edge, top → bottom    : CONDENSER  (in the kitchen, dumping Q_h)
 *   bottom edge, right → left   : THROTTLE   (back across the boundary)
 *
 * This is the same cycle as VAPOUR_COMPRESSION_STAGES, entered at the
 * evaporator rather than at the compressor.
 */
interface LoopGeom {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  /** Length of one side, in the same units used by `pointAt`. */
  sideLen: [number, number, number, number];
  total: number;
}

function loopGeom(x0: number, y0: number, x1: number, y1: number): LoopGeom {
  const w = x1 - x0;
  const h = y1 - y0;
  const sideLen: [number, number, number, number] = [h, w, h, w];
  return { x0, x1, y0, y1, sideLen, total: 2 * (w + h) };
}

/** Position at fractional arc length s ∈ [0, 1) around the loop. */
function pointAt(g: LoopGeom, s: number): { x: number; y: number; side: number } {
  let d = ((s % 1) + 1) % 1;
  d *= g.total;
  // Side 0: left edge, bottom → top (evaporator, inside the cold box).
  if (d < g.sideLen[0]) {
    return { x: g.x0, y: g.y1 - d, side: 0 };
  }
  d -= g.sideLen[0];
  // Side 1: top edge, left → right (compressor).
  if (d < g.sideLen[1]) {
    return { x: g.x0 + d, y: g.y0, side: 1 };
  }
  d -= g.sideLen[1];
  // Side 2: right edge, top → bottom (condenser, in the kitchen).
  if (d < g.sideLen[2]) {
    return { x: g.x1, y: g.y0 + d, side: 2 };
  }
  d -= g.sideLen[2];
  // Side 3: bottom edge, right → left (throttle).
  return { x: g.x1 - d, y: g.y1, side: 3 };
}

/**
 * Refrigerant phase at fractional position along a side, as a blend from
 * vapour (0) to liquid (1). The two phase changes are the whole point of the
 * cycle, so they are the two sides that animate a colour sweep:
 *
 *   evaporator (side 0) boils the mixture back to vapour,
 *   condenser  (side 2) condenses vapour to liquid,
 *
 * while the compressor (side 1) carries dry vapour throughout and the throttle
 * (side 3) flashes liquid to a mixture at its midpoint.
 */
function phaseAt(side: number, f: number): { phase: Phase; blend: number } {
  switch (side) {
    case 0:
      // mixture → vapour up the evaporator
      return { phase: "mixture", blend: 0.75 * (1 - clamp01((f - 0.1) / 0.75)) };
    case 1:
      return { phase: "vapour", blend: 0 };
    case 2:
      // vapour → liquid down the condenser
      return { phase: "mixture", blend: clamp01((f - 0.15) / 0.7) };
    default:
      return f < 0.5
        ? { phase: "liquid", blend: 1 }
        : { phase: "mixture", blend: 0.75 };
  }
}

function clamp01(x: number): number {
  return Math.max(0, Math.min(1, x));
}

/** Fractional distance travelled along the current side. */
function sideFraction(g: LoopGeom, s: number, side: number): number {
  const d = (((s % 1) + 1) % 1) * g.total;
  let before = 0;
  for (let i = 0; i < side; i++) before += g.sideLen[i];
  return clamp01((d - before) / g.sideLen[side]);
}

/** Mix two hex colours; t = 0 → a, t = 1 → b. */
function mixHex(a: string, b: string, t: number): string {
  const pa = parseHex(a);
  const pb = parseHex(b);
  if (!pa || !pb) return a;
  const m = (i: number) => Math.round(pa[i] + (pb[i] - pa[i]) * clamp01(t));
  return `rgb(${m(0)},${m(1)},${m(2)})`;
}

function parseHex(hex: string): [number, number, number] | null {
  if (!hex.startsWith("#")) return null;
  const h = hex.slice(1);
  const e = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  if (e.length !== 6) return null;
  return [
    parseInt(e.slice(0, 2), 16),
    parseInt(e.slice(2, 4), 16),
    parseInt(e.slice(4, 6), 16),
  ];
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  W: number,
  H: number,
  t: number,
): void {
  const role = roles(tokens);

  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);

  const boxY0 = PAD + 20;
  const boxY1 = H - PAD - 20;
  const loopX0 = PAD + 92;
  const loopX1 = W - PAD - 92;
  // Leave real headroom above the top edge: the W arrow lands there, and a
  // 40 px gap would leave it as little more than an arrowhead.
  const loopY0 = boxY0 + 64;
  const loopY1 = boxY1 - 48;
  if (loopX1 - loopX0 < 80 || loopY1 - loopY0 < 80) return;

  const g = loopGeom(loopX0, loopY0, loopX1, loopY1);
  const midX = (loopX0 + loopX1) / 2;

  // ── The two environments ────────────────────────────────────────────────
  // Left half: inside the cold box. Right half: the kitchen.
  ctx.fillStyle = hexToRgba(role.cold, 0.06);
  ctx.fillRect(PAD, boxY0, midX - PAD, boxY1 - boxY0);
  ctx.fillStyle = hexToRgba(role.hot, 0.06);
  ctx.fillRect(midX, boxY0, W - PAD - midX, boxY1 - boxY0);

  ctx.strokeStyle = tokens.panelBorder;
  ctx.lineWidth = 1;
  ctx.strokeRect(PAD, boxY0, W - PAD * 2, boxY1 - boxY0);
  ctx.beginPath();
  ctx.setLineDash([4, 4]);
  ctx.moveTo(midX, boxY0);
  ctx.lineTo(midX, boxY1);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.textAlign = "left";
  drawSectionTitle(ctx, PAD + 6, PAD, "INSIDE THE COLD BOX  −18 °C", role.cold);
  // Right-hand title is inset to clear the SceneCard's expand affordance.
  ctx.textAlign = "right";
  ctx.font = "11px ui-monospace, monospace";
  ctx.fillStyle = role.hot;
  ctx.textBaseline = "top";
  ctx.fillText("KITCHEN  25 °C", W - PAD - 28, PAD);

  // ── The loop pipe ───────────────────────────────────────────────────────
  ctx.strokeStyle = tokens.textFaint;
  ctx.lineWidth = 5;
  ctx.strokeRect(loopX0, loopY0, loopX1 - loopX0, loopY1 - loopY0);

  // ── Circulating refrigerant ─────────────────────────────────────────────
  for (let i = 0; i < N_PARTICLES; i++) {
    const s = (t / LAP_SECONDS + i / N_PARTICLES) % 1;
    const { x, y, side } = pointAt(g, s);
    const f = sideFraction(g, s, side);
    const { blend } = phaseAt(side, f);
    const color = mixHex(role.vapour, role.liquid, blend);
    // Liquid draws denser and darker; vapour is loose and bright.
    const r = 2.2 + blend * 1.6;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // ── The four components, each in the room it belongs to ─────────────────
  const compW = 78;
  const compH = 26;
  const midY = (loopY0 + loopY1) / 2;
  const byStage = (s: VapourStageInfo["stage"]) =>
    VAPOUR_COMPRESSION_STAGES.find((v) => v.stage === s)!;

  // Evaporator — left edge, inside the cold box. The only component in there.
  drawComponent(ctx, tokens, loopX0, midY, compH, compW, true, byStage("evaporator"), role.cold);
  // Compressor — top edge, out on the kitchen side.
  const compressorX = midX + (loopX1 - midX) * 0.42;
  drawComponent(ctx, tokens, compressorX, loopY0, compW, compH, false, byStage("compressor"), role.work);
  // Condenser — right edge, in the kitchen.
  drawComponent(ctx, tokens, loopX1, midY, compH, compW, true, byStage("condenser"), role.hot);
  // Throttle — bottom edge, on the boundary, feeding the evaporator.
  drawComponent(ctx, tokens, midX, loopY1, compW, compH, false, byStage("throttle"), tokens.textDim);

  // ── Heat and work arrows ────────────────────────────────────────────────
  const pulse = 0.55 + 0.45 * Math.sin(t * 2);
  ctx.font = FONT_HUD_SMALL;

  // Heat arrows sit clear of the vertical components' temperature captions,
  // which hang ~50 px below their boxes.
  const qY = midY + 108;

  // Q_c: out of the cold box, into the evaporator.
  drawArrow(
    ctx,
    PAD + 18,
    qY,
    loopX0 - 10,
    qY,
    hexToRgba(role.cold, 0.45 + 0.55 * pulse),
    2,
    7,
  );
  // Labels stay short: the run from the frame to the pipe is only ~70 px.
  ctx.fillStyle = role.cold;
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText("Q_c in", PAD + 18, qY - 6);

  // Q_h: out of the condenser, into the kitchen.
  drawArrow(
    ctx,
    loopX1 + 10,
    qY,
    W - PAD - 18,
    qY,
    hexToRgba(role.hot, 0.45 + 0.55 * pulse),
    2,
    7,
  );
  ctx.fillStyle = role.hot;
  ctx.textAlign = "left";
  ctx.fillText("Q_h out", loopX1 + 10, qY - 6);

  // W: down into the compressor — the only energy input to the whole loop.
  drawArrow(
    ctx,
    compressorX,
    boxY0 + 16,
    compressorX,
    loopY0 - compH / 2 - 6,
    hexToRgba(role.work, 0.55 + 0.45 * pulse),
    2,
    7,
  );
  ctx.fillStyle = role.work;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillText("W in", compressorX - 10, boxY0 + 30);

  // ── Phase legend ────────────────────────────────────────────────────────
  const legendY = boxY1 - 12;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.font = FONT_HUD_SMALL;
  let lx = PAD + 8;
  for (const item of [
    { label: "vapour", color: role.vapour, r: 2.2 },
    { label: "liquid", color: role.liquid, r: 3.8 },
  ]) {
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(lx, legendY, item.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = tokens.textMute;
    ctx.fillText(item.label, lx + 8, legendY);
    lx += 8 + ctx.measureText(item.label).width + 16;
  }

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

/** Draw one component box centred on (cx, cy), labelled below/beside. */
function drawComponent(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  cx: number,
  cy: number,
  wIn: number,
  h: number,
  vertical: boolean,
  stage: VapourStageInfo,
  accent: string,
): void {
  // A horizontal box grows to fit its label rather than letting the text spill.
  ctx.font = FONT_HUD_SMALL;
  const w = vertical
    ? wIn
    : Math.max(wIn, ctx.measureText(stage.label).width + 18);
  const x = cx - w / 2;
  const y = cy - h / 2;

  ctx.fillStyle = tokens.bg;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(x, y, w, h);

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = accent;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  if (vertical) {
    // Rotated label: the box's long axis is vertical, so shrink the text if it
    // would overrun the box rather than let it spill past the ends.
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-Math.PI / 2);
    let size = 11;
    while (size > 8 && ctx.measureText(stage.label).width > h - 8) {
      size -= 1;
      ctx.font = `${size}px ui-monospace, monospace`;
    }
    ctx.fillText(stage.label, 0, 0);
    ctx.restore();
    ctx.font = FONT_HUD_SMALL;
    // Temperature span, printed below the box.
    ctx.fillStyle = tokens.textMute;
    ctx.textAlign = "center";
    ctx.fillText(`${stage.tInC} → ${stage.tOutC} °C`, cx, cy + h / 2 + 14);
  } else {
    ctx.fillText(stage.label, cx, cy);
    ctx.fillStyle = tokens.textMute;
    // Always below the box: above the compressor is where the W arrow lands.
    ctx.fillText(`${stage.tInC} → ${stage.tOutC} °C`, cx, cy + h / 2 + 12);
  }

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}
