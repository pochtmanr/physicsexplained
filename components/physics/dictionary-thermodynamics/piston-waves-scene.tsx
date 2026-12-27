"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { DIATOMIC } from "@/lib/physics/thermodynamics/calorimetry";
import { gasSoundSpeed } from "@/lib/physics/thermodynamics/sealed-gas";
import { STANDARD_ATMOSPHERE } from "@/lib/physics/thermodynamics/loaded-piston";
import { pistonCrossings, pistonState, pistonWork, type PistonRun } from "@/lib/physics/thermodynamics/moving-piston";
import { adiabaticFinalPressure } from "@/lib/physics/thermodynamics/processes";
import { createRng } from "@/lib/physics/thermodynamics/random";

const DURATION = 8;
const LENGTH = 0.1;
const END = 0.05;
const AXIS = 0.108;
const DOTS = 260;
/** Speeds on the slider, m/s: equal steps of the slider are roughly equal ratios. */
const SPEEDS = [1, 2, 3, 5, 7, 10, 15, 20, 30, 50, 70, 100, 150, 200, 250, 300];

/**
 * Dictionary, quasi-static process — air in an insulated 10 cm cylinder is
 * squeezed to half by a piston of constant speed. Every push travels to the
 * far wall and back as a pressure step, so the two ends have different
 * pressures. The slower the piston, the closer both are to one curve.
 */
export function PistonWavesScene() {
  const t = useTranslations("scenes.pistonWaves");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 340,
    initialWidth: 600,
    fullView: "fill",
  });
  const [index, setIndex] = useState(SPEEDS.indexOf(100));
  const speed = SPEEDS[index];

  const model = useMemo(() => {
    const run: PistonRun = { speed, length: LENGTH, endLength: END, P0: STANDARD_ATMOSPHERE, a0: gasSoundSpeed(DIATOMIC.gamma, 300), gamma: DIATOMIC.gamma };
    const crossings = pistonCrossings(run);
    const top = Math.max(...crossings.map((c) => c.behind.P));
    return { run, crossings, work: pistonWork(run, crossings), pMax: Math.max(300_000, Math.ceil(top / 50_000) * 50_000) };
  }, [speed]);
  const { run, crossings, work, pMax } = model;
  const stroke = (LENGTH - END) / speed;

  const dots = useMemo(() => {
    const rng = createRng(5113);
    return Array.from({ length: DOTS }, () => ({ m: rng(), y: rng() }));
  }, []);

  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(42), right: width - u(12), top: height * 0.36 + u(18), bottom: height - u(30) };
  const tube = { top: u(26), bottom: height * 0.36 - u(12) };
  // The cylinder and the graph share the axis: the piston stands over the present volume.
  const x = (L: number) => plot.left + (L / AXIS) * (plot.right - plot.left);
  const y = (P: number) => plot.bottom - (P / pMax) * (plot.bottom - plot.top);
  const slowAt = (L: number) => adiabaticFinalPressure(run.P0, LENGTH, L, run.gamma);

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (py < plot.top - u(16)) {
      const s = pistonState(run, crossings, (playback.getTime() / DURATION) * stroke);
      if (px < plot.left || px > x(s.length) + u(8)) return null;
      return px > x(s.step) ? "piston" : "wall";
    }
    const L = ((px - plot.left) / (plot.right - plot.left)) * AXIS;
    if (L < END || L > LENGTH) return null;
    const s = pistonState(run, crossings, (LENGTH - L) / speed);
    const near = [
      { key: "slow", d: Math.abs(y(slowAt(L)) - py) },
      { key: "piston", d: Math.abs(y(s.atPiston.P) - py) },
      { key: "wall", d: Math.abs(y(s.atWall.P) - py) },
    ].sort((a, b) => a.d - b.d)[0];
    return near.d < u(12) ? near.key : null;
  });
  const { activeKey } = hover;

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const now = (time / DURATION) * stroke;
    const s = pistonState(run, crossings, now);
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall };

    // ── Cylinder: closed end at zero, piston at the present length ──
    const left = x(0);
    const face = x(s.length);
    const front = x(s.step);
    const deep = tube.bottom - tube.top;
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "wall" ? 0.32 : 0.14);
    ctx.fillRect(left, tube.top, front - left, deep);
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "piston" ? 0.36 : 0.18);
    ctx.fillRect(front, tube.top, face - front, deep);
    // Each dot is a fixed share of the gas, so crowding shows the density.
    const wallShare = (s.atWall.rho * s.step) / LENGTH;
    ctx.fillStyle = tokens.textDim;
    for (const d of dots) {
      const at =
        d.m < wallShare ? (d.m * LENGTH) / s.atWall.rho : s.step + ((d.m - wallShare) * LENGTH) / s.atPiston.rho;
      ctx.beginPath();
      ctx.arc(x(at), tube.top + u(4) + d.y * (deep - u(8)), u(1.3), 0, Math.PI * 2);
      ctx.fill();
    }
    if (s.step > 0 && s.step < s.length) {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(front, tube.top);
      ctx.lineTo(front, tube.bottom);
      ctx.stroke();
    }
    ctx.fillStyle = tokens.textDim;
    ctx.fillRect(face, tube.top, u(6), deep);
    ctx.fillRect(face + u(6), (tube.top + tube.bottom) / 2 - u(2), Math.max(0, plot.right - face - u(6)), u(4));
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(plot.right, tube.top);
    ctx.lineTo(left, tube.top);
    ctx.lineTo(left, tube.bottom);
    ctx.lineTo(plot.right, tube.bottom);
    ctx.stroke();
    drawLabel(ctx, t("wallName"), left, tube.top - u(12), { ...small, color: tokens.amber, direction: "inherit" });
    drawLabel(ctx, t("pistonName"), plot.right, tube.top - u(12), { ...small, color: tokens.cyan, align: "right", direction: "inherit" });

    // ── Graph ──
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    const pTicks = niceTicks(0, pMax / 1000, (plot.bottom - plot.top) / u(34)).ticks;
    const vTicks = [0, 2, 4, 6, 8, 10];
    ctx.beginPath();
    for (const p of pTicks) {
      ctx.moveTo(plot.left, y(p * 1000));
      ctx.lineTo(plot.right, y(p * 1000));
    }
    for (const v of vTicks) {
      ctx.moveTo(x(v / 100), plot.top);
      ctx.lineTo(x(v / 100), plot.bottom);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();
    for (const p of pTicks) drawLabel(ctx, String(p), plot.left - u(6), y(p * 1000), { ...small, align: "right" });
    const name = drawLabel(ctx, "L (cm)", plot.right, plot.bottom + u(14), { ...small, align: "right" });
    for (const v of vTicks) {
      if (x(v / 100) + u(12) < name.x) drawLabel(ctx, String(v), x(v / 100), plot.bottom + u(14), { ...small, align: "center" });
    }
    drawLabel(ctx, "P (kPa)", plot.left, plot.top - u(12), small);

    const faded = (key: string) => (activeKey && activeKey !== key && ["slow", "piston", "wall"].includes(activeKey) ? 0.35 : 1);
    // Pressure at one end up to now: level between the arrivals of the steps.
    const stairs = (end: "piston" | "wall", color: string, w: number) => {
      ctx.strokeStyle = hexToRgba(color, faded(end));
      ctx.lineWidth = u(activeKey === end ? w + 1 : w);
      ctx.beginPath();
      ctx.moveTo(x(LENGTH), y(run.P0));
      for (const c of crossings) {
        if (c.t0 > now) break;
        const P = (end === "piston") === c.outward ? c.behind.P : c.ahead.P;
        ctx.lineTo(x(LENGTH - speed * c.t0), y(P));
        ctx.lineTo(x(LENGTH - speed * Math.min(c.t1, now)), y(P));
      }
      ctx.stroke();
    };
    ctx.lineJoin = "round";
    stairs("wall", tokens.amber, 2);
    stairs("piston", tokens.cyan, 2);
    ctx.strokeStyle = hexToRgba(tokens.textBright, faded("slow"));
    ctx.lineWidth = u(activeKey === "slow" ? 3 : 1.5);
    ctx.setLineDash([u(5), u(4)]);
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const L = LENGTH - ((LENGTH - END) * i) / 60;
      if (i === 0) ctx.moveTo(x(L), y(slowAt(L)));
      else ctx.lineTo(x(L), y(slowAt(L)));
    }
    ctx.stroke();
    ctx.setLineDash([]);
    for (const [P, color] of [
      [s.atWall.P, tokens.amber],
      [s.atPiston.P, tokens.cyan],
    ] as const) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(face, y(P), u(4.5), 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const s = pistonState(run, crossings, (playback.time / DURATION) * stroke);
  const kPa = (P: number) => `${(P / 1000).toFixed(0)} kPa`;
  const extra = (work.actual / work.slow - 1) * 100;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("piston"), value: kPa(s.atPiston.P), color: "var(--color-cyan)", guideKey: "piston" },
              { label: t("wall"), value: kPa(s.atWall.P), color: "var(--color-amber)", guideKey: "wall" },
              { label: t("slow"), value: kPa(slowAt(s.length)), guideKey: "slow" },
              { label: t("crossings"), value: String(crossings.length), guideKey: "crossings" },
              { label: t("extra"), value: `${extra.toFixed(extra < 0.1 ? 4 : extra < 1 ? 2 : 1)} %`, guideKey: "extra" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={index}
            min={0}
            max={SPEEDS.length - 1}
            step={1}
            onChange={setIndex}
            display={`${speed} m/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
