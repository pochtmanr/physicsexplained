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
import {
  FIRST_SLOPE,
  TRACK_HEIGHT,
  ballOnTrack,
  climbDistance,
  climbTime,
  footTime,
} from "@/lib/physics/dictionary-forces";
import { drawAxes, drawCurve, drawGuidelines, drawPoint, graphOn } from "./force-graph";

const toRad = (deg: number) => (deg * Math.PI) / 180;
/** Angles of the second slope, degrees; the other ones are drawn faintly. */
const ANGLES = [0, 10, 20, 30, 40, 50, 60];
const STEP = 10;
/** End of the time axis, s: just after the longest climb. */
const TIME_END = 4.4;
const SPEED_MAX = 4.2;
/** The track that is shown, m from the foot of the first slope. */
const X_MIN = -TRACK_HEIGHT / Math.tan(FIRST_SLOPE) - 0.25;
const X_MAX = TRACK_HEIGHT / Math.tan(toRad(STEP)) + 0.3;

/** Galileo's argument for inertia: a ball rolls down one slope and up another, which can be lowered until it is level. */
export function TwoSlopesScene() {
  const t = useTranslations("scenes.twoSlopes");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 400,
    minHeight: 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const [deg, setDeg] = useState(30);
  const rise = toRad(deg);
  const duration = deg === 0 ? TIME_END : footTime() + climbTime(rise);

  const u = (n: number) => n * tokens.scale;
  const trackH = height * 0.44;
  const r = u(7);
  const pxPerMetre = Math.min((width - u(20)) / (X_MAX - X_MIN), (trackH - u(44)) / TRACK_HEIGHT);
  const left = (width - (X_MAX - X_MIN) * pxPerMetre) / 2;
  const groundY = trackH - u(14);
  const sx = (x: number) => left + (x - X_MIN) * pxPerMetre;
  const sy = (h: number) => groundY - h * pxPerMetre;
  const g = graphOn(
    { x: u(42), y: trackH + u(24), w: width - u(58), h: height - trackH - u(24 + 40) },
    [0, TIME_END],
    [0, SPEED_MAX],
  );
  /** Centre of the ball, resting on the track. */
  const ballAt = (time: number) => {
    const s = ballOnTrack(time, rise);
    const a = s.x < 0 ? FIRST_SLOPE : -rise;
    return { x: sx(s.x) + r * Math.sin(a), y: sy(s.height) - r * Math.cos(a) };
  };

  const timeRef = useRef(0);
  const hover = useSceneHover(canvasRef, (px, py) => {
    if (g.inside(px, py)) {
      const at = g.xAt(px);
      return at <= duration && Math.abs(py - g.py(ballOnTrack(at, rise).speed)) < u(9) ? "speed" : null;
    }
    const b = ballAt(timeRef.current);
    if (Math.hypot(px - b.x, py - b.y) < r + u(8)) return "speed";
    if (Math.abs(py - sy(TRACK_HEIGHT)) < u(7)) return "height";
    if (px > sx(0) && py < groundY + u(10) && py > sy(TRACK_HEIGHT)) return "rise";
    return null;
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration,
    draw: (time) => {
      timeRef.current = time;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      /** A slope of angle `a` from the foot up to the starting height, or level to the edge. */
      const slope = (a: number) =>
        a === 0
          ? line(sx(0), sy(0), sx(X_MAX), sy(0))
          : line(sx(0), sy(0), sx(TRACK_HEIGHT / Math.tan(a)), sy(TRACK_HEIGHT));

      // ── The starting height and the other slopes.
      const onHeight = key === "height";
      ctx.strokeStyle = onHeight ? tokens.mint : tokens.axes;
      ctx.lineWidth = u(onHeight ? 2 : 1);
      ctx.setLineDash([u(5), u(4)]);
      line(sx(X_MIN), sy(TRACK_HEIGHT), sx(X_MAX), sy(TRACK_HEIGHT));
      ctx.setLineDash([]);
      ctx.strokeStyle = hexToRgba(tokens.axes, key === "rise" ? 0.7 : 0.35);
      ctx.lineWidth = 1;
      for (const a of ANGLES) if (a !== deg) slope(toRad(a));

      // ── The track of this run.
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(2.5);
      ctx.lineCap = "round";
      line(sx(-TRACK_HEIGHT / Math.tan(FIRST_SLOPE)), sy(TRACK_HEIGHT), sx(0), sy(0));
      ctx.strokeStyle = key === "rise" || key === "distance" ? tokens.cyan : tokens.textDim;
      slope(rise);
      ctx.lineCap = "butt";
      // High enough to clear the ball, which stops under it on the 10° slope.
      drawLabel(ctx, t("startHeight"), sx(X_MAX), sy(TRACK_HEIGHT) - u(21), {
        bounds,
        color: onHeight ? tokens.mint : tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
        direction: "inherit",
      });

      // ── The ball, with a mark that shows it rolling.
      const b = ballAt(time);
      if (b.x - r < width) {
        const now = ballOnTrack(time, rise);
        const gone = (now.x < 0 ? (TRACK_HEIGHT - now.height) / Math.sin(FIRST_SLOPE) : TRACK_HEIGHT / Math.sin(FIRST_SLOPE) + now.along) * pxPerMetre;
        ctx.fillStyle = tokens.cyan;
        ctx.beginPath();
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = tokens.bg;
        ctx.lineWidth = u(1.5);
        line(b.x, b.y, b.x + r * Math.cos(gone / r), b.y + r * Math.sin(gone / r));
        if (key === "speed") drawFocusRing(ctx, b.x, b.y, r + u(5), tokens.cyan, tokens.scale);
      }

      // ── Speed against time; faint for the other slopes.
      drawAxes(ctx, tokens, bounds, g, { x: t("timeAxis"), y: t("speedAxis") });
      for (const a of ANGLES) {
        if (a === deg) continue;
        const end = a === 0 ? TIME_END : footTime() + climbTime(toRad(a));
        drawCurve(ctx, g, (at) => ballOnTrack(at, toRad(a)).speed, {
          color: hexToRgba(tokens.axes, 0.55),
          width: 1,
          from: footTime(),
          to: Math.min(end, TIME_END),
        });
      }
      drawCurve(ctx, g, (at) => ballOnTrack(at, rise).speed, {
        color: hexToRgba(tokens.cyan, 0.4),
        width: u(1.5),
        dash: [u(4), u(4)],
        to: Math.min(duration, TIME_END),
      });
      drawCurve(ctx, g, (at) => ballOnTrack(at, rise).speed, { color: tokens.cyan, width: u(key === "speed" ? 3 : 2.2), to: Math.min(time, TIME_END) });
      const px = g.px(Math.min(time, TIME_END));
      if (key === "scrub") {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(2), u(3)]);
        line(px, g.y, px, g.y + g.h);
        ctx.setLineDash([]);
      }
      drawPoint(ctx, px, g.py(ballOnTrack(time, rise).speed), u(4.5), tokens.textBright);

      const p = hover.pointer;
      if (p && g.inside(p.x, p.y)) {
        const at = Math.min(g.xAt(p.x), duration);
        const v = ballOnTrack(at, rise).speed;
        drawGuidelines(ctx, tokens, bounds, g, { x: at, y: v, xText: `${at.toFixed(2)} s`, yText: `${v.toFixed(2)} m/s`, color: tokens.cyan });
      }
    },
  });

  const now = ballOnTrack(playback.time, rise);
  const reach = climbDistance(rise);
  // Keep the ball at the same share of its run when the slope changes.
  const changeAngle = (next: number) => {
    const nextDuration = next === 0 ? TIME_END : footTime() + climbTime(toRad(next));
    const time = playback.getTime();
    if (time > footTime()) {
      const share = (time - footTime()) / (duration - footTime());
      playback.seek(footTime() + share * (nextDuration - footTime()));
    }
    setDeg(next);
  };

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("speed"), value: `${now.speed.toFixed(2)} m/s`, color: "var(--color-cyan)", guideKey: "speed" },
              { label: t("height"), value: `${now.height.toFixed(2)} m`, color: "var(--color-mint)", guideKey: "height" },
              { label: t("distance"), value: Number.isFinite(reach) ? `${reach.toFixed(2)} m` : "∞", guideKey: "distance" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("rise")}
            guideKey="rise"
            value={deg}
            min={0}
            max={60}
            step={STEP}
            onChange={changeAngle}
            onCommit={() => {
              if (playback.status === "ended") playback.replay();
            }}
            display={`${deg}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
