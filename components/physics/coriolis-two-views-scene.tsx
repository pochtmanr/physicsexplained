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
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
  type ScenePlayback,
} from "@/components/physics/_shared";
import { turntablePosition, turntableThrow, turntableVelocity } from "@/lib/physics/coriolis";
import type { Vec2 } from "@/lib/physics/rotating-frame";

/** Radius of the turntable, m. */
const RADIUS = 1.5;
/** Fastest spin, turns per minute. Positive is anticlockwise seen from above. */
const SPIN_MAX = 15;
/** The roll is over in about a second, so it is shown slowed down. */
const RATE = 0.4;
/** Past the end of any roll: a finished roll stays finished when its speed changes. */
const END = 1e6;
const DEG = 180 / Math.PI;

/** Fixed decimals without a "-0.0". */
const fixed = (n: number, digits: number) => Math.abs(n).toFixed(digits);

/**
 * One ball rolled from the centre of a turntable at a target on its rim, drawn
 * twice: as seen from outside, and as seen by someone turning with the table.
 */
export function CoriolisTwoViewsScene() {
  const t = useTranslations("scenes.coriolisTwoViews");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 370,
    minHeight: 220,
    initialWidth: 640,
    fullView: "fill",
  });
  const [rpm, setRpm] = useState(10);
  const [speed, setSpeed] = useState(1.5);

  const spin = (rpm * 2 * Math.PI) / 60;
  const shot = turntableThrow(spin, speed, RADIUS);

  // ---- Layout ---- two discs side by side, names above, key below.
  const u = (n: number) => n * tokens.scale;
  const titleRow = u(24);
  const keyRow = u(26);
  const rim = Math.min(width / 4, (height - titleRow - keyRow) / 2) - u(15);
  const o = (n: number) => n * Math.min(2.6, Math.max(tokens.scale, rim / 146));
  const cy = titleRow + (height - titleRow - keyRow) / 2;
  const outside = width / 4;
  const riding = (3 * width) / 4;
  const pxPerM = rim / RADIUS;
  /** Metres from the centre, y up, to canvas px. */
  const place = (cx: number, p: Vec2) => ({ x: cx + p.x * pxPerM, y: cy - p.y * pxPerM });
  /** A point on the rim at `angle` anticlockwise from straight up. */
  const onRim = (angle: number): Vec2 => ({
    x: -RADIUS * Math.sin(angle),
    y: RADIUS * Math.cos(angle),
  });

  const playbackRef = useRef<ScenePlayback | null>(null);
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const time = Math.min(playbackRef.current?.getTime() ?? 0, shot.flightTime);
    const near = (p: Vec2, reach: number) => Math.hypot(x - p.x, y - p.y) <= reach;
    const ball = place(riding, turntablePosition(spin, speed, time));
    if (near(ball, u(16))) return "coriolis";
    if (near(place(outside, { x: 0, y: speed * time }), u(12))) return "speed";
    if (Math.abs(x - outside) <= u(8) && y < cy && y > cy - rim) return "speed";
    for (const cx of [outside, riding]) {
      const d = Math.hypot(x - cx, y - cy);
      if (Math.abs(d - rim) > u(10)) continue;
      // The stretch of rim between target and landing point.
      if (time >= shot.flightTime) {
        const turn = cx === outside ? shot.turned : 0;
        const angle = Math.atan2(cx - x, cy - y);
        const from = Math.min(turn, turn - shot.turned);
        const to = Math.max(turn, turn - shot.turned);
        if (angle >= from - 0.1 && angle <= to + 0.1) return "miss";
      }
      return cx === outside ? "turned" : null;
    }
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: shot.flightTime,
    rate: RATE,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const landed = time >= shot.flightTime;
      const tableFocused = activeKey === "turned" || activeKey === "spin";
      const pathFocused = activeKey === "speed";

      const disc = (cx: number, turn: number, name: string) => {
        drawLabel(ctx, name, cx, titleRow / 2, {
          bounds,
          color: tokens.textBright,
          font: tokens.fontLabel,
          align: "center",
          direction: "inherit",
        });
        // Four spokes painted on the table show how far it has turned.
        ctx.strokeStyle = hexToRgba(tokens.axes, 0.5);
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const end = place(cx, onRim(turn + (i * Math.PI) / 2));
          ctx.moveTo(cx, cy);
          ctx.lineTo(end.x, end.y);
        }
        ctx.stroke();
        ctx.strokeStyle = tableFocused ? tokens.textBright : tokens.axes;
        ctx.lineWidth = o(tableFocused ? 3 : 2);
        ctx.beginPath();
        ctx.arc(cx, cy, rim, 0, Math.PI * 2);
        ctx.stroke();

        // How far along the rim the ball came in from the target
        if (landed && shot.miss !== 0) {
          ctx.strokeStyle = tokens.magenta;
          ctx.lineWidth = o(activeKey === "miss" ? 6 : 4);
          ctx.beginPath();
          // Canvas angles run clockwise from the right.
          const target = -Math.PI / 2 - turn;
          ctx.arc(cx, cy, rim, target, target + shot.turned, shot.turned < 0);
          ctx.stroke();
        }

        const target = place(cx, onRim(turn));
        ctx.fillStyle = tokens.amber;
        ctx.beginPath();
        ctx.arc(target.x, target.y, o(6), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = tokens.textDim;
        ctx.beginPath();
        ctx.arc(cx, cy, o(3), 0, Math.PI * 2);
        ctx.fill();
      };

      const ballAt = (p: Vec2) => {
        ctx.fillStyle = tokens.cyan;
        ctx.beginPath();
        ctx.arc(p.x, p.y, o(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = tokens.bg1;
        ctx.lineWidth = u(1);
        ctx.stroke();
      };
      const usePathStyle = () => {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = o(pathFocused ? 3 : 2);
      };

      // ---- From outside: the table turns, the ball goes straight ----
      disc(outside, spin * time, t("outside"));
      const straight = place(outside, { x: 0, y: speed * time });
      usePathStyle();
      ctx.beginPath();
      ctx.moveTo(outside, cy);
      ctx.lineTo(straight.x, straight.y);
      ctx.stroke();
      ballAt(straight);
      if (pathFocused) drawFocusRing(ctx, straight.x, straight.y, o(5) + u(6), tokens.cyan, tokens.scale);

      // Which way the table turns, under the disc
      if (spin !== 0) {
        const r = rim + u(8);
        const sweep = 0.45;
        const dir = Math.sign(spin);
        const from = Math.PI / 2 + dir * sweep;
        const to = Math.PI / 2 - dir * sweep;
        const color = tableFocused ? tokens.textBright : tokens.textDim;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.arc(outside, cy, r, from, to, dir > 0);
        ctx.stroke();
        const tip = { x: outside + r * Math.cos(to), y: cy + r * Math.sin(to) };
        // Along the circle, in the direction of turning
        const along = { x: dir * Math.sin(to), y: -dir * Math.cos(to) };
        drawArrow(
          ctx,
          tip.x,
          tip.y,
          tip.x + along.x * u(7),
          tip.y + along.y * u(7),
          color,
          u(1.5),
          u(7),
        );
      }

      // ---- On the table: the target stays put, the ball curves ----
      disc(riding, 0, t("riding"));
      usePathStyle();
      ctx.beginPath();
      ctx.moveTo(riding, cy);
      for (let i = 1; i <= 60; i++) {
        const p = place(riding, turntablePosition(spin, speed, (time * i) / 60));
        ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      const curved = place(riding, turntablePosition(spin, speed, time));
      if (spin !== 0) {
        // The Coriolis acceleration: a right angle to the velocity on the table
        const v = turntableVelocity(spin, speed, time);
        const size = Math.hypot(v.x, v.y);
        const side = Math.sign(spin);
        const len = o(5) + u(20);
        const tip = {
          x: curved.x + (side * v.y * len) / size,
          y: curved.y + (side * v.x * len) / size,
        };
        const on = activeKey === "coriolis";
        drawArrow(ctx, curved.x, curved.y, tip.x, tip.y, tokens.magenta, u(on ? 3.5 : 2), u(8));
      }
      ballAt(curved);
      if (activeKey === "coriolis") {
        drawFocusRing(ctx, curved.x, curved.y, o(5) + u(6), tokens.magenta, tokens.scale);
      }

      // ---- Key ----
      let x = u(10);
      const y = height - keyRow / 2;
      for (const [name, color] of [
        [t("ball"), tokens.cyan],
        [t("target"), tokens.amber],
        [t("force"), tokens.magenta],
      ] as const) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x + u(4), y, u(4), 0, Math.PI * 2);
        ctx.fill();
        const box = drawLabel(ctx, name, x + u(13), y, {
          bounds,
          color: tokens.textLabel,
          font: tokens.fontHudSmall,
          direction: "inherit",
        });
        x = box.x + box.width + u(16);
      }
    },
  });
  playbackRef.current = playback;

  const side = rpm > 0 ? t("toRight") : rpm < 0 ? t("toLeft") : "";
  const withSide = (value: string) => (side ? `${value} ${side}` : value);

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("slow")} />
          <SceneReadout
            items={[
              {
                label: t("turned"),
                value: `${fixed(shot.turned * DEG, 0)}°`,
                guideKey: "turned",
              },
              {
                label: t("coriolis"),
                value: `${fixed(shot.coriolis, 2)} m/s²`,
                color: "var(--color-magenta)",
                guideKey: "coriolis",
              },
              {
                label: t("miss"),
                value: withSide(`${fixed(shot.miss, 2)} m`),
                color: "var(--color-magenta)",
                guideKey: "miss",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("spin")}
            guideKey="spin"
            value={rpm}
            min={-SPIN_MAX}
            max={SPIN_MAX}
            step={1}
            onChange={setRpm}
            display={`${rpm < 0 ? "−" : ""}${Math.abs(rpm)} ${t("rpm")}`}
          />
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={1}
            max={4}
            step={0.5}
            onChange={(v) => {
              setSpeed(v);
              if (playback.getTime() >= shot.flightTime) playback.seek(END);
            }}
            display={`${speed.toFixed(1)} m/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
