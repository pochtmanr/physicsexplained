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
import {
  chainCorrelationLength,
  chainRelaxationSweeps,
  chainRmsMagnetization,
  chainWallShare,
  countWalls,
  sweepAt,
} from "@/lib/physics/thermodynamics/ising-figures";
import { createLattice1D } from "@/lib/physics/thermodynamics/lattice";
import { createRng, type Rng } from "@/lib/physics/thermodynamics/random";
import { TRACE, drawTrace, inside, paintSpins, signed } from "./ising-kit";

const COLUMNS = 120;
const ROWS = 20;
const SPINS = COLUMNS * ROWS;
const SEED = 1924;
const T = { min: 0.4, max: 4, start: 0.5 } as const;
/** Walls are marked one by one up to this many. */
const MARKED = 120;

/** Sweeps per second: about four seconds for the chain to forget, within limits. */
const paceAt = (temperature: number) => Math.min(1200, Math.max(12, chainRelaxationSweeps(temperature) / 4));

interface Run {
  state: IsingState;
  rng: Rng;
  trace: number[];
  owed: number;
  sinceSample: number;
}

const newRun = (start: IsingStart, temperature: number): Run => {
  const rng = createRng(SEED);
  const state = createIsingState(createLattice1D(SPINS), { j: 1, h: 0, temperature }, rng, start);
  return { state, rng, trace: [state.magnetization / SPINS], owed: 0, sinceSample: 0 };
};

/**
 * FIG.27a — a ring of 2400 spins under Glauber's rule, folded into rows, with
 * its walls marked, the exact correlation length as a ruler and the
 * magnetisation against time.
 */
export function Ising1dScene() {
  const t = useTranslations("scenes.ising1d");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pictureRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.62, maxHeight: 450, minHeight: 420, fullView: "fill" });
  const [temperature, setTemperature] = useState<number>(T.start);
  const [start, setStart] = useState<IsingStart>("up");
  const startRef = useRef<IsingStart>("up");
  const runRef = useRef<Run | null>(null);
  runRef.current ??= newRun("up", T.start);

  const xi = chainCorrelationLength(temperature);
  const typical = chainRmsMagnetization(temperature, SPINS);
  const square = onsagerMagnetization(temperature);

  // ---- Layout: rows of spins, the ruler, the trace ----
  const u = (n: number) => n * tokens.scale;
  const traceHeight = Math.max(u(92), height * 0.27);
  const plot = { left: u(34), right: width - u(12), top: height - u(24) - traceHeight, bottom: height - u(24) };
  const block = { left: u(12), right: width - u(12), top: u(24), bottom: plot.top - u(56) };
  const cell = (block.right - block.left) / COLUMNS;
  const row = (block.bottom - block.top) / ROWS;
  const barHeight = row * 0.74;
  const rulerY = block.bottom + u(12);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (inside(block, x, y)) return "walls";
    if (Math.abs(y - rulerY) < u(10)) return "xi";
    if (!inside(plot, x, y)) return null;
    const m = ((plot.top + plot.bottom) / 2 - y) / (((plot.bottom - plot.top) / 2) * 0.94);
    if (square > 0 && Math.abs(Math.abs(m) - square) < 0.12) return "square";
    return Math.abs(m) < typical ? "typical" : "magnetisation";
  });

  const draw = () => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const { state, trace } = runRef.current!;
    const bounds = { width, height };
    drawLabel(ctx, t("chainTitle", { spins: SPINS, rows: ROWS }), width / 2, u(12), {
      bounds,
      font: tokens.fontLabel,
      color: tokens.textDim,
      align: "center",
      direction: "inherit",
    });

    // ---- The chain, row by row ----
    const picture = (pictureRef.current ??= document.createElement("canvas"));
    paintSpins(picture, state.spins, COLUMNS, tokens);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    for (let r = 0; r < ROWS; r++) {
      ctx.drawImage(picture, 0, r, COLUMNS, 1, block.left, block.top + r * row, block.right - block.left, barHeight);
    }
    ctx.restore();
    if (countWalls(state.spins) <= MARKED) {
      const w = u(activeKey === "walls" ? 3.5 : 2);
      ctx.fillStyle = tokens.amber;
      for (let i = 0; i < SPINS; i++) {
        if (state.spins[i] === state.spins[(i + 1) % SPINS]) continue;
        const x = block.left + ((i % COLUMNS) + 1) * cell;
        ctx.fillRect(x - w / 2, block.top + Math.floor(i / COLUMNS) * row - u(1), w, barHeight + u(2));
      }
    }

    // ---- The correlation length, to the scale of the rows ----
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(activeKey === "xi" ? 3 : 1.6);
    const end = block.left + xi * cell;
    ctx.beginPath();
    ctx.moveTo(block.left, rulerY);
    ctx.lineTo(end, rulerY);
    for (const x of [block.left, end]) {
      ctx.moveTo(x, rulerY - u(4));
      ctx.lineTo(x, rulerY + u(4));
    }
    ctx.stroke();
    drawLabel(ctx, t("sites", { n: xi < 10 ? xi.toFixed(1) : xi.toFixed(0) }), end + u(8), rulerY, {
      bounds,
      font: tokens.fontHudSmall,
      color: tokens.textBright,
      direction: "inherit",
    });

    drawTrace(ctx, {
      plot,
      trace,
      title: t("traceTitle"),
      timeAxis: t("timeAxis"),
      level: square > 0 ? { value: square, name: t("squareLabel"), active: activeKey === "square" } : undefined,
      band: { value: typical, active: activeKey === "typical" },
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
        run.owed += Math.min(dt, 0.05) * paceAt(temperature);
        for (; run.owed >= 1; run.owed--) sweepAt(run.state, temperature, run.rng);
        run.sinceSample += dt;
        if (run.sinceSample < 1 / TRACE.perSecond) return;
        run.sinceSample = 0;
        run.trace.push(run.state.magnetization / SPINS);
        if (run.trace.length > TRACE.samples) run.trace.shift();
      },
      reset: () => {
        runRef.current = newRun(startRef.current, temperature);
      },
      isDone: () => false,
    },
  });
  const begin = (from: IsingStart) => {
    startRef.current = from;
    setStart(from);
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
            aria-label={t("aria", { temperature: temperature.toFixed(2) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls
            playback={playback}
            note={t("pace", { n: Number(paceAt(temperature).toPrecision(2)) })}
            noteKey="pace"
          />
          <SceneReadout
            items={[
              { label: t("xi"), value: xi < 10 ? xi.toFixed(1) : xi.toFixed(0), guideKey: "xi" },
              {
                label: t("walls"),
                value: `${countWalls(state.spins)} / ${(SPINS * chainWallShare(temperature)).toFixed(0)}`,
                color: "var(--color-amber)",
                guideKey: "walls",
              },
              {
                label: t("magnetisation"),
                value: signed(state.magnetization / SPINS, 2),
                color: "var(--color-cyan)",
                guideKey: "magnetisation",
              },
              { label: t("typical"), value: `±${typical.toFixed(2)}`, color: "var(--color-amber)", guideKey: "typical" },
              {
                label: t("square"),
                value: temperature < TC_2D ? `±${square.toFixed(2)}` : "0",
                color: "var(--color-mint)",
                guideKey: "square",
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
            step={0.02}
            onChange={setTemperature}
            display={`${temperature.toFixed(2)} J/k`}
          />
          <LinkedRow guideKey="start">
            <Button active={start === "up"} aria-pressed={start === "up"} onClick={() => begin("up")}>
              {t("aligned")}
            </Button>
            <Button active={start === "random"} aria-pressed={start === "random"} onClick={() => begin("random")}>
              {t("random")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
