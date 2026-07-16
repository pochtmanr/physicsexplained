"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  FONT_HUD_SMALL,
  SCENE_CANVAS_CLASS,
  SCENE_HEIGHT_DEFAULT,
  applyDpr,
  drawSectionTitle,
  hexToRgba,
  useSceneSize,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import {
  ENTROPY_CURVES,
  ICE_RESIDUAL_MOLAR,
  entropyAt,
  sampleEntropyCurve,
  type EntropyCurveSpec,
} from "@/lib/physics/thermodynamics/third-law";

/**
 * FIG.27a — S(T) on the approach to absolute zero, for three cases.
 *
 * All three curves carry the same Debye T³ tail and differ only in where they
 * land at T = 0:
 *
 *   crystal (cyan)   → 0            — Planck: Ω = 1, so S = k ln 1 = 0
 *   ice (magenta)    → R ln(3/2)    — Pauling 1935: proton disorder survives
 *   glass (amber)    → frozen S_c   — not equilibrium; it stopped relaxing at T_g
 *
 * A draggable cursor reads S off each curve at the chosen T, and the readout
 * makes the point the essay makes in words: as T → 0 the curves flatten, so
 * *differences* in entropy vanish (Nernst) even where the absolute values do
 * not (ice, glass).
 *
 * Static scene — redraws only on cursor move or curve toggle.
 */

const PAD = 16;
const T_MAX = 30;

const CURVE_COLOR: Record<string, (t: SceneTokens) => string> = {
  crystal: (t) => t.cyan,
  ice: (t) => t.magenta,
  glass: (t) => t.amber,
};

export function ThirdLawEntropyScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const [cursorT, setCursorT] = useState(12);
  const [dragging, setDragging] = useState(false);

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: SCENE_HEIGHT_DEFAULT,
    minHeight: 320,
  });

  const curves = useMemo(
    () =>
      ENTROPY_CURVES.map((spec) => ({
        spec,
        pts: sampleEntropyCurve(spec, 0, T_MAX, 200),
      })),
    [],
  );

  const sMax = useMemo(
    () =>
      Math.max(...curves.flatMap((c) => c.pts.map((p) => p.s))) * 1.12,
    [curves],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;
    draw(ctx, tokens, width, height, curves, sMax, cursorT);
  }, [tokens, width, height, curves, sMax, cursorT]);

  const geom = plotGeom(width, height);

  const updateFromX = (clientX: number, el: HTMLCanvasElement) => {
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const f = (x - geom.x0) / (geom.x1 - geom.x0);
    setCursorT(Math.max(0, Math.min(T_MAX, f * T_MAX)));
  };

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height, cursor: "ew-resize" }}
        className={SCENE_CANVAS_CLASS}
        onPointerDown={(e) => {
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromX(e.clientX, e.currentTarget);
        }}
        onPointerMove={(e) => {
          if (dragging) updateFromX(e.clientX, e.currentTarget);
        }}
        onPointerUp={(e) => {
          setDragging(false);
          e.currentTarget.releasePointerCapture(e.pointerId);
        }}
        aria-label={`Entropy versus temperature for three substances approaching absolute zero. At ${cursorT.toFixed(1)} kelvin, a perfect crystal has molar entropy ${entropyAt(cursorT, ENTROPY_CURVES[0]).toFixed(2)}, ice ${entropyAt(cursorT, ENTROPY_CURVES[1]).toFixed(2)}, and a glass ${entropyAt(cursorT, ENTROPY_CURVES[2]).toFixed(2)} joules per mole per kelvin. As temperature approaches zero the crystal's entropy vanishes, while ice retains Pauling's residual R ln(3/2) = 3.37 and the glass retains its frozen configurational entropy.`}
      />

      <label className="mt-3 flex items-center gap-3 font-mono text-xs text-[var(--color-fg-2)]">
        <span className="w-32 shrink-0">T = {cursorT.toFixed(1)} K</span>
        <input
          type="range"
          min={0}
          max={T_MAX}
          step={0.1}
          value={cursorT}
          onChange={(e) => setCursorT(parseFloat(e.target.value))}
          className="flex-1"
          style={{ accentColor: "var(--color-cyan)" }}
        />
      </label>

      <div className="mt-3 grid gap-2 font-mono text-xs sm:grid-cols-3">
        {ENTROPY_CURVES.map((spec) => (
          <div key={spec.kind} className="border border-[var(--color-fg-4)] p-2">
            <div className="flex items-baseline justify-between gap-2">
              <span style={{ color: `var(--color-${cssColorFor(spec)})` }}>
                {spec.label}
              </span>
              <span className="text-[var(--color-fg-1)]">
                {entropyAt(cursorT, spec).toFixed(2)}
              </span>
            </div>
            <div className="mt-1 text-[var(--color-fg-3)]">
              S(0) = {spec.residualEntropy.toFixed(2)} J/(mol·K)
            </div>
          </div>
        ))}
      </div>

      <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--color-fg-3)]">
        Ice&apos;s residual is R ln(3/2) = {ICE_RESIDUAL_MOLAR.toFixed(2)} J/(mol·K) —
        Pauling counted it in 1935; Giauque and Stout measured 3.4 ± 0.2 in 1936.
      </p>
    </div>
  );
}

function cssColorFor(spec: EntropyCurveSpec): string {
  if (spec.kind === "crystal") return "cyan";
  if (spec.kind === "ice") return "magenta";
  return "amber";
}

interface Geom {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

function plotGeom(W: number, H: number): Geom {
  return {
    x0: PAD + 44,
    x1: W - PAD - 96,
    y0: PAD + 22,
    y1: H - PAD - 24,
  };
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  W: number,
  H: number,
  curves: { spec: EntropyCurveSpec; pts: { tK: number; s: number }[] }[],
  sMax: number,
  cursorT: number,
): void {
  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);

  const { x0, x1, y0, y1 } = plotGeom(W, H);
  if (x1 - x0 < 60 || y1 - y0 < 60) return;

  const sx = (tK: number) => x0 + (tK / T_MAX) * (x1 - x0);
  const sy = (s: number) => y1 - (s / sMax) * (y1 - y0);

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  drawSectionTitle(ctx, x0, PAD, "ENTROPY AS T → 0", tokens.textMute);

  // Grid
  ctx.strokeStyle = tokens.grid;
  ctx.lineWidth = 1;
  for (let i = 1; i <= 4; i++) {
    const gy = y0 + ((y1 - y0) * i) / 5;
    ctx.beginPath();
    ctx.moveTo(x0, gy);
    ctx.lineTo(x1, gy);
    ctx.stroke();
  }

  // Axes
  ctx.strokeStyle = tokens.axes;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0, y1);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textMute;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("T (K) →", (x0 + x1) / 2, y1 + 7);
  // Two rotated captions share this gutter (S here, T = 0 against the axis);
  // keep them far enough apart not to interleave.
  ctx.save();
  ctx.translate(x0 - 36, (y0 + y1) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText("S  J/(mol·K)", 0, 0);
  ctx.restore();

  // T = 0 axis emphasis — the wall everything is pressed against.
  ctx.strokeStyle = hexToRgba(tokens.red, 0.8);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0, y1);
  ctx.stroke();
  ctx.save();
  ctx.fillStyle = tokens.red;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.translate(x0 - 14, (y0 + y1) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText("T = 0", 0, 0);
  ctx.restore();

  // ── The three curves ────────────────────────────────────────────────────
  for (const { spec, pts } of curves) {
    const color = CURVE_COLOR[spec.kind](tokens);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    pts.forEach((p, i) => {
      const px = sx(p.tK);
      const py = sy(p.s);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    // The landing point at T = 0 — the whole story of the topic.
    const s0 = entropyAt(0, spec);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x0, sy(s0), 4, 0, Math.PI * 2);
    ctx.fill();

    // Residual bracket + label, to the right.
    if (spec.residualEntropy > 0) {
      ctx.strokeStyle = hexToRgba(color, 0.45);
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0, sy(s0));
      ctx.lineTo(x1, sy(s0));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.font = FONT_HUD_SMALL;
    ctx.fillStyle = color;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(spec.label, x1 + 8, sy(s0));
    ctx.fillStyle = tokens.textFaint;
    ctx.fillText(`S(0) = ${s0.toFixed(2)}`, x1 + 8, sy(s0) + 12);
  }

  // ── Cursor ──────────────────────────────────────────────────────────────
  const cx = sx(cursorT);
  ctx.strokeStyle = hexToRgba(tokens.textDim, 0.9);
  ctx.setLineDash([2, 3]);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx, y0);
  ctx.lineTo(cx, y1);
  ctx.stroke();
  ctx.setLineDash([]);

  for (const { spec } of curves) {
    const s = entropyAt(cursorT, spec);
    const color = CURVE_COLOR[spec.kind](tokens);
    ctx.fillStyle = tokens.bg;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, sy(s), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textDim;
  ctx.textAlign = cursorT > T_MAX * 0.8 ? "right" : "left";
  ctx.textBaseline = "top";
  ctx.fillText(
    `T = ${cursorT.toFixed(1)} K`,
    cx + (cursorT > T_MAX * 0.8 ? -6 : 6),
    y0 + 2,
  );

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}
