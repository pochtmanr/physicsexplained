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
import { turntablePosition, turntableVelocity } from "@/lib/physics/coriolis";
import { centrifugalAccel2D, coriolisAccel2D, type Vec2 } from "@/lib/physics/rotating-frame";

/** Side of the drawing at full inline size, in px. */
const BASE_SIZE = 400;
/** Radius of the turntable, m. */
const RADIUS = 1.6;
/** Speed of the ball from outside, m/s. */
const SPEED = 0.8;
/** One roll, from the centre to the rim, s. */
const FLIGHT_TIME = RADIUS / SPEED;
const SPIN_MAX = 2;
/** The longest arrow of a run, as a share of the turntable's radius. */
const ARROW_SHARE = 0.45;

const signed = (n: number) => `${n < 0 ? "−" : ""}${Math.abs(n).toFixed(1)}`;

/** FIG.06b — a ball rolled outwards on a turntable: both descriptions in one drawing. */
export function CoriolisTurntableScene() {
  const t = useTranslations("scenes.coriolisTurntable");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.05,
    maxHeight: BASE_SIZE,
    minHeight: 280,
    initialWidth: BASE_SIZE,
    fullView: "fill",
  });
  const [omega, setOmega] = useState(1.4);

  // The turntable above, two legend rows below it.
  const u = (n: number) => n * tokens.scale;
  const legendRows = u(38);
  const cx = width / 2;
  const cy = (height - legendRows) / 2;
  const rimR = Math.min(width / 2, cy) - u(18);
  const o = (n: number) => n * Math.min(2.6, Math.max(tokens.scale, rimR / 163));
  const pxPerM = rimR / RADIUS;
  /** Metres, y up as seen from above. The ball is rolled straight up the picture. */
  const place = (p: Vec2) => ({ x: cx + p.x * pxPerM, y: cy - p.y * pxPerM });
  const legendX = Math.max(u(10), cx - rimR);
  const legendLabY = height - u(28);
  const legendRotY = height - u(12);

  const at = (time: number) => {
    const r = turntablePosition(omega, SPEED, time);
    const v = turntableVelocity(omega, SPEED, time);
    return {
      r,
      coriolis: coriolisAccel2D({ omegaZ: omega }, v),
      centrifugal: centrifugalAccel2D({ omegaZ: omega }, r),
    };
  };
  // Both arrows on one scale, set by the largest value of the run.
  const last = at(FLIGHT_TIME).coriolis;
  const largest = Math.hypot(last.x, last.y);
  const arrowTip = (from: { x: number; y: number }, a: Vec2) => {
    const s = largest > 0 ? (ARROW_SHARE * rimR) / largest : 0;
    return { x: from.x + a.x * s, y: from.y - a.y * s };
  };

  const playbackRef = useRef<ScenePlayback | null>(null);
  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const time = playbackRef.current?.getTime() ?? 0;
    const near = (p: { x: number; y: number }, reach: number) =>
      Math.hypot(px - p.x, py - p.y) <= reach;
    const now = at(time);
    const ball = place(now.r);
    for (const key of ["centrifugal", "coriolis"] as const) {
      const tip = arrowTip(ball, now[key]);
      if (near(tip, u(9)) || near({ x: (ball.x + tip.x) / 2, y: (ball.y + tip.y) / 2 }, u(9))) return key;
    }
    if (py > height - legendRows) {
      if (Math.abs(py - legendLabY) <= u(8)) return "v0";
      if (Math.abs(py - legendRotY) <= u(8)) return "path";
    }
    if (Math.abs(px - cx) <= u(9) && py <= cy && py >= place({ x: 0, y: SPEED * time }).y - u(9)) return "v0";
    for (let i = 0; i <= 60; i++) {
      if (near(place(turntablePosition(omega, SPEED, (time * i) / 60)), u(9))) return "path";
    }
    if (Math.abs(Math.hypot(px - cx, py - cy) - rimR) <= u(9)) return "omega";
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: FLIGHT_TIME,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };

      const rimFocused = activeKey === "omega";
      ctx.strokeStyle = rimFocused ? tokens.textBright : tokens.axes;
      ctx.lineWidth = o(rimFocused ? 3 : 2);
      ctx.beginPath();
      ctx.arc(cx, cy, rimR, 0, Math.PI * 2);
      ctx.stroke();

      // Which way the table turns: a short arrow outside the rim.
      if (omega !== 0) {
        const dir = Math.sign(omega);
        const spinR = rimR + u(9);
        const middle = -2.4;
        const [from, to] = [middle + dir * 0.2, middle - dir * 0.2];
        const color = rimFocused ? tokens.textBright : tokens.textDim;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.arc(cx, cy, spinR, from, to, dir > 0);
        ctx.stroke();
        const tip = { x: cx + spinR * Math.cos(to), y: cy + spinR * Math.sin(to) };
        drawArrow(
          ctx,
          tip.x,
          tip.y,
          tip.x + dir * Math.sin(to) * u(8),
          tip.y - dir * Math.cos(to) * u(8),
          color,
          u(1.5),
          u(8),
        );
      }

      // Lines painted on the table
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(cx - rimR, cy);
      ctx.lineTo(cx + rimR, cy);
      ctx.moveTo(cx, cy - rimR);
      ctx.lineTo(cx, cy + rimR);
      ctx.stroke();
      ctx.setLineDash([]);

      const focus = activeKey === "v0" ? "lab" : activeKey === "path" ? "rot" : null;
      const pathStyle = (which: "lab" | "rot", color: string) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = o(focus === which ? 3 : 2);
        ctx.globalAlpha = focus !== null && focus !== which ? 0.35 : 1;
      };
      const now = at(time);
      const lab = place({ x: 0, y: SPEED * time });
      const rot = place(now.r);

      pathStyle("lab", tokens.cyan);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(lab.x, lab.y);
      ctx.stroke();
      pathStyle("rot", tokens.textBright);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      for (let i = 1; i <= 120; i++) {
        const p = place(turntablePosition(omega, SPEED, (time * i) / 120));
        ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.fillStyle = tokens.textDim;
      ctx.beginPath();
      ctx.arc(cx, cy, o(3), 0, Math.PI * 2);
      ctx.fill();

      const ball = (p: { x: number; y: number }, color: string) => {
        ctx.fillStyle = color;
        ctx.shadowColor = hexToRgba(color, 0.55);
        ctx.shadowBlur = o(8);
        ctx.beginPath();
        ctx.arc(p.x, p.y, o(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      };
      ball(lab, tokens.cyan);
      for (const [key, color] of [
        ["centrifugal", tokens.amber],
        ["coriolis", tokens.magenta],
      ] as const) {
        const tip = arrowTip(rot, now[key]);
        if (Math.hypot(tip.x - rot.x, tip.y - rot.y) < u(7)) continue;
        drawArrow(ctx, rot.x, rot.y, tip.x, tip.y, color, u(activeKey === key ? 3.5 : 2), u(8));
      }
      ball(rot, tokens.textBright);

      if (activeKey === "coriolis" || activeKey === "centrifugal" || activeKey === "path") {
        drawFocusRing(ctx, rot.x, rot.y, o(5) + u(6), tokens.textBright, tokens.scale);
      }
      if (activeKey === "v0") {
        drawFocusRing(ctx, lab.x, lab.y, o(5) + u(6), tokens.cyan, tokens.scale);
      }

      for (const [text, y, color] of [
        [t("legendLab"), legendLabY, tokens.cyan],
        [t("legendRotating"), legendRotY, tokens.textBright],
      ] as const) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(legendX + u(4), y, u(4), 0, Math.PI * 2);
        ctx.fill();
        drawLabel(ctx, text, legendX + u(14), y, {
          bounds,
          color: tokens.textLabel,
          font: tokens.fontHudSmall,
          direction: "inherit",
        });
      }
    },
  });
  playbackRef.current = playback;

  const now = at(playback.time);
  const size = (a: Vec2) => `${Math.hypot(a.x, a.y).toFixed(2)} m/s²`;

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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              {
                label: "v₀",
                value: `${SPEED.toFixed(1)} m/s`,
                color: "var(--color-cyan)",
                guideKey: "v0",
              },
              {
                label: t("coriolis"),
                value: size(now.coriolis),
                color: "var(--color-magenta)",
                guideKey: "coriolis",
              },
              {
                label: t("centrifugal"),
                value: size(now.centrifugal),
                color: "var(--color-amber)",
                guideKey: "centrifugal",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("omega")}
            guideKey="omega"
            value={omega}
            min={-SPIN_MAX}
            max={SPIN_MAX}
            step={0.1}
            onChange={(v) => setOmega(Math.round(v * 10) / 10)}
            display={`${signed(omega)} rad/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
