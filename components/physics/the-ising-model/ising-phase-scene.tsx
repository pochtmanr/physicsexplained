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
import { createLattice2D } from "@/lib/physics/thermodynamics/lattice";
import {
  TC_2D,
  createIsingState,
  isingSweep,
  magnetizationPerSite,
  onsagerMagnetization,
  type IsingParams,
  type IsingState,
} from "@/lib/physics/thermodynamics/ising";
import { createRng } from "@/lib/physics/thermodynamics/random";

/**
 * FIG.24c — the order parameter, measured.
 *
 * This scene is not a plot of a formula. It anneals a 32×32 lattice from T = 4
 * down to T = 0.8, stopping at forty temperatures to equilibrate and average
 * ⟨|m|⟩, and draws each measurement as it lands. Onsager's exact curve is
 * underneath as the target it has to hit.
 *
 * What the finished plot shows is the shape of a second-order phase transition.
 * Above T_c the magnetisation is *exactly* zero — not small, zero. Below it, the
 * curve does not ramp up; it comes off the axis vertically, because m ~
 * (T_c − T)^{1/8} and an eighth-root has infinite slope at the origin. Order
 * appears fully formed, at a temperature you can name.
 *
 * The measured points sit slightly *above* the exact curve near and above T_c,
 * and that discrepancy is honest physics rather than a bug: on a finite lattice
 * ⟨|m|⟩ can never reach zero, because the 1/√N residue of a random
 * configuration has nowhere to go. The infinitely sharp corner exists only in
 * the thermodynamic limit — a real transition is a statement about N → ∞.
 */

const L = 32;
const T_HI = 4.0;
const T_LO = 0.8;
const POINTS = 40;
const EQUIL_SWEEPS = 70;
const MEASURE_SWEEPS = 130;
const SWEEPS_PER_FRAME = 20;

const PAD_L = 54;
const PAD_R = 18;
const PAD_T = 30;
const PAD_B = 40;

interface Measured {
  temperature: number;
  m: number;
}

/** Temperatures, walked from hot to cold so each point anneals from the last. */
function schedule(): number[] {
  const out: number[] = [];
  for (let i = 0; i < POINTS; i++) {
    out.push(T_HI - ((T_HI - T_LO) * i) / (POINTS - 1));
  }
  return out;
}

export function IsingPhaseScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();

  const stateRef = useRef<IsingState | null>(null);
  const rngRef = useRef(createRng(19_440_224));
  const pointsRef = useRef<Measured[]>([]);
  const idxRef = useRef(0);
  const sweepRef = useRef(0);
  const accRef = useRef(0);
  const samplesRef = useRef(0);
  const [done, setDone] = useState(false);
  const [, forceTick] = useState(0);

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: SCENE_HEIGHT_TALL,
    minHeight: 320,
  });

  const restart = useCallback(() => {
    const temps = schedule();
    stateRef.current = createIsingState(
      createLattice2D(L, L),
      { j: 1, h: 0, temperature: temps[0] },
      rngRef.current,
      "random",
    );
    pointsRef.current = [];
    idxRef.current = 0;
    sweepRef.current = 0;
    accRef.current = 0;
    samplesRef.current = 0;
    setDone(false);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;

    const temps = schedule();
    if (!stateRef.current) restart();

    let raf = 0;
    const loop = () => {
      const state = stateRef.current!;
      if (idxRef.current < POINTS) {
        const T = temps[idxRef.current];
        const params: IsingParams = { j: 1, h: 0, temperature: T };
        for (let s = 0; s < SWEEPS_PER_FRAME; s++) {
          isingSweep(state, params, rngRef.current);
          sweepRef.current++;
          if (sweepRef.current > EQUIL_SWEEPS) {
            accRef.current += Math.abs(magnetizationPerSite(state));
            samplesRef.current++;
          }
          if (sweepRef.current >= EQUIL_SWEEPS + MEASURE_SWEEPS) {
            pointsRef.current.push({
              temperature: T,
              m: accRef.current / Math.max(1, samplesRef.current),
            });
            idxRef.current++;
            sweepRef.current = 0;
            accRef.current = 0;
            samplesRef.current = 0;
            if (idxRef.current >= POINTS) {
              setDone(true);
              forceTick((v) => v + 1);
            }
            break;
          }
        }
      }
      draw(
        ctx,
        tokens,
        pointsRef.current,
        idxRef.current < POINTS ? temps[idxRef.current] : null,
        width,
        height,
      );
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [tokens, width, height, restart]);

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height, display: "block" }}
        className={SCENE_CANVAS_CLASS}
        aria-label="Mean absolute magnetisation against temperature, measured from a 32 by 32 Ising simulation, plotted against Onsager's exact curve. The order parameter rises vertically off zero at the critical temperature 2.269."
      />
      <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs">
        <button
          type="button"
          onClick={restart}
          className="border border-[var(--color-fg-4)] px-2 py-1 text-[var(--color-fg-3)]"
        >
          re-run the anneal
        </button>
        <span className="text-[var(--color-fg-3)]">
          {done
            ? `${POINTS}/${POINTS} temperatures measured · 32×32 lattice`
            : `measuring… ${pointsRef.current.length}/${POINTS}`}
        </span>
      </div>
    </div>
  );
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  points: Measured[],
  current: number | null,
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
    "⟨|m|⟩ vs T · measured from a live 32×32 anneal",
    tokens.textMute,
  );

  const gx0 = PAD_L;
  const gx1 = W - PAD_R;
  const gy0 = PAD_T;
  const gy1 = H - PAD_B;

  const xOf = (T: number) => gx0 + ((T - 0.5) / (4.3 - 0.5)) * (gx1 - gx0);
  const yOf = (m: number) => gy1 - m * (gy1 - gy0);

  // ── Grid ─────────────────────────────────────────────────────────────────
  ctx.strokeStyle = tokens.grid;
  ctx.lineWidth = 1;
  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textFaint;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (let T = 1; T <= 4; T += 1) {
    const x = xOf(T);
    ctx.beginPath();
    ctx.moveTo(x, gy0);
    ctx.lineTo(x, gy1);
    ctx.stroke();
    ctx.fillText(T.toFixed(0), x, gy1 + 6);
  }
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let m = 0; m <= 1.0001; m += 0.25) {
    const y = yOf(m);
    ctx.beginPath();
    ctx.moveTo(gx0, y);
    ctx.lineTo(gx1, y);
    ctx.stroke();
    ctx.fillText(m.toFixed(2), gx0 - 6, y);
  }

  // ── Phase shading ────────────────────────────────────────────────────────
  ctx.fillStyle = hexToRgba(tokens.cyan, 0.07);
  ctx.fillRect(gx0, gy0, xOf(TC_2D) - gx0, gy1 - gy0);
  ctx.fillStyle = hexToRgba(tokens.amber, 0.07);
  ctx.fillRect(xOf(TC_2D), gy0, gx1 - xOf(TC_2D), gy1 - gy0);

  // ── T_c ──────────────────────────────────────────────────────────────────
  ctx.strokeStyle = hexToRgba(tokens.red, 0.85);
  ctx.lineWidth = 1.5;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(xOf(TC_2D), gy0);
  ctx.lineTo(xOf(TC_2D), gy1);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.red;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  // Kept clear of the legend, which occupies the top-left of the plot area.
  ctx.fillText("T_c = 2/ln(1+√2)", xOf(TC_2D) + 5, gy0 + 44);
  ctx.fillText("= 2.269  (Onsager, 1944)", xOf(TC_2D) + 5, gy0 + 56);

  // ── Onsager's exact curve ────────────────────────────────────────────────
  ctx.strokeStyle = tokens.mint;
  ctx.lineWidth = 2;
  ctx.beginPath();
  let started = false;
  for (let i = 0; i <= 400; i++) {
    const T = 0.5 + (4.3 - 0.5) * (i / 400);
    const m = onsagerMagnetization(T);
    const x = xOf(T);
    const y = yOf(m);
    if (!started) {
      ctx.moveTo(x, y);
      started = true;
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.stroke();

  // ── Axes ─────────────────────────────────────────────────────────────────
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(gx0, gy0);
  ctx.lineTo(gx0, gy1);
  ctx.lineTo(gx1, gy1);
  ctx.stroke();

  ctx.fillStyle = tokens.textMute;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("T  (J/k_B)  →", (gx0 + gx1) / 2, gy1 + 21);
  ctx.save();
  ctx.translate(14, (gy0 + gy1) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textBaseline = "middle";
  ctx.fillText("⟨|m|⟩", 0, 0);
  ctx.restore();

  // ── The measured points ──────────────────────────────────────────────────
  for (const p of points) {
    ctx.fillStyle = p.temperature < TC_2D ? tokens.cyan : tokens.amber;
    ctx.beginPath();
    ctx.arc(xOf(p.temperature), yOf(p.m), 3.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // the temperature being measured right now
  if (current !== null) {
    ctx.strokeStyle = hexToRgba(tokens.textBright, 0.5);
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(xOf(current), gy0);
    ctx.lineTo(xOf(current), gy1);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = FONT_HUD_SMALL;
    ctx.fillStyle = tokens.textDim;
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(`T = ${current.toFixed(2)}`, xOf(current), gy0 - 2);
  }

  // ── Legend / annotations ─────────────────────────────────────────────────
  ctx.font = FONT_HUD_SMALL;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const lx = gx0 + 12;
  let ly = gy0 + 18;
  ctx.fillStyle = tokens.mint;
  ctx.fillRect(lx, ly - 1, 14, 2);
  ctx.fillText("Onsager exact  m = [1 − sinh⁻⁴(2/T)]^{1/8}", lx + 20, ly);
  ly += 15;
  ctx.fillStyle = tokens.cyan;
  ctx.beginPath();
  ctx.arc(lx + 7, ly, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = tokens.textDim;
  ctx.fillText("measured, 32×32 Monte Carlo", lx + 20, ly);

  if (points.length > POINTS * 0.55) {
    ctx.font = FONT_HUD;
    ctx.fillStyle = tokens.cyan;
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText("(T_c − T)^{1/8}", xOf(1.55), yOf(0.62));
    ctx.strokeStyle = hexToRgba(tokens.cyan, 0.6);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(xOf(1.9), yOf(0.62));
    ctx.lineTo(xOf(2.15), yOf(0.76));
    ctx.stroke();

    ctx.font = FONT_HUD_SMALL;
    ctx.fillStyle = tokens.amber;
    ctx.textAlign = "right";
    ctx.fillText("exactly zero above T_c", gx1 - 6, yOf(0.09));
  }
}
