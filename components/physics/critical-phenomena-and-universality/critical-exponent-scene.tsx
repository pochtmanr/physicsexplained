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
  GUGGENHEIM_FLUIDS,
  ISING_3D,
  MEAN_FIELD,
  orderParameter,
  type CriticalFluid,
} from "@/lib/physics/thermodynamics/critical";
import { createRng, gaussian } from "@/lib/physics/thermodynamics/random";

/**
 * FIG.23b — Guggenheim's collapse, in log-log.
 *
 * Eight fluids that share nothing microscopic — neon, argon, krypton, xenon,
 * nitrogen, oxygen, carbon monoxide, methane — with critical temperatures from
 * 44 K to 290 K and critical densities differing sevenfold. Plot each one's
 * density gap against its distance from its own critical point, both in reduced
 * units, and every measurement lands on a single straight line.
 *
 * Straight, on log-log axes, means a power law: (ρ_liq − ρ_gas)/ρ_c ~ (−t)^β.
 * The slope is that exponent, and it is ≈ 0.326 — the 3D Ising value, not the
 * mean-field 1/2 that van der Waals theory predicts. Toggle the guide lines and
 * the gap between the two is unmissable: this is the plot that told everyone
 * mean-field theory was wrong, and that something universal was going on.
 *
 * The scatter is synthetic (a fixed seed, a few percent of Gaussian noise) —
 * stand-in "measurements" around the exact power law, so the collapse looks like
 * data rather than like arithmetic.
 */

const PAD_L = 58;
const PAD_R = 152; // wide enough for the eight-fluid legend and its notes
const PAD_T = 30;
const PAD_B = 42;

const LOG_T_MIN = -4; // t = 10⁻⁴
const LOG_T_MAX = -0.6; // t ≈ 0.25
const AMPLITUDE = 3.4;

interface Datum {
  logT: number;
  logGap: number;
  fluid: number;
}

/** Synthetic measurements: the exact power law plus reproducible scatter. */
function makeData(): Datum[] {
  const rng = createRng(19_450_101); // Guggenheim, 1945
  const out: Datum[] = [];
  GUGGENHEIM_FLUIDS.forEach((_, fi) => {
    for (let k = 0; k < 11; k++) {
      const logT = LOG_T_MIN + ((LOG_T_MAX - LOG_T_MIN) * k) / 10;
      const t = -Math.pow(10, logT);
      const exact = orderParameter(t, ISING_3D.beta, AMPLITUDE);
      const noisy = exact * (1 + gaussian(rng) * 0.035);
      out.push({ logT, logGap: Math.log10(noisy), fluid: fi });
    }
  });
  return out;
}

const FLUID_TOKEN_KEYS = [
  "cyan",
  "magenta",
  "amber",
  "mint",
  "red",
  "blue",
  "purple",
  "orange",
] as const;

export function CriticalExponentScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dataRef = useRef<Datum[] | null>(null);
  const tokens = useSceneTokens();
  const [showGuides, setShowGuides] = useState(true);
  const [highlight, setHighlight] = useState<number | null>(null);

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: SCENE_HEIGHT_TALL,
    minHeight: 320,
  });

  if (!dataRef.current) dataRef.current = makeData();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;
    draw(ctx, tokens, dataRef.current!, showGuides, highlight, width, height);
  }, [tokens, showGuides, highlight, width, height]);

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height, display: "block" }}
        className={SCENE_CANVAS_CLASS}
        aria-label="Log-log plot of the reduced density gap against reduced temperature for eight fluids. All eight collapse onto one straight line of slope 0.326."
      />
      <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs">
        <button
          type="button"
          onClick={() => setShowGuides((v) => !v)}
          className={`border px-2 py-1 ${
            showGuides
              ? "border-[var(--color-cyan)] text-[var(--color-cyan)]"
              : "border-[var(--color-fg-4)] text-[var(--color-fg-3)]"
          }`}
        >
          guide slopes
        </button>
        <button
          type="button"
          onClick={() => setHighlight(null)}
          className={`border px-2 py-1 ${
            highlight === null
              ? "border-[var(--color-cyan)] text-[var(--color-cyan)]"
              : "border-[var(--color-fg-4)] text-[var(--color-fg-3)]"
          }`}
        >
          all
        </button>
        {GUGGENHEIM_FLUIDS.map((f, i) => (
          <button
            key={f.name}
            type="button"
            onClick={() => setHighlight(i)}
            className={`border px-2 py-1 ${
              highlight === i
                ? "border-[var(--color-cyan)] text-[var(--color-cyan)]"
                : "border-[var(--color-fg-4)] text-[var(--color-fg-3)]"
            }`}
          >
            {f.name}
          </button>
        ))}
      </div>
    </div>
  );
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  data: Datum[],
  showGuides: boolean,
  highlight: number | null,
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
    "reduced density gap vs distance from T_c · eight fluids, one line",
    tokens.textMute,
  );

  const gx0 = PAD_L;
  const gx1 = W - PAD_R;
  const gy0 = PAD_T;
  const gy1 = H - PAD_B;

  const logGapAt = (logT: number, beta: number) =>
    Math.log10(orderParameter(-Math.pow(10, logT), beta, AMPLITUDE));

  const gMin = logGapAt(LOG_T_MIN, MEAN_FIELD.beta) - 0.15;
  const gMax = logGapAt(LOG_T_MAX, ISING_3D.beta) + 0.15;

  const xOf = (logT: number) =>
    gx0 + ((logT - LOG_T_MIN) / (LOG_T_MAX - LOG_T_MIN)) * (gx1 - gx0);
  const yOf = (logG: number) =>
    gy1 - ((logG - gMin) / (gMax - gMin)) * (gy1 - gy0);

  // ── Decade grid ──────────────────────────────────────────────────────────
  ctx.strokeStyle = tokens.grid;
  ctx.lineWidth = 1;
  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textFaint;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (let d = Math.ceil(LOG_T_MIN); d <= Math.floor(LOG_T_MAX); d++) {
    const x = xOf(d);
    ctx.beginPath();
    ctx.moveTo(x, gy0);
    ctx.lineTo(x, gy1);
    ctx.stroke();
    ctx.fillText(`10${sup(d)}`, x, gy1 + 6);
  }
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let d = Math.ceil(gMin); d <= Math.floor(gMax); d++) {
    const y = yOf(d);
    ctx.beginPath();
    ctx.moveTo(gx0, y);
    ctx.lineTo(gx1, y);
    ctx.stroke();
    ctx.fillText(`10${sup(d)}`, gx0 - 6, y);
  }

  ctx.strokeStyle = tokens.axes;
  ctx.beginPath();
  ctx.moveTo(gx0, gy0);
  ctx.lineTo(gx0, gy1);
  ctx.lineTo(gx1, gy1);
  ctx.stroke();

  ctx.fillStyle = tokens.textMute;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("|t| = (T_c − T)/T_c  →", (gx0 + gx1) / 2, gy1 + 22);
  ctx.save();
  ctx.translate(14, (gy0 + gy1) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textBaseline = "middle";
  ctx.fillText("(ρ_liq − ρ_gas)/ρ_c", 0, 0);
  ctx.restore();

  // ── Guide slopes ─────────────────────────────────────────────────────────
  if (showGuides) {
    const guide = (beta: number, color: string, label: string, dash: number[]) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(xOf(LOG_T_MIN), yOf(logGapAt(LOG_T_MIN, beta)));
      ctx.lineTo(xOf(LOG_T_MAX), yOf(logGapAt(LOG_T_MAX, beta)));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = FONT_HUD_SMALL;
      ctx.fillStyle = color;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(label, xOf(LOG_T_MIN) + 6, yOf(logGapAt(LOG_T_MIN, beta)) - 9);
      ctx.restore();
    };
    guide(MEAN_FIELD.beta, tokens.red, "slope 1/2 — mean field (wrong)", [6, 4]);
    guide(ISING_3D.beta, tokens.mint, "slope 0.326 — 3D Ising (right)", []);
  }

  // ── The data ─────────────────────────────────────────────────────────────
  for (const d of data) {
    const dim = highlight !== null && highlight !== d.fluid;
    const color = tokens[FLUID_TOKEN_KEYS[d.fluid % FLUID_TOKEN_KEYS.length]];
    ctx.fillStyle = hexToRgba(color, dim ? 0.14 : 0.95);
    ctx.beginPath();
    ctx.arc(xOf(d.logT), yOf(d.logGap), dim ? 2 : 3.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // ── Legend ───────────────────────────────────────────────────────────────
  const lx = gx1 + 14;
  let ly = gy0 + 4;
  ctx.font = FONT_HUD_SMALL;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = tokens.textMute;
  ctx.fillText("T_c (K)", lx + 13, ly);
  ly += 15;
  GUGGENHEIM_FLUIDS.forEach((f: CriticalFluid, i) => {
    const dim = highlight !== null && highlight !== i;
    const color = tokens[FLUID_TOKEN_KEYS[i % FLUID_TOKEN_KEYS.length]];
    ctx.fillStyle = hexToRgba(color, dim ? 0.25 : 1);
    ctx.beginPath();
    ctx.arc(lx + 4, ly, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = dim ? tokens.textFaint : tokens.textDim;
    ctx.fillText(`${f.name}  ${f.tcK.toFixed(0)}`, lx + 13, ly);
    ly += 15;
  });

  ly += 8;
  ctx.fillStyle = tokens.textFaint;
  ctx.font = FONT_HUD_SMALL;
  ctx.fillText("T_c: 44 → 290 K", lx, ly);
  ly += 13;
  ctx.fillText("ρ_c: 162 → 1110", lx, ly);
  ly += 13;
  ctx.fillStyle = tokens.mint;
  ctx.fillText("one exponent", lx, ly);

  // ── The measured slope ───────────────────────────────────────────────────
  ctx.font = FONT_HUD;
  ctx.fillStyle = tokens.mint;
  ctx.textAlign = "right";
  ctx.textBaseline = "bottom";
  ctx.fillText("β = 0.326", gx1 - 8, gy1 - 8);
}

function sup(n: number): string {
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
