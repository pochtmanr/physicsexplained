"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  FONT_HUD,
  FONT_HUD_SMALL,
  SCENE_CANVAS_CLASS,
  SCENE_HEIGHT_TALL,
  applyDpr,
  drawSectionTitle,
  hexToRgba,
  useSceneSize,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import {
  CO2_MODEL,
  WATER_MODEL,
  classifyState,
  coexistenceCurve,
  type SubstanceModel,
} from "@/lib/physics/thermodynamics/clausius-clapeyron";
import type { PTPoint } from "@/lib/physics/thermodynamics/phase-change";

/**
 * FIG.22a — the P–T phase diagram, for H₂O and CO₂.
 *
 * Three coexistence curves meet at the triple point; the liquid–vapour line
 * stops dead at the critical point. Drag the state marker anywhere and the
 * readout names the phase. The point of the toggle is the solid–liquid line:
 * water's leans LEFT (dP/dT < 0, because ice is less dense than water), CO₂'s
 * leans RIGHT like every well-behaved substance. That lean is only a few kelvin
 * across the whole plotted pressure range, so the inset magnifies the melting
 * line ~40× in temperature to make its direction unmistakable.
 */

const PAD_L = 52;
const PAD_R = 16;
const PAD_T = 28;
const PAD_B = 34;

interface Frame {
  tMin: number;
  tMax: number;
  /** Pressure axis is logarithmic — the diagram spans six decades. */
  logPMin: number;
  logPMax: number;
}

const WATER_FRAME: Frame = { tMin: 200, tMax: 700, logPMin: 2, logPMax: 8 };
const CO2_FRAME: Frame = { tMin: 150, tMax: 340, logPMin: 3.5, logPMax: 7.7 };

type SubstanceKey = "water" | "co2";

const SUBSTANCES: Record<
  SubstanceKey,
  { label: string; model: SubstanceModel; frame: Frame; start: PTPoint }
> = {
  water: {
    label: "H₂O",
    model: WATER_MODEL,
    frame: WATER_FRAME,
    start: { tempK: 320, pressurePa: 101_325 },
  },
  co2: {
    label: "CO₂",
    model: CO2_MODEL,
    frame: CO2_FRAME,
    start: { tempK: 280, pressurePa: 3.0e6 },
  },
};

const PHASE_LABEL: Record<string, string> = {
  solid: "SOLID",
  liquid: "LIQUID",
  vapor: "VAPOUR",
  supercritical: "SUPERCRITICAL",
};

export function ClausiusClapeyronScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const [key, setKey] = useState<SubstanceKey>("water");
  const [state, setState] = useState<PTPoint>(SUBSTANCES.water.start);
  const draggingRef = useRef(false);

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: SCENE_HEIGHT_TALL,
    minHeight: 320,
  });

  const { label, model, frame } = SUBSTANCES[key];

  const pick = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const gx0 = PAD_L;
      const gx1 = width - PAD_R;
      const gy0 = PAD_T;
      const gy1 = height - PAD_B;
      const fx = Math.max(0, Math.min(1, (x - gx0) / (gx1 - gx0)));
      const fy = Math.max(0, Math.min(1, (gy1 - y) / (gy1 - gy0)));
      setState({
        tempK: frame.tMin + fx * (frame.tMax - frame.tMin),
        pressurePa: Math.pow(
          10,
          frame.logPMin + fy * (frame.logPMax - frame.logPMin),
        ),
      });
    },
    [frame, width, height],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;
    draw(ctx, tokens, model, frame, state, label, width, height);
  }, [tokens, model, frame, state, label, width, height]);

  const phase = classifyState(model, state);

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height, display: "block", touchAction: "none", cursor: "crosshair" }}
        className={SCENE_CANVAS_CLASS}
        aria-label={`Pressure-temperature phase diagram for ${label}, with draggable state marker currently in the ${phase} region.`}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          pick(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) pick(e.clientX, e.clientY);
        }}
        onPointerUp={(e) => {
          draggingRef.current = false;
          e.currentTarget.releasePointerCapture(e.pointerId);
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
      />
      <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs">
        <span className="text-[var(--color-fg-3)]">substance</span>
        {(Object.keys(SUBSTANCES) as SubstanceKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setKey(k);
              setState(SUBSTANCES[k].start);
            }}
            className={`border px-2 py-1 ${
              k === key
                ? "border-[var(--color-cyan)] text-[var(--color-cyan)]"
                : "border-[var(--color-fg-4)] text-[var(--color-fg-3)]"
            }`}
          >
            {SUBSTANCES[k].label}
          </button>
        ))}
        <span className="text-[var(--color-fg-3)]">
          drag the marker · T = {state.tempK.toFixed(1)} K (
          {(state.tempK - 273.15).toFixed(1)} °C) · P ={" "}
          {formatPressure(state.pressurePa)} → {PHASE_LABEL[phase]}
        </span>
      </div>
    </div>
  );
}

function formatPressure(pa: number): string {
  if (pa >= 1e6) return `${(pa / 1e6).toFixed(2)} MPa`;
  if (pa >= 1e3) return `${(pa / 1e3).toFixed(2)} kPa`;
  return `${pa.toFixed(1)} Pa`;
}

function phaseColor(tokens: SceneTokens, phase: string): string {
  switch (phase) {
    case "solid":
      return tokens.blue;
    case "liquid":
      return tokens.cyan;
    case "vapor":
      return tokens.amber;
    default:
      return tokens.purple;
  }
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  model: SubstanceModel,
  frame: Frame,
  state: PTPoint,
  label: string,
  W: number,
  H: number,
) {
  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);

  const gx0 = PAD_L;
  const gx1 = W - PAD_R;
  const gy0 = PAD_T;
  const gy1 = H - PAD_B;

  const xOf = (T: number) =>
    gx0 + ((T - frame.tMin) / (frame.tMax - frame.tMin)) * (gx1 - gx0);
  const yOf = (P: number) => {
    const lp = Math.log10(Math.max(P, 1e-9));
    return (
      gy1 - ((lp - frame.logPMin) / (frame.logPMax - frame.logPMin)) * (gy1 - gy0)
    );
  };

  // drawSectionTitle inherits the context's alignment, which the previous
  // frame left in an arbitrary state — pin it before drawing.
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  drawSectionTitle(ctx, gx0, 8, `${label} · P–T phase diagram`, tokens.textMute);

  const tp = model.diagram.triplePoint;
  const cp = model.diagram.criticalPoint;
  const pMaxPa = Math.pow(10, frame.logPMax);
  const pMinPa = Math.pow(10, frame.logPMin);

  const sub = coexistenceCurve(model, "sublimation", 160);
  const vap = coexistenceCurve(model, "vaporization", 160);
  const fus = coexistenceCurve(model, "fusion", 60, pMaxPa);

  // ── Region fills ─────────────────────────────────────────────────────────
  // Vapour: everything under the sublimation→vaporisation boundary, capped at
  // P_c once past T_c.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(xOf(frame.tMin), yOf(pMinPa));
  const boundary = [...sub, ...vap].filter(
    (p) => p.tempK >= frame.tMin && p.tempK <= frame.tMax,
  );
  for (const p of boundary) ctx.lineTo(xOf(p.tempK), yOf(p.pressurePa));
  ctx.lineTo(xOf(frame.tMax), yOf(cp.pressurePa));
  ctx.lineTo(xOf(frame.tMax), yOf(pMinPa));
  ctx.closePath();
  ctx.fillStyle = hexToRgba(tokens.amber, 0.12);
  ctx.fill();

  // Solid: left of the melting line, above the sublimation curve.
  ctx.beginPath();
  ctx.moveTo(xOf(frame.tMin), yOf(pMaxPa));
  const fusTop = fus[fus.length - 1];
  ctx.lineTo(xOf(fusTop.tempK), yOf(fusTop.pressurePa));
  for (let i = fus.length - 1; i >= 0; i--) {
    ctx.lineTo(xOf(fus[i].tempK), yOf(fus[i].pressurePa));
  }
  for (let i = sub.length - 1; i >= 0; i--) {
    ctx.lineTo(xOf(sub[i].tempK), yOf(sub[i].pressurePa));
  }
  ctx.lineTo(xOf(frame.tMin), yOf(pMaxPa));
  ctx.closePath();
  ctx.fillStyle = hexToRgba(tokens.blue, 0.14);
  ctx.fill();

  // Liquid: right of the melting line, above the vaporisation curve, left of T_c.
  ctx.beginPath();
  ctx.moveTo(xOf(tp.tempK), yOf(tp.pressurePa));
  for (const p of vap) ctx.lineTo(xOf(p.tempK), yOf(p.pressurePa));
  ctx.lineTo(xOf(cp.tempK), yOf(pMaxPa));
  ctx.lineTo(xOf(fusTop.tempK), yOf(pMaxPa));
  for (let i = fus.length - 1; i >= 0; i--) {
    ctx.lineTo(xOf(fus[i].tempK), yOf(fus[i].pressurePa));
  }
  ctx.closePath();
  ctx.fillStyle = hexToRgba(tokens.cyan, 0.13);
  ctx.fill();

  // Supercritical: past both critical coordinates.
  ctx.beginPath();
  ctx.rect(
    xOf(cp.tempK),
    yOf(pMaxPa),
    xOf(frame.tMax) - xOf(cp.tempK),
    yOf(cp.pressurePa) - yOf(pMaxPa),
  );
  ctx.fillStyle = hexToRgba(tokens.purple, 0.14);
  ctx.fill();
  ctx.restore();

  // ── Grid + axes ──────────────────────────────────────────────────────────
  ctx.strokeStyle = tokens.grid;
  ctx.lineWidth = 1;
  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textFaint;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let lp = Math.ceil(frame.logPMin); lp <= Math.floor(frame.logPMax); lp++) {
    const y = yOf(Math.pow(10, lp));
    ctx.beginPath();
    ctx.moveTo(gx0, y);
    ctx.lineTo(gx1, y);
    ctx.stroke();
    ctx.fillText(`10${superscript(lp)}`, gx0 - 6, y);
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  const tStep = niceStep(frame.tMax - frame.tMin);
  for (
    let T = Math.ceil(frame.tMin / tStep) * tStep;
    T <= frame.tMax;
    T += tStep
  ) {
    const x = xOf(T);
    ctx.beginPath();
    ctx.moveTo(x, gy0);
    ctx.lineTo(x, gy1);
    ctx.stroke();
    ctx.fillText(`${T}`, x, gy1 + 6);
  }

  ctx.strokeStyle = tokens.axes;
  ctx.beginPath();
  ctx.moveTo(gx0, gy0);
  ctx.lineTo(gx0, gy1);
  ctx.lineTo(gx1, gy1);
  ctx.stroke();

  ctx.fillStyle = tokens.textMute;
  ctx.textAlign = "center";
  ctx.fillText("T (K) →", (gx0 + gx1) / 2, gy1 + 19);
  ctx.save();
  ctx.translate(13, (gy0 + gy1) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textBaseline = "middle";
  ctx.fillText("P (Pa)", 0, 0);
  ctx.restore();

  // ── Coexistence curves ───────────────────────────────────────────────────
  const stroke = (pts: PTPoint[], color: string, dash: number[] = []) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash(dash);
    ctx.beginPath();
    pts.forEach((p, i) => {
      const x = xOf(p.tempK);
      const y = yOf(p.pressurePa);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();
  };
  stroke(sub, tokens.textDim);
  stroke(vap, tokens.textDim);
  stroke(fus, tokens.magenta);

  // ── Landmarks ────────────────────────────────────────────────────────────
  const dot = (p: PTPoint, color: string, text: string, dy: number) => {
    const x = xOf(p.tempK);
    const y = yOf(p.pressurePa);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = FONT_HUD_SMALL;
    ctx.textBaseline = "middle";
    // The critical point sits near the right edge, so a label drawn rightward
    // would run off the canvas — flip it to the other side when it won't fit.
    const w = ctx.measureText(text).width;
    if (x + 7 + w > gx1) {
      ctx.textAlign = "right";
      ctx.fillText(text, x - 7, y + dy);
    } else {
      ctx.textAlign = "left";
      ctx.fillText(text, x + 7, y + dy);
    }
  };
  dot(tp, tokens.mint, "triple point", -10);
  dot(cp, tokens.red, "critical point", -10);

  // Region labels
  ctx.font = FONT_HUD;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const midLogSolid = (Math.log10(tp.pressurePa) + frame.logPMax) / 2;
  ctx.fillStyle = hexToRgba(tokens.blue, 0.85);
  ctx.fillText("SOLID", xOf(tp.tempK) - 42, yOf(Math.pow(10, midLogSolid)));
  ctx.fillStyle = hexToRgba(tokens.cyan, 0.85);
  ctx.fillText(
    "LIQUID",
    (xOf(tp.tempK) + xOf(cp.tempK)) / 2,
    yOf(Math.pow(10, midLogSolid)),
  );
  ctx.fillStyle = hexToRgba(tokens.amber, 0.85);
  ctx.fillText(
    "VAPOUR",
    (xOf(tp.tempK) + xOf(cp.tempK)) / 2,
    yOf(Math.pow(10, frame.logPMin + 0.5)),
  );
  ctx.fillStyle = hexToRgba(tokens.purple, 0.85);
  // Sits at the same height as SOLID/LIQUID rather than up near the top, where
  // the melting-line inset lives.
  ctx.fillText(
    "SUPERCRIT.",
    (xOf(cp.tempK) + gx1) / 2,
    yOf(Math.pow(10, midLogSolid)),
  );

  // ── State marker ─────────────────────────────────────────────────────────
  const phase = classifyState(model, state);
  const sx = xOf(state.tempK);
  const sy = yOf(state.pressurePa);
  const c = phaseColor(tokens, phase);
  ctx.strokeStyle = hexToRgba(c, 0.5);
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(gx0, sy);
  ctx.lineTo(sx, sy);
  ctx.lineTo(sx, gy1);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.arc(sx, sy, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = tokens.bg;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  drawMeltingInset(ctx, tokens, model, gx1, gy1, W);
}

/**
 * The melting-line inset. Across the six decades of the main plot the solid–
 * liquid line shifts by only a few kelvin, so at full scale it reads as vertical
 * for both substances. Here temperature is re-scaled to a ±8 K window around the
 * triple point and pressure runs linearly, which turns the lean into something
 * you can actually see — and its sign is the entire physics of the topic.
 */
function drawMeltingInset(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  model: SubstanceModel,
  gx1: number,
  gy1: number,
  W: number,
) {
  const iw = Math.min(132, W * 0.24);
  const ih = 92;
  // Bottom-right: the deep-vapour corner is the only large empty area, and it
  // keeps the panel clear of the critical point, which sits high and to the
  // right on both substances' diagrams.
  const ix = gx1 - iw - 6;
  const iy = gy1 - ih - 6;

  ctx.save();
  ctx.fillStyle = hexToRgba(tokens.bg, 0.92);
  ctx.fillRect(ix, iy, iw, ih);
  ctx.strokeStyle = tokens.panelBorder;
  ctx.lineWidth = 1;
  ctx.strokeRect(ix, iy, iw, ih);

  const tp = model.diagram.triplePoint;
  const win = 8; // ±8 K around the triple point
  const pTop = 1.2e8;
  const padX = 10;
  const padY = 20;
  const x0 = ix + padX;
  const x1 = ix + iw - padX;
  const y0 = iy + padY;
  const y1 = iy + ih - 12;

  const xi = (T: number) => x0 + ((T - (tp.tempK - win)) / (2 * win)) * (x1 - x0);
  const yi = (P: number) => y1 - (P / pTop) * (y1 - y0);

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textMute;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("melting line ·40× T", ix + 5, iy + 4);

  // triple-point reference vertical
  ctx.strokeStyle = tokens.grid;
  ctx.setLineDash([2, 3]);
  ctx.beginPath();
  ctx.moveTo(xi(tp.tempK), y0);
  ctx.lineTo(xi(tp.tempK), y1);
  ctx.stroke();
  ctx.setLineDash([]);

  // the leaning melting line
  ctx.strokeStyle = tokens.magenta;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const P = tp.pressurePa + (pTop - tp.pressurePa) * (i / 40);
    const T = tp.tempK + (P - tp.pressurePa) / model.fusionSlopePaPerK;
    const x = xi(T);
    const y = yi(P);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  const negative = model.fusionSlopePaPerK < 0;
  ctx.fillStyle = negative ? tokens.red : tokens.mint;
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.fillText(negative ? "dP/dT < 0" : "dP/dT > 0", (x0 + x1) / 2, y1 + 11);
  ctx.restore();
}

function superscript(n: number): string {
  const map: Record<string, string> = {
    "0": "⁰",
    "1": "¹",
    "2": "²",
    "3": "³",
    "4": "⁴",
    "5": "⁵",
    "6": "⁶",
    "7": "⁷",
    "8": "⁸",
    "9": "⁹",
    "-": "⁻",
  };
  return String(n)
    .split("")
    .map((c) => map[c] ?? c)
    .join("");
}

function niceStep(span: number): number {
  const raw = span / 5;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / pow;
  const mult = n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10;
  return mult * pow;
}
