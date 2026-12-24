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
import { boatOnRiverShoreSpeed } from "@/lib/physics/relativity/galilean";

/** Length of the run, s. */
const RUN = 3;
const BOAT_MAX = 5;
const CURRENT_MAX = 5;
/** Boat length, m. */
const BOAT = 5;
/** Stretch of river shown, m from the start: every run stays inside it. */
const VIEW = { from: -18, to: 33 };
/** Posts on the bank, m apart. */
const POST = 5;
/** Range of the velocity axis, m/s. */
const AXIS = { from: -6, to: 11 };

const signed = (n: number, digits = 1) =>
  `${n < -0.5 * 10 ** -digits ? "−" : ""}${Math.abs(n).toFixed(digits)}`;

/** FIG.01c — a boat on a river, drawn in the bank's frame and in the water's, with the velocities added below. */
export function GalileanBoatScene() {
  const t = useTranslations("scenes.galileanBoat");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 420,
    minHeight: 304,
    initialWidth: 700,
    fullView: "fill",
  });
  const [boat, setBoat] = useState(5);
  const [current, setCurrent] = useState(3);
  const shore = boatOnRiverShoreSpeed(boat, current);

  // ---- Layout ---- two strips of river, then the three velocity arrows.
  const u = (n: number) => n * tokens.scale;
  const side = u(6);
  const px = (width - 2 * side) / (VIEW.to - VIEW.from);
  const start = side - VIEW.from * px;
  const line = u(24);
  const sumH = 3 * line + u(30);
  const rowH = (height - sumH) / 2;
  const bandTop = (row: 0 | 1) => row * rowH + u(24);
  const bandH = rowH - u(28);
  const boatY = (row: 0 | 1) => bandTop(row) + bandH * 0.42;
  const logY = (row: 0 | 1) => bandTop(row) + bandH * 0.84;
  const boatW = Math.min(BOAT * px * 0.36, bandH * 0.42);
  const axisY = height - u(18);
  const unit = (width - u(24)) / (AXIS.to - AXIS.from);
  const vx = (v: number) => u(12) + (v - AXIS.from) * unit;
  const arrowY = (i: number) => axisY - u(8) - (2 - i) * line;
  const arrows = [
    { key: "current", name: "v", from: 0, to: current, color: tokens.blue },
    { key: "boat", name: "u′", from: current, to: current + boat, color: tokens.magenta },
    { key: "shore", name: "u", from: 0, to: shore, color: tokens.cyan },
  ];
  /** Velocity of the boat and of the drifting log in each picture. */
  const inRow = [
    { boat: shore, log: current, bank: 0 },
    { boat, log: 0, bank: -current },
  ] as const;

  const playbackRef = useRef<ScenePlayback | null>(null);
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const time = playbackRef.current?.getTime() ?? 0;
    if (y > 2 * rowH) {
      for (let i = 0; i < arrows.length; i++) {
        if (Math.abs(y - arrowY(i)) <= line / 2) return arrows[i].key;
      }
      return null;
    }
    const row = y < rowH ? 0 : 1;
    if (Math.abs(x - (start + inRow[row].log * time * px)) <= u(12) && Math.abs(y - logY(row)) <= u(9)) {
      return "current";
    }
    if (y >= bandTop(row)) return row === 0 ? "bankDistance" : "waterDistance";
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };

      for (const row of [0, 1] as const) {
        const motion = inRow[row];
        const top = bandTop(row);
        const color = row === 0 ? tokens.cyan : tokens.magenta;
        const focus = activeKey === (row === 0 ? "bankDistance" : "waterDistance") ||
          activeKey === (row === 0 ? "shore" : "boat");
        drawLabel(ctx, t(row === 0 ? "bankTitle" : "waterTitle"), width / 2, top - u(15), {
          bounds,
          color: tokens.textDim,
          font: tokens.fontLabel,
          align: "center",
          direction: "inherit",
        });
        ctx.fillStyle = hexToRgba(tokens.blue, 0.1);
        ctx.fillRect(0, top, width, bandH);
        // The bank, with posts
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.moveTo(0, top);
        ctx.lineTo(width, top);
        const step = POST * px;
        for (let x = (((start + motion.bank * time * px) % step) + step) % step; x <= width; x += step) {
          ctx.moveTo(x, top);
          ctx.lineTo(x, top - u(5));
        }
        ctx.stroke();
        // Where the run began, in this frame
        ctx.strokeStyle = tokens.gridHeavy;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(3), u(3)]);
        ctx.beginPath();
        ctx.moveTo(start, top);
        ctx.lineTo(start, top + bandH);
        ctx.stroke();
        ctx.setLineDash([]);

        // A log that drifts with the water
        const logX = start + motion.log * time * px;
        const logOn = activeKey === "current";
        ctx.strokeStyle = logOn ? tokens.textBright : tokens.blue;
        ctx.lineWidth = u(logOn ? 6 : 4);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(logX - u(6), logY(row));
        ctx.lineTo(logX + u(6), logY(row));
        ctx.stroke();
        ctx.lineCap = "butt";

        // The boat from above, bow towards where it steers, and its track
        const x = start + motion.boat * time * px;
        const y = boatY(row);
        ctx.strokeStyle = hexToRgba(color, focus ? 1 : 0.6);
        ctx.lineWidth = u(focus ? 3 : 2);
        ctx.beginPath();
        ctx.moveTo(start, y);
        ctx.lineTo(x, y);
        ctx.stroke();
        const dir = boat < 0 ? -1 : 1;
        const half = (BOAT / 2) * px;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x - dir * half, y - boatW / 2);
        ctx.lineTo(x + dir * half * 0.35, y - boatW / 2);
        ctx.quadraticCurveTo(x + dir * half * 0.8, y - boatW / 2, x + dir * half, y);
        ctx.quadraticCurveTo(x + dir * half * 0.8, y + boatW / 2, x + dir * half * 0.35, y + boatW / 2);
        ctx.lineTo(x - dir * half, y + boatW / 2);
        ctx.closePath();
        ctx.fill();
        if (focus) drawFocusRing(ctx, x, y, half + u(4), color, tokens.scale);
      }

      // ---- The sum: v, then u′ from its tip, and u ----
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(vx(AXIS.from), axisY);
      ctx.lineTo(vx(AXIS.to), axisY);
      for (const tick of [-5, 0, 5, 10]) {
        ctx.moveTo(vx(tick), axisY);
        ctx.lineTo(vx(tick), axisY + u(4));
      }
      ctx.stroke();
      for (const tick of [-5, 0, 5, 10]) {
        drawLabel(ctx, tick === 10 ? "10 m/s" : signed(tick, 0), vx(tick), axisY + u(11), {
          bounds,
          color: tokens.textLabel,
          font: tokens.fontHudSmall,
          align: "center",
          margin: 1,
        });
      }
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(vx(0), arrowY(0) - u(6));
      ctx.lineTo(vx(0), axisY);
      ctx.moveTo(vx(current), arrowY(0));
      ctx.lineTo(vx(current), arrowY(1));
      ctx.moveTo(vx(shore), arrowY(1));
      ctx.lineTo(vx(shore), arrowY(2));
      ctx.stroke();
      ctx.setLineDash([]);
      arrows.forEach(({ key, name, from, to, color }, i) => {
        const y = arrowY(i);
        if (Math.abs(to - from) * unit > u(3)) {
          drawArrow(ctx, vx(from), y, vx(to), y, color, u(activeKey === key ? 3.5 : 2), u(Math.min(7, Math.abs(to - from) * unit)));
        } else {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(vx(to), y, u(3), 0, Math.PI * 2);
          ctx.fill();
        }
        drawLabel(ctx, name, (vx(from) + vx(to)) / 2, y - u(10), {
          bounds,
          color,
          font: tokens.fontLabel,
          align: "center",
          plate: tokens.bg,
          scale: tokens.scale,
        });
      });
    },
  });
  playbackRef.current = playback;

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
              { label: t("shore"), value: `${signed(shore)} m/s`, color: "var(--color-cyan)", guideKey: "shore" },
              {
                label: t("bankDistance"),
                value: `${signed(shore * playback.time)} m`,
                color: "var(--color-cyan)",
                guideKey: "bankDistance",
              },
              {
                label: t("waterDistance"),
                value: `${signed(boat * playback.time)} m`,
                color: "var(--color-magenta)",
                guideKey: "waterDistance",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("boat")}
            guideKey="boat"
            value={boat}
            min={-BOAT_MAX}
            max={BOAT_MAX}
            step={0.5}
            onChange={setBoat}
            display={`${signed(boat)} m/s`}
          />
          <SceneSlider
            label={t("current")}
            guideKey="current"
            value={current}
            min={0}
            max={CURRENT_MAX}
            step={0.5}
            onChange={setCurrent}
            display={`${signed(current)} m/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
