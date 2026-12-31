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
  SceneSlider,
  SceneStage,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LinkedRow } from "@/components/physics/fluctuations-and-dissipation/noise-kit";
import { TC_2D, createIsingState, onsagerMagnetization, type IsingStart, type IsingState } from "@/lib/physics/thermodynamics/ising";
import { squareCorrelationLength, squareRegime, sweepAt } from "@/lib/physics/thermodynamics/ising-figures";
import { createLattice2D } from "@/lib/physics/thermodynamics/lattice";
import { createRng, type Rng } from "@/lib/physics/thermodynamics/random";
import { TRACE, drawTrace, inside, paintSpins, signed } from "./ising-kit";

const SIDE = 96;
const SEED = 19440;
const T = { min: 0.6, max: 4.5, start: 2 } as const;
const PACES = { slow: 30, fast: 300 } as const;

interface Run {
  state: IsingState;
  rng: Rng;
  trace: number[];
  owed: number;
  sinceSample: number;
}

const newRun = (start: IsingStart, seed: number): Run => {
  const rng = createRng(seed);
  const state = createIsingState(createLattice2D(SIDE, SIDE), { j: 1, h: 0, temperature: 1 }, rng, start);
  return { state, rng, trace: [state.magnetization / state.size], owed: 0, sinceSample: 0 };
};

/**
 * FIG.27c — the square lattice under Glauber's rule: 96 × 96 spins with
 * opposite edges joined, and its magnetisation against time with Onsager's
 * values ±m for an infinite lattice.
 */
export function Ising2dScene() {
  const t = useTranslations("scenes.ising2d");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pictureRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.62, maxHeight: 460, minHeight: 440, fullView: "fill" });
  const [temperature, setTemperature] = useState<number>(T.start);
  const [pace, setPace] = useState<keyof typeof PACES>("fast");
  const startRef = useRef<IsingStart>("random");
  const seedRef = useRef(SEED);
  const runRef = useRef<Run | null>(null);
  runRef.current ??= newRun("random", SEED);

  const exact = onsagerMagnetization(temperature);
  const xi = squareCorrelationLength(temperature);
  const regime = squareRegime(temperature, SIDE);

  // ---- Layout: lattice and trace side by side, or one above the other ----
  const u = (n: number) => n * tokens.scale;
  const beside = width > u(560);
  const side = beside
    ? Math.min(height - u(36), width * 0.56)
    : Math.min(width - u(24), height - u(24) - u(154));
  const latticeLeft = beside ? u(12) : (width - side) / 2;
  const lattice = { left: latticeLeft, right: latticeLeft + side, top: u(24), bottom: u(24) + side };
  const plot = beside
    ? { left: lattice.right + u(44), right: width - u(14), top: lattice.top + u(4), bottom: height - u(26) }
    : { left: u(34), right: width - u(12), top: lattice.bottom + u(26), bottom: height - u(24) };
  const cell = side / SIDE;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (inside(lattice, x, y)) return "state";
    if (!inside(plot, x, y)) return null;
    const m = ((plot.top + plot.bottom) / 2 - y) / (((plot.bottom - plot.top) / 2) * 0.94);
    return exact > 0 && Math.abs(Math.abs(m) - exact) < 0.08 ? "exact" : "magnetisation";
  });

  const draw = () => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const { state, trace } = runRef.current!;
    const bounds = { width, height };
    drawLabel(ctx, t("latticeTitle", { side: SIDE }), (lattice.left + lattice.right) / 2, u(12), {
      bounds,
      font: tokens.fontLabel,
      color: tokens.textDim,
      align: "center",
      direction: "inherit",
    });
    const picture = (pictureRef.current ??= document.createElement("canvas"));
    paintSpins(picture, state.spins, SIDE, tokens);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(picture, lattice.left, lattice.top, side, side);
    ctx.restore();
    ctx.strokeStyle = activeKey === "state" ? tokens.textBright : tokens.axes;
    ctx.lineWidth = activeKey === "state" ? u(2) : 1;
    ctx.strokeRect(lattice.left, lattice.top, side, side);
    if (activeKey === "xi") {
      const length = Math.min(xi, SIDE) * cell;
      const y = lattice.top + u(16);
      const x = (lattice.left + lattice.right - length) / 2;
      ctx.fillStyle = tokens.bg1;
      ctx.fillRect(x - u(4), y - u(6), length + u(8), u(12));
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(3);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + length, y);
      ctx.stroke();
    }
    drawTrace(ctx, {
      plot,
      trace,
      title: t("traceTitle"),
      timeAxis: t("timeAxis"),
      level: exact > 0 ? { value: exact, name: t("exactLabel"), active: activeKey === "exact" } : undefined,
      active: activeKey === "magnetisation",
      tokens,
      bounds,
    });
  };

  const playback = useScenePlayback({
    elementRef: containerRef,
    draw,
    simulation: {
      step: (dt) => {
        const run = runRef.current!;
        run.owed += Math.min(dt, 0.05) * PACES[pace];
        for (; run.owed >= 1; run.owed--) sweepAt(run.state, temperature, run.rng);
        run.sinceSample += dt;
        if (run.sinceSample < 1 / TRACE.perSecond) return;
        run.sinceSample = 0;
        run.trace.push(run.state.magnetization / run.state.size);
        if (run.trace.length > TRACE.samples) run.trace.shift();
      },
      reset: () => {
        runRef.current = newRun(startRef.current, seedRef.current);
      },
      isDone: () => false,
    },
  });
  /** A hot start gets new random numbers each time, so that stripes come up in some runs and not in others. */
  const begin = (from: IsingStart) => {
    startRef.current = from;
    seedRef.current += 1;
    playback.replay();
  };
  const { state } = runRef.current;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { temperature: temperature.toFixed(2), state: t(regime) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              { label: t("state"), value: t(regime), guideKey: "state" },
              {
                label: t("magnetisation"),
                value: signed(state.magnetization / state.size, 2),
                color: "var(--color-cyan)",
                guideKey: "magnetisation",
              },
              {
                label: t("exact"),
                value: exact > 0 ? `±${exact.toFixed(2)}` : "0",
                color: "var(--color-mint)",
                guideKey: "exact",
              },
              {
                label: t("xi"),
                value: xi > SIDE ? `> ${SIDE}` : xi.toFixed(1),
                color: "var(--color-amber)",
                guideKey: "xi",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={temperature}
            min={T.min}
            max={T.max}
            step={0.005}
            onChange={setTemperature}
            display={`${temperature.toFixed(3)} J/k`}
          />
          <LinkedRow guideKey="critical">
            <Button onClick={() => setTemperature(TC_2D)}>{t("snap")}</Button>
          </LinkedRow>
          <LinkedRow guideKey="start">
            <Button onClick={() => begin("random")}>{t("quench")}</Button>
            <Button onClick={() => begin("up")}>{t("aligned")}</Button>
          </LinkedRow>
          <LinkedRow guideKey="pace">
            {(["slow", "fast"] as const).map((p) => (
              <Button key={p} active={pace === p} aria-pressed={pace === p} onClick={() => setPace(p)}>
                {t("pace", { n: PACES[p] })}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
