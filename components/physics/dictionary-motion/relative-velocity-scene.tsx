"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawLabel,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { meetingTime, observerVelocity, velocityFrom, type RoadFrame } from "@/lib/physics/dictionary-motion";
import { FigureShell } from "./figure-shell";

/** Length of the run, s, and the head start of car B, m. */
const T_MAX = 12;
const GAP_M = 100;
/** Distance between the posts beside the road, m. */
const POST_M = 50;
const FRAMES: readonly RoadFrame[] = ["road", "a", "b"];

/** Two cars on a straight road, watched from the road or from either car. */
export function RelativeVelocityScene() {
  const t = useTranslations("scenes.relativeVelocity");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 400,
    minHeight: 340,
    initialWidth: 640,
    fullView: "fill",
  });
  const [vA, setVA] = useState(30);
  const [vB, setVB] = useState(20);
  const [frame, setFrame] = useState<RoadFrame>("road");

  const observer = observerVelocity(frame, vA, vB);
  const seenA = velocityFrom(vA, observer);
  const seenB = velocityFrom(vB, observer);
  const seenRoad = velocityFrom(0, observer);
  const meet = meetingTime(vA, vB, GAP_M);
  // The observer's own starting point is the origin of the picture.
  const origin = frame === "b" ? GAP_M : 0;
  const lines = {
    a: (time: number) => -origin + seenA * time,
    b: (time: number) => GAP_M - origin + seenB * time,
    post: (time: number) => -origin + seenRoad * time,
  };

  const ends = [lines.a, lines.b, lines.post].flatMap((f) => [f(0), f(T_MAX)]);
  const lo = Math.min(...ends) - 40;
  const hi = Math.max(...ends) + 40;

  const u = (n: number) => n * tokens.scale;
  const roadY = u(44);
  const plot = makePlot(
    { left: u(48), right: width - u(16), top: u(92), bottom: height - u(40) },
    [0, T_MAX],
    [lo, hi],
  );
  const roadLeft = u(12);
  const roadRight = width - u(12);
  const roadX = (x: number) => roadLeft + ((x - lo) / (hi - lo)) * (roadRight - roadLeft);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < u(70)) return Math.abs(y - roadY) < u(24) ? "frame" : null;
    if (!plot.inside(x, y)) return null;
    const time = plot.xAt(x);
    if (meet !== null && meet <= T_MAX && Math.hypot(x - plot.x(meet), y - plot.y(lines.a(meet))) < u(10)) return "meeting";
    if (Math.abs(y - plot.y(lines.a(time))) < u(9)) return "seenA";
    if (Math.abs(y - plot.y(lines.b(time))) < u(9)) return "seenB";
    return Math.abs(y - plot.y(lines.post(time))) < u(9) ? "road" : null;
  });
  const onA = activeKey === "seenA" || activeKey === "speedA" || activeKey === "relative";
  const onB = activeKey === "seenB" || activeKey === "speedB" || activeKey === "relative";

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };

      // ── The road with its posts, sliding past if the observer is in a car.
      ctx.strokeStyle = activeKey === "frame" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(1.5);
      line(ctx, roadLeft, roadY + u(9), roadRight, roadY + u(9));
      ctx.lineWidth = u(1);
      const shift = lines.post(now);
      for (let k = Math.ceil((lo - shift) / POST_M); shift + k * POST_M <= hi; k++) {
        const x = roadX(shift + k * POST_M);
        line(ctx, x, roadY + u(9), x, roadY + u(k === 0 ? 24 : 16));
      }
      const car = (x: number, v: number, name: string, color: string, focused: boolean, lift: number, nameY: number) => {
        const cx = roadX(x);
        const y = roadY + lift;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(cx - u(10), y - u(5), u(20), u(9), u(3));
        ctx.fill();
        if (Math.abs(v) > 0.01) {
          const tip = Math.sign(v) * u(12 + Math.abs(v) * 0.7);
          drawArrow(ctx, cx + Math.sign(v) * u(11), y, cx + tip + Math.sign(v) * u(8), y, color, u(focused ? 3 : 2), u(7));
        }
        drawLabel(ctx, name, cx, nameY, { bounds, color, font: tokens.fontLabel, align: "center" });
      };
      // B is drawn first, a little higher, so that A can pass it.
      car(lines.b(now), seenB, "B", tokens.amber, onB, -u(3), u(14));
      car(lines.a(now), seenA, "A", tokens.cyan, onA, u(3), u(30));

      // ── Position against time, for this observer.
      drawFrame(pen, plot, {
        xTicks: [0, 2, 4, 6, 8, 10, 12],
        yTicks: niceTicks(lo, hi, 5).ticks,
        xTitle: t("timeAxis"),
        yTitle: t("positionAxis"),
        direction: "inherit",
      });
      drawCurve(pen, plot, lines.post, {
        color: tokens.textDim,
        width: u(activeKey === "road" ? 2.5 : 1.25),
        dash: [u(4), u(4)],
        samples: 1,
      });
      drawCurve(pen, plot, lines.b, { color: tokens.amber, width: u(onB ? 3 : 2), samples: 1 });
      drawCurve(pen, plot, lines.a, { color: tokens.cyan, width: u(onA ? 3 : 2), samples: 1 });
      if (meet !== null && meet <= T_MAX) {
        dot(ctx, plot.x(meet), plot.y(lines.a(meet)), u(activeKey === "meeting" ? 7 : 5), tokens.bg1, tokens.textBright, u(1.5));
      }
      ctx.strokeStyle = tokens.axes;
      ctx.setLineDash([u(2), u(3)]);
      ctx.lineWidth = 1;
      line(ctx, plot.x(now), plot.top, plot.x(now), plot.bottom);
      ctx.setLineDash([]);
      dot(ctx, plot.x(now), plot.y(lines.a(now)), u(4), tokens.cyan);
      dot(ctx, plot.x(now), plot.y(lines.b(now)), u(4), tokens.amber);

      if (pointer && plot.inside(pointer.x, pointer.y)) {
        const time = plot.xAt(pointer.x);
        const nearB = Math.abs(pointer.y - plot.y(lines.b(time))) < Math.abs(pointer.y - plot.y(lines.a(time)));
        const f = nearB ? lines.b : lines.a;
        drawProbe(pen, plot, time, f(time), nearB ? tokens.amber : tokens.cyan, `${time.toFixed(1)} s`, `${fixed(f(time), 0)} m`);
      }
    },
  });

  const signed = (v: number) => `${fixed(v, 0)} m/s`;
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
              { label: t("seenA"), value: signed(seenA), color: "var(--color-cyan)", guideKey: "seenA" },
              { label: t("seenB"), value: signed(seenB), color: "var(--color-amber)", guideKey: "seenB" },
              { label: t("seenRoad"), value: signed(seenRoad), guideKey: "road" },
              { label: t("relative"), value: signed(seenA - seenB), guideKey: "relative" },
              { label: t("meeting"), value: meet === null ? "—" : `${meet.toFixed(1)} s`, guideKey: "meeting" },
            ]}
          />
        </>
      }
    >
      <ChoiceRow
        guideKey="frame"
        value={frame}
        onChange={setFrame}
        options={FRAMES.map((id) => ({ id, label: t(`frames.${id}`) }))}
      />
      <SceneSlider
        label={t("speedA")}
        guideKey="speedA"
        value={vA}
        min={0}
        max={40}
        step={1}
        onChange={setVA}
        display={signed(vA)}
      />
      <SceneSlider
        label={t("speedB")}
        guideKey="speedB"
        value={vB}
        min={-40}
        max={40}
        step={1}
        onChange={setVB}
        display={signed(vB)}
      />
    </FigureShell>
  );
}
