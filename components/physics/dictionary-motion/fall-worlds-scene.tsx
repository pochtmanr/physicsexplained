"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls,
  SceneReadout,
  SceneSlider,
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
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { WORLD_GRAVITY, dropOn, type WorldId } from "@/lib/physics/dictionary-motion";
import { positionAt, velocityAt } from "@/lib/physics/straight-line";
import { FigureShell } from "./figure-shell";

const WORLDS: readonly WorldId[] = ["moon", "mars", "earth", "jupiter"];
/** A mark is left behind each half second. */
const MARK_S = 0.5;

/** The same drop on four worlds, without air: marks every half second, and distance against time. */
export function FallWorldsScene() {
  const t = useTranslations("scenes.fallWorlds");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 400,
    minHeight: 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const [world, setWorld] = useState<WorldId>("earth");
  const [drop, setDrop] = useState(20);

  const g = WORLD_GRAVITY[world];
  const fall = dropOn(world, drop);
  const tMax = Math.ceil(dropOn("moon", drop).time * 1.04 * 2) / 2;
  const fallen = (time: number, gravity = g) => positionAt(0, 0, gravity, time);

  const u = (n: number) => n * tokens.scale;
  const top = u(34);
  const bottom = height - u(40);
  const columnX = u(66);
  // Distance is counted downwards, so the ball and the curve stay level.
  const plot = makePlot({ left: u(140), right: width - u(16), top, bottom }, [0, tMax], [drop, 0]);
  const timeRef = useRef(0);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) {
      const time = plot.xAt(x);
      if (Math.hypot(x - plot.x(fall.time), y - plot.y(drop)) < u(11)) return "fallTime";
      if (Math.abs(y - plot.y(fallen(time))) < u(9)) return "gravity";
      return WORLDS.some((w) => Math.abs(y - plot.y(fallen(time, WORLD_GRAVITY[w]))) < u(8)) ? "world" : null;
    }
    if (Math.abs(x - columnX) > u(24)) return null;
    if (Math.abs(y - plot.y(fallen(timeRef.current))) < u(12)) return "speed";
    return y >= top && y <= bottom ? "marks" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: fall.time,
    draw: (now) => {
      timeRef.current = now;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale } as const;

      // ── The fall itself: ground, marks, ball.
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      line(ctx, u(14), bottom + u(5), plot.left - u(38), bottom + u(5));
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(4)]);
      line(ctx, columnX, top, columnX, bottom);
      ctx.setLineDash([]);
      for (let k = 0; k * MARK_S <= now; k++) {
        const y = plot.y(fallen(k * MARK_S));
        dot(ctx, columnX, y, u(activeKey === "marks" ? 4 : 3), hexToRgba(tokens.cyan, 0.55));
        // Numbers only where the marks are far enough apart to read them.
        const before = k === 0 ? Infinity : y - plot.y(fallen((k - 1) * MARK_S));
        if (before > u(13)) {
          drawLabel(ctx, `${(k * MARK_S).toFixed(1)} s`, columnX - u(14), y, {
            ...small,
            color: activeKey === "marks" ? tokens.textBright : tokens.textLabel,
            align: "right",
          });
        }
      }
      const ballY = plot.y(fallen(now));
      dot(ctx, columnX, ballY, u(7), tokens.cyan);
      if (activeKey === "speed") drawFocusRing(ctx, columnX, ballY, u(12), tokens.cyan, tokens.scale);

      // ── Distance fallen against time, on every world.
      drawFrame(pen, plot, {
        xTicks: niceTicks(0, tMax, plot.right - plot.left > u(200) ? 6 : 4).ticks,
        yTicks: niceTicks(0, drop, 5).ticks,
        xTitle: t("timeAxis"),
        yTitle: t("distanceAxis"),
        direction: "inherit",
      });
      for (const w of WORLDS) {
        if (w === world) continue;
        drawCurve(pen, plot, (x) => fallen(x, WORLD_GRAVITY[w]), {
          color: hexToRgba(tokens.textDim, activeKey === "world" ? 0.95 : 0.5),
          width: u(1.25),
          to: dropOn(w, drop).time,
        });
      }
      drawCurve(pen, plot, (x) => fallen(x), {
        color: tokens.cyan,
        width: u(activeKey === "gravity" ? 3 : 2.25),
        to: fall.time,
      });
      // From the ball to its point on the curve, broken where the numbers of the axis stand.
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(3)]);
      line(ctx, columnX + u(10), ballY, plot.left - u(24), ballY);
      line(ctx, plot.left, ballY, plot.x(now), ballY);
      ctx.setLineDash([]);
      // Names beside the lines, only where a name fits before the next line to its right.
      ctx.font = tokens.fontHudSmall;
      const half = u(9);
      WORLDS.forEach((w, i) => {
        const text = t(`worlds.${w}`);
        const need = ctx.measureText(text).width + u(8);
        const lineX = (id: WorldId, y: number) => plot.x(dropOn(id, (Math.max(0, y - top) / (bottom - top)) * drop).time);
        const spot = [0.82, 0.92, 0.72, 0.62, 0.52, 0.42]
          .map((share) => {
            const y = top + share * (bottom - top);
            return { x: lineX(w, y + half) + u(5), y };
          })
          .find(({ x, y }) => x + need < (i === 0 ? plot.right : lineX(WORLDS[i - 1], y - half) - u(3)));
        // Without room the chosen world is named in the empty corner; the buttons name the rest.
        if (!spot && w !== world) return;
        drawLabel(ctx, text, spot ? spot.x : plot.right, spot ? spot.y : top + u(12), {
          ...small,
          align: spot ? "left" : "right",
          color: w === world ? tokens.cyan : tokens.textLabel,
          plate: tokens.bg,
          direction: "inherit",
        });
      });
      dot(ctx, plot.x(now), ballY, u(4.5), tokens.cyan);
      dot(ctx, plot.x(fall.time), plot.y(drop), u(activeKey === "fallTime" ? 6 : 4), tokens.bg1, tokens.cyan, u(1.5));

      if (pointer && plot.inside(pointer.x, pointer.y)) {
        const time = plot.xAt(pointer.x);
        if (time <= fall.time) {
          drawProbe(pen, plot, time, fallen(time), tokens.cyan, `${time.toFixed(2)} s`, `${fallen(time).toFixed(1)} m`);
        }
      }
    },
  });

  const now = Math.min(playback.time, fall.time);
  return (
    <FigureShell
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
              { label: "g", value: `${g.toFixed(2)} m/s²`, guideKey: "gravity" },
              { label: t("speed"), value: `${velocityAt(0, g, now).toFixed(1)} m/s`, color: "var(--color-cyan)", guideKey: "speed" },
              { label: t("fallTime"), value: `${fall.time.toFixed(2)} s`, guideKey: "fallTime" },
              { label: t("impact"), value: `${fall.speed.toFixed(1)} m/s`, guideKey: "impact" },
            ]}
          />
        </>
      }
    >
      <ChoiceRow
        guideKey="world"
        value={world}
        onChange={setWorld}
        options={WORLDS.map((w) => ({ id: w, label: t(`worlds.${w}`) }))}
      />
      <SceneSlider
        label={t("height")}
        guideKey="height"
        value={drop}
        min={5}
        max={80}
        step={5}
        onChange={setDrop}
        display={`${drop} m`}
      />
    </FigureShell>
  );
}
