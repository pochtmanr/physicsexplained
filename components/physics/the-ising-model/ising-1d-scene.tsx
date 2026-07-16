"use client";

import { useEffect, useRef, useState } from "react";
import {
  FONT_HUD,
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
import { createLattice1D } from "@/lib/physics/thermodynamics/lattice";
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
 * FIG.24a — the 1D Ising chain: Ising's own case, and his disappointment.
 *
 * A ring of 120 spins under Monte Carlo. Drag the temperature as low as you
 * like — 0.4, well below the 2D model's T_c of 2.269, where a square lattice
 * would be frozen solid into one domain — and the chain still will not hold a
 * magnetisation. Domains form, drift, and dissolve; m(t) wanders around zero and
 * never commits.
 *
 * The reason is a free-energy argument you can do on a napkin, and it is the
 * whole content of Ising's 1924 thesis. Breaking an ordered chain in two costs a
 * fixed energy 2J — one unhappy bond, no matter how long the chain. But the
 * break can go in any of N places, so it gains entropy k_B ln N. The free-energy
 * change is ΔF = 2J − k_B T ln N, which for any T > 0 goes **negative** once N is
 * large enough. Order is never worth it. The chain always breaks.
 *
 * Ising drew the obvious conclusion and guessed the same held in every
 * dimension. He was wrong, and FIG.24b is why: in 2D the boundary of a domain is
 * a *line* whose cost grows with the domain, and that changes the verdict.
 */

const N = 120;
const TRACE_LEN = 200;
const SWEEPS_PER_FRAME = 1;

export function Ising1dScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<IsingState | null>(null);
  const rngRef = useRef(createRng(19_240_101)); // Ising's thesis, 1924
  const traceRef = useRef<number[]>([]);
  const tokens = useSceneTokens();
  const [temperature, setTemperature] = useState(1.0);
  const tRef = useRef(temperature);
  tRef.current = temperature;

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.46,
    maxHeight: SCENE_HEIGHT_DEFAULT,
    minHeight: 280,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;

    if (!stateRef.current) {
      stateRef.current = createIsingState(
        createLattice1D(N),
        { j: 1, h: 0, temperature: tRef.current },
        rngRef.current,
        "random",
      );
    }

    let raf = 0;
    const loop = () => {
      const state = stateRef.current!;
      const params: IsingParams = { j: 1, h: 0, temperature: tRef.current };
      for (let s = 0; s < SWEEPS_PER_FRAME; s++) {
        isingSweep(state, params, rngRef.current);
      }
      traceRef.current.push(magnetizationPerSite(state));
      if (traceRef.current.length > TRACE_LEN) traceRef.current.shift();
      draw(ctx, tokens, state, tRef.current, traceRef.current, width, height);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [tokens, width, height]);

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height, display: "block" }}
        className={SCENE_CANVAS_CLASS}
        aria-label={`A chain of 120 Ising spins at temperature ${temperature.toFixed(2)}. The magnetisation wanders around zero: a one-dimensional chain never orders.`}
      />
      <div className="mt-3 flex items-center gap-3 font-mono text-xs text-[var(--color-fg-2)]">
        <span className="w-56 shrink-0">T = {temperature.toFixed(2)} J/k_B</span>
        <input
          type="range"
          min={0.3}
          max={4}
          step={0.01}
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="flex-1"
          style={{ accentColor: "var(--color-cyan)" }}
          aria-label="Temperature in units of J over Boltzmann's constant"
        />
      </div>
    </div>
  );
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  state: IsingState,
  temperature: number,
  trace: number[],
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
    "1D Ising chain · 120 spins · Ising, 1924",
    tokens.textMute,
  );

  const padX = 16;
  const chainY = 44;
  const cellW = (W - 2 * padX) / N;
  const cellH = 26;

  // ── The spin chain ───────────────────────────────────────────────────────
  for (let i = 0; i < N; i++) {
    ctx.fillStyle = state.spins[i] === 1 ? tokens.cyan : tokens.magenta;
    ctx.fillRect(padX + i * cellW, chainY, Math.max(1, cellW - 0.5), cellH);
  }
  ctx.strokeStyle = tokens.panelBorder;
  ctx.lineWidth = 1;
  ctx.strokeRect(padX, chainY, W - 2 * padX, cellH);

  // Domain walls — the unhappy bonds. Their count is the entire physics.
  let walls = 0;
  for (let i = 0; i < N; i++) {
    if (state.spins[i] !== state.spins[(i + 1) % N]) {
      walls++;
      const x = padX + (i + 1) * cellW;
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x, chainY - 5);
      ctx.lineTo(x, chainY + cellH + 5);
      ctx.stroke();
    }
  }

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.amber;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(
    `${walls} domain walls — each costs 2J, each can sit anywhere`,
    padX,
    chainY + cellH + 10,
  );

  // ── m(t) trace ───────────────────────────────────────────────────────────
  const trY = chainY + cellH + 32;
  const trH = H - trY - 34;
  if (trH < 40) return;

  const ym = (v: number) => trY + trH / 2 - (v * (trH - 8)) / 2;

  ctx.strokeStyle = tokens.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padX, trY);
  ctx.lineTo(padX, trY + trH);
  ctx.stroke();

  // zero line — where the chain always ends up
  ctx.strokeStyle = hexToRgba(tokens.textFaint, 0.7);
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(padX, ym(0));
  ctx.lineTo(W - padX, ym(0));
  ctx.stroke();
  ctx.setLineDash([]);

  // What a 2D lattice would do at this same temperature — the contrast that
  // makes Ising's result surprising rather than obvious.
  const twoD = onsagerMagnetization(Math.max(temperature, 1e-6));
  if (twoD > 0) {
    ctx.strokeStyle = hexToRgba(tokens.mint, 0.8);
    ctx.lineWidth = 1.4;
    ctx.setLineDash([6, 4]);
    for (const sgn of [1, -1]) {
      ctx.beginPath();
      ctx.moveTo(padX, ym(sgn * twoD));
      ctx.lineTo(W - padX, ym(sgn * twoD));
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.font = FONT_HUD_SMALL;
    ctx.fillStyle = hexToRgba(tokens.mint, 0.95);
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    ctx.fillText("where 2D would be pinned", W - padX - 2, ym(twoD) - 3);
  }

  ctx.strokeStyle = tokens.cyan;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  trace.forEach((v, i) => {
    const x = padX + (i / (TRACE_LEN - 1)) * (W - 2 * padX);
    if (i === 0) ctx.moveTo(x, ym(v));
    else ctx.lineTo(x, ym(v));
  });
  ctx.stroke();

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textFaint;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("m = +1", padX + 4, ym(1) + 6);
  ctx.fillText("0", padX + 4, ym(0) - 7);
  ctx.fillText("m = −1", padX + 4, ym(-1) - 6);

  // ── Verdict ──────────────────────────────────────────────────────────────
  ctx.font = FONT_HUD;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillStyle = tokens.cyan;
  const m = magnetizationPerSite(state);
  ctx.fillText(`m(t) = ${m >= 0 ? "+" : ""}${m.toFixed(3)}`, padX, H - 24);

  ctx.font = FONT_HUD_SMALL;
  ctx.textAlign = "right";
  ctx.fillStyle = temperature < TC_2D ? tokens.mint : tokens.textFaint;
  ctx.fillText(
    temperature < TC_2D
      ? "a 2D lattice would be frozen at this T — the chain is not"
      : "no order here, and none at any T > 0",
    W - padX,
    H - 22,
  );
}
