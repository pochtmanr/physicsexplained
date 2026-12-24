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
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  type ScenePlayback,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  cannonShot,
  shotAngle,
  shotPoint,
  shotVelocity,
  type Shot,
} from "@/lib/physics/circular-dynamics";
import { orbitalVelocity } from "@/lib/physics/circular-motion";
import { EARTH_RADIUS_M, GM_EARTH_SI } from "@/lib/physics/constants";

/** Inline canvas height at which the figure has its reference proportions. */
const REF_H = 360;
/** Height of the imaginary mountain, m. */
const MOUNTAIN_M = 250e3;
/** Muzzle speed: slider range and start, km/s. */
const SPEED_MIN = 5;
const SPEED_MAX = 9;
const SPEED_START = 7;
/** Slower and faster shots drawn faintly for comparison, km/s. */
const OTHER_SHOTS = [5, 6, 7, 7.5].map((v) => cannonShot(v * 1000, MOUNTAIN_M));
/** Minutes of flight shown per second of animation. */
const MINUTES_PER_SECOND = 12;
/** A short flight is slowed down so that it still lasts this long, seconds. */
const RUN_MIN = 2;

const V_CIRCLE = orbitalVelocity(EARTH_RADIUS_M + MOUNTAIN_M, GM_EARTH_SI);

/** Points along the whole path of a shot, metres from the Earth's centre. */
function pathOf(shot: Shot) {
  const n = 240;
  return Array.from({ length: n + 1 }, (_, i) => shotPoint(shot, (shot.sweep * i) / n));
}
const OTHER_PATHS = OTHER_SHOTS.map(pathOf);

/**
 * FIG.04e — Newton's cannon. A ball fired horizontally from a mountain top 250 km
 * high, real sizes and speeds, no air: it lands farther and farther away, then
 * goes round, then swings out on an ellipse. The drawing zooms out to hold it.
 */
export function NewtonsCannonScene() {
  const t = useTranslations("scenes.newtonsCannon");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.75,
    maxHeight: REF_H,
    minHeight: 260,
    initialWidth: 480,
    fullView: "fill",
  });
  const playbackRef = useRef<ScenePlayback | null>(null);

  const [speed, setSpeed] = useState(SPEED_START);
  const shot = useMemo(() => cannonShot(speed * 1000, MOUNTAIN_M), [speed]);
  const path = useMemo(() => pathOf(shot), [shot]);
  const minutes = shot.time / 60;
  const run = Math.max(RUN_MIN, minutes / MINUTES_PER_SECOND);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / REF_H));
  const o = (n: number) => n * objectScale;

  // The scale is set by the path: the gun near the top, the far end of the
  // path (or the far side of the Earth) near the bottom, and room at the sides.
  const top = u(30);
  const bottom = u(16);
  const far = Math.max(EARTH_RADIUS_M, shot.kind === "lands" ? 0 : (shot.r0 * (1 + shot.e)) / (1 - shot.e));
  const halfWidth = Math.max(EARTH_RADIUS_M + MOUNTAIN_M, ...path.map((p) => Math.abs(p.x)));
  const ppm = Math.min((height - top - bottom) / (shot.r0 + far), (width / 2 - u(16)) / halfWidth);
  const cx = width / 2;
  const cy = top + shot.r0 * ppm + (height - top - bottom - (shot.r0 + far) * ppm) / 2;
  const earthR = EARTH_RADIUS_M * ppm;
  const toPx = (p: { x: number; y: number }) => ({ x: cx + p.x * ppm, y: cy - p.y * ppm });
  const gun = toPx({ x: 0, y: shot.r0 });

  const phaseAt = (time: number) => shotAngle(shot, shot.time * Math.min(1, time / run));

  // The ball or the gun (the muzzle speed), the landing point, the path, the
  // comparison shots, the Earth (the speed of the circular orbit).
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const near = (p: { x: number; y: number }, reach: number) => Math.hypot(x - p.x, y - p.y) <= reach;
    if (near(toPx(shotPoint(shot, phaseAt(playbackRef.current?.getTime() ?? 0))), o(4) + u(7))) return "gravity";
    if (near(gun, u(12))) return "muzzle";
    if (shot.range !== null && near(toPx(path[path.length - 1]!), u(10))) return "range";
    if (path.some((p) => near(toPx(p), u(7)))) return "regime";
    if (OTHER_PATHS.some((other) => other.some((p) => near(toPx(p), u(5))))) return "others";
    return Math.hypot(x - cx, y - cy) <= earthR ? "circle" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: run,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const trace = (points: readonly { x: number; y: number }[]) => {
        ctx.beginPath();
        points.forEach((p, i) => {
          const q = toPx(p);
          if (i === 0) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        });
        ctx.stroke();
      };

      // The Earth
      ctx.fillStyle = hexToRgba(tokens.blue, 0.12);
      ctx.beginPath();
      ctx.arc(cx, cy, earthR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = tokens.blue;
      ctx.lineWidth = u(1.5);
      ctx.stroke();

      // The mountain, as high as it is meant to be
      const foot = toPx({ x: 0, y: EARTH_RADIUS_M });
      const half = Math.max(u(5), foot.y - gun.y);
      ctx.fillStyle = hexToRgba(tokens.axes, 0.6);
      ctx.beginPath();
      ctx.moveTo(gun.x, gun.y);
      ctx.lineTo(gun.x + half, foot.y + (half * half) / (2 * earthR) + 1);
      ctx.lineTo(gun.x - half, foot.y + (half * half) / (2 * earthR) + 1);
      ctx.closePath();
      ctx.fill();

      // Comparison shots, slower and faster
      const othersOn = activeKey === "others";
      ctx.strokeStyle = hexToRgba(tokens.axes, othersOn ? 1 : 0.4);
      ctx.lineWidth = othersOn ? u(1.5) : 1;
      ctx.setLineDash([u(3), u(3)]);
      OTHER_PATHS.forEach(trace);
      ctx.setLineDash([]);

      // The circular orbit from the same mountain, while it is pointed at
      const circleOn = activeKey === "circle";
      if (circleOn) {
        ctx.strokeStyle = tokens.mint;
        ctx.lineWidth = u(2);
        ctx.setLineDash([u(5), u(4)]);
        ctx.beginPath();
        ctx.arc(cx, cy, shot.r0 * ppm, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // This shot
      const stroke = shot.kind === "lands" ? tokens.amber : tokens.mint;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = u(activeKey === "regime" ? 3.5 : 2);
      trace(path);
      ctx.lineWidth = 1;
      if (shot.range !== null) {
        const end = toPx(path[path.length - 1]!);
        ctx.fillStyle = stroke;
        ctx.beginPath();
        ctx.arc(end.x, end.y, u(3), 0, Math.PI * 2);
        ctx.fill();
        if (activeKey === "range") {
          drawFocusRing(ctx, end.x, end.y, u(9), stroke, scale);
          // The distance is measured along the ground
          ctx.strokeStyle = stroke;
          ctx.lineWidth = u(4);
          ctx.beginPath();
          ctx.arc(cx, cy, earthR, -Math.PI / 2, -Math.PI / 2 + shot.sweep);
          ctx.stroke();
          ctx.lineWidth = 1;
        }
      }

      // The barrel, level, at the top of the mountain
      ctx.fillStyle = activeKey === "muzzle" ? tokens.textBright : tokens.textDim;
      ctx.fillRect(gun.x - u(6), gun.y - u(5), u(14), u(5));
      if (activeKey === "muzzle") drawFocusRing(ctx, gun.x, gun.y - u(2), u(13), tokens.textBright, scale);

      // The ball, with its velocity and the pull of the Earth
      const phi = phaseAt(time);
      const ball = toPx(shotPoint(shot, phi));
      const w = shotVelocity(shot, phi);
      const vPx = o(5.5) / 1000;
      drawArrow(ctx, ball.x, ball.y, ball.x + w.x * vPx, ball.y - w.y * vPx, tokens.cyan, u(2), u(6));
      const gLen = o(26);
      const gx = -Math.sin(phi);
      const gy = Math.cos(phi);
      const gOn = activeKey === "gravity";
      drawArrow(ctx, ball.x, ball.y, ball.x + gx * gLen, ball.y + gy * gLen, tokens.magenta, u(gOn ? 3.5 : 2), u(6));
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, o(4), 0, Math.PI * 2);
      ctx.fill();
      if (gOn) drawFocusRing(ctx, ball.x, ball.y, o(4) + u(6), tokens.magenta, scale);

      const symbol = { bounds, align: "center", font: tokens.fontHud, plate: tokens.bg1, scale } as const;
      const vLen = Math.hypot(w.x, w.y);
      const vGap = vLen * vPx + u(11);
      drawLabel(ctx, "v", ball.x + (w.x / vLen) * vGap, ball.y - (w.y / vLen) * vGap, {
        ...symbol,
        color: tokens.cyan,
      });
      drawLabel(ctx, "g", ball.x + gx * (gLen + u(11)), ball.y + gy * (gLen + u(11)), {
        ...symbol,
        color: tokens.magenta,
      });
      drawLabel(ctx, t("earth"), cx, cy, {
        bounds,
        color: circleOn ? tokens.textBright : tokens.textLabel,
        align: "center",
        direction: "inherit",
        font: tokens.fontHudSmall,
      });
    },
  });
  // The hit test runs between renders and needs the live clock.
  playbackRef.current = playback;

  const pathColor = shot.kind === "lands" ? "var(--color-amber)" : "var(--color-mint)";
  const compression = Math.round(shot.time / run / 10) * 10;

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
          <SceneControls
            playback={playback}
            scrub
            scrubKey="scrub"
            noteKey="scrub"
            note={t("fast", { n: compression })}
          />
          <SceneReadout
            items={[
              { label: t("path"), value: t(shot.kind), color: pathColor, guideKey: "regime" },
              shot.range === null
                ? { label: t("oneTurn"), value: `${minutes.toFixed(0)} min`, guideKey: "range" }
                : {
                    label: t("range"),
                    value: `${Math.round(shot.range / 1e4) * 10} km, ${minutes.toFixed(1)} min`,
                    color: pathColor,
                    guideKey: "range",
                  },
              {
                label: t("circleSpeed"),
                value: `${(V_CIRCLE / 1000).toFixed(2)} km/s`,
                guideKey: "circle",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("muzzle")}
            guideKey="muzzle"
            value={speed}
            min={SPEED_MIN}
            max={SPEED_MAX}
            step={0.01}
            onChange={setSpeed}
            display={`${speed.toFixed(2)} km/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
