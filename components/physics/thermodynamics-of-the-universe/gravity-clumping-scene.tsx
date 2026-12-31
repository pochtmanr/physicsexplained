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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ChoiceRow } from "@/components/physics/the-clausius-clapeyron-relation/choice-row";
import { clipTo, strokePoints } from "@/components/physics/the-third-law/legend";
import { PLOT_MARGIN, drawDot, drawPlotFrame, plotX, plotY, type Plot } from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import {
  TIME_STEP,
  kineticEnergy,
  meanSeparation,
  spatialEntropy,
  speedEntropy,
  startCloud,
  stepCloud,
  type CloudStart,
} from "@/lib/physics/thermodynamics/gravity-clumping";

/** Below this canvas width (at scale 1) the graph stands under the box. */
const SIDE_BY_SIDE = 560;
/** Length of the run in units of the simulation's time, and its pace per second. */
const RUN = 4;
const PACE = 0.35;
const END_STEPS = Math.round(RUN / TIME_STEP);
const MAX_STEPS_PER_FRAME = 60;
const SAMPLE_EVERY = 8;

interface Sample {
  time: number;
  places: number;
  speeds: number;
}

function newRun(start: CloudStart) {
  const cloud = startCloud(start);
  return {
    cloud,
    kinetic: kineticEnergy(cloud),
    spatial: spatialEntropy(cloud),
    history: [{ time: 0, places: 0, speeds: 0 }] as Sample[],
  };
}

const signed = (v: number) => {
  const text = Math.abs(v).toFixed(1);
  return `${v < 0 && Number(text) !== 0 ? "−" : "+"}${text} k`;
};

/**
 * FIG.32b — the same particles in a closed box with and without gravity between
 * them. The graph splits the change of entropy into the part that belongs to
 * the places and the part that belongs to the speeds.
 */
export function GravityClumpingScene() {
  const t = useTranslations("scenes.gravityClumping");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.5, maxHeight: 480, minHeight: 470, fullView: "fill" });
  const [gravity, setGravity] = useState(0.6);
  const [start, setStart] = useState<CloudStart>("even");
  const startRef = useRef(start);
  const runRef = useRef<ReturnType<typeof newRun> | null>(null);
  runRef.current ??= newRun(start);

  // ---- Layout: the box, and the graph beside or under it ----
  const u = (n: number) => n * tokens.scale;
  const beside = width >= u(SIDE_BY_SIDE);
  const area = beside ? { width: width * 0.48, height } : { width, height: height * 0.54 };
  const side = Math.min(area.width, area.height) - u(20);
  const box = { x: (area.width - side) / 2, y: (area.height - side) / 2 };
  const plot: Plot = {
    left: (beside ? area.width : 0) + u(PLOT_MARGIN.left - 6),
    top: (beside ? 0 : area.height) + u(PLOT_MARGIN.top),
    width: (beside ? width - area.width : width) - u(PLOT_MARGIN.left - 6 + PLOT_MARGIN.right),
    height: (beside ? height : height - area.height) - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMin: 0,
    xMax: RUN,
    yMin: -3,
    yMax: 5,
  };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x < plot.left || x > plot.left + plot.width || y < plot.top || y > plot.top + plot.height)
      return x >= box.x && x <= box.x + side && y >= box.y && y <= box.y + side ? "separation" : null;
    const time = ((x - plot.left) / plot.width) * RUN;
    const sample = runRef.current!.history.reduce((a, b) => (Math.abs(b.time - time) < Math.abs(a.time - time) ? b : a));
    if (Math.abs(sample.time - time) > RUN / 20) return null;
    const near = [
      { key: "total", value: sample.places + sample.speeds },
      { key: "places", value: sample.places },
      { key: "speeds", value: sample.speeds },
    ].map((c) => ({ key: c.key, d: Math.abs(plotY(plot, c.value) - y) }));
    const best = near.reduce((a, b) => (b.d < a.d ? b : a));
    return best.d < u(12) ? best.key : null;
  });

  function draw() {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const { cloud, history } = runRef.current!;

    // ---- The box, seen from the front: nearer particles are larger ----
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1.5);
    ctx.strokeRect(box.x, box.y, side, side);
    const dot = Math.max(u(1.6), side / 160);
    for (let i = 0; i < cloud.x.length; i += 3) {
      const depth = cloud.x[i + 2];
      drawDot(ctx, box.x + cloud.x[i] * side, box.y + cloud.x[i + 1] * side, dot * (0.75 + 0.75 * depth), hexToRgba(tokens.cyan, 0.45 + 0.55 * depth));
    }

    // ---- Entropy since the start ----
    drawPlotFrame(ctx, tokens, plot, { bounds, title: t("axis"), xLabel: t("time") });
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.7);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(plot.left, plotY(plot, 0));
    ctx.lineTo(plot.left + plot.width, plotY(plot, 0));
    ctx.stroke();
    const curves = [
      { key: "places", color: tokens.cyan, value: (s: Sample) => s.places, dash: [u(6), u(4)] },
      { key: "speeds", color: tokens.amber, value: (s: Sample) => s.speeds, dash: [u(2), u(3)] },
      { key: "total", color: tokens.mint, value: (s: Sample) => s.places + s.speeds, dash: [] as number[] },
    ];
    const one = curves.some((c) => c.key === activeKey);
    clipTo(ctx, plot, () => {
      for (const c of curves)
        strokePoints(
          ctx,
          history.map((s) => ({ x: plotX(plot, s.time), y: plotY(plot, c.value(s)) })),
          hexToRgba(c.color, one && c.key !== activeKey ? 0.35 : 1),
          u(c.key === activeKey ? 3 : 2),
          c.dash,
        );
    });
    // Names in a row along the free lower edge of the graph.
    curves.forEach((c, i) => {
      const x = plot.left + u(6) + (i * (plot.width - u(6))) / 3;
      const y = plot.top + plot.height - u(10);
      strokePoints(ctx, [{ x, y }, { x: x + u(14), y }], c.color, u(2), c.dash);
      drawLabel(ctx, t(`${c.key}Short`), x + u(18), y, { bounds, color: c.color, font: tokens.fontHudSmall, direction: "inherit" });
    });
  }

  const playback = useScenePlayback({
    elementRef: containerRef,
    draw,
    simulation: {
      step: (dt, elapsed) => {
        const run = runRef.current!;
        const target = Math.min(END_STEPS, ((elapsed + dt) * PACE) / TIME_STEP, run.cloud.steps + MAX_STEPS_PER_FRAME);
        while (run.cloud.steps < target) {
          stepCloud(run.cloud, gravity);
          if (run.cloud.steps % SAMPLE_EVERY === 0)
            run.history.push({
              time: run.cloud.steps * TIME_STEP,
              places: spatialEntropy(run.cloud) - run.spatial,
              speeds: speedEntropy(kineticEnergy(run.cloud), run.kinetic),
            });
        }
      },
      reset: () => {
        runRef.current = newRun(startRef.current);
      },
      isDone: () => runRef.current!.cloud.steps >= END_STEPS,
    },
  });

  const run = runRef.current;
  const now = run.history[run.history.length - 1]!;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              { label: t("temperature"), value: `× ${(kineticEnergy(run.cloud) / run.kinetic).toFixed(2)}`, guideKey: "temperature" },
              { label: t("separation"), value: meanSeparation(run.cloud).toFixed(2), guideKey: "separation" },
              { label: t("places"), value: signed(now.places), color: "var(--color-cyan)", guideKey: "places" },
              { label: t("speeds"), value: signed(now.speeds), color: "var(--color-amber)", guideKey: "speeds" },
              { label: t("total"), value: signed(now.places + now.speeds), color: "var(--color-mint)", guideKey: "total" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("gravity")}
            guideKey="gravity"
            value={gravity}
            min={0}
            max={1}
            step={0.1}
            onChange={setGravity}
            onCommit={() => {
              if (playback.status === "ended") playback.replay();
            }}
            display={gravity === 0 ? t("off") : gravity.toFixed(1)}
          />
          <ChoiceRow
            guideKey="start"
            value={start}
            options={[
              { id: "even", label: t("even") },
              { id: "lump", label: t("lump") },
            ]}
            onChange={(next: CloudStart) => {
              startRef.current = next;
              setStart(next);
              playback.replay();
            }}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
