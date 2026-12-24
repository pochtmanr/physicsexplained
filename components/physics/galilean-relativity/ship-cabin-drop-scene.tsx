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
import {
  cabinFallTime,
  cabinMiss,
  cabinPlumbTilt,
  cabinShipTravel,
  cabinStoneHeight,
  cabinStoneOffset,
  cabinStoneTravel,
  type CabinDrop,
} from "@/lib/physics/relativity/galilean";

/** The cabin, m: its size, where the hand is, and how high the stone is held. */
const CABIN = { length: 3, height: 2.3, hand: 1.5, drop: 2 };
/** Hull below the floor, and how far the bow and stern reach past the cabin, m. */
const HULL = { depth: 0.3, reach: 0.55, stern: 0.25 };
/** Plumb line: distance of its nail from the stern wall and its length, m. */
const PLUMB = { x: 0.55, length: 0.9 };
/** Stretch of shore shown, m. It holds every setting of the sliders. */
const VIEW = { from: -0.95, length: 9.05 };
const SPEED_MAX = 6;
const ACCELERATION_MAX = 3;
/** The fall lasts 0.64 s; it is shown four times slower. */
const RATE = 0.25;
/** Length of the speed arrow, m per m/s. */
const ARROW = 0.25;
/** Places of the stone marked along the fall. */
const MARKS = 6;

const signed = (n: number, digits: number) =>
  `${n < -0.5 * 10 ** -digits ? "−" : ""}${Math.abs(n).toFixed(digits)}`;

/** FIG.01a — one fall in the cabin of a moving ship, drawn in the ship's frame and in the shore's. */
export function ShipCabinDropScene() {
  const t = useTranslations("scenes.shipCabinDrop");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.7,
    maxHeight: 480,
    minHeight: 264,
    initialWidth: 700,
    fullView: "fill",
  });
  const [speed, setSpeed] = useState(4);
  const [acceleration, setAcceleration] = useState(0);
  const drop: CabinDrop = { height: CABIN.drop, speed, acceleration };
  const end = cabinFallTime(drop);
  const tilt = cabinPlumbTilt(drop);

  // ---- Layout ---- two pictures on one scale, the cabin's above the shore's.
  const u = (n: number) => n * tokens.scale;
  const rowH = height / 2;
  const titleH = u(22);
  const bankH = u(14);
  const px = Math.min(
    (width - u(12)) / VIEW.length,
    (rowH - titleH - bankH) / (CABIN.height + HULL.depth),
  );
  const contentH = titleH + bankH + (CABIN.height + HULL.depth) * px;
  const floorOf = (row: 0 | 1) => row * rowH + (rowH - contentH) / 2 + titleH + CABIN.height * px;
  const shoreX0 = (width - VIEW.length * px) / 2 - VIEW.from * px;
  /** The stern wall of the cabin in each picture. */
  const cabinX0 = (width - CABIN.length * px) / 2;
  const o = (n: number) => n * Math.min(2.4, Math.max(tokens.scale, px / 48));
  const stoneR = o(4.5);

  const inCabin = (time: number) => ({
    x: cabinX0 + (CABIN.hand + cabinStoneOffset(drop, time)) * px,
    y: floorOf(0) - cabinStoneHeight(drop, time) * px,
  });
  const fromShore = (time: number) => ({
    x: shoreX0 + (CABIN.hand + cabinStoneTravel(drop, time)) * px,
    y: floorOf(1) - cabinStoneHeight(drop, time) * px,
  });
  const plumbOf = (stern: number, floor: number) => {
    const angle = (tilt * Math.PI) / 180;
    const nail = { x: stern + PLUMB.x * px, y: floor - CABIN.height * px };
    return {
      nail,
      bob: {
        x: nail.x - PLUMB.length * px * Math.sin(angle),
        y: nail.y + PLUMB.length * px * Math.cos(angle),
      },
    };
  };

  const playbackRef = useRef<ScenePlayback | null>(null);
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const time = playbackRef.current?.getTime() ?? 0;
    const near = (p: { x: number; y: number }, reach = u(10)) => Math.hypot(x - p.x, y - p.y) <= reach;
    const lower = y >= rowH;
    const stern = lower ? shoreX0 + cabinShipTravel(drop, time) * px : cabinX0;
    const floor = floorOf(lower ? 1 : 0);
    const { nail, bob } = plumbOf(stern, floor);
    if (near(bob) || near({ x: (nail.x + bob.x) / 2, y: (nail.y + bob.y) / 2 })) return "tilt";
    for (let i = 0; i <= 24; i++) {
      if (near((lower ? fromShore : inCabin)((time * i) / 24))) return lower ? "stone" : "miss";
    }
    if (y > floor + HULL.depth * px) return "speed";
    if (x >= stern - HULL.stern * px && x <= stern + (CABIN.length + HULL.reach) * px) {
      return lower ? "ship" : "acceleration";
    }
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: end,
    rate: RATE,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const moved = cabinShipTravel(drop, time);

      const hull = (stern: number, floor: number) => {
        ctx.beginPath();
        ctx.moveTo(stern - HULL.stern * px, floor);
        ctx.lineTo(stern + (CABIN.length + HULL.reach) * px, floor);
        ctx.lineTo(stern + (CABIN.length + 0.1) * px, floor + HULL.depth * px);
        ctx.lineTo(stern, floor + HULL.depth * px);
        ctx.closePath();
      };
      const ship = (stern: number, floor: number, focus: boolean) => {
        const color = focus ? tokens.textBright : tokens.axes;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(focus ? 2.5 : 1.5);
        ctx.fillStyle = tokens.bg1;
        hull(stern, floor);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.rect(stern, floor - CABIN.height * px, CABIN.length * px, CABIN.height * px);
        ctx.fill();
        ctx.stroke();
        // The plumb line, at rest in the cabin
        const { nail, bob } = plumbOf(stern, floor);
        const plumbOn = activeKey === "tilt" || activeKey === "acceleration";
        ctx.strokeStyle = plumbOn ? tokens.amber : tokens.textMute;
        ctx.lineWidth = u(plumbOn ? 2 : 1.2);
        ctx.beginPath();
        ctx.moveTo(nail.x, nail.y);
        ctx.lineTo(bob.x, bob.y);
        ctx.stroke();
        ctx.fillStyle = plumbOn ? tokens.amber : tokens.textMute;
        ctx.beginPath();
        ctx.arc(bob.x, bob.y, o(3), 0, Math.PI * 2);
        ctx.fill();
        // The point of the floor under the hand
        const mark = stern + CABIN.hand * px;
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.moveTo(mark, floor);
        ctx.lineTo(mark, floor + Math.min(u(8), HULL.depth * px * 0.75));
        ctx.stroke();
      };
      /** The bank with a post every metre; `shift` is how far it has slid back, px. */
      const bank = (floor: number, shift: number) => {
        const y = floor + HULL.depth * px + u(5);
        ctx.strokeStyle = activeKey === "speed" ? tokens.textBright : tokens.axes;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        const first = (((shoreX0 - shift) % px) + px) % px;
        for (let x = first; x <= width; x += px) {
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + u(5));
        }
        ctx.stroke();
      };
      const path = (place: (s: number) => { x: number; y: number }, color: string, focus: boolean) => {
        ctx.strokeStyle = hexToRgba(color, focus ? 1 : 0.75);
        ctx.lineWidth = u(focus ? 3 : 2);
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const p = place((time * i) / 48);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
        ctx.fillStyle = hexToRgba(color, 0.6);
        for (let i = 0; i <= MARKS; i++) {
          const s = (end * i) / MARKS;
          if (s > time + 1e-9) break;
          const p = place(s);
          ctx.beginPath();
          ctx.arc(p.x, p.y, o(2.4), 0, Math.PI * 2);
          ctx.fill();
        }
        const now = place(time);
        ctx.fillStyle = color;
        ctx.shadowColor = hexToRgba(color, 0.5);
        ctx.shadowBlur = o(6);
        ctx.beginPath();
        ctx.arc(now.x, now.y, stoneR, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        if (focus) drawFocusRing(ctx, now.x, now.y, stoneR + u(5), color, tokens.scale);
      };
      const title = (text: string, row: 0 | 1) =>
        drawLabel(ctx, text, width / 2, floorOf(row) - CABIN.height * px - u(11), {
          bounds,
          color: tokens.textDim,
          font: tokens.fontLabel,
          align: "center",
          direction: "inherit",
        });

      // ---- In the cabin: the ship stands still and the bank slides past ----
      title(t("cabinTitle"), 0);
      bank(floorOf(0), moved * px);
      ship(cabinX0, floorOf(0), activeKey === "acceleration");
      const gap = cabinStoneOffset(drop, time) * px;
      if (Math.abs(gap) > 1) {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(activeKey === "miss" ? 4 : 2.5);
        ctx.beginPath();
        ctx.moveTo(cabinX0 + CABIN.hand * px, floorOf(0));
        ctx.lineTo(cabinX0 + CABIN.hand * px + gap, floorOf(0));
        ctx.stroke();
      }
      path(inCabin, tokens.magenta, activeKey === "miss");

      // ---- From the shore: the ship moves on ----
      title(t("shoreTitle"), 1);
      bank(floorOf(1), 0);
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.strokeRect(shoreX0, floorOf(1) - CABIN.height * px, CABIN.length * px, CABIN.height * px);
      ctx.setLineDash([]);
      const stern = shoreX0 + moved * px;
      ship(stern, floorOf(1), activeKey === "ship");
      const now = speed + acceleration * time;
      if (Math.abs(now) * ARROW * px > u(8)) {
        const y = floorOf(1) + HULL.depth * px * 0.5;
        const from = stern + 0.3 * px;
        drawArrow(ctx, from, y, from + now * ARROW * px, y, activeKey === "speed" ? tokens.textBright : tokens.textDim, u(2), u(6));
      }
      path(fromShore, tokens.cyan, activeKey === "stone");
    },
  });
  playbackRef.current = playback;

  const miss = cabinMiss(drop);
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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("slow")} noteKey="slow" />
          <SceneReadout
            items={[
              { label: t("fall"), value: `${end.toFixed(2)} s`, guideKey: "fall" },
              {
                label: miss < -1e-9 ? t("missStern") : miss > 1e-9 ? t("missBow") : t("missNone"),
                value: `${Math.abs(miss).toFixed(2)} m`,
                color: "var(--color-magenta)",
                guideKey: "miss",
              },
              {
                label: t("stone"),
                value: `${cabinStoneTravel(drop, end).toFixed(2)} m`,
                color: "var(--color-cyan)",
                guideKey: "stone",
              },
              { label: t("ship"), value: `${signed(cabinShipTravel(drop, end), 2)} m`, guideKey: "ship" },
              {
                label: t("tilt"),
                value: `${Math.abs(tilt).toFixed(1)}°`,
                color: "var(--color-amber)",
                guideKey: "tilt",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={0}
            max={SPEED_MAX}
            step={0.5}
            onChange={setSpeed}
            display={`${speed.toFixed(1)} m/s`}
          />
          <SceneSlider
            label={t("acceleration")}
            guideKey="acceleration"
            value={acceleration}
            min={-ACCELERATION_MAX}
            max={ACCELERATION_MAX}
            step={0.5}
            onChange={setAcceleration}
            display={`${signed(acceleration, 1)} m/s²`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
