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

export function CriticalOpalescenceScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gridRef = useRef<HTMLCanvasElement | null>(null);
  const fieldRef = useRef<Float32Array>(new Float32Array(GW * GH));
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
      stepField(fieldRef.current, scratchRef.current, rngRef.current, xi);
      draw(ctx, tokens, gridRef.current!, fieldRef.current, trRef.current, xi, width, height);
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
 * Relax toward a fresh white-noise draw at rate `relax`, then blur to a blob
 * size of ξ. The relaxation rate falls as ξ grows, which reproduces critical
 * slowing down: near T_c the pattern crawls.
 */
function stepField(
  field: Float32Array,
  scratch: Float32Array,
  rng: () => number,
  xi: number,
): void {
  const relax = Math.max(0.012, 0.5 / (1 + xi * xi * 0.12));
  for (let i = 0; i < field.length; i++) {
    field[i] += relax * (rng() * 2 - 1 - field[i]);
  }
  const radius = Math.max(1, Math.round(xi));
  boxBlur(field, scratch, radius);
}

/** Separable box blur over the GW×GH grid, in place via `scratch`. */
function boxBlur(field: Float32Array, scratch: Float32Array, radius: number): void {
  const norm = 1 / (2 * radius + 1);
  // horizontal
  for (let y = 0; y < GH; y++) {
    const row = y * GW;
    for (let x = 0; x < GW; x++) {
      let sum = 0;
      for (let k = -radius; k <= radius; k++) {
        sum += field[row + clampIdx(x + k, GW)];
      }
      scratch[row + x] = sum * norm;
    }
  }
  // vertical
  for (let x = 0; x < GW; x++) {
    for (let y = 0; y < GH; y++) {
      let sum = 0;
      for (let k = -radius; k <= radius; k++) {
        sum += scratch[clampIdx(y + k, GH) * GW + x];
      }
      field[y * GW + x] = sum * norm;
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
