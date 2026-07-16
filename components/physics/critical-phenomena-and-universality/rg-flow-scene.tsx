"use client";

import { useEffect, useRef, useState } from "react";
import {
  FONT_HUD,
  FONT_HUD_SMALL,
  SCENE_CANVAS_CLASS,
  SCENE_HEIGHT_TALL,
  applyDpr,
  drawArrow,
  drawSectionTitle,
  hexToRgba,
  useSceneSize,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import {
  RG_IRRELEVANT_EIGENVALUE,
  RG_RELEVANT_EIGENVALUE,
  rgStep,
  rgTrajectory,
  type CouplingPoint,
} from "@/lib/physics/thermodynamics/critical";

/**
 * FIG.23c — Wilson's idea, as a cartoon you can watch run.
 *
 * The plane is the space of *theories*. Each point is a set of couplings; each
 * arrow is one coarse-graining step, in which you average the system over small
 * blocks and ask what theory describes what is left. Horizontal (t) is the
 * relevant direction — think reduced temperature. Vertical (u) is an irrelevant
 * one — think every microscopic detail that makes argon not a lattice magnet.
 *
 * Two things are visible here and they are the entire renormalisation group:
 *
 * - **Tuned** (t = 0): whatever u you start with — whatever your microscopic
 *   theory actually is — the flow carries you to the *same* fixed point. The
 *   details wash out under coarse-graining. That is universality, and it is why
 *   argon and a magnet share exponents.
 * - **Detuned** (t ≠ 0): even a hair off, the flow runs away to the ordered or
 *   disordered sink. That is why criticality needs a tuned T_c, and it is why
 *   the flow's one relevant eigenvalue λ₁ — not any microscopic quantity — is
 *   what sets the exponent ν = ln b / ln λ₁ the lab measures.
 */

const PAD = 42;
const T_SPAN = 1.15;
const U_SPAN = 2.6;

type Mode = "tuned" | "detuned";

/** Starting theories: same tuning, wildly different microscopic detail. */
const BARE_U = [-2.1, -1.2, -0.5, 0.4, 1.1, 1.9, 2.4];

export function RgFlowScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const [mode, setMode] = useState<Mode>("tuned");
  const [steps, setSteps] = useState(0);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const stepsRef = useRef(steps);
  stepsRef.current = steps;
  const accRef = useRef(0);

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: SCENE_HEIGHT_TALL,
    minHeight: 320,
  });

  // Advance the flow ~2.5 coarse-grainings a second, then hold at the end.
  useEffect(() => {
    let raf = 0;
    let last = 0;
    const loop = (ts: number) => {
      if (last === 0) last = ts;
      accRef.current += (ts - last) / 1000;
      last = ts;
      if (accRef.current > 0.4) {
        accRef.current = 0;
        setSteps((s) => (s >= 14 ? 14 : s + 1));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;
    draw(ctx, tokens, mode, steps, width, height);
  }, [tokens, mode, steps, width, height]);

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height, display: "block" }}
        className={SCENE_CANVAS_CLASS}
        aria-label={
          mode === "tuned"
            ? "Renormalisation-group flow in a two-dimensional space of couplings. Seven different microscopic theories, all tuned to criticality, flow to a single fixed point."
            : "Renormalisation-group flow with the temperature slightly detuned. Every trajectory is swept away from the fixed point to an ordered or disordered sink."
        }
      />
      <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs">
        <span className="text-[var(--color-fg-3)]">start</span>
        {(["tuned", "detuned"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setSteps(0);
            }}
            className={`border px-2 py-1 ${
              m === mode
                ? "border-[var(--color-cyan)] text-[var(--color-cyan)]"
                : "border-[var(--color-fg-4)] text-[var(--color-fg-3)]"
            }`}
          >
            {m === "tuned" ? "t = 0 (at T_c)" : "t = ±0.004 (detuned)"}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setSteps(0)}
          className="border border-[var(--color-fg-4)] px-2 py-1 text-[var(--color-fg-3)]"
        >
          replay
        </button>
        <span className="text-[var(--color-fg-3)]">
          coarse-grainings: {steps}
        </span>
      </div>
    </div>
  );
}

function startingPoints(mode: Mode): CouplingPoint[] {
  return BARE_U.map((u, i) => ({
    t: mode === "tuned" ? 0 : (i % 2 === 0 ? 1 : -1) * 0.004,
    u,
  }));
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  mode: Mode,
  steps: number,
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
    "the space of theories · one coarse-graining per arrow",
    tokens.textMute,
  );

  const gx0 = PAD + 14;
  const gx1 = W - PAD;
  const gy0 = PAD - 8;
  const gy1 = H - PAD;

  const xOf = (t: number) => (gx0 + gx1) / 2 + (t / T_SPAN) * ((gx1 - gx0) / 2);
  const yOf = (u: number) => (gy0 + gy1) / 2 - (u / U_SPAN) * ((gy1 - gy0) / 2);

  // ── Axes ─────────────────────────────────────────────────────────────────
  ctx.strokeStyle = tokens.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(gx0, yOf(0));
  ctx.lineTo(gx1, yOf(0));
  ctx.stroke();

  // The critical manifold: the tuned plane t = 0.
  ctx.strokeStyle = hexToRgba(tokens.mint, 0.55);
  ctx.lineWidth = 1.5;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(xOf(0), gy0);
  ctx.lineTo(xOf(0), gy1);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = hexToRgba(tokens.mint, 0.9);
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("critical manifold  t = 0", xOf(0), gy0 - 12);

  ctx.fillStyle = tokens.textMute;
  ctx.textAlign = "right";
  ctx.textBaseline = "top";
  ctx.fillText("t  (relevant — temperature) →", gx1, yOf(0) + 6);
  ctx.save();
  ctx.translate(gx0 - 16, (gy0 + gy1) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.fillText("u  (irrelevant — microscopic detail)", 0, 0);
  ctx.restore();

  // ── Sinks ────────────────────────────────────────────────────────────────
  const sink = (t: number, label: string, sub: string, color: string) => {
    const x = xOf(t);
    const y = yOf(0);
    ctx.fillStyle = hexToRgba(color, 0.18);
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = hexToRgba(color, 0.7);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = FONT_HUD_SMALL;
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(label, x, y + 22);
    ctx.fillStyle = tokens.textFaint;
    ctx.fillText(sub, x, y + 35);
  };
  sink(-1.02, "ORDERED", "T < T_c", tokens.blue);
  sink(1.02, "DISORDERED", "T > T_c", tokens.amber);

  // ── Background flow field ────────────────────────────────────────────────
  ctx.save();
  for (let i = 0; i <= 10; i++) {
    for (let j = 0; j <= 8; j++) {
      const t = -T_SPAN + (2 * T_SPAN * i) / 10;
      const u = -U_SPAN + (2 * U_SPAN * j) / 8;
      if (Math.abs(t) > 1.1) continue;
      const n = rgStep({ t, u });
      const x0 = xOf(t);
      const y0 = yOf(u);
      const dx = xOf(n.t) - x0;
      const dy = yOf(n.u) - y0;
      const len = Math.hypot(dx, dy);
      if (len < 2) continue;
      const s = Math.min(15, len) / len;
      drawArrow(
        ctx,
        x0,
        y0,
        x0 + dx * s,
        y0 + dy * s,
        hexToRgba(tokens.textFaint, 0.3),
        1,
        4,
      );
    }
  }
  ctx.restore();

  // ── Trajectories ─────────────────────────────────────────────────────────
  const starts = startingPoints(mode);
  starts.forEach((start, i) => {
    const traj = rgTrajectory(start, steps);
    const color = mode === "tuned" ? tokens.cyan : tokens.red;

    ctx.strokeStyle = hexToRgba(color, 0.75);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    traj.forEach((p, k) => {
      const x = xOf(p.t);
      const y = yOf(p.u);
      if (k === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // the bare theory it started from
    const s0 = traj[0];
    ctx.fillStyle = hexToRgba(tokens.textDim, 0.9);
    ctx.beginPath();
    ctx.arc(xOf(s0.t), yOf(s0.u), 3, 0, Math.PI * 2);
    ctx.fill();

    // where it is now
    const head = traj[traj.length - 1];
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(xOf(head.t), yOf(head.u), 4, 0, Math.PI * 2);
    ctx.fill();

    if (i === 0) {
      ctx.font = FONT_HUD_SMALL;
      ctx.fillStyle = tokens.textFaint;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText("bare theories", xOf(s0.t) - 8, yOf(s0.u));
    }
  });

  // ── The fixed point ──────────────────────────────────────────────────────
  const fx = xOf(0);
  const fy = yOf(0);
  const pulse = mode === "tuned" && steps > 6;
  ctx.fillStyle = hexToRgba(tokens.mint, pulse ? 0.3 : 0.15);
  ctx.beginPath();
  ctx.arc(fx, fy, pulse ? 13 : 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = tokens.mint;
  ctx.beginPath();
  ctx.arc(fx, fy, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.mint;
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText("fixed point", fx + 9, fy - 6);

  // ── Verdict panel ────────────────────────────────────────────────────────
  ctx.font = FONT_HUD;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  const msg =
    mode === "tuned"
      ? steps < 5
        ? "seven different microscopic theories, all tuned to T_c…"
        : "…all flowing to ONE fixed point. The details wash out."
      : steps < 5
        ? "detuned by 0.4% — watch what the relevant direction does…"
        : "…swept to the sinks. Criticality must be tuned to.";
  ctx.fillStyle = mode === "tuned" ? tokens.mint : tokens.red;
  ctx.fillText(msg, gx0, gy1 + 12);

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textFaint;
  ctx.textAlign = "right";
  ctx.fillText(
    `λ₁ = ${RG_RELEVANT_EIGENVALUE} (grows)   λ₂ = ${RG_IRRELEVANT_EIGENVALUE} (shrinks)`,
    gx1,
    gy1 + 14,
  );
}
