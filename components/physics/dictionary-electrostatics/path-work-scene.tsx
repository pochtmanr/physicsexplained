"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, drawFrame, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import {
  PATH_HALF,
  workExact,
  workForce,
  workPathPoint,
  workSteps,
  type WorkField,
  type WorkPath,
} from "@/lib/physics/vector-calculus-pictures";
import { CALCULUS_SIZE, CalculusFigure, drawingAndGraph, inside, within } from "./calculus-kit";

const FIELDS: readonly WorkField[] = ["uniform", "whirl"];
const PATHS: readonly WorkPath[] = ["over", "straight", "under"];
/** Seconds for the whole path, whatever its length. */
const DURATION = 8;
/** Metres of drawing for each newton. */
const ARROW = 0.3;

/** A path cut into straight steps: each adds force along the step times its length. */
export function PathWorkScene() {
  const t = useTranslations("scenes.pathWork");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, CALCULUS_SIZE);
  const [field, setField] = useState<WorkField>("uniform");
  const [path, setPath] = useState<WorkPath>("over");
  const [n, setN] = useState(12);

  const u = (v: number) => v * tokens.scale;
  const { picture, graph } = drawingAndGraph(width, height, tokens.scale, 0.58);
  const px = Math.min((picture.right - picture.left) / 6.2, (picture.bottom - picture.top) / 5.2);
  const cx = (picture.left + picture.right) / 2;
  const cy = (picture.top + picture.bottom) / 2;
  const toX = (x: number) => cx + x * px;
  const toY = (y: number) => cy - y * px;

  const steps = useMemo(() => workSteps(field, path, n), [field, path, n]);
  const stepLength = steps[0].length;
  const length = stepLength * n;
  const plot = makePlot(graph, [0, length], [-3, 3]);
  const stepsAt = (time: number) => Math.min(n, Math.floor((time / DURATION) * n + 1e-6));

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) return "bars";
    if (!within(picture, x, y)) return null;
    for (const s of steps) {
      if (Math.hypot(x - toX((s.from.x + s.to.x) / 2), y - toY((s.from.y + s.to.y) / 2)) < Math.max(u(9), (stepLength * px) / 2)) return "path";
    }
    return "field";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (k: string) => activeKey === k;
      const done = stepsAt(time);
      const current = done > 0 ? steps[done - 1] : null;

      inside(ctx, picture, () => {
        const nx = Math.ceil((picture.right - picture.left) / 2 / px);
        for (let i = -nx; i <= nx; i++) {
          for (let j = -2; j <= 2; j++) {
            const f = workForce(field, { x: i, y: j });
            const size = Math.hypot(f.x, f.y) * ARROW * px;
            // Arrows are centred on their points, all on one scale.
            drawArrow(
              ctx,
              toX(i) - (f.x * ARROW * px) / 2,
              toY(j) + (f.y * ARROW * px) / 2,
              toX(i) + (f.x * ARROW * px) / 2,
              toY(j) - (f.y * ARROW * px) / 2,
              hexToRgba(tokens.amber, on("field") ? 0.9 : 0.42),
              u(1.3),
              Math.min(u(6), size * 0.5),
            );
          }
        }
        // Other paths, faint, then this one with the steps already walked.
        for (const other of PATHS) {
          if (other === path) continue;
          ctx.strokeStyle = hexToRgba(tokens.axes, 0.5);
          ctx.lineWidth = u(1);
          ctx.setLineDash([u(3), u(4)]);
          ctx.beginPath();
          for (let i = 0; i <= 60; i++) {
            const p = workPathPoint(other, i / 60);
            ctx.lineTo(toX(p.x), toY(p.y));
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }
        steps.forEach((s, i) => {
          ctx.strokeStyle = i < done ? tokens.cyan : hexToRgba(tokens.cyan, 0.4);
          ctx.lineWidth = u(on("path") || on("steps") ? 3.5 : i < done ? 2.8 : 1.6);
          line(ctx, toX(s.from.x), toY(s.from.y), toX(s.to.x), toY(s.to.y));
          if (stepLength * px > u(9)) dot(ctx, toX(s.to.x), toY(s.to.y), u(2.2), i < done ? tokens.cyan : hexToRgba(tokens.cyan, 0.5));
        });
        if (current) {
          const mx = (current.from.x + current.to.x) / 2;
          const my = (current.from.y + current.to.y) / 2;
          drawArrow(ctx, toX(mx), toY(my), toX(mx + current.force.x * ARROW), toY(my + current.force.y * ARROW), tokens.amber, u(2.8), u(8));
          if (on("along")) drawFocusRing(ctx, toX(mx), toY(my), u(12), tokens.cyan, tokens.scale);
        }
        const name = { bounds, color: tokens.textBright, font: tokens.fontHudLarge, plate: tokens.bg1, scale: tokens.scale } as const;
        dot(ctx, toX(-PATH_HALF), toY(0), u(4.5), tokens.textBright);
        dot(ctx, toX(PATH_HALF), toY(0), u(4.5), tokens.textBright);
        drawLabel(ctx, "A", toX(-PATH_HALF) - u(10), toY(0), { ...name, align: "right" });
        drawLabel(ctx, "B", toX(PATH_HALF) + u(10), toY(0), name);
      });

      // One bar for each step: its width is the length, its height the force along the step.
      steps.forEach((s, i) => {
        const x0 = plot.x(i * stepLength);
        const x1 = plot.x((i + 1) * stepLength);
        const top = Math.min(plot.y(0), plot.y(s.along));
        const h = Math.abs(plot.y(s.along) - plot.y(0));
        const color = s.along >= 0 ? tokens.mint : tokens.red;
        if (i < done) {
          ctx.fillStyle = hexToRgba(color, i === done - 1 ? 0.75 : on("bars") || on("work") ? 0.55 : 0.35);
          ctx.fillRect(x0, top, x1 - x0, h);
        }
        ctx.strokeStyle = hexToRgba(color, i < done ? 0.9 : 0.4);
        ctx.lineWidth = 1;
        ctx.strokeRect(x0, top, x1 - x0, h);
      });
      drawFrame({ ctx, tokens, bounds }, plot, {
        xTicks: niceTicks(0, length, 5).ticks,
        yTicks: [-2, 0, 2],
        yTitle: t("alongAxis"),
        xTitle: t("distanceAxis"),
        direction: "inherit",
      });
    },
  });

  const done = stepsAt(playback.time);
  const current = done > 0 ? steps[done - 1] : null;
  const replayIfEnded = () => {
    if (playback.status === "ended") playback.replay();
  };

  return (
    <CalculusFigure
      containerRef={containerRef}
      canvasRef={canvasRef}
      width={width}
      height={height}
      aria={t("aria")}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("step"), value: `${done} / ${n}`, guideKey: "steps" },
              { label: t("along"), value: current ? `${fixed(current.along, 2)} N` : "—", guideKey: "along" },
              { label: t("work"), value: `${fixed(current?.total ?? 0, 2)} J`, color: "var(--color-mint)", guideKey: "work" },
              { label: t("limit"), value: `${fixed(workExact(field, path), 2)} J`, guideKey: "limit" },
            ]}
          />
        </>
      }
    >
      <ChoiceRow
        guideKey="field"
        value={field}
        onChange={(id) => {
          setField(id);
          replayIfEnded();
        }}
        options={FIELDS.map((id) => ({ id, label: t(`fields.${id}`) }))}
      />
      <ChoiceRow
        guideKey="path"
        value={path}
        onChange={(id) => {
          setPath(id);
          replayIfEnded();
        }}
        options={PATHS.map((id) => ({ id, label: t(`paths.${id}`) }))}
      />
      <SceneSlider label={t("steps")} guideKey="steps" value={n} min={4} max={40} step={4} onChange={setN} display={`${n}`} />
    </CalculusFigure>
  );
}
