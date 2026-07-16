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
 * FIG.24b — the 2D Ising model under Glauber dynamics. The centrepiece.
 *
 * A 96×96 torus of spins, each one ±1, each caring only whether its four
 * neighbours agree. Drag the temperature across Onsager's T_c = 2.269 J/k_B and
 * watch three regimes that look nothing alike emerge from one rule:
 *
 * - **T > T_c** — salt-and-pepper. Correlations die within a site or two;
 *   ⟨|m|⟩ hovers near zero (a finite lattice leaves a 1/√N residue).
 * - **T ≈ T_c** — clusters of *every* size at once, from single spins to blobs
 *   spanning the lattice. This is the discrete version of the milky CO₂ cell in
 *   FIG.23a: the correlation length has diverged, and the picture is
 *   scale-invariant — zoom in and it looks the same.
 * - **T < T_c** — one domain swallows the lattice. Spontaneous symmetry
 *   breaking: up and down are equally good, and the system simply picks.
 *
 * The magnetisation trace runs live under the lattice, with Onsager's exact
 * ⟨|m|⟩ marked as the target. Nothing here is scripted — every pixel is the
 * Monte Carlo actually running.
 */

const L = 96;
const SWEEPS_PER_FRAME = 2;
const TRACE_LEN = 190;

export function Ising2dScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gridRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<IsingState | null>(null);
  const rngRef = useRef(createRng(19_440_101)); // Onsager, 1944
  const traceRef = useRef<number[]>([]);
  const tokens = useSceneTokens();
  const [temperature, setTemperature] = useState(2.0);
  const [running, setRunning] = useState(true);
  const tRef = useRef(temperature);
  tRef.current = temperature;
  const runRef = useRef(running);
  runRef.current = running;

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66,
    maxHeight: SCENE_HEIGHT_TALL,
    minHeight: 340,
  });

  const reset = (start: "random" | "up") => {
    const lattice = createLattice2D(L, L);
    stateRef.current = createIsingState(
      lattice,
      { j: 1, h: 0, temperature: tRef.current },
      rngRef.current,
      start,
    );
    traceRef.current = [];
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;

    if (!gridRef.current) {
      gridRef.current = document.createElement("canvas");
      gridRef.current.width = L;
      gridRef.current.height = L;
    }
    if (!stateRef.current) reset("random");

    let raf = 0;
    const loop = () => {
      const state = stateRef.current!;
      const params: IsingParams = { j: 1, h: 0, temperature: tRef.current };
      if (runRef.current) {
        for (let s = 0; s < SWEEPS_PER_FRAME; s++) {
          isingSweep(state, params, rngRef.current);
        }
        traceRef.current.push(magnetizationPerSite(state));
        if (traceRef.current.length > TRACE_LEN) traceRef.current.shift();
      }
      draw(ctx, tokens, gridRef.current!, state, tRef.current, traceRef.current, width, height);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [tokens, width, height]);

  const regime =
    temperature > TC_2D + 0.35
      ? "disordered — salt-and-pepper"
      : temperature < TC_2D - 0.35
        ? "ordered — one domain wins"
        : "critical — clusters of every size";

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height, display: "block" }}
        className={SCENE_CANVAS_CLASS}
        aria-label={`A 96 by 96 Ising lattice at temperature ${temperature.toFixed(2)} J per k_B, ${regime}.`}
      />
      <div className="mt-3 flex items-center gap-3 font-mono text-xs text-[var(--color-fg-2)]">
        <span className="w-56 shrink-0">
          T = {temperature.toFixed(3)} J/k_B{" "}
          {temperature < TC_2D ? "< T_c" : temperature > TC_2D ? "> T_c" : "= T_c"}
        </span>
        <input
          type="range"
          min={0.6}
          max={4.5}
          step={0.005}
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="flex-1"
          style={{ accentColor: "var(--color-cyan)" }}
          aria-label="Temperature in units of J over Boltzmann's constant"
        />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-xs">
        <button
          type="button"
          onClick={() => setTemperature(TC_2D)}
          className="border border-[var(--color-amber)] px-2 py-1 text-[var(--color-amber)]"
        >
          snap to T_c = 2.269
        </button>
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className={`border px-2 py-1 ${
            running
              ? "border-[var(--color-cyan)] text-[var(--color-cyan)]"
              : "border-[var(--color-fg-4)] text-[var(--color-fg-3)]"
          }`}
        >
          {running ? "pause" : "run"}
        </button>
        <button
          type="button"
          onClick={() => reset("random")}
          className="border border-[var(--color-fg-4)] px-2 py-1 text-[var(--color-fg-3)]"
        >
          quench from T = ∞
        </button>
        <button
          type="button"
          onClick={() => reset("up")}
          className="border border-[var(--color-fg-4)] px-2 py-1 text-[var(--color-fg-3)]"
        >
          start aligned
        </button>
      </div>
    </div>
  );
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  grid: HTMLCanvasElement,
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
  drawSectionTitle(ctx, 16, 8, "2D Ising · Glauber dynamics · 96×96 torus", tokens.textMute);

  // ── The lattice ──────────────────────────────────────────────────────────
  const side = Math.min(H - 60, W * 0.5);
  const lx = 16;
  const ly = 30;

  const gctx = grid.getContext("2d");
  if (!gctx) return;
  const img = gctx.createImageData(L, L);
  const up = parseHex(tokens.cyan);
  const down = parseHex(tokens.magenta);
  for (let i = 0; i < state.size; i++) {
    const o = i * 4;
    const c = state.spins[i] === 1 ? up : down;
    img.data[o] = c.r;
    img.data[o + 1] = c.g;
    img.data[o + 2] = c.b;
    img.data[o + 3] = 255;
  }
  gctx.putImageData(img, 0, 0);

  ctx.save();
  ctx.imageSmoothingEnabled = false; // spins are discrete — show them that way
  ctx.drawImage(grid, lx, ly, side, side);
  ctx.restore();
  ctx.strokeStyle = tokens.panelBorder;
  ctx.lineWidth = 1;
  ctx.strokeRect(lx, ly, side, side);

  // ── The readout column ───────────────────────────────────────────────────
  const px = lx + side + 22;
  const pw = W - px - 16;
  if (pw < 130) return;

  const m = magnetizationPerSite(state);
  const exact = onsagerMagnetization(temperature);

  let y = ly + 2;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  const regime =
    temperature > TC_2D + 0.35
      ? { label: "DISORDERED", color: tokens.amber, note: "salt-and-pepper" }
      : temperature < TC_2D - 0.35
        ? { label: "ORDERED", color: tokens.cyan, note: "one domain wins" }
        : { label: "CRITICAL", color: tokens.red, note: "clusters at every scale" };

  ctx.font = FONT_HUD;
  ctx.fillStyle = regime.color;
  ctx.fillText(regime.label, px, y);
  y += 15;
  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textFaint;
  ctx.fillText(regime.note, px, y);
  y += 22;

  // ── Temperature bar with T_c marked ──────────────────────────────────────
  const tMin = 0.6;
  const tMax = 4.5;
  const barY = y;
  const barH = 9;
  const tx = (t: number) => px + ((t - tMin) / (tMax - tMin)) * pw;
  ctx.fillStyle = hexToRgba(tokens.cyan, 0.3);
  ctx.fillRect(px, barY, tx(TC_2D) - px, barH);
  ctx.fillStyle = hexToRgba(tokens.amber, 0.3);
  ctx.fillRect(tx(TC_2D), barY, px + pw - tx(TC_2D), barH);
  ctx.strokeStyle = tokens.red;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(tx(TC_2D), barY - 3);
  ctx.lineTo(tx(TC_2D), barY + barH + 3);
  ctx.stroke();
  // current T
  ctx.fillStyle = tokens.textBright;
  ctx.beginPath();
  ctx.arc(tx(Math.max(tMin, Math.min(tMax, temperature))), barY + barH / 2, 4, 0, Math.PI * 2);
  ctx.fill();
  y += barH + 6;
  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.red;
  ctx.textAlign = "center";
  ctx.fillText("T_c", tx(TC_2D), y);
  ctx.textAlign = "left";
  y += 20;

  // ── Magnetisation readouts ───────────────────────────────────────────────
  ctx.fillStyle = tokens.textMute;
  ctx.fillText("m  (this instant)", px, y);
  y += 14;
  const mBarW = pw;
  ctx.fillStyle = hexToRgba(tokens.textFaint, 0.22);
  ctx.fillRect(px, y, mBarW, 8);
  const mid = px + mBarW / 2;
  ctx.fillStyle = m >= 0 ? tokens.cyan : tokens.magenta;
  ctx.fillRect(Math.min(mid, mid + (m * mBarW) / 2), y, Math.abs((m * mBarW) / 2), 8);
  ctx.strokeStyle = tokens.textFaint;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(mid, y - 2);
  ctx.lineTo(mid, y + 10);
  ctx.stroke();
  y += 14;
  ctx.fillStyle = tokens.textDim;
  ctx.fillText(`${m >= 0 ? "+" : ""}${m.toFixed(3)}`, px, y);
  y += 20;

  ctx.fillStyle = tokens.textMute;
  ctx.fillText("Onsager exact ⟨|m|⟩", px, y);
  y += 14;
  ctx.fillStyle = tokens.mint;
  ctx.font = FONT_HUD;
  ctx.fillText(exact === 0 ? "0  (exactly)" : exact.toFixed(3), px, y);
  y += 20;

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textFaint;
  wrapText(
    ctx,
    exact === 0
      ? "Above T_c the exact magnetisation is not small — it is zero. What the lattice still shows is a finite-size residue of order 1/√N."
      : "Below T_c the lattice picks up or down and stays there. Both choices are equally good: the symmetry is broken by the system, not the rule.",
    px,
    y,
    pw,
    13,
  );

  // ── The m(t) trace ───────────────────────────────────────────────────────
  const trY0 = ly + side - 62;
  const trH = 58;
  if (trace.length > 1 && pw > 130) {
    const trX = px;
    const trW = pw;
    ctx.fillStyle = hexToRgba(tokens.bg, 0.85);
    ctx.fillRect(trX, trY0, trW, trH);
    ctx.strokeStyle = hexToRgba(tokens.panelBorder, 0.7);
    ctx.lineWidth = 1;
    ctx.strokeRect(trX, trY0, trW, trH);

    const ym = (v: number) => trY0 + trH / 2 - (v * (trH - 10)) / 2;
    ctx.strokeStyle = hexToRgba(tokens.textFaint, 0.5);
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(trX, ym(0));
    ctx.lineTo(trX + trW, ym(0));
    ctx.stroke();
    ctx.setLineDash([]);

    // Onsager's ±⟨|m|⟩ targets
    if (exact > 0) {
      ctx.strokeStyle = hexToRgba(tokens.mint, 0.75);
      for (const sgn of [1, -1]) {
        ctx.beginPath();
        ctx.moveTo(trX, ym(sgn * exact));
        ctx.lineTo(trX + trW, ym(sgn * exact));
        ctx.stroke();
      }
    }

    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    trace.forEach((v, i) => {
      const x = trX + (i / (TRACE_LEN - 1)) * trW;
      if (i === 0) ctx.moveTo(x, ym(v));
      else ctx.lineTo(x, ym(v));
    });
    ctx.stroke();

    ctx.font = FONT_HUD_SMALL;
    ctx.fillStyle = tokens.textFaint;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("m(t)", trX + 4, trY0 + 3);
    if (exact > 0) {
      ctx.fillStyle = hexToRgba(tokens.mint, 0.9);
      ctx.textAlign = "right";
      ctx.fillText("±Onsager", trX + trW - 4, trY0 + 3);
    }
  }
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
