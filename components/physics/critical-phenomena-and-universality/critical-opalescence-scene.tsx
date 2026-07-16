"use client";

import { useEffect, useRef, useState } from "react";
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
  ISING_3D,
  orderParameter,
} from "@/lib/physics/thermodynamics/critical";
import { createRng } from "@/lib/physics/thermodynamics/random";

/**
 * FIG.23a — a CO₂ cell approaching its critical point (304 K, 31 °C).
 *
 * Below T_c the cell holds liquid under vapour with a sharp meniscus between
 * them. Push T toward T_c and three things happen at once, all of them driven by
 * the diverging correlation length ξ ~ |t|^−ν:
 *
 * 1. The density gap closes as (−t)^β — the liquid thins, the vapour thickens,
 *    and the meniscus fades until there is nothing left to separate.
 * 2. The fluctuation blobs swell. When ξ reaches the wavelength of light the
 *    cell scatters every colour and turns milky white: **critical opalescence**.
 * 3. The shimmer slows to a crawl — critical slowing down. Big blobs are slow
 *    blobs, so the fluctuations that scatter the light also take seconds rather
 *    than microseconds to rearrange.
 *
 * The density field is a correlated noise field: white noise relaxed toward a
 * fresh draw at a rate that falls with ξ, then blurred to a blob size of ξ. That
 * is a cartoon of Ornstein–Zernike, not a solution of it — but the three
 * behaviours above emerge from it honestly rather than being animated by hand.
 */

const GW = 88; // fluctuation grid, cells across
const GH = 116; // cells down (the cell is portrait)
const TC_CO2 = 304.13;
/** Octaves of the fluctuation spectrum: blob sizes 2, 4, 8, 16, 32, 64 cells. */
const OCTAVES = 6;

export function CriticalOpalescenceScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gridRef = useRef<HTMLCanvasElement | null>(null);
  const fieldRef = useRef<Float32Array>(new Float32Array(GW * GH)); // white-noise source
  const workRef = useRef<Float32Array>(new Float32Array(GW * GH)); // per-octave buffer
  const outRef = useRef<Float32Array>(new Float32Array(GW * GH)); // synthesised field
  const scratchRef = useRef<Float32Array>(new Float32Array(GW * GH));
  const rngRef = useRef(createRng(20_240_623));
  const tokens = useSceneTokens();
  const [tr, setTr] = useState(0.97); // T/T_c
  const trRef = useRef(tr);
  trRef.current = tr;

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: SCENE_HEIGHT_TALL,
    minHeight: 330,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;

    if (!gridRef.current) {
      gridRef.current = document.createElement("canvas");
      gridRef.current.width = GW;
      gridRef.current.height = GH;
    }

    let raf = 0;
    const loop = () => {
      const t = trRef.current - 1; // reduced temperature
      const xi = correlationCells(t);
      stepField(
        fieldRef.current,
        workRef.current,
        outRef.current,
        scratchRef.current,
        rngRef.current,
        xi,
      );
      draw(ctx, tokens, gridRef.current!, outRef.current, trRef.current, xi, width, height);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [tokens, width, height]);

  const t = tr - 1;
  const xi = correlationCells(t);

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height, display: "block" }}
        className={SCENE_CANVAS_CLASS}
        aria-label={`A carbon dioxide cell at ${(tr * TC_CO2).toFixed(1)} kelvin. ${
          tr < 1
            ? "Liquid sits below vapour with a meniscus between them."
            : "The fluid is supercritical and the meniscus has vanished."
        }`}
      />
      <div className="mt-3 flex items-center gap-3 font-mono text-xs text-[var(--color-fg-2)]">
        <span className="w-60 shrink-0">
          T/T_c = {tr.toFixed(4)} · T = {(tr * TC_CO2).toFixed(1)} K · ξ ={" "}
          {xi < 25 ? `${xi.toFixed(1)} cells` : "∞"}
        </span>
        <input
          type="range"
          min={0.9}
          max={1.04}
          step={0.0005}
          value={tr}
          onChange={(e) => setTr(parseFloat(e.target.value))}
          className="flex-1"
          style={{ accentColor: "var(--color-cyan)" }}
          aria-label="Temperature as a fraction of the critical temperature"
        />
      </div>
    </div>
  );
}

/** Correlation length in grid cells, ξ ~ ξ₀|t|^−ν, clamped for plotting. */
function correlationCells(t: number): number {
  if (t === 0) return 26;
  const xi = 0.05 * Math.pow(Math.abs(t), -ISING_3D.nu);
  return Math.max(0.8, Math.min(26, xi));
}

/**
 * Advance the density-fluctuation field one frame.
 *
 * The key physical point is that critical fluctuations are **scale-free**: near
 * T_c the fluid is not mottled at one characteristic blob size, it is mottled at
 * *every* size up to ξ simultaneously. So the field is synthesised as a sum of
 * octaves — successive blurs of one relaxing white-noise source, each octave
 * carrying a blob size s = 2^j — weighted by the Ornstein–Zernike spectrum
 * S(k) = 1/(k² + ξ⁻²).
 *
 * The variance an octave contributes in 2D goes as S(k)·k², so its amplitude is
 *
 *     a(s) = kξ / √(1 + k²ξ²),   k = 1/s
 *
 * which is the whole behaviour in one line. For s ≪ ξ it is 1: small blobs are
 * always there. For s ≫ ξ it falls off as ξ/s: the correlation length is the
 * ceiling on how big a blob can get. Push ξ up and octave after octave joins in
 * with equal weight — structure at every scale at once, which is what makes the
 * cell scatter every wavelength and glow white.
 *
 * Each octave is renormalised to unit RMS before weighting, because blurring
 * destroys variance; without that the spectrum above would be multiplied by an
 * accidental one, and the fluctuations would appear to die exactly where they
 * take over. The relaxation rate falls with ξ, giving critical slowing down.
 */
function stepField(
  field: Float32Array,
  work: Float32Array,
  out: Float32Array,
  scratch: Float32Array,
  rng: () => number,
  xi: number,
): void {
  const relax = Math.max(0.015, 0.5 / (1 + xi * xi * 0.1));
  for (let i = 0; i < field.length; i++) {
    field[i] += relax * (rng() * 2 - 1 - field[i]);
  }

  work.set(field);
  out.fill(0);
  let radius = 1;
  for (let j = 0; j < OCTAVES; j++) {
    boxBlur(work, scratch, radius);
    normalize(work, 1);
    const s = 2 * radius; // blob size carried by this octave, in cells
    const k = 1 / s;
    const kx = k * xi;
    const amp = kx / Math.sqrt(1 + kx * kx); // Ornstein–Zernike weight
    for (let i = 0; i < out.length; i++) out[i] += work[i] * amp;
    radius *= 2;
  }
  normalize(out, 0.5);
}

/** Rescale a field to a target RMS about zero mean. */
function normalize(field: Float32Array, targetRms: number): void {
  let sum = 0;
  for (let i = 0; i < field.length; i++) sum += field[i];
  const mean = sum / field.length;
  let sq = 0;
  for (let i = 0; i < field.length; i++) {
    const d = field[i] - mean;
    sq += d * d;
  }
  const rms = Math.sqrt(sq / field.length);
  if (rms < 1e-6) return; // degenerate — leave it alone
  const k = targetRms / rms;
  for (let i = 0; i < field.length; i++) field[i] = (field[i] - mean) * k;
}

/**
 * Separable box blur over the GW×GH grid, in place via `scratch`.
 *
 * Uses a sliding running sum, so the cost is O(cells) regardless of radius —
 * which is what makes six octaves affordable every frame even at radius 32.
 * Edges clamp.
 */
function boxBlur(field: Float32Array, scratch: Float32Array, radius: number): void {
  const norm = 1 / (2 * radius + 1);

  // horizontal
  for (let y = 0; y < GH; y++) {
    const row = y * GW;
    let sum = 0;
    for (let k = -radius; k <= radius; k++) sum += field[row + clampIdx(k, GW)];
    for (let x = 0; x < GW; x++) {
      scratch[row + x] = sum * norm;
      sum -= field[row + clampIdx(x - radius, GW)];
      sum += field[row + clampIdx(x + radius + 1, GW)];
    }
  }

  // vertical
  for (let x = 0; x < GW; x++) {
    let sum = 0;
    for (let k = -radius; k <= radius; k++) sum += scratch[clampIdx(k, GH) * GW + x];
    for (let y = 0; y < GH; y++) {
      field[y * GW + x] = sum * norm;
      sum -= scratch[clampIdx(y - radius, GH) * GW + x];
      sum += scratch[clampIdx(y + radius + 1, GH) * GW + x];
    }
  }
}

function clampIdx(i: number, n: number): number {
  return i < 0 ? 0 : i >= n ? n - 1 : i;
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  grid: HTMLCanvasElement,
  field: Float32Array,
  tr: number,
  xi: number,
  W: number,
  H: number,
) {
  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);
  // drawSectionTitle inherits the context's alignment, which the previous
  // frame left in an arbitrary state — pin it before drawing.
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  drawSectionTitle(
    ctx,
    16,
    8,
    "CO₂ cell · T_c = 304 K (31 °C)",
    tokens.textMute,
  );

  const t = tr - 1;
  // The density gap closes as (−t)^β. Normalised so it is ~1 well below T_c.
  const gap = Math.min(1, orderParameter(t, ISING_3D.beta, 2.6));
  // Blobs the size of light's wavelength scatter it: the cell goes milky.
  const milky = Math.min(1, Math.pow(xi / 26, 1.4));

  // ── The cell ─────────────────────────────────────────────────────────────
  const cellW = Math.min(210, W * 0.42);
  const cellH = H - 74;
  const cx = 22;
  const cy = 34;

  const gctx = grid.getContext("2d");
  if (!gctx) return;
  const img = gctx.createImageData(GW, GH);
  const liquid = parseHex(tokens.cyan);
  const vapour = parseHex(tokens.amber);
  const white = { r: 255, g: 255, b: 255 };

  // Fluctuation amplitude grows with ξ (the compressibility is diverging), but
  // is bounded so the field stays a density and not a light show.
  const amp = Math.min(0.85, 0.18 + 0.9 * milky);

  for (let y = 0; y < GH; y++) {
    for (let x = 0; x < GW; x++) {
      const i = y * GW + x;
      // Base profile: dense liquid in the lower half, thin vapour above, with a
      // meniscus whose sharpness is the density gap itself.
      const depth = y / (GH - 1); // 0 top, 1 bottom
      const menisc = Math.tanh((depth - 0.5) * 26) * 0.5 + 0.5;
      const base = gap * menisc + (1 - gap) * 0.5;
      const dens = clamp01(base + field[i] * amp * 0.5);

      const r0 = lerp(vapour.r, liquid.r, dens);
      const g0 = lerp(vapour.g, liquid.g, dens);
      const b0 = lerp(vapour.b, liquid.b, dens);

      // Opalescence: the scattered light is white and unpolarised in colour —
      // it is the fluctuations themselves, lit up.
      const veil = milky * (0.35 + 0.65 * Math.abs(field[i]));
      const o = i * 4;
      img.data[o] = lerp(r0, white.r, veil);
      img.data[o + 1] = lerp(g0, white.g, veil);
      img.data[o + 2] = lerp(b0, white.b, veil);
      img.data[o + 3] = 255;
    }
  }
  gctx.putImageData(img, 0, 0);

  ctx.save();
  ctx.beginPath();
  ctx.rect(cx, cy, cellW, cellH);
  ctx.clip();
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(grid, cx, cy, cellW, cellH);
  ctx.restore();

  // meniscus line, fading with the gap
  if (gap > 0.02) {
    ctx.strokeStyle = hexToRgba(tokens.textBright, Math.min(0.75, gap * 0.9));
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy + cellH * 0.5);
    ctx.lineTo(cx + cellW, cy + cellH * 0.5);
    ctx.stroke();
  }

  ctx.strokeStyle = tokens.panelBorder;
  ctx.lineWidth = 1;
  ctx.strokeRect(cx, cy, cellW, cellH);

  ctx.font = FONT_HUD_SMALL;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = tokens.textMute;
  ctx.fillText(
    gap > 0.02 ? "meniscus" : "no meniscus — one fluid",
    cx + cellW / 2,
    cy + cellH + 6,
  );

  // ── The readout panel ────────────────────────────────────────────────────
  const px = cx + cellW + 26;
  const pw = W - px - 16;
  if (pw < 120) return;

  let y = cy + 4;
  ctx.textAlign = "left";
  ctx.font = FONT_HUD;

  const phase =
    tr >= 1 ? "SUPERCRITICAL" : gap > 0.02 ? "LIQUID + VAPOUR" : "AT T_c";
  ctx.fillStyle = tr >= 1 ? tokens.purple : gap > 0.02 ? tokens.cyan : tokens.red;
  ctx.fillText(phase, px, y);
  y += 24;

  const bars: Array<{ label: string; value: number; color: string; note: string }> = [
    {
      label: "density gap  (−t)^β",
      value: gap,
      color: tokens.cyan,
      note: gap > 0.02 ? "two phases" : "closed",
    },
    {
      label: "corr. length  |t|^−ν",
      value: Math.min(1, xi / 26),
      color: tokens.mint,
      note: xi > 20 ? "→ ∞" : `${xi.toFixed(1)}`,
    },
    {
      label: "opalescence  ~ ξ²",
      value: milky,
      color: tokens.textBright,
      note: milky > 0.6 ? "milky white" : milky > 0.2 ? "hazy" : "clear",
    },
  ];

  for (const b of bars) {
    ctx.font = FONT_HUD_SMALL;
    ctx.fillStyle = tokens.textMute;
    ctx.fillText(b.label, px, y);
    y += 14;
    ctx.fillStyle = hexToRgba(tokens.textFaint, 0.25);
    ctx.fillRect(px, y, pw, 7);
    ctx.fillStyle = b.color;
    ctx.fillRect(px, y, pw * b.value, 7);
    y += 11;
    ctx.fillStyle = tokens.textFaint;
    ctx.fillText(b.note, px, y);
    y += 22;
  }

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textFaint;
  wrapText(
    ctx,
    xi > 18
      ? "Blobs now reach the wavelength of light. Every colour scatters, and the shimmer has slowed to a crawl — critical slowing down."
      : "Fluctuations are small and fast. The fluid is transparent because nothing in it is the size of a wavelength.",
    px,
    y + 4,
    pw,
    13,
  );
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  lh: number,
): void {
  const words = text.split(" ");
  let line = "";
  let yy = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lh;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}

function parseHex(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace("#", "");
  const e = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return {
    r: parseInt(e.slice(0, 2), 16) || 0,
    g: parseInt(e.slice(2, 4), 16) || 0,
    b: parseInt(e.slice(4, 6), 16) || 0,
  };
}

function lerp(a: number, b: number, f: number): number {
  return a + (b - a) * f;
}

function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}
