"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LinkedRow } from "@/components/physics/fluctuations-and-dissipation/noise-kit";
import { TC_2D, onsagerMagnetization } from "@/lib/physics/thermodynamics/ising";
import {
  COOLING,
  COOLING_TEMPERATURES,
  createCoolingRun,
  randomResidue,
  type CoolingRun,
} from "@/lib/physics/thermodynamics/ising-figures";
import { inside } from "./ising-kit";

const SIDES = [16, 32, 64] as const;
type Side = (typeof SIDES)[number];
const SEED = 1948;
/** Sweeps per second: a full cooling run takes about sixteen seconds. */
const PACE = 2000;
const RANGE = { x: [0.6, 4.1], y: [0, 1.08] } as const;
/** Samples of the exact curve below T_c, closer together where it falls. */
const CURVE = Array.from({ length: 161 }, (_, i) => TC_2D - (TC_2D - RANGE.x[0]) * (1 - i / 160) ** 4);

/**
 * FIG.27d — lattices of three sizes cooled in 41 steps. Each point is the mean
 * |m| found by simulation, drawn over Onsager's curve for an infinite lattice.
 */
export function IsingPhaseScene() {
  const t = useTranslations("scenes.isingPhase");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 430, minHeight: 320, fullView: "fill" });
  const [side, setSide] = useState<Side>(32);
  const sideRef = useRef<Side>(32);
  const seedRef = useRef(SEED);
  const runs = useRef(new Map<Side, CoolingRun>());
  if (!runs.current.has(32)) runs.current.set(32, createCoolingRun(32, SEED));

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(42), right: width - u(14), top: u(28), bottom: height - u(38) };
  const toX = (T: number) => plot.left + ((T - RANGE.x[0]) / (RANGE.x[1] - RANGE.x[0])) * (plot.right - plot.left);
  const toY = (m: number) => plot.bottom - (m / RANGE.y[1]) * (plot.bottom - plot.top);
  const chance = randomResidue(side * side);

  /** The point of the chosen size nearest to a place on the canvas, within reach. */
  const pointAt = (x: number, y: number) => {
    const means = runs.current.get(side)?.means ?? [];
    let best = -1;
    let reach = u(10);
    means.forEach((m, i) => {
      const d = Math.hypot(toX(COOLING_TEMPERATURES[i]) - x, toY(m) - y);
      if (d < reach) [best, reach] = [i, d];
    });
    return best;
  };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inside(plot, x, y)) return null;
    if (pointAt(x, y) >= 0) return "measured";
    const T = RANGE.x[0] + ((x - plot.left) / (plot.right - plot.left)) * (RANGE.x[1] - RANGE.x[0]);
    if (T > TC_2D && Math.abs(toY(chance) - y) < u(6)) return "chance";
    return Math.abs(toY(onsagerMagnetization(T)) - y) < u(10) || Math.abs(toX(TC_2D) - x) < u(6) ? "exact" : null;
  });

  const draw = () => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    /** Each size has its own shape: triangle, circle, square. */
    const mark = (of: Side, x: number, y: number, r: number) => {
      ctx.beginPath();
      if (of === 16) {
        ctx.moveTo(x, y - r * 1.2);
        ctx.lineTo(x + r * 1.1, y + r * 0.8);
        ctx.lineTo(x - r * 1.1, y + r * 0.8);
        ctx.closePath();
      } else if (of === 32) ctx.arc(x, y, r, 0, Math.PI * 2);
      else ctx.rect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
    };

    // ---- Axes ----
    drawLabel(ctx, t("title"), (plot.left + plot.right) / 2, u(13), {
      bounds,
      font: tokens.fontLabel,
      color: tokens.textDim,
      align: "center",
      direction: "inherit",
    });
    ctx.lineWidth = 1;
    for (const m of [0, 0.5, 1]) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(m), plot.right, toY(m));
      drawLabel(ctx, m === 0.5 ? "0.5" : String(m), plot.left - u(6), toY(m), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    for (const T of [1, 2, 3, 4]) {
      line(toX(T), plot.bottom, toX(T), plot.bottom + u(4));
      drawLabel(ctx, String(T), toX(T), plot.bottom + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, t("temperatureAxis"), (plot.left + plot.right) / 2, plot.bottom + u(27), {
      ...small,
      align: "center",
      direction: "inherit",
    });

    // ---- T_c, the exact curve, the residue of chance ----
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.8);
    ctx.setLineDash([u(5), u(4)]);
    line(toX(TC_2D), plot.top, toX(TC_2D), plot.bottom);
    ctx.setLineDash([u(2), u(3)]);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "chance" ? 2.5 : 1.2);
    line(toX(TC_2D), toY(chance), plot.right, toY(chance));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "exact" ? 3 : 2);
    ctx.beginPath();
    CURVE.forEach((T, i) => {
      if (i === 0) ctx.moveTo(toX(T), toY(onsagerMagnetization(T)));
      else ctx.lineTo(toX(T), toY(onsagerMagnetization(T)));
    });
    ctx.lineTo(toX(TC_2D), plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();
    drawLabel(ctx, t("exactLabel"), toX(0.8), toY(0.88), { ...small, color: tokens.mint, direction: "inherit" });
    drawLabel(ctx, "T_c = 2.269", toX(TC_2D) + u(7), plot.top + u(8), small);

    // ---- Points: other sizes faint, the chosen one full ----
    for (const of of [...SIDES.filter((s) => s !== side), side]) {
      const color = of === side ? tokens.cyan : tokens.textLabel;
      ctx.globalAlpha = of === side ? 1 : 0.55;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = u(1.3);
      runs.current.get(of)?.means.forEach((m, i) => {
        mark(of, toX(COOLING_TEMPERATURES[i]), toY(m), u(of === side && activeKey === "measured" ? 4.2 : 3.2));
        if (of === side) ctx.fill();
        else ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }
    // ---- Key of the sizes, in the empty corner above T_c ----
    SIDES.forEach((s, i) => {
      const y = plot.top + u(30 + 17 * i);
      const x = toX(TC_2D) + u(16);
      ctx.fillStyle = ctx.strokeStyle = s === side ? tokens.cyan : tokens.textLabel;
      ctx.lineWidth = u(1.3);
      mark(s, x, y, u(3.6));
      if (s === side) ctx.fill();
      else ctx.stroke();
      drawLabel(ctx, `${s} × ${s}`, x + u(12), y, { ...small, color: s === side ? tokens.cyan : tokens.textLabel });
    });

    // ---- The temperature being measured, and the point under the pointer ----
    const run = runs.current.get(side);
    if (run && run.means.length > 0 && !run.isDone()) {
      const T = COOLING_TEMPERATURES[run.means.length];
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(2);
      line(toX(T), plot.bottom - u(5), toX(T), plot.bottom + u(5));
    }
    const near = pointer ? pointAt(pointer.x, pointer.y) : -1;
    if (run && near >= 0) {
      const T = COOLING_TEMPERATURES[near];
      const m = run.means[near];
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(toX(T), toY(m), toX(T), plot.bottom);
      line(toX(T), toY(m), plot.left, toY(m));
      ctx.setLineDash([]);
      drawFocusRing(ctx, toX(T), toY(m), u(7), tokens.cyan, tokens.scale);
      drawLabel(ctx, m.toFixed(2), plot.left - u(2), toY(m), { ...plate, color: tokens.cyan, align: "right" });
      drawLabel(ctx, T.toFixed(2), toX(T), plot.bottom + u(12), { ...plate, color: tokens.cyan, align: "center" });
    }
  };

  const playback = useScenePlayback({
    elementRef: containerRef,
    draw,
    simulation: {
      step: (dt) => runs.current.get(sideRef.current)?.advance(Math.round(Math.min(dt, 0.05) * PACE)),
      reset: () => {
        runs.current.set(sideRef.current, createCoolingRun(sideRef.current, seedRef.current));
      },
      isDone: () => runs.current.get(sideRef.current)?.isDone() ?? true,
    },
  });
  const cool = (of: Side) => {
    sideRef.current = of;
    setSide(of);
    playback.replay();
  };
  const means = runs.current.get(side)?.means ?? [];
  const last = means.length - 1;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { side })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              {
                label: t("temperature"),
                value: last < 0 ? "—" : `${COOLING_TEMPERATURES[last].toFixed(2)} J/k`,
                guideKey: "temperature",
              },
              {
                label: t("measured"),
                value: last < 0 ? "—" : means[last].toFixed(3),
                color: "var(--color-cyan)",
                guideKey: "measured",
              },
              {
                label: t("exact"),
                value: last < 0 ? "—" : onsagerMagnetization(COOLING_TEMPERATURES[last]).toFixed(3),
                color: "var(--color-mint)",
                guideKey: "exact",
              },
              { label: t("chance"), value: chance.toFixed(3), color: "var(--color-amber)", guideKey: "chance" },
              { label: t("steps"), value: `${means.length} / ${COOLING.points}`, guideKey: "steps" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="size">
            {SIDES.map((s) => (
              <Button key={s} active={side === s} aria-pressed={side === s} onClick={() => cool(s)}>
                {`${s} × ${s}`}
              </Button>
            ))}
          </LinkedRow>
          <LinkedRow guideKey="fresh">
            <Button
              onClick={() => {
                seedRef.current += 1;
                cool(side);
              }}
            >
              {t("fresh")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
