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
 * The loop as a rounded rectangle, parameterised by arc length. Each of the
 * four sides carries one component; corners are the plumbing between them.
 *
 * Travel direction (matching VAPOUR_COMPRESSION_STAGES):
 *   bottom-left → up the left side   : compressor   (cold box → kitchen)
 *   left → right across the top      : condenser    (dumping Q_h)
 *   top-right → down the right side  : throttle     (kitchen → cold box)
 *   right → left across the bottom   : evaporator   (drinking Q_c)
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
  // Side 0: left edge, bottom → top (compressor).
  if (d < g.sideLen[0]) {
    return { x: g.x0, y: g.y1 - d, side: 0 };
  }
  d -= g.sideLen[0];
  // Side 1: top edge, left → right (condenser).
  if (d < g.sideLen[1]) {
    return { x: g.x0 + d, y: g.y0, side: 1 };
  }
  d -= g.sideLen[1];
  // Side 2: right edge, top → bottom (throttle).
  if (d < g.sideLen[2]) {
    return { x: g.x1, y: g.y0 + d, side: 2 };
  }
  d -= g.sideLen[2];
  // Side 3: bottom edge, right → left (evaporator).
  return { x: g.x1 - d, y: g.y1, side: 3 };
}

/**
 * Refrigerant phase at fractional position along a side. The condenser
 * (side 1) turns vapour to liquid across its length; the evaporator (side 3)
 * turns the mixture back to vapour. The throttle (side 2) flashes liquid to a
 * mixture at its midpoint.
 */
function phaseAt(side: number, f: number): { phase: Phase; blend: number } {
  switch (side) {
    case 0:
      return { phase: "vapour", blend: 0 };
    case 1:
      // vapour → liquid across the condenser
      return { phase: "mixture", blend: clamp01((f - 0.15) / 0.7) };
    case 2:
      return f < 0.5
        ? { phase: "liquid", blend: 1 }
        : { phase: "mixture", blend: 0.75 };
    default:
      // mixture → vapour across the evaporator (travelling right → left)
      return { phase: "mixture", blend: 0.75 * (1 - clamp01((f - 0.1) / 0.75)) };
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
  const loopY0 = boxY0 + 42;
  const loopY1 = boxY1 - 42;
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
  ctx.textAlign = "right";
  ctx.font = "11px ui-monospace, monospace";
  ctx.fillStyle = role.hot;
  ctx.textBaseline = "top";
  ctx.fillText("KITCHEN  25 °C", W - PAD - 6, PAD);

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

  // ── The four components ─────────────────────────────────────────────────
  const compW = 74;
  const compH = 26;
  const stages = VAPOUR_COMPRESSION_STAGES;

  // Compressor — left edge midpoint (cold vapour, entering the kitchen side).
  drawComponent(
    ctx,
    tokens,
    loopX0,
    (loopY0 + loopY1) / 2,
    compH,
    compW,
    true,
    stages[0],
    role.work,
  );
  // Condenser — top edge midpoint.
  drawComponent(
    ctx,
    tokens,
    midX,
    loopY0,
    compW,
    compH,
    false,
    stages[1],
    role.hot,
  );
  // Throttle — right edge midpoint.
  drawComponent(
    ctx,
    tokens,
    loopX1,
    (loopY0 + loopY1) / 2,
    compH,
    compW,
    true,
    stages[2],
    tokens.textDim,
  );
  // Evaporator — bottom edge midpoint.
  drawComponent(
    ctx,
    tokens,
    midX,
    loopY1,
    compW,
    compH,
    false,
    stages[3],
    role.cold,
  );

  // ── Heat and work arrows ────────────────────────────────────────────────
  // Q_h leaves the condenser, upward into the kitchen.
  const pulse = 0.55 + 0.45 * Math.sin(t * 2);
  drawArrow(
    ctx,
    midX + 54,
    loopY0 - 16,
    midX + 54,
    boxY0 + 16,
    hexToRgba(role.hot, 0.5 + 0.5 * pulse),
    2,
    7,
  );
  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = role.hot;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Q_h", midX + 60, (boxY0 + loopY0) / 2);

  // Q_c enters the evaporator from the cold box, downward → upward into pipe.
  drawArrow(
    ctx,
    midX - 54,
    boxY1 - 16,
    midX - 54,
    loopY1 + 16,
    hexToRgba(role.cold, 0.5 + 0.5 * pulse),
    2,
    7,
  );
  ctx.fillStyle = role.cold;
  ctx.textAlign = "right";
  ctx.fillText("Q_c", midX - 60, (boxY1 + loopY1) / 2);

  // W enters the compressor from the left — the only energy input.
  drawArrow(
    ctx,
    PAD + 14,
    (loopY0 + loopY1) / 2,
    loopX0 - 20,
    (loopY0 + loopY1) / 2,
    hexToRgba(role.work, 0.55 + 0.45 * pulse),
    2,
    7,
  );
  ctx.fillStyle = role.work;
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.fillText("W", (PAD + loopX0) / 2 - 4, (loopY0 + loopY1) / 2 - 6);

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
  w: number,
  h: number,
  vertical: boolean,
  stage: VapourStageInfo,
  accent: string,
): void {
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
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(stage.label, 0, 0);
    ctx.restore();
    // Outlet temperature, printed beside the box.
    ctx.fillStyle = tokens.textMute;
    ctx.textAlign = "center";
    ctx.fillText(`${stage.tOutC} °C`, cx, cy + h / 2 + 14);
  } else {
    ctx.fillText(stage.label, cx, cy);
    ctx.fillStyle = tokens.textMute;
    ctx.fillText(
      `${stage.tInC} → ${stage.tOutC} °C`,
      cx,
      cy + (h / 2 + 12) * (stage.stage === "condenser" ? -1 : 1),
    );
  }

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}
