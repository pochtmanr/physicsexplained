"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  FONT_HUD_SMALL,
  SCENE_CANVAS_CLASS,
  SCENE_HEIGHT_TALL,
  applyDpr,
  drawArrow,
  drawHudReadout,
  drawSectionTitle,
  hexToRgba,
  useSceneSize,
  useSceneTick,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import {
  RESIDUAL_FIELD_DEFAULT,
  SPIN_HALF_MAX_ENTROPY,
  demagnetisationCycle,
  effectiveField,
  paramagnetEntropy,
} from "@/lib/physics/thermodynamics/cooling";

/**
 * FIG.26b — adiabatic demagnetisation, in three steps.
 *
 * LEFT: the paramagnetic salt as a grid of spins. In zero field they point
 *   every which way; as B rises they snap toward it. A helium bath sits below,
 *   thermally connected in step 1 and cut loose in step 2.
 *
 * RIGHT: S(T) curves for the low field and the high field. The cycle draws as
 *   a path on this plot — down (isothermal magnetisation, entropy leaving as
 *   heat), then left along a horizontal line (adiabatic demagnetisation, S
 *   fixed, T plunging). The horizontal leg is the cooling, and its flatness is
 *   the point: entropy is conserved, so the only thing that can give is T.
 *
 * Step through the cycle with the buttons; the field slider sets how hard you
 * magnetise, which sets how cold you finish.
 */

const PAD = 16;
const GRID_N = 6; // 6 × 6 spins
const T_INITIAL = 1.0; // K — a pumped-helium bath
const B_FINAL = 0; // fully demagnetised

const STEP_LABELS = [
  "1 · start",
  "2 · magnetise",
  "3 · decouple",
  "4 · demagnetise",
] as const;

export function AdiabaticDemagnetisationScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const tickRef = useSceneTick(true);

  const [step, setStep] = useState(0);
  const [bInitial, setBInitial] = useState(2);

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: SCENE_HEIGHT_TALL,
    minHeight: 340,
  });

  const cycle = useMemo(
    () => demagnetisationCycle(T_INITIAL, bInitial, B_FINAL),
    [bInitial],
  );
  const state = cycle[step];

  // Fixed random spin directions, so the "disordered" look is stable across
  // re-renders rather than jittering every frame.
  const spinPhases = useMemo(
    () =>
      Array.from(
        { length: GRID_N * GRID_N },
        (_, i) => ((i * 2654435761) % 1000) / 1000,
      ),
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;

    let raf = 0;
    const loop = () => {
      draw(ctx, tokens, {
        W: width,
        H: height,
        cycle,
        step,
        bInitial,
        spinPhases,
        t: tickRef.current / 1000,
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [tokens, width, height, cycle, step, bInitial, spinPhases, tickRef]);

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height }}
        className={SCENE_CANVAS_CLASS}
        aria-label={`Adiabatic demagnetisation of a paramagnetic salt in three steps. Currently at step ${step + 1}: ${state.note} Applied field ${state.bTesla.toFixed(2)} tesla, temperature ${formatK(state.tK)}, molar entropy ${state.entropy.toFixed(2)} joules per mole per kelvin.`}
      />

      <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs">
        {STEP_LABELS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(i)}
            className={`cursor-pointer border px-2 py-1 ${
              i === step
                ? "border-[var(--color-cyan)] text-[var(--color-cyan)]"
                : "border-[var(--color-fg-4)] text-[var(--color-fg-3)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <label className="mt-3 flex items-center gap-3 font-mono text-xs text-[var(--color-fg-2)]">
        <span className="w-44 shrink-0">B applied: {bInitial.toFixed(1)} T</span>
        <input
          type="range"
          min={0.5}
          max={8}
          step={0.1}
          value={bInitial}
          onChange={(e) => setBInitial(parseFloat(e.target.value))}
          className="flex-1"
          style={{ accentColor: "var(--color-magenta)" }}
        />
      </label>

      <p className="mt-3 border border-[var(--color-fg-4)] p-3 font-mono text-xs leading-relaxed text-[var(--color-fg-2)]">
        {state.note}
      </p>
    </div>
  );
}

function formatK(tK: number): string {
  if (tK >= 1) return `${tK.toPrecision(3)} K`;
  if (tK >= 1e-3) return `${(tK * 1e3).toPrecision(3)} mK`;
  return `${(tK * 1e6).toPrecision(3)} µK`;
}

interface DrawArgs {
  W: number;
  H: number;
  cycle: ReturnType<typeof demagnetisationCycle>;
  step: number;
  bInitial: number;
  spinPhases: number[];
  t: number;
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  a: DrawArgs,
): void {
  const { W, H, cycle, step, bInitial, spinPhases, t } = a;
  const state = cycle[step];

  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);

  const gap = 18;
  const leftW = Math.max(140, Math.min(240, W * 0.36));
  const leftX0 = PAD;
  const rightX0 = PAD + leftW + gap;
  const rightX1 = W - PAD;
  const panelY0 = PAD + 22;
  const panelY1 = H - PAD;
  if (rightX1 - rightX0 < 80 || panelY1 - panelY0 < 80) return;

  drawSaltPanel(ctx, tokens, {
    x0: leftX0,
    y0: panelY0,
    w: leftW,
    h: panelY1 - panelY0,
    state,
    step,
    bInitial,
    spinPhases,
    t,
  });

  drawEntropyPanel(ctx, tokens, {
    x0: rightX0,
    y0: panelY0,
    w: rightX1 - rightX0,
    h: panelY1 - panelY0,
    cycle,
    step,
    bInitial,
  });
}

// ── Left: the salt ────────────────────────────────────────────────────────

function drawSaltPanel(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  o: {
    x0: number;
    y0: number;
    w: number;
    h: number;
    state: ReturnType<typeof demagnetisationCycle>[number];
    step: number;
    bInitial: number;
    spinPhases: number[];
    t: number;
  },
): void {
  const { x0, y0, w, h, state, step, spinPhases, t } = o;

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  drawSectionTitle(ctx, x0, y0 - 8, "PARAMAGNETIC SALT", tokens.textMute);

  const bathH = 26;
  const saltH = h - bathH - 30;
  const saltY0 = y0 + 6;

  // Field-strength backdrop: the stronger B, the more the panel glows.
  const bNorm = Math.min(1, state.bTesla / 8);
  ctx.fillStyle = hexToRgba(tokens.magenta, 0.04 + bNorm * 0.1);
  ctx.fillRect(x0, saltY0, w, saltH);
  ctx.strokeStyle = tokens.panelBorder;
  ctx.lineWidth = 1;
  ctx.strokeRect(x0, saltY0, w, saltH);

  // Field arrows up the sides when magnetised.
  if (state.bTesla > 0.01) {
    const alpha = 0.25 + bNorm * 0.6;
    for (const fx of [x0 + 8, x0 + w - 8]) {
      drawArrow(
        ctx,
        fx,
        saltY0 + saltH - 8,
        fx,
        saltY0 + 8,
        hexToRgba(tokens.magenta, alpha),
        1.5,
        6,
      );
    }
  }

  // Spins. Alignment tracks the effective field over temperature: the same
  // x = μB/kT that sets the entropy, so the picture and the plot agree.
  const cellW = (w - 26) / GRID_N;
  const cellH = (saltH - 22) / GRID_N;
  const order = spinOrder(state.bTesla, state.tK);
  const len = Math.min(cellW, cellH) * 0.34;

  for (let r = 0; r < GRID_N; r++) {
    for (let c = 0; c < GRID_N; c++) {
      const i = r * GRID_N + c;
      const cx = x0 + 13 + cellW * (c + 0.5);
      const cy = saltY0 + 11 + cellH * (r + 0.5);

      // Disordered angle from the fixed phase; ordered angle is straight up.
      const randomAngle = spinPhases[i] * Math.PI * 2;
      const jitter = Math.sin(t * 1.6 + i) * 0.28 * (1 - order);
      const upAngle = -Math.PI / 2;
      const angle = lerpAngle(randomAngle + jitter, upAngle, order);

      const dx = Math.cos(angle) * len;
      const dy = Math.sin(angle) * len;
      drawArrow(
        ctx,
        cx - dx,
        cy - dy,
        cx + dx,
        cy + dy,
        order > 0.6 ? tokens.magenta : tokens.cyan,
        1.4,
        5,
      );
    }
  }

  // The helium bath, and whether it is still connected.
  const bathY = saltY0 + saltH + 8;
  const coupled = step <= 1;
  ctx.fillStyle = hexToRgba(coupled ? tokens.blue : tokens.textFaint, 0.18);
  ctx.fillRect(x0, bathY, w, bathH);
  ctx.strokeStyle = coupled ? tokens.blue : tokens.textFaint;
  ctx.setLineDash(coupled ? [] : [4, 4]);
  ctx.lineWidth = 1;
  ctx.strokeRect(x0, bathY, w, bathH);
  ctx.setLineDash([]);

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = coupled ? tokens.blue : tokens.textFaint;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(
    coupled ? "helium bath — coupled" : "bath — DECOUPLED",
    x0 + w / 2,
    bathY + bathH / 2,
  );

  // Heat leaving the salt during isothermal magnetisation.
  if (step === 1) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 3);
    drawArrow(
      ctx,
      x0 + w / 2,
      saltY0 + saltH - 2,
      x0 + w / 2,
      bathY - 2,
      hexToRgba(tokens.red, 0.4 + pulse * 0.6),
      2,
      7,
    );
    ctx.fillStyle = tokens.red;
    ctx.textAlign = "left";
    ctx.fillText("heat out", x0 + w / 2 + 8, (saltY0 + saltH + bathY) / 2);
  }

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

/**
 * How aligned the spins look, in [0, 1]. Uses tanh(x) with x = μB_eff/(k_B T)
 * — the same argument that sets the entropy — so a step that leaves B/T fixed
 * also leaves the picture unchanged, which is exactly the physics.
 */
function spinOrder(bApplied: number, tK: number): number {
  const B = effectiveField(bApplied);
  const s = paramagnetEntropy(B, tK);
  // Entropy R ln 2 → fully disordered (0); entropy 0 → fully ordered (1).
  return 1 - s / SPIN_HALF_MAX_ENTROPY;
}

function lerpAngle(from: number, to: number, t: number): number {
  let d = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return from + d * t;
}

// ── Right: the S(T) plot ──────────────────────────────────────────────────

function drawEntropyPanel(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  o: {
    x0: number;
    y0: number;
    w: number;
    h: number;
    cycle: ReturnType<typeof demagnetisationCycle>;
    step: number;
    bInitial: number;
  },
): void {
  const { x0, y0, w, h, cycle, step, bInitial } = o;

  const plotX0 = x0 + 34;
  const plotX1 = x0 + w - 8;
  const plotY0 = y0 + 8;
  const plotY1 = y0 + h - 54;
  if (plotX1 - plotX0 < 40 || plotY1 - plotY0 < 40) return;

  const tMax = T_INITIAL * 1.25;
  const sMax = SPIN_HALF_MAX_ENTROPY * 1.08;

  const sx = (tK: number) => plotX0 + (tK / tMax) * (plotX1 - plotX0);
  const sy = (s: number) => plotY1 - (s / sMax) * (plotY1 - plotY0);

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  drawSectionTitle(ctx, plotX0, y0 - 8, "ENTROPY vs TEMPERATURE", tokens.textMute);

  // Axes
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(plotX0, plotY0);
  ctx.lineTo(plotX0, plotY1);
  ctx.lineTo(plotX1, plotY1);
  ctx.stroke();

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textMute;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("T →", (plotX0 + plotX1) / 2, plotY1 + 6);
  ctx.save();
  ctx.translate(plotX0 - 24, (plotY0 + plotY1) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText("S", 0, 0);
  ctx.restore();

  // R ln 2 ceiling — one bit per spin, the most disorder there is.
  const capY = sy(SPIN_HALF_MAX_ENTROPY);
  ctx.strokeStyle = hexToRgba(tokens.textFaint, 0.9);
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(plotX0, capY);
  ctx.lineTo(plotX1, capY);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = tokens.textFaint;
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText("R ln 2", plotX0 + 4, capY - 2);

  // The two S(T) curves: weak (residual only) and strong (applied) field.
  const curve = (bApplied: number, color: string, wid: number) => {
    ctx.beginPath();
    const N = 160;
    for (let i = 0; i <= N; i++) {
      const tK = (tMax * i) / N;
      if (tK <= 0) continue;
      const s = paramagnetEntropy(effectiveField(bApplied), tK);
      const px = sx(tK);
      const py = sy(s);
      if (i <= 1) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = wid;
    ctx.stroke();
  };

  curve(0, tokens.cyan, 1.8);
  curve(bInitial, tokens.magenta, 1.8);

  ctx.font = FONT_HUD_SMALL;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = tokens.cyan;
  ctx.fillText("B ≈ 0", sx(tMax * 0.62), sy(paramagnetEntropy(effectiveField(0), tMax * 0.62)) - 10);
  ctx.fillStyle = tokens.magenta;
  ctx.fillText(
    `B = ${bInitial.toFixed(1)} T`,
    sx(tMax * 0.5),
    sy(paramagnetEntropy(effectiveField(bInitial), tMax * 0.5)) + 12,
  );

  // ── The cycle path, drawn up to the current step ────────────────────────
  const pts = cycle.map((s) => ({
    x: sx(Math.max(s.tK, tMax * 0.004)),
    y: sy(s.entropy),
  }));

  ctx.strokeStyle = hexToRgba(tokens.amber, 0.9);
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= step; i++) {
    if (i === 0) ctx.moveTo(pts[i].x, pts[i].y);
    else ctx.lineTo(pts[i].x, pts[i].y);
  }
  ctx.stroke();

  // Leg annotations.
  if (step >= 1) {
    ctx.fillStyle = tokens.amber;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("isothermal ↓", pts[0].x + 6, (pts[0].y + pts[1].y) / 2);
  }
  if (step >= 3) {
    ctx.fillStyle = tokens.amber;
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText("adiabatic — S fixed, T plunges", (pts[2].x + pts[3].x) / 2, pts[3].y - 6);
  }

  // Current-state marker.
  const cur = pts[step];
  ctx.fillStyle = tokens.amber;
  ctx.beginPath();
  ctx.arc(cur.x, cur.y, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // ── HUD ─────────────────────────────────────────────────────────────────
  const state = cycle[step];
  let hy = plotY1 + 22;
  ctx.textAlign = "left";
  hy = drawHudReadout(
    ctx,
    plotX0,
    hy,
    "T = ",
    formatK(state.tK),
    tokens.textDim,
    tokens.cyan,
    16,
  );
  drawHudReadout(
    ctx,
    plotX0,
    hy,
    "B = ",
    `${state.bTesla.toFixed(2)} T  (+ ${RESIDUAL_FIELD_DEFAULT} T residual)`,
    tokens.textDim,
    tokens.magenta,
    16,
  );

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}
