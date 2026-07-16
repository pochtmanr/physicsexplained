"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  FONT_HUD_SMALL,
  SCENE_CANVAS_CLASS,
  SCENE_HEIGHT_DEFAULT,
  applyDpr,
  drawArrow,
  drawHudReadout,
  drawSectionTitle,
  hexToRgba,
  useSceneSize,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import {
  staircaseTemperature,
  stepsToReach,
  type StaircaseStep,
} from "@/lib/physics/thermodynamics/third-law";
import {
  SPIN_HALF_MAX_ENTROPY,
  effectiveField,
  paramagnetEntropy,
} from "@/lib/physics/thermodynamics/cooling";

/**
 * FIG.27b — the unattainability staircase.
 *
 * Two S(T) curves: the salt in a weak field (upper, cyan) and in a strong
 * field (lower, magenta). One cooling cycle is a two-move hop between them:
 *
 *   ↓ isothermal magnetisation — straight down, at fixed T, entropy to the bath
 *   ← adiabatic demagnetisation — straight left, at fixed S, temperature falls
 *
 * Repeat. The staircase marches toward T = 0 and never arrives, and the scene
 * shows *why*: both curves are pinned to the same point at T = 0 — which is
 * precisely what Nernst's theorem asserts — so the vertical gap the cycle
 * exploits closes as fast as the staircase descends. Each step is a real,
 * finite operation that really does cool; there are just always more of them.
 *
 * If the curves met anywhere other than at a common S(0), one step would land
 * on zero. The third law is exactly the statement that they do not.
 *
 * Static scene — redraws only when the step count or field ratio changes.
 */

const PAD = 16;
const T_START = 1.0;
const B_LOW = 0.05;
const B_HIGH = 2.0;

export function UnattainabilityScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();

  const [visibleSteps, setVisibleSteps] = useState(4);
  const [ratio, setRatio] = useState(0.5);

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: SCENE_HEIGHT_DEFAULT,
    minHeight: 320,
  });

  // The staircase is built from the paramagnet's own S(B/T), so the curves the
  // scene draws and the steps it walks are the same physics.
  const steps = useMemo(
    () => buildSteps(T_START, 12, ratio),
    [ratio],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;
    draw(ctx, tokens, width, height, steps, visibleSteps, ratio);
  }, [tokens, width, height, steps, visibleSteps, ratio]);

  const reached = staircaseTemperature(T_START, visibleSteps, ratio);

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height }}
        className={SCENE_CANVAS_CLASS}
        aria-label={`The unattainability staircase. Starting at 1 kelvin, each cycle magnetises isothermally then demagnetises adiabatically, retaining ${(ratio * 100).toFixed(0)}% of the temperature per step. After ${visibleSteps} steps the temperature is ${formatK(reached)} — still above zero. Because both entropy curves meet at the same point at T = 0, no finite number of steps ever reaches absolute zero.`}
      />

      <div className="mt-3 flex flex-col gap-2 font-mono text-xs text-[var(--color-fg-2)]">
        <label className="flex items-center gap-3">
          <span className="w-44 shrink-0">steps: {visibleSteps}</span>
          <input
            type="range"
            min={1}
            max={12}
            step={1}
            value={visibleSteps}
            onChange={(e) => setVisibleSteps(parseInt(e.target.value, 10))}
            className="flex-1"
            style={{ accentColor: "var(--color-amber)" }}
          />
        </label>
        <label className="flex items-center gap-3">
          <span className="w-44 shrink-0">
            T retained per step: {(ratio * 100).toFixed(0)}%
          </span>
          <input
            type="range"
            min={0.1}
            max={0.9}
            step={0.05}
            value={ratio}
            onChange={(e) => setRatio(parseFloat(e.target.value))}
            className="flex-1"
            style={{ accentColor: "var(--color-magenta)" }}
          />
        </label>
      </div>

      <div className="mt-3 border border-[var(--color-fg-4)] p-3 font-mono text-xs leading-relaxed text-[var(--color-fg-2)]">
        After {visibleSteps} step{visibleSteps === 1 ? "" : "s"}: T ={" "}
        <span className="text-[var(--color-cyan)]">{formatK(reached)}</span>. To
        reach 1 µK would take{" "}
        <span className="text-[var(--color-amber)]">
          {stepsToReach(T_START, 1e-6, ratio)}
        </span>{" "}
        steps; to reach 1 pK,{" "}
        <span className="text-[var(--color-amber)]">
          {stepsToReach(T_START, 1e-12, ratio)}
        </span>
        . To reach exactly zero:{" "}
        <span className="text-[var(--color-red)]">infinitely many</span>. Every
        step is finite and really does cool — there are simply always more.
      </div>
    </div>
  );
}

/**
 * Build the staircase from the paramagnet's own entropy function, so the drawn
 * curves and the walked steps cannot disagree.
 *
 * The temperature sequence is the library's T_n = T_0·rⁿ; the entropies are
 * S(B_eff/T) read off the two field curves the scene actually plots.
 */
function buildSteps(
  tStart: number,
  count: number,
  ratio: number,
): StaircaseStep[] {
  const out: StaircaseStep[] = [];
  for (let i = 1; i <= count; i++) {
    const t = staircaseTemperature(tStart, i - 1, ratio);
    out.push({
      index: i,
      tStart: t,
      tEnd: staircaseTemperature(tStart, i, ratio),
      sStart: sLow(t),
      sAfterIsotherm: sHigh(t),
    });
  }
  return out;
}

/** Entropy on the weak-field curve — the one the salt sits on between cycles. */
function sLow(tK: number): number {
  return paramagnetEntropy(effectiveField(B_LOW), Math.max(tK, 1e-9));
}

/** Entropy on the strong-field curve — where isothermal magnetisation lands. */
function sHigh(tK: number): number {
  return paramagnetEntropy(effectiveField(B_HIGH), Math.max(tK, 1e-9));
}

function formatK(tK: number): string {
  if (tK >= 1) return `${tK.toPrecision(3)} K`;
  if (tK >= 1e-3) return `${(tK * 1e3).toPrecision(3)} mK`;
  if (tK >= 1e-6) return `${(tK * 1e6).toPrecision(3)} µK`;
  if (tK >= 1e-9) return `${(tK * 1e9).toPrecision(3)} nK`;
  return `${(tK * 1e12).toPrecision(3)} pK`;
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  W: number,
  H: number,
  steps: StaircaseStep[],
  visibleSteps: number,
  ratio: number,
): void {
  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);

  const x0 = PAD + 44;
  const x1 = W - PAD - 12;
  const y0 = PAD + 22;
  const y1 = H - PAD - 44;
  if (x1 - x0 < 60 || y1 - y0 < 60) return;

  // Headroom to the right of the first step, so its legs and labels have room
  // to be annotated without running into the frame.
  const tMax = T_START * 1.4;
  const sMax = SPIN_HALF_MAX_ENTROPY * 1.1;

  const sx = (tK: number) => x0 + (tK / tMax) * (x1 - x0);
  const sy = (s: number) => y1 - (s / sMax) * (y1 - y0);

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  drawSectionTitle(ctx, x0, PAD, "THE STAIRCASE THAT NEVER LANDS", tokens.textMute);

  // Axes
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0, y1);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textMute;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("T →", (x0 + x1) / 2, y1 + 7);
  // "S" sits at the top of the axis, horizontally — the rotated T = 0 caption
  // owns the vertical gutter and the two would otherwise collide.
  ctx.textAlign = "right";
  ctx.fillText("S", x0 - 8, y0 + 2);

  // The T = 0 wall — and the fact that both curves hit it at the same S.
  ctx.strokeStyle = hexToRgba(tokens.red, 0.85);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0, y1);
  ctx.stroke();
  ctx.save();
  ctx.fillStyle = tokens.red;
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.translate(x0 - 24, (y0 + y1) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText("T = 0 — unreachable", 0, 0);
  ctx.restore();

  // ── The two S(T) curves ─────────────────────────────────────────────────
  const curve = (fn: (t: number) => number, color: string, label: string) => {
    ctx.beginPath();
    const N = 240;
    for (let i = 0; i <= N; i++) {
      // Sample denser near T = 0, where the interesting convergence happens.
      const f = i / N;
      const tK = tMax * f * f;
      const px = sx(tK);
      const py = sy(fn(tK));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.font = FONT_HUD_SMALL;
    ctx.fillStyle = color;
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    ctx.fillText(label, x1 - 4, sy(fn(tMax * 0.96)) - 5);
  };

  curve(sLow, tokens.cyan, `B = ${B_LOW} T (weak)`);
  curve(sHigh, tokens.magenta, `B = ${B_HIGH} T (strong)`);

  // The point both curves share at T = 0 — the third law, as a picture.
  const sZero = sLow(1e-9);
  ctx.fillStyle = tokens.red;
  ctx.beginPath();
  ctx.arc(x0, sy(sZero), 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.red;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("both curves meet here", x0 + 8, sy(sZero) + 6);

  // ── The staircase ───────────────────────────────────────────────────────
  const shown = steps.slice(0, visibleSteps);
  for (const step of shown) {
    const xStart = sx(step.tStart);
    const yUpper = sy(step.sStart);
    const yLower = sy(step.sAfterIsotherm);
    const xEnd = sx(step.tEnd);

    // Isothermal magnetisation: straight down at fixed T.
    drawArrow(
      ctx,
      xStart,
      yUpper,
      xStart,
      yLower,
      hexToRgba(tokens.amber, 0.9),
      1.8,
      6,
    );
    // Adiabatic demagnetisation: straight left at fixed S.
    drawArrow(
      ctx,
      xStart,
      yLower,
      xEnd,
      yLower,
      hexToRgba(tokens.amber, 0.9),
      1.8,
      6,
    );

    // Number the first few steps; later ones are too cramped to label.
    if (step.index <= 4) {
      ctx.font = FONT_HUD_SMALL;
      ctx.fillStyle = tokens.textFaint;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(`${step.index}`, xStart + 4, (yUpper + yLower) / 2);
    }
  }

  // Leg legend, drawn once against the first step. Both labels hang to the
  // LEFT of their legs — the first step sits near the right edge, and a
  // left-aligned label there would run off the frame.
  if (shown.length > 0) {
    const s0 = shown[0];
    ctx.font = FONT_HUD_SMALL;
    ctx.fillStyle = tokens.amber;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(
      "↓ isothermal: S out to the bath",
      sx(s0.tStart) - 10,
      (sy(s0.sStart) + sy(s0.sAfterIsotherm)) / 2,
    );
    ctx.textBaseline = "bottom";
    ctx.textAlign = "center";
    ctx.fillText(
      "← adiabatic: S fixed, T falls",
      (sx(s0.tStart) + sx(s0.tEnd)) / 2,
      sy(s0.sAfterIsotherm) - 8,
    );
  }

  // Final temperature marker.
  const last = shown.at(-1);
  if (last) {
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(sx(last.tEnd), sy(last.sAfterIsotherm), 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // ── HUD ─────────────────────────────────────────────────────────────────
  const reached = staircaseTemperature(T_START, visibleSteps, ratio);
  let hy = y1 + 20;
  ctx.textAlign = "left";
  hy = drawHudReadout(
    ctx,
    x0,
    hy,
    `after ${visibleSteps} step${visibleSteps === 1 ? "" : "s"}:  T = `,
    formatK(reached),
    tokens.textDim,
    tokens.cyan,
    16,
  );
  drawHudReadout(
    ctx,
    x0,
    hy,
    "steps to T = 0:  ",
    "∞",
    tokens.textDim,
    tokens.red,
    16,
  );

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}
