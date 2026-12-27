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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { vRms } from "@/lib/physics/thermodynamics/maxwell-boltzmann";
import { mulberry32 } from "@/lib/physics/thermodynamics/random";
import {
  SILVER_MASS,
  STERN,
  beamRms,
  depositDensity,
  depositPeak,
  sampleBeamSpeed,
  sampleLine,
  sternPath,
  sternShift,
  sternSpeed,
} from "@/lib/physics/thermodynamics/stern-beam";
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
 * FIG.18b — Stern's rotating silver beam of 1920.
 *
 * On top, the frame from above, turning, and beside it one arm of it as seen
 * by a rider: the slits stand still and the atoms bend away. Sideways
 * distances are enlarged there. Below, the silver on the plate: half of the
 * run is made turning one way and half turning the other, as Stern did, so
 * two lines grow. Atoms are drawn from the beam (v³), and two curves are
 * shown: what the beam predicts, and what the gas itself (v²) would.
 *
 * Bars are a share of a full run, so they climb to the curve.
 */

const T_MIN = 1235;
const T_MAX = 1700;
const RATE_MAX = 45;
/** Half of the plate that is shown, mm. */
const HALF = 2;
const BINS = 80;
const BIN_MM = (2 * HALF) / BINS;
/** Atoms counted in a full run, and per second. */
const FULL_RUN = 6000;
const PER_SECOND = 850;
/** Dots drawn per second, and the seconds a dot at 600 m/s needs to cross. */
const DOTS_PER_SECOND = 9;
const CROSSING = 1.3;
/** Turns per second on the screen when the frame does `RATE_MAX`. */
const SHOWN_TURNS = 0.5;
const POINTS = 240;

interface Run {
  bins: number[];
  caught: number;
  /** Angle of the frame, radians, counted against the clock. */
  angle: number;
  /** Atoms on their way: speed, distance from the wire (m), place in the line (m), sense. */
  flying: { v: number; x: number; off: number; sense: number }[];
  untilDot: number;
  rng: () => number;
}

const newRun = (): Run => ({
  bins: new Array<number>(BINS).fill(0),
  caught: 0,
  angle: 0,
  flying: [],
  untilDot: 0,
  rng: mulberry32(19200427),
});

/** First half of the run against the clock, second half with it. */
const senseOf = (caught: number) => (caught < FULL_RUN / 2 ? 1 : -1);

export function SternExperimentScene() {
  const t = useTranslations("scenes.sternExperiment");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 430,
    minHeight: 370,
    fullView: "fill",
  });
  const [tempK, setTempK] = useState(T_MIN);
  const [rate, setRate] = useState(25);
  const runRef = useRef<Run>(newRun());

  // Silver per mm for both senses together, for the beam and for the gas.
  const film = useMemo(() => {
    const both = (weight: "beam" | "gas") =>
      Array.from({ length: POINTS + 1 }, (_, i) => {
        const s = (HALF * (2 * i - POINTS)) / POINTS / 1000;
        return (
          (depositDensity(s, rate, tempK, weight) + depositDensity(-s, rate, tempK, weight)) / 2000
        );
      });
    const beam = both("beam");
    const gas = both("gas");
    const peak = depositPeak(rate, tempK);
    return { beam, gas, peak: peak * 1000, speed: sternSpeed(peak, rate), max: Math.max(...beam, ...gas) };
  }, [rate, tempK]);
  const at = (values: number[], s: number) => {
    const p = Math.min(POINTS - 1e-9, Math.max(0, ((s + HALF) / (2 * HALF)) * POINTS));
    const i = Math.floor(p);
    return values[i] + (p - i) * (values[i + 1] - values[i]);
  };

  const u = (n: number) => n * tokens.scale;
  // The apparatus on top, the graph under it.
  const rigH = Math.max(u(124), height * 0.33);
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top: rigH + u(PLOT_MARGIN.top),
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - rigH - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMin: -HALF,
    xMax: HALF,
    yMin: 0,
    yMax: 1.18 * film.max,
  };
  const midY = (rigH - u(16)) / 2 + u(2);
  const radius = Math.min(midY - u(8), width * 0.15);
  const wheelX = u(10) + radius;
  // The arm: distance from the wire along it, sideways distance across it.
  const wireX = wheelX + radius + u(26);
  const plateX = width - u(22);
  const armX = (x: number) => wireX + (x / STERN.plate) * (plateX - wireX);
  const halfPlate = midY - u(6);
  const armY = (metres: number) => midY + ((metres * 1000) / HALF) * halfPlate;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < rigH) {
      if (Math.hypot(x - wheelX, y - midY) < radius + u(6)) return "rate";
      if (Math.abs(x - wireX) < u(14)) return "temperature";
      return null;
    }
    const s = plotHoverX(plot, { x, y });
    if (s === null) return null;
    if (rate > 0 && Math.abs(y - (plot.top + u(8))) < u(8) && Math.abs(s) <= film.peak) return "separation";
    const beam = Math.abs(y - plotY(plot, at(film.beam, s)));
    const gas = Math.abs(y - plotY(plot, at(film.gas, s)));
    if (Math.min(beam, gas) > u(14)) return null;
    return beam <= gas ? "beam" : "gas";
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
        const sense = senseOf(run.caught);
        run.angle += sense * 2 * Math.PI * SHOWN_TURNS * (rate / RATE_MAX) * dt;

        for (const dot of run.flying) dot.x += ((dot.v / 600) * STERN.plate * dt) / CROSSING;
        run.flying = run.flying.filter((dot) => dot.x < STERN.plate);
        run.untilDot -= dt;
        while (run.untilDot <= 0) {
          run.untilDot += 1 / DOTS_PER_SECOND;
          run.flying.push({
            v: sampleBeamSpeed(run.rng, tempK, SILVER_MASS),
            x: 0,
            off: sampleLine(run.rng),
            sense,
          });
        }

        const target = Math.min(FULL_RUN, run.caught + Math.max(1, Math.round(PER_SECOND * dt)));
        for (; run.caught < target; run.caught++) {
          const v = sampleBeamSpeed(run.rng, tempK, SILVER_MASS);
          const s = senseOf(run.caught) * sternShift(v, rate) + sampleLine(run.rng);
          const bin = Math.floor((s * 1000 + HALF) / BIN_MM);
          if (bin >= 0 && bin < BINS) run.bins[bin] += 1;
        }
      },
    },
    draw: () => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const run = runRef.current;
      const sense = senseOf(Math.min(run.caught, FULL_RUN - 1));

      // ---- The frame from above ----
      const rateOn = activeKey === "rate";
      ctx.fillStyle = hexToRgba(tokens.blue, 0.1);
      ctx.strokeStyle = tokens.blue;
      ctx.lineWidth = u(rateOn ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.arc(wheelX, midY, radius, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
      ctx.save();
      ctx.translate(wheelX, midY);
      ctx.rotate(-run.angle); // canvas angles run with the clock
      const reach = radius * 0.86;
      ctx.lineCap = "butt";
      for (const side of [1, -1]) {
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        for (const slit of [STERN.slit1, STERN.slit2]) {
          const x = side * reach * (slit / STERN.plate);
          ctx.moveTo(x, -u(9));
          ctx.lineTo(x, -u(2));
          ctx.moveTo(x, u(2));
          ctx.lineTo(x, u(9));
        }
        ctx.stroke();
        ctx.strokeStyle = tokens.mint;
        ctx.lineWidth = u(2.5);
        ctx.beginPath();
        ctx.moveTo(side * reach, -radius * 0.32);
        ctx.lineTo(side * reach, radius * 0.32);
        ctx.stroke();
      }
      ctx.restore();
      drawDot(ctx, wheelX, midY, u(3), tokens.red);
      // Which way it turns: an arrowhead on the rim.
      if (rate > 0) {
        const tip = -Math.PI / 2;
        const ax = wheelX + radius * Math.cos(tip);
        const ay = midY + radius * Math.sin(tip);
        const dir = -sense; // against the clock moves to smaller x at the top
        ctx.fillStyle = tokens.blue;
        ctx.beginPath();
        ctx.moveTo(ax + dir * u(8), ay);
        ctx.lineTo(ax - dir * u(3), ay - u(5));
        ctx.lineTo(ax - dir * u(3), ay + u(5));
        ctx.closePath();
        ctx.fill();
      }

      // ---- One arm, as seen by a rider ----
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      ctx.moveTo(wireX, midY);
      ctx.lineTo(plateX, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      // The path of an atom at the speed the lines give, for this sense.
      if (rate > 0) {
        ctx.strokeStyle = hexToRgba(tokens.amber, 0.7);
        ctx.lineWidth = u(1.25);
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const x = (i / 40) * STERN.plate;
          const y = armY(sense * sternPath(x, film.speed, rate));
          if (i === 0) ctx.moveTo(armX(x), y);
          else ctx.lineTo(armX(x), y);
        }
        ctx.stroke();
      }
      for (const dot of run.flying) {
        const y = armY(dot.sense * sternPath(dot.x, dot.v, rate) + dot.off * (dot.x / STERN.plate));
        if (Math.abs(y - midY) <= halfPlate) drawDot(ctx, armX(dot.x), y, u(2), tokens.cyan);
      }

      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(2.5);
      ctx.beginPath();
      for (const slit of [STERN.slit1, STERN.slit2]) {
        const x = armX(slit);
        ctx.moveTo(x, midY - halfPlate * 0.55);
        ctx.lineTo(x, midY - u(6));
        ctx.moveTo(x, midY + u(6));
        ctx.lineTo(x, midY + halfPlate * 0.55);
      }
      ctx.stroke();
      const wireOn = activeKey === "temperature";
      const heat = (tempK - T_MIN) / (T_MAX - T_MIN);
      drawDot(ctx, wireX, midY, u(9), hexToRgba(tokens.red, 0.15 + 0.3 * heat));
      drawDot(ctx, wireX, midY, u(4), tokens.red);
      if (wireOn) drawFocusRing(ctx, wireX, midY, u(12), tokens.red, tokens.scale);

      // The plate, with the silver that has settled on it.
      ctx.fillStyle = hexToRgba(tokens.mint, 0.25);
      ctx.fillRect(plateX, midY - halfPlate, u(8), 2 * halfPlate);
      const most = FULL_RUN * BIN_MM * film.max;
      const strip = (2 * halfPlate) / BINS;
      run.bins.forEach((count, i) => {
        if (count === 0) return;
        ctx.fillStyle = hexToRgba(tokens.textBright, Math.min(1, count / most));
        ctx.fillRect(plateX, midY - halfPlate + i * strip, u(8), strip + 0.5);
      });

      const name = (text: string, x: number, on = false) =>
        drawLabel(ctx, text, x, rigH - u(6), {
          bounds,
          color: on ? tokens.textBright : tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      name(t("wire"), wireX, wireOn);
      name(t("slits"), armX((STERN.slit1 + STERN.slit2) / 2 + 0.006));
      name(t("plate"), plateX);

      // ---- The silver on the plate ----
      drawPlotFrame(ctx, tokens, plot, { bounds, title: t("axis"), xLabel: "s (mm)" });
      const floor = plot.top + plot.height;
      const barW = plot.width / BINS;
      ctx.fillStyle = hexToRgba(tokens.cyan, 0.5);
      run.bins.forEach((count, i) => {
        const y = Math.max(plot.top, plotY(plot, count / (FULL_RUN * BIN_MM)));
        ctx.fillRect(plot.left + i * barW + 0.25, y, Math.max(1, barW - 0.5), floor - y);
      });
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(plotX(plot, 0), plot.top + u(16));
      ctx.lineTo(plotX(plot, 0), floor);
      ctx.stroke();

      const gasOn = activeKey === "gas";
      const beamOn = activeKey === "beam";
      ctx.setLineDash([u(5), u(4)]);
      ctx.globalAlpha = beamOn ? 0.35 : 1;
      drawCurve(ctx, plot, (s) => at(film.gas, s), tokens.purple, u(gasOn ? 3 : 1.5));
      ctx.setLineDash([]);
      ctx.globalAlpha = gasOn ? 0.35 : 1;
      drawCurve(ctx, plot, (s) => at(film.beam, s), tokens.amber, u(beamOn ? 3 : 2));
      ctx.globalAlpha = 1;

      // The distance between the two lines.
      if (rate > 0) {
        const on = activeKey === "separation" || activeKey === "speed";
        const y = plot.top + u(8);
        ctx.strokeStyle = tokens.mint;
        ctx.lineWidth = u(on ? 2.5 : 1.5);
        ctx.beginPath();
        ctx.moveTo(plotX(plot, -film.peak), y);
        ctx.lineTo(plotX(plot, film.peak), y);
        for (const s of [-film.peak, film.peak]) {
          ctx.moveTo(plotX(plot, s), y - u(4));
          ctx.lineTo(plotX(plot, s), y + u(4));
        }
        ctx.stroke();
      }

      const s = plotHoverX(plot, pointer);
      if (s !== null) {
        drawMeasure(
          ctx,
          tokens,
          plot,
          {
            x: s,
            y: at(film.beam, s),
            xText: `${s.toFixed(2)} mm`,
            yText: at(film.beam, s).toFixed(2),
            color: tokens.amber,
          },
          bounds,
        );
      }
    },
  });

  // Silver from two settings on one plate would match neither, so a change
  // starts with a clean plate.
  const clean = () => {
    runRef.current = newRun();
  };
  const restart = () => {
    if (playback.status === "ended" && runRef.current.caught === 0) playback.replay();
  };
  const speed = (v: number) => `${v.toFixed(0)} m/s`;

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
                label: t("separation"),
                value: `${(2 * film.peak).toFixed(2)} mm`,
                color: "var(--color-mint)",
                guideKey: "separation",
              },
              {
                label: t("speed"),
                value: rate > 0 ? speed(film.speed) : "—",
                guideKey: "speed",
              },
              {
                label: t("beam"),
                value: speed(beamRms(tempK, SILVER_MASS)),
                color: "var(--color-amber)",
                guideKey: "beam",
              },
              {
                label: t("gas"),
                value: speed(vRms(tempK, SILVER_MASS)),
                color: "var(--color-purple)",
                guideKey: "gas",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("rate")}
            guideKey="rate"
            value={rate}
            min={0}
            max={RATE_MAX}
            step={5}
            onChange={(value) => {
              setRate(value);
              clean();
            }}
            onCommit={restart}
            display={t("turnsPerSecond", { value: rate })}
          />
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={tempK}
            min={T_MIN}
            max={T_MAX}
            step={5}
            onChange={(value) => {
              setTempK(value);
              clean();
            }}
            onCommit={restart}
            display={`${tempK} K`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
