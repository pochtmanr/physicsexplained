"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawFocusRing,
  drawLabel,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { LAP_M, TRACK_RADIUS_M, lapAverageVelocity, lapDisplacement, trackPoint } from "@/lib/physics/dictionary-motion";
import { FigureShell } from "./figure-shell";

/** A lap takes 40 to 100 s, so it is shown eight times faster. */
const RATE = 8;
/** Length of the velocity arrow for each m/s, as a share of the track's radius. */
const ARROW_PER_SPEED = 0.06;

/** A runner on a round track: distance against displacement, speed against average velocity. */
export function LapVelocityScene() {
  const t = useTranslations("scenes.lapVelocity");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: 400,
    minHeight: 400,
    initialWidth: 640,
    fullView: "fill",
  });
  const [speed, setSpeed] = useState(5);
  const lapTime = LAP_M / speed;

  const u = (n: number) => n * tokens.scale;
  // Track beside the graph where there is room, above it on a phone.
  const beside = width > 540 * tokens.scale;
  const trackBox = beside
    ? { x: 0, y: 0, w: width * 0.44, h: height }
    : { x: 0, y: 0, w: width, h: height * 0.5 };
  const graph = beside
    ? { left: trackBox.w + u(40), right: width - u(16), top: u(34), bottom: height - u(40) }
    : { left: u(40), right: width - u(16), top: trackBox.h + u(24), bottom: height - u(40) };
  const radius = Math.min(trackBox.w, trackBox.h) / 2 - u(30);
  const cx = trackBox.x + trackBox.w / 2;
  const cy = trackBox.y + trackBox.h / 2;
  const px = radius / TRACK_RADIUS_M;
  const place = (s: number) => {
    const p = trackPoint(s);
    return { x: cx + p.x * px, y: cy - p.y * px };
  };

  const plot = makePlot(graph, [0, 100], [0, 11]);
  const start = place(0);

  const timeRef = useRef(0);
  const { activeKey: hovered, pointer } = useSceneHover(canvasRef, (x, y) => {
    const now = timeRef.current;
    if (plot.inside(x, y)) {
      const at = plot.xAt(x);
      if (at <= now && Math.abs(y - plot.y(lapAverageVelocity(speed, at))) < u(9)) return "averageVelocity";
      return Math.abs(y - plot.y(speed)) < u(9) ? "speed" : null;
    }
    const runner = place(speed * now);
    if (Math.hypot(x - runner.x, y - runner.y) < u(12)) return "speed";
    const dx = runner.x - start.x;
    const dy = runner.y - start.y;
    const len = Math.hypot(dx, dy);
    if (len > u(12)) {
      const along = ((x - start.x) * dx + (y - start.y) * dy) / len;
      const off = Math.abs((x - start.x) * dy - (y - start.y) * dx) / len;
      if (along > 0 && along < len && off < u(8)) return "displacement";
    }
    return Math.abs(Math.hypot(x - cx, y - cy) - radius) < u(9) ? "distance" : null;
  });

  // The slider sets the speed, so it picks out the same line and arrow.
  const activeKey = hovered === "pace" ? "speed" : hovered;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: lapTime,
    rate: RATE,
    draw: (now) => {
      timeRef.current = now;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      const s = speed * now;
      const runner = place(s);
      const angle = s / TRACK_RADIUS_M;

      // ── The track, and the part of it already run.
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = u(9);
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "distance" ? 4 : 2);
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, -angle, true);
      ctx.stroke();

      // ── Displacement: straight from the start to the runner.
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "displacement" ? 3 : 1.75);
      ctx.setLineDash([u(5), u(4)]);
      line(ctx, start.x, start.y, runner.x, runner.y);
      ctx.setLineDash([]);
      dot(ctx, start.x, start.y, u(4), tokens.textDim);

      // ── Velocity: along the track, the same length all the way round.
      const reach = radius * ARROW_PER_SPEED * speed;
      drawArrow(
        ctx,
        runner.x,
        runner.y,
        runner.x - Math.sin(angle) * reach,
        runner.y - Math.cos(angle) * reach,
        tokens.mint,
        u(activeKey === "speed" ? 3 : 2),
        u(8),
      );
      dot(ctx, runner.x, runner.y, u(6), tokens.cyan);
      if (activeKey === "speed") drawFocusRing(ctx, runner.x, runner.y, u(11), tokens.cyan, tokens.scale);
      drawLabel(ctx, t("track"), cx, cy + (Math.sin(angle) > 0 ? u(16) : -u(16)), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        align: "center",
        direction: "inherit",
      });

      // ── Speed and average velocity against time.
      drawFrame(pen, plot, {
        xTicks: niceTicks(0, 100, 5).ticks,
        yTicks: [0, 2, 4, 6, 8, 10],
        xTitle: t("timeAxis"),
        yTitle: t("speedAxis"),
        direction: "inherit",
      });
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(activeKey === "speed" ? 3 : 2);
      line(ctx, plot.x(0), plot.y(speed), plot.x(now), plot.y(speed));
      if (now > 0) {
        drawCurve(pen, plot, (at) => lapAverageVelocity(speed, at), {
          color: tokens.amber,
          width: u(activeKey === "averageVelocity" ? 3 : 2),
          to: now,
        });
      }
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(3)]);
      line(ctx, plot.x(lapTime), plot.top, plot.x(lapTime), plot.bottom);
      ctx.setLineDash([]);
      dot(ctx, plot.x(now), plot.y(speed), u(4), tokens.mint);
      dot(ctx, plot.x(now), plot.y(lapAverageVelocity(speed, now)), u(4), tokens.amber);

      if (pointer && plot.inside(pointer.x, pointer.y)) {
        const at = plot.xAt(pointer.x);
        if (at <= now) {
          const v = lapAverageVelocity(speed, at);
          drawProbe(pen, plot, at, v, tokens.amber, `${at.toFixed(0)} s`, v.toFixed(2));
        }
      }
    },
  });

  const now = Math.min(playback.time, lapTime);
  const distance = speed * now;
  return (
    <FigureShell
      containerRef={containerRef}
      canvasRef={canvasRef}
      width={width}
      height={height}
      aria={t("aria")}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("fast")} noteKey="fast" />
          <SceneReadout
            items={[
              { label: t("distance"), value: `${distance.toFixed(0)} m`, color: "var(--color-cyan)", guideKey: "distance" },
              { label: t("displacement"), value: `${lapDisplacement(distance).toFixed(0)} m`, color: "var(--color-amber)", guideKey: "displacement" },
              { label: t("speed"), value: `${speed.toFixed(1)} m/s`, color: "var(--color-mint)", guideKey: "speed" },
              { label: t("averageVelocity"), value: `${lapAverageVelocity(speed, now).toFixed(2)} m/s`, color: "var(--color-amber)", guideKey: "averageVelocity" },
            ]}
          />
        </>
      }
    >
      <SceneSlider
        label={t("pace")}
        guideKey="pace"
        value={speed}
        min={4}
        max={10}
        step={0.5}
        onChange={setSpeed}
        display={`${speed.toFixed(1)} m/s`}
      />
    </FigureShell>
  );
}
