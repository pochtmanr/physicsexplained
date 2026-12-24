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
  useSceneTick,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import {
  REAL_DEVICE_FRACTION,
  fridgeCOPCarnot,
  heatPumpCOPCarnot,
  realisticCOP,
  reverseCarnotHeats,
  reverseCarnotPVPath,
  reverseCarnotStates,
  type CarnotParams,
} from "@/lib/physics/thermodynamics/refrigeration";

/**
 * FIG.25a — the Carnot cycle running backwards.
 *
 * LEFT: the P–V loop traced counter-clockwise, with a marker running the
 *   circuit in the refrigeration direction. Legs are coloured by role — the
 *   cold isotherm (CYAN) drinks Q_c, the hot isotherm (RED) dumps Q_h, the
 *   adiabats (fg) connect them. Heat and work arrows sit outside the loop.
 *
 * RIGHT: COP bars — the Carnot ceiling for the fridge and the heat pump, each
 *   with the ~0.5× real-device estimate drawn inside it, plus the resistive
 *   heater's COP = 1 as the line a heat pump has to beat.
 *
 * Sliders set T_c and T_h; the readouts (Q_c, W, COP) come from
 * `reverseCarnotHeats`, so the numbers and the formula cannot disagree.
 */

const PAD = 16;
const GAMMA = 5 / 3;
const N_MOLES = 1;
const V_START = 1e-3;
/**
 * Isothermal expansion ratio. Kept modest on purpose: a domestic fridge spans
 * only T_c/T_h ≈ 255/298, so its adiabats stretch the volume by just ~26%. A
 * large isothermal ratio would dwarf them and collapse the loop into an
 * unreadable crescent. At ~1.4 all four legs are comparable and the cycle
 * reads as the closed counter-clockwise loop it is.
 */
const EXPANSION_RATIO = 1.4;

/** Semantic scene roles, branch-wide: hot = red, cold = cyan, work = amber. */
function roles(tokens: SceneTokens) {
  return {
    hot: tokens.red,
    cold: tokens.cyan,
    work: tokens.amber,
    adiabat: tokens.textFaint,
  };
}

export function ReverseCarnotScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const tickRef = useSceneTick(true);

  // Defaults: a domestic freezer at −18 °C venting into a 25 °C kitchen.
  const [tCold, setTCold] = useState(255);
  const [tHot, setTHot] = useState(298);

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.52,
    maxHeight: SCENE_HEIGHT_DEFAULT,
    minHeight: 320,
  });

  // Keep the reservoirs strictly ordered: the cycle is undefined at T_c ≥ T_h.
  const tColdSafe = Math.min(tCold, tHot - 5);

  const params = useMemo<CarnotParams>(
    () => ({
      nMoles: N_MOLES,
      gamma: GAMMA,
      tHot,
      tCold: tColdSafe,
      vStart: V_START,
      expansionRatio: EXPANSION_RATIO,
    }),
    [tHot, tColdSafe],
  );

  const heats = useMemo(() => reverseCarnotHeats(params), [params]);
  const path = useMemo(() => reverseCarnotPVPath(params, 48), [params]);
  const corners = useMemo(() => reverseCarnotStates(params), [params]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;

    let raf = 0;
    const loop = () => {
      draw(ctx, tokens, {
        width,
        height,
        path,
        corners,
        heats,
        tHot,
        tCold: tColdSafe,
        t: tickRef.current / 1000,
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [tokens, width, height, path, corners, heats, tHot, tColdSafe, tickRef]);

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height }}
        className={SCENE_CANVAS_CLASS}
        aria-label={`The Carnot cycle traced counter-clockwise as a refrigerator. With the cold reservoir at ${tColdSafe.toFixed(0)} kelvin and the hot reservoir at ${tHot.toFixed(0)} kelvin, the cycle lifts ${heats.qCold.toFixed(0)} joules of heat per cycle for ${heats.workIn.toFixed(0)} joules of work, a coefficient of performance of ${heats.copFridge.toFixed(2)}.`}
      />

      <div className="mt-3 flex flex-col gap-2 font-mono text-xs text-[var(--color-fg-2)]">
        <label className="flex items-center gap-3">
          <span className="w-44 shrink-0">
            T_c (cold box): {tColdSafe.toFixed(0)} K ({(tColdSafe - 273.15).toFixed(0)} °C)
          </span>
          <input
            type="range"
            min={80}
            max={320}
            step={1}
            value={tCold}
            onChange={(e) => setTCold(parseFloat(e.target.value))}
            className="flex-1"
            style={{ accentColor: "var(--color-cyan)" }}
          />
        </label>
        <label className="flex items-center gap-3">
          <span className="w-44 shrink-0">
            T_h (kitchen): {tHot.toFixed(0)} K ({(tHot - 273.15).toFixed(0)} °C)
          </span>
          <input
            type="range"
            min={280}
            max={360}
            step={1}
            value={tHot}
            onChange={(e) => setTHot(parseFloat(e.target.value))}
            className="flex-1"
            style={{ accentColor: "var(--color-red)" }}
          />
        </label>
      </div>

      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-[var(--color-fg-3)]">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="cursor-pointer border-b border-transparent hover:border-[var(--color-cyan)] hover:text-[var(--color-cyan)]"
            onClick={() => {
              setTHot(p.tHot);
              setTCold(p.tCold);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const PRESETS: readonly { label: string; tHot: number; tCold: number }[] = [
  { label: "kitchen fridge", tHot: 298, tCold: 277 },
  { label: "freezer", tHot: 298, tCold: 255 },
  { label: "heat pump (mild)", tHot: 293, tCold: 278 },
  { label: "heat pump (cold snap)", tHot: 293, tCold: 258 },
  { label: "liquid nitrogen", tHot: 298, tCold: 90 },
];

interface DrawArgs {
  width: number;
  height: number;
  path: readonly { v: number; p: number }[];
  corners: readonly { v: number; p: number; t: number }[];
  heats: ReturnType<typeof reverseCarnotHeats>;
  tHot: number;
  tCold: number;
  t: number;
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  a: DrawArgs,
): void {
  const { width: W, height: H, path, corners, heats, tHot, tCold, t } = a;
  const role = roles(tokens);

  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);

  const barsW = Math.max(150, Math.min(210, W * 0.3));
  const plotX0 = PAD + 34;
  const plotX1 = W - PAD - barsW - 18;
  const plotY0 = PAD + 22;
  const plotY1 = H - PAD - 26;
  const plotW = plotX1 - plotX0;
  const plotH = plotY1 - plotY0;
  if (plotW < 40 || plotH < 40) return;

  // ── P–V plot ────────────────────────────────────────────────────────────
  const vs = path.map((q) => q.v);
  const ps = path.map((q) => q.p);
  const vMin = Math.min(...vs);
  const vMax = Math.max(...vs);
  const pMin = Math.min(...ps);
  const pMax = Math.max(...ps);
  const padV = (vMax - vMin) * 0.12 || 1;
  const padP = (pMax - pMin) * 0.12 || 1;
  const v0 = vMin - padV;
  const v1 = vMax + padV;
  const p0 = Math.max(0, pMin - padP);
  const p1 = pMax + padP;

  const sx = (v: number) => plotX0 + ((v - v0) / (v1 - v0)) * plotW;
  const sy = (p: number) => plotY1 - ((p - p0) / (p1 - p0)) * plotH;

  ctx.textAlign = "left";
  drawSectionTitle(ctx, plotX0, PAD, "CARNOT, RUN BACKWARDS", tokens.textMute);

  // Grid
  ctx.strokeStyle = tokens.grid;
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    const gy = plotY0 + (plotH * i) / 4;
    ctx.beginPath();
    ctx.moveTo(plotX0, gy);
    ctx.lineTo(plotX1, gy);
    ctx.stroke();
    const gx = plotX0 + (plotW * i) / 4;
    ctx.beginPath();
    ctx.moveTo(gx, plotY0);
    ctx.lineTo(gx, plotY1);
    ctx.stroke();
  }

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
  ctx.fillText("V →", (plotX0 + plotX1) / 2, plotY1 + 8);
  ctx.save();
  ctx.translate(plotX0 - 24, (plotY0 + plotY1) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText("P →", 0, 0);
  ctx.restore();

  // Shaded loop interior — the work bill, as an area.
  ctx.beginPath();
  path.forEach((q, i) => {
    const x = sx(q.v);
    const y = sy(q.p);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = hexToRgba(role.work, 0.1);
  ctx.fill();

  // The four legs, coloured by role. The path is 4 legs × 48 samples, in
  // refrigeration order: adiabatic expansion, cold isotherm, adiabatic
  // compression, hot isotherm.
  const per = path.length / 4;
  const legColor = [role.adiabat, role.cold, role.adiabat, role.hot];
  for (let leg = 0; leg < 4; leg++) {
    ctx.beginPath();
    for (let i = 0; i <= per; i++) {
      const q = path[Math.min(path.length - 1, leg * per + i)];
      const x = sx(q.v);
      const y = sy(q.p);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = legColor[leg];
    ctx.lineWidth = leg % 2 === 1 ? 2.2 : 1.4;
    ctx.stroke();
  }

  // Direction arrows along the path — the counter-clockwise tell.
  for (const frac of [0.12, 0.37, 0.62, 0.87]) {
    const i = Math.floor(frac * path.length);
    const q = path[i];
    const r = path[(i + 3) % path.length];
    drawArrow(
      ctx,
      sx(q.v),
      sy(q.p),
      sx(r.v) + (sx(r.v) - sx(q.v)) * 6,
      sy(r.p) + (sy(r.p) - sy(q.p)) * 6,
      hexToRgba(tokens.textDim, 0.85),
      1.2,
      6,
    );
  }

  // Corner dots
  ctx.fillStyle = tokens.textDim;
  for (const c of corners) {
    ctx.beginPath();
    ctx.arc(sx(c.v), sy(c.p), 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Running marker — one lap every 4 s, in the refrigeration direction.
  // Positive modulo: on the first frame the ticker can report a slightly
  // negative t (the rAF timestamp is the frame's start, which may precede the
  // performance.now() captured when the effect ran), and a bare `% 1` would
  // then index path[-1].
  const lapPhase = (((t / 4) % 1) + 1) % 1;
  const markerIdx = Math.min(path.length - 1, Math.floor(lapPhase * path.length));
  const m = path[markerIdx];
  ctx.fillStyle = role.work;
  ctx.beginPath();
  ctx.arc(sx(m.v), sy(m.p), 4, 0, Math.PI * 2);
  ctx.fill();

  // Heat labels on the isotherms.
  const coldMid = path[Math.floor(per * 1.5)];
  const hotMid = path[Math.floor(per * 3.5)];
  ctx.font = FONT_HUD_SMALL;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = role.cold;
  ctx.fillText("Q_c in ←", sx(coldMid.v) + 6, sy(coldMid.p) + 10);
  ctx.fillStyle = role.hot;
  ctx.fillText("Q_h out →", sx(hotMid.v) - 6, sy(hotMid.p) - 10);

  // ── COP bars ─────────────────────────────────────────────────────────────
  const barX0 = W - PAD - barsW;
  ctx.textAlign = "left";
  drawSectionTitle(ctx, barX0, PAD, "COP", tokens.textMute);

  const copFridge = fridgeCOPCarnot(tHot, tCold);
  const copPump = heatPumpCOPCarnot(tHot, tCold);
  const scaleMax = Math.max(copPump, 2) * 1.08;

  const bars = [
    { label: "fridge  Q_c/W", carnot: copFridge, color: role.cold },
    { label: "pump  Q_h/W", carnot: copPump, color: role.hot },
  ];

  const barH = 16;
  const gap = 44;
  let by = plotY0 + 16;

  for (const b of bars) {
    const real = realisticCOP(b.carnot);
    const wCarnot = (b.carnot / scaleMax) * barsW;
    const wReal = (real / scaleMax) * barsW;

    ctx.font = FONT_HUD_SMALL;
    ctx.fillStyle = tokens.textMute;
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(b.label, barX0, by - 3);

    // Carnot ceiling — outline.
    ctx.strokeStyle = b.color;
    ctx.lineWidth = 1;
    ctx.strokeRect(barX0, by, wCarnot, barH);
    ctx.fillStyle = hexToRgba(b.color, 0.16);
    ctx.fillRect(barX0, by, wCarnot, barH);

    // Real device — filled, inside the ceiling.
    ctx.fillStyle = hexToRgba(b.color, 0.75);
    ctx.fillRect(barX0, by, wReal, barH);

    ctx.font = FONT_HUD_SMALL;
    ctx.fillStyle = tokens.textDim;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(
      `${real.toFixed(1)} real · ${b.carnot.toFixed(1)} Carnot`,
      barX0,
      by + barH + 4,
    );

    by += gap;
  }

  // The COP = 1 line: what a resistive heater delivers, and the bar a heat
  // pump must clear to be worth installing.
  const oneX = barX0 + (1 / scaleMax) * barsW;
  ctx.strokeStyle = hexToRgba(tokens.textFaint, 0.9);
  ctx.setLineDash([3, 3]);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(oneX, plotY0 + 10);
  ctx.lineTo(oneX, by - gap + barH + 18);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textFaint;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("COP = 1 (resistive heater)", barX0, by - gap + barH + 20);

  // ── HUD ──────────────────────────────────────────────────────────────────
  let hy = by - gap + barH + 42;
  hy = drawHudReadout(
    ctx,
    barX0,
    hy,
    "Q_c lifted ",
    `${heats.qCold.toFixed(0)} J`,
    tokens.textDim,
    role.cold,
  );
  hy = drawHudReadout(
    ctx,
    barX0,
    hy,
    "W paid ",
    `${heats.workIn.toFixed(0)} J`,
    tokens.textDim,
    role.work,
  );
  hy = drawHudReadout(
    ctx,
    barX0,
    hy,
    "Q_h dumped ",
    `${heats.qHot.toFixed(0)} J`,
    tokens.textDim,
    role.hot,
  );
  drawHudReadout(
    ctx,
    barX0,
    hy,
    "real ≈ ",
    `${(REAL_DEVICE_FRACTION * 100).toFixed(0)}% of Carnot`,
    tokens.textDim,
    tokens.textMute,
  );

  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
}
