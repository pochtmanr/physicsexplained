"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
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
import { K_B, maxwellBoltzmannSpeed } from "@/lib/physics/thermodynamics/distributions";
import { SPECIES, speciesMass, vMostProbable, vRms } from "@/lib/physics/thermodynamics/maxwell-boltzmann";
import { gaussian, mulberry32 } from "@/lib/physics/thermodynamics/random";
import {
  PLOT_MARGIN,
  drawCurve,
  drawDot,
  drawMeasure,
  drawPlotFrame,
  plotHoverX,
  plotX,
  plotY,
  type Plot,
} from "./plot";

/**
 * FIG.16c — Stern's rotating disc. The slot lets one short burst of molecules
 * through per turn; on the way to the detector a burst spreads out, fast
 * molecules first, so arrival time sorts them by speed. The histogram fills
 * up towards Maxwell's f(v).
 *
 * The bars are drawn as a share of a full run, so they climb from zero to the
 * curve instead of jumping about while the count is small.
 */

const N2 = speciesMass(SPECIES.find((s) => s.name === "N₂")!);
const T_MIN = 200;
const T_MAX = 1200;
const V_MAX = 2.5 * vRms(T_MAX, N2);
const BINS = 56;
/** Molecules in a full run, and how many one turn of the disc lets through. */
const FULL_RUN = 6000;
const PER_TURN = 500;
/** Dots drawn per burst: each stands for many molecules. */
const DOTS = 12;
/** Share of the disc–detector gap a molecule at V_MAX crosses per second. */
const FLIGHT = 1.9;
const UNIT = 1e3;

interface Run {
  bins: number[];
  caught: number;
  /** Turns made by the disc. */
  turns: number;
  /** Molecules in flight: speed, and share of the gap crossed. */
  flying: { v: number; at: number; lane: number }[];
  rng: () => number;
}

const newRun = (): Run => ({
  bins: new Array<number>(BINS).fill(0),
  caught: 0,
  turns: 0.5, // slot starts opposite the beam
  flying: [],
  rng: mulberry32(20250620),
});

function drawSpeed(rng: () => number, tempK: number): number {
  const sigma = Math.sqrt((K_B * tempK) / N2);
  return sigma * Math.hypot(gaussian(rng), gaussian(rng), gaussian(rng));
}

export function SternExperimentScene() {
  const t = useTranslations("scenes.sternExperiment");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 430,
    minHeight: 360,
    fullView: "fill",
  });
  const [tempK, setTempK] = useState(500);
  const [rate, setRate] = useState(1.4);
  const runRef = useRef<Run>(newRun());

  const u = (n: number) => n * tokens.scale;
  // The apparatus on top, the graph under it.
  const rigH = Math.max(u(112), height * 0.3);
  const density = (v: number, T = tempK) => UNIT * maxwellBoltzmannSpeed(v, T, N2);
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top: rigH + u(PLOT_MARGIN.top),
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - rigH - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMax: V_MAX,
    yMin: 0,
    yMax: 1.1 * density(vMostProbable(T_MIN, N2), T_MIN),
  };
  const radius = rigH * 0.27;
  const beamY = rigH * 0.3;
  const ovenX = plot.left + u(14);
  const discX = plot.left + plot.width * 0.42;
  const detectorX = plot.left + plot.width - u(6);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < rigH) {
      if (Math.abs(x - ovenX) < u(28)) return "temperature";
      if (Math.hypot(x - discX, y - beamY - radius) < radius + u(9)) return "disc";
      return null;
    }
    const v = plotHoverX(plot, { x, y });
    if (v === null) return null;
    return Math.abs(y - plotY(plot, density(v))) < u(12) ? "peak" : "caught";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    simulation: {
      reset: () => {
        runRef.current = newRun();
      },
      isDone: () => runRef.current.caught >= FULL_RUN,
      step: (dt) => {
        const run = runRef.current;
        const before = run.turns;
        run.turns += rate * dt;
        // Slot in line with the beam: a burst goes through.
        if (Math.floor(run.turns) > Math.floor(before)) {
          for (let i = 0; i < DOTS; i++) {
            run.flying.push({ v: drawSpeed(run.rng, tempK), at: 0, lane: run.rng() * 2 - 1 });
          }
        }
        for (const dot of run.flying) dot.at += FLIGHT * (dot.v / V_MAX) * dt;
        run.flying = run.flying.filter((dot) => dot.at < 1);

        // The catch is counted evenly over each turn.
        const target = Math.min(FULL_RUN, Math.floor((run.turns - 0.5) * PER_TURN));
        for (; run.caught < target; run.caught++) {
          const bin = Math.floor((drawSpeed(run.rng, tempK) / V_MAX) * BINS);
          if (bin < BINS) run.bins[bin] += 1;
        }
      },
    },
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const run = runRef.current;

      // ---- Apparatus ----
      const name = (text: string, x: number, on: boolean) =>
        drawLabel(ctx, text, x, rigH - u(4), {
          bounds,
          color: on ? tokens.textBright : tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });

      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      ctx.moveTo(ovenX, beamY);
      ctx.lineTo(detectorX, beamY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Oven: redder when hotter.
      const ovenOn = activeKey === "temperature";
      const heat = (tempK - T_MIN) / (T_MAX - T_MIN);
      ctx.fillStyle = hexToRgba(tokens.red, 0.3 + 0.6 * heat);
      ctx.strokeStyle = tokens.red;
      ctx.lineWidth = u(ovenOn ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.roundRect(ovenX - u(14), beamY - u(15), u(28), u(30), u(4));
      ctx.fill();
      ctx.stroke();

      // The slit that makes a beam of what the oven lets out.
      const slitX = ovenX + (discX - ovenX) * 0.35;
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(2.5);
      ctx.beginPath();
      ctx.moveTo(slitX, beamY - u(18));
      ctx.lineTo(slitX, beamY - u(5));
      ctx.moveTo(slitX, beamY + u(5));
      ctx.lineTo(slitX, beamY + u(18));
      ctx.stroke();

      // Beam from the oven to the disc: steady, and stopped there.
      for (let i = 0; i < 10; i++) {
        const along = (time * (0.35 + 0.06 * (i % 4)) + i * 0.31) % 1;
        const x = ovenX + u(16) + along * (discX - ovenX - u(18));
        drawDot(ctx, x, beamY + Math.sin(i * 2.1) * u(2.5), u(2), tokens.cyan);
      }
      // Bursts past the disc, spreading out by speed.
      for (const dot of run.flying) {
        const x = discX + u(4) + dot.at * (detectorX - discX - u(6));
        drawDot(ctx, x, beamY + dot.lane * u(4), u(2), tokens.cyan);
      }

      // The disc, turned to face the reader; its rim crosses the beam at the
      // top, and a burst passes when the slot is there.
      const cy = beamY + radius;
      const slot = -Math.PI / 2 + (run.turns % 1) * Math.PI * 2;
      const half = 0.24;
      ctx.fillStyle = hexToRgba(tokens.amber, 0.12);
      ctx.beginPath();
      ctx.arc(discX, cy, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(3);
      ctx.beginPath();
      ctx.arc(discX, cy, radius, slot + half, slot - half + Math.PI * 2);
      ctx.stroke();
      drawDot(ctx, discX, cy, u(2.5), tokens.amber);
      if (activeKey === "disc") {
        drawFocusRing(ctx, discX, cy, radius + u(7), tokens.amber, tokens.scale);
      }

      ctx.fillStyle = tokens.mint;
      ctx.fillRect(detectorX, beamY - u(18), u(4), u(36));

      name(t("oven"), ovenX, ovenOn);
      name(t("disc"), discX, activeKey === "disc");
      name(t("detector"), detectorX, false);

      // ---- Histogram against the prediction ----
      drawPlotFrame(ctx, tokens, plot, {
        bounds,
        title: "f(v)  (10⁻³ s/m)",
        xLabel: "v (m/s)",
      });
      const binV = V_MAX / BINS;
      const binW = plot.width / BINS;
      const floor = plot.top + plot.height;
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "caught" ? 0.75 : 0.5);
      run.bins.forEach((count, i) => {
        const y = plotY(plot, (UNIT * count) / (FULL_RUN * binV));
        ctx.fillRect(plot.left + i * binW + 0.5, y, Math.max(1, binW - 1), floor - y);
      });
      drawCurve(ctx, plot, density, tokens.amber, u(activeKey === "peak" ? 3 : 2));
      if (activeKey === "peak") {
        const v = vMostProbable(tempK, N2);
        drawFocusRing(ctx, plotX(plot, v), plotY(plot, density(v)), u(9), tokens.amber, tokens.scale);
      }

      const v = plotHoverX(plot, pointer);
      if (v !== null) {
        drawMeasure(
          ctx,
          tokens,
          plot,
          {
            x: v,
            y: density(v),
            xText: `${v.toFixed(0)} m/s`,
            yText: density(v).toFixed(2),
            color: tokens.amber,
          },
          bounds,
        );
      }
    },
  });

  // Molecules from two temperatures on one film would match neither curve,
  // so a new temperature starts with a clean film.
  const changeTemperature = (value: number) => {
    setTempK(value);
    runRef.current = { ...newRun(), turns: 0.5 };
  };

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              {
                label: t("caught"),
                value: String(runRef.current.caught),
                color: "var(--color-cyan)",
                guideKey: "caught",
              },
              {
                label: t("peak"),
                value: `${vMostProbable(tempK, N2).toFixed(0)} m/s`,
                color: "var(--color-amber)",
                guideKey: "peak",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={tempK}
            min={T_MIN}
            max={T_MAX}
            step={10}
            onChange={changeTemperature}
            onCommit={() => {
              if (playback.status === "ended" && runRef.current.caught === 0) playback.replay();
            }}
            display={`${tempK} K`}
          />
          <SceneSlider
            label={t("discRate")}
            guideKey="disc"
            value={rate}
            min={0.4}
            max={3}
            step={0.1}
            onChange={setRate}
            display={t("turnsPerSecond", { value: rate.toFixed(1) })}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
