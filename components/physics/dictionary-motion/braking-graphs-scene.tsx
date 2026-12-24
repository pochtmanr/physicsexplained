"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls,
  SceneReadout,
  SceneSlider,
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
import { speedAfterDistance, stopping } from "@/lib/physics/dictionary-motion";
import { positionAt, velocityAt } from "@/lib/physics/straight-line";
import { FigureShell } from "./figure-shell";

/** A braking car: its speed against time is straight, against distance it is not. */
export function BrakingGraphsScene() {
  const t = useTranslations("scenes.brakingGraphs");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.75,
    maxHeight: 440,
    minHeight: 380,
    initialWidth: 600,
    fullView: "fill",
  });
  const [v0, setV0] = useState(30);
  const [braking, setBraking] = useState(6);

  const stop = stopping(v0, braking);
  const speedAt = (time: number) => Math.max(0, velocityAt(v0, -braking, time));
  const speedOver = (d: number) => speedAfterDistance(v0, braking, d);

  const u = (n: number) => n * tokens.scale;
  const left = u(40);
  const right = width - u(18);
  const roadY = u(20);
  const firstTop = u(62);
  const plotH = (height - firstTop - u(40 + 26 + 36)) / 2;
  const vMax = v0 * 1.12;
  const byTime = makePlot(
    { left, right, top: firstTop, bottom: firstTop + plotH },
    [0, stop.time * 1.08],
    [0, vMax],
  );
  const secondTop = firstTop + plotH + u(40 + 26);
  const byDistance = makePlot(
    { left, right, top: secondTop, bottom: secondTop + plotH },
    [0, stop.distance * 1.08],
    [0, vMax],
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    for (const [plot, end, half] of [
      [byTime, stop.time, stop.time / 2],
      [byDistance, stop.distance, stop.distance * 0.75],
    ] as const) {
      if (!plot.inside(x, y)) continue;
      if (Math.hypot(x - plot.x(end), y - plot.y(0)) < u(11)) return plot === byTime ? "time" : "distance";
      if (Math.hypot(x - plot.x(half), y - plot.y(v0 / 2)) < u(11)) return "half";
      return plot === byTime ? "line" : "curve";
    }
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: stop.time,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      const v = speedAt(now);
      const d = positionAt(0, v0, -braking, now);

      // ── The car on the road, on the scale of the lower graph.
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      line(ctx, left, roadY + u(8), right, roadY + u(8));
      ctx.lineWidth = u(3);
      ctx.strokeStyle = hexToRgba(tokens.amber, 0.7);
      line(ctx, left, roadY + u(8), byDistance.x(d), roadY + u(8));
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.roundRect(byDistance.x(d) - u(9), roadY - u(4), u(18), u(9), u(3));
      ctx.fill();

      const timeTicks = niceTicks(0, byTime.xRange[1], 6).ticks;
      const distanceTicks = niceTicks(0, byDistance.xRange[1], 6).ticks;
      const speedTicks = niceTicks(0, vMax, 4).ticks;
      const text = (value: number) => String(Number(value.toFixed(2)));
      drawFrame(pen, byTime, {
        xTicks: timeTicks,
        yTicks: speedTicks,
        xText: text,
        xTitle: t("timeAxis"),
        yTitle: t("speedByTime"),
        direction: "inherit",
      });
      drawFrame(pen, byDistance, {
        xTicks: distanceTicks,
        yTicks: speedTicks,
        xText: text,
        xTitle: t("distanceAxis"),
        yTitle: t("speedByDistance"),
        direction: "inherit",
      });

      // ── Area under the upper line: the distance covered so far.
      ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "covered" ? 0.4 : 0.18);
      ctx.beginPath();
      ctx.moveTo(byTime.x(0), byTime.y(0));
      ctx.lineTo(byTime.x(0), byTime.y(v0));
      ctx.lineTo(byTime.x(now), byTime.y(v));
      ctx.lineTo(byTime.x(now), byTime.y(0));
      ctx.fill();

      drawCurve(pen, byTime, speedAt, {
        color: tokens.cyan,
        width: u(activeKey === "line" ? 3 : 2),
        to: stop.time,
        samples: 1,
      });
      drawCurve(pen, byDistance, speedOver, {
        color: tokens.cyan,
        width: u(activeKey === "curve" ? 3 : 2),
        to: stop.distance,
        samples: 400,
      });

      // ── Where half the speed is gone.
      ctx.strokeStyle = activeKey === "half" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = activeKey === "half" ? u(1.5) : 1;
      ctx.setLineDash([u(3), u(3)]);
      for (const [plot, x, share] of [
        [byTime, stop.time / 2, "½"],
        [byDistance, stop.distance * 0.75, "¾"],
      ] as const) {
        line(ctx, plot.left, plot.y(v0 / 2), plot.x(x), plot.y(v0 / 2));
        line(ctx, plot.x(x), plot.y(v0 / 2), plot.x(x), plot.bottom);
        drawLabel(ctx, share, plot.x(x) + u(7), plot.bottom - u(11), {
          bounds,
          color: activeKey === "half" ? tokens.textBright : tokens.textDim,
          font: tokens.fontHudLarge,
        });
      }
      ctx.setLineDash([]);

      for (const [plot, end, key] of [
        [byTime, stop.time, "time"],
        [byDistance, stop.distance, "distance"],
      ] as const) {
        dot(ctx, plot.x(end), plot.y(0), u(activeKey === key ? 7 : 4), tokens.bg1, tokens.cyan, u(1.5));
      }
      dot(ctx, byTime.x(now), byTime.y(v), u(5), tokens.cyan);
      dot(ctx, byDistance.x(d), byDistance.y(v), u(5), tokens.cyan);

      if (pointer) {
        if (byTime.inside(pointer.x, pointer.y)) {
          const at = Math.min(stop.time, byTime.xAt(pointer.x));
          drawProbe(pen, byTime, at, speedAt(at), tokens.cyan, `${at.toFixed(2)} s`, speedAt(at).toFixed(1));
        } else if (byDistance.inside(pointer.x, pointer.y)) {
          const at = Math.min(stop.distance, byDistance.xAt(pointer.x));
          drawProbe(pen, byDistance, at, speedOver(at), tokens.cyan, `${at.toFixed(1)} m`, speedOver(at).toFixed(1));
        }
      }
    },
  });

  const now = Math.min(playback.time, stop.time);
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
              { label: t("speed"), value: `${speedAt(now).toFixed(1)} m/s`, color: "var(--color-cyan)", guideKey: "speed" },
              {
                label: t("covered"),
                value: `${positionAt(0, v0, -braking, now).toFixed(1)} m`,
                color: "var(--color-amber)",
                guideKey: "covered",
              },
              { label: t("time"), value: `${stop.time.toFixed(2)} s`, guideKey: "time" },
              { label: t("distance"), value: `${stop.distance.toFixed(1)} m`, guideKey: "distance" },
            ]}
          />
        </>
      }
    >
      <SceneSlider
        label={t("start")}
        guideKey="start"
        value={v0}
        min={10}
        max={40}
        step={1}
        onChange={setV0}
        display={`${v0} m/s`}
      />
      <SceneSlider
        label={t("braking")}
        guideKey="braking"
        value={braking}
        min={2}
        max={9}
        step={0.5}
        onChange={setBraking}
        display={`${braking.toFixed(1)} m/s²`}
      />
    </FigureShell>
  );
}
