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
import { g_SI } from "@/lib/physics/constants";
import { centrifugalAccel2D, coriolisAccel2D, type Vec2 } from "@/lib/physics/rotating-frame";
import {
  stationInside,
  stationInsideVelocity,
  stationOutside,
  stationThrow,
  turnedAxes,
} from "@/lib/physics/spinning-platform";

/** Radii of the station to choose from, m. */
const RADII = [5, 10, 20, 50, 100, 250] as const;
/** The part of the floor shown inside, m: x from −1.6 to 4.4, y up to 3.6. */
const WINDOW = { left: 1.6, right: 4.4, top: 3.6 };
/** Height of the person drawn beside the throw, m. */
const PERSON = 1.7;
/** Metres of arrow for each m/s² of acceleration. */
const ARROW_M = 0.045;
/** A throw lasts about a second, so it is shown at half speed. */
const RATE = 0.5;
/** Past the end of any throw: a finished throw stays finished when a slider moves. */
const END = 1e6;

/**
 * FIG.06c — a ball thrown straight up in a spinning station. From outside it
 * crosses a chord at constant speed; inside it comes down away from the thrower.
 */
export function RotatingProjectileScene() {
  const t = useTranslations("scenes.rotatingProjectile");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: 420,
    minHeight: 420,
    initialWidth: 700,
    fullView: "fill",
  });
  const [radiusIndex, setRadiusIndex] = useState(2);
  const [speed, setSpeed] = useState(5);
  const radius = RADII[radiusIndex]!;
  const shot = stationThrow(radius, speed);

  // ---- Layout ---- outside view, then inside view.
  const u = (n: number) => n * tokens.scale;
  const stacked = width < height * 1.25;
  const panelW = stacked ? width : width / 2;
  const panelH = stacked ? height / 2 : height;
  const titleRow = u(24);
  const keyRow = u(22);
  const ring = {
    cx: panelW / 2,
    cy: titleRow + (panelH - titleRow) / 2,
    r: Math.min(panelW / 2, (panelH - titleRow) / 2) - u(16),
  };
  const insideTop = stacked ? panelH : 0;
  const insideCx = stacked ? width / 2 : panelW * 1.5;
  // Below the floor: room for the centrifugal arrow, then the key.
  const roomH = panelH - titleRow - keyRow - u(8);
  const drawnM = WINDOW.top + ARROW_M * g_SI;
  const pxPerM = Math.min((panelW - u(12)) / (WINDOW.left + WINDOW.right), roomH / drawnM);
  const floor = {
    x: insideCx + ((WINDOW.left - WINDOW.right) / 2) * pxPerM,
    y: insideTop + titleRow + (roomH - drawnM * pxPerM) / 2 + WINDOW.top * pxPerM,
  };
  const o = (n: number) => n * Math.min(2.4, Math.max(tokens.scale, ring.r / 170));

  const ringPx = (p: Vec2) => ({
    x: ring.cx + (p.x / radius) * ring.r,
    y: ring.cy - (p.y / radius) * ring.r,
  });
  /** From metres measured from the axis to the inside picture, whose origin is the thrower's feet. */
  const insidePx = (p: Vec2) => ({
    x: floor.x + p.x * pxPerM,
    y: floor.y - (p.y + radius) * pxPerM,
  });
  /** A place on the floor `s` metres along it from the thrower. */
  const floorAt = (s: number) =>
    insidePx({ x: radius * Math.sin(s / radius), y: -radius * Math.cos(s / radius) });

  const at = (time: number) => {
    const inside = stationInside(radius, speed, time);
    return {
      outside: stationOutside(radius, speed, time),
      inside,
      coriolis: coriolisAccel2D({ omegaZ: shot.spin }, stationInsideVelocity(radius, speed, time)),
      centrifugal: centrifugalAccel2D({ omegaZ: shot.spin }, inside),
    };
  };
  const arrowTip = (from: { x: number; y: number }, a: Vec2) => ({
    x: from.x + a.x * ARROW_M * pxPerM,
    y: from.y - a.y * ARROW_M * pxPerM,
  });

  const playbackRef = useRef<ScenePlayback | null>(null);
  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const time = Math.min(playbackRef.current?.getTime() ?? 0, shot.flightTime);
    const now = at(time);
    const ball = insidePx(now.inside);
    for (const key of ["coriolis", "centrifugal"] as const) {
      const tip = arrowTip(ball, now[key]);
      if (Math.hypot(px - (ball.x + tip.x) / 2, py - (ball.y + tip.y) / 2) <= u(12)) return key;
    }
    const end = floorAt(shot.miss);
    if (px >= floor.x - u(6) && px <= end.x + u(6) && py >= Math.min(end.y, floor.y) - u(8) && py <= floor.y + u(10)) {
      if (insideTop <= py && (stacked || px > panelW)) return "miss";
    }
    if (Math.abs(Math.hypot(px - ring.cx, py - ring.cy) - ring.r) <= u(10)) return "spin";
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
      const title = {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        align: "center",
        direction: "inherit",
      } as const;
      const now = at(time);
      const turned = shot.spin * time;
      const landed = time >= shot.flightTime;
      const dot = (p: { x: number; y: number }, r: number, color: string) => {
        ctx.fillStyle = color;
        ctx.shadowColor = hexToRgba(color, 0.5);
        ctx.shadowBlur = o(6);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      };

      // ---- From outside: the station turns, the ball goes straight ----
      drawLabel(ctx, t("outside"), ring.cx, titleRow / 2 + u(2), title);
      const spinOn = activeKey === "spin" || activeKey === "radius";
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const end = ringPx(turnedAxes({ x: 0, y: -radius }, -turned - (i * Math.PI) / 2));
        ctx.moveTo(ring.cx, ring.cy);
        ctx.lineTo(end.x, end.y);
      }
      ctx.stroke();
      ctx.strokeStyle = spinOn ? tokens.textBright : tokens.axes;
      ctx.lineWidth = o(spinOn ? 4 : 3);
      ctx.beginPath();
      ctx.arc(ring.cx, ring.cy, ring.r, 0, Math.PI * 2);
      ctx.stroke();
      const start = ringPx({ x: 0, y: -radius });
      const flying = ringPx(now.outside);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = o(2);
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(flying.x, flying.y);
      ctx.stroke();
      dot(ringPx(turnedAxes({ x: 0, y: -radius }, -turned)), o(5), tokens.cyan);
      dot(flying, o(4), tokens.textBright);

      // ---- Inside: the floor stays put, the ball curves ----
      drawLabel(ctx, t("inside"), insideCx, insideTop + titleRow / 2 + u(2), title);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = o(2);
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const p = floorAt(-WINDOW.left + ((WINDOW.left + WINDOW.right) * i) / 60);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();

      // The same throw on the Earth: straight up to v²/2g and back down.
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      ctx.setLineDash([u(4), u(4)]);
      ctx.beginPath();
      ctx.moveTo(floor.x, floor.y);
      ctx.lineTo(floor.x, floor.y - ((speed * speed) / (2 * g_SI)) * pxPerM);
      ctx.stroke();
      ctx.setLineDash([]);

      // The thrower, beside the ball, to give the size
      const body = floorAt(-0.55);
      const m = (n: number) => n * pxPerM;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(body.x - m(0.18), body.y);
      ctx.lineTo(body.x, body.y - m(0.8));
      ctx.lineTo(body.x + m(0.18), body.y);
      ctx.moveTo(body.x, body.y - m(0.8));
      ctx.lineTo(body.x, body.y - m(1.4));
      ctx.moveTo(body.x - m(0.24), body.y - m(0.95));
      ctx.lineTo(body.x, body.y - m(1.3));
      ctx.lineTo(body.x + m(0.24), body.y - m(0.95));
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(body.x, body.y - m(PERSON - 0.14), m(0.14), 0, Math.PI * 2);
      ctx.stroke();

      if (landed) {
        ctx.strokeStyle = tokens.mint;
        ctx.lineWidth = o(activeKey === "miss" ? 6 : 4);
        ctx.beginPath();
        for (let i = 0; i <= 30; i++) {
          const p = floorAt((shot.miss * i) / 30);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = o(2);
      ctx.beginPath();
      ctx.moveTo(floor.x, floor.y);
      for (let i = 1; i <= 60; i++) {
        const p = insidePx(stationInside(radius, speed, (time * i) / 60));
        ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      const ball = insidePx(now.inside);
      for (const [key, color] of [
        ["centrifugal", tokens.amber],
        ["coriolis", tokens.magenta],
      ] as const) {
        const tip = arrowTip(ball, now[key]);
        if (Math.hypot(tip.x - ball.x, tip.y - ball.y) < u(7)) continue;
        drawArrow(ctx, ball.x, ball.y, tip.x, tip.y, color, u(activeKey === key ? 3.5 : 2), u(7));
      }
      dot(ball, o(4), tokens.textBright);
      if (activeKey === "coriolis" || activeKey === "centrifugal") {
        drawFocusRing(ctx, ball.x, ball.y, o(4) + u(6), tokens.textBright, tokens.scale);
      }

      drawLabel(ctx, t("earthKey"), insideCx, insideTop + panelH - keyRow / 2, {
        ...title,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
      });
    },
  });
  playbackRef.current = playback;

  const now = at(Math.min(playback.time, shot.flightTime));
  const size = (a: Vec2) => `${Math.hypot(a.x, a.y).toFixed(1)} m/s²`;
  /** A finished throw stays on its last frame when a slider changes its length. */
  const keepEnd = () => {
    if (playback.getTime() >= shot.flightTime) playback.seek(END);
  };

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
                label: t("spin"),
                value: `${((2 * Math.PI) / shot.spin).toFixed(1)} s`,
                guideKey: "spin",
              },
              {
                label: t("miss"),
                value: `${shot.miss.toFixed(2)} m`,
                color: "var(--color-mint)",
                guideKey: "miss",
              },
              {
                label: t("centrifugal"),
                value: size(now.centrifugal),
                color: "var(--color-amber)",
                guideKey: "centrifugal",
              },
              {
                label: t("coriolis"),
                value: size(now.coriolis),
                color: "var(--color-magenta)",
                guideKey: "coriolis",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("radius")}
            guideKey="radius"
            value={radiusIndex}
            min={0}
            max={RADII.length - 1}
            step={1}
            onChange={(v) => {
              setRadiusIndex(v);
              keepEnd();
            }}
            display={`${radius} m`}
          />
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={2}
            max={8}
            step={1}
            onChange={(v) => {
              setSpeed(v);
              keepEnd();
            }}
            display={`${speed} m/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
