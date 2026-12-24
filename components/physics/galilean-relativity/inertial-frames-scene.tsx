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
  type ScenePlayback,
} from "@/components/physics/_shared";
import { ModeRow } from "@/components/physics/capacitor-mode-row";
import { carriagePendulumAngle, carriagePendulumPeriod } from "@/lib/physics/relativity/galilean";

/** Length of each pendulum, m, and the angle it is let go at, degrees. */
const PENDULUM = 1;
const AMPLITUDE = 20;
const PERIOD = carriagePendulumPeriod(PENDULUM);
/** Two swings there and back. */
const RUN = 2 * PERIOD;
/** Carriage: length and height, m; the pendulum hangs from the middle of the roof. */
const CAR = { length: 2.2, height: 1.3 };
/** Stretch of track shown, m: the fastest carriage ends inside it. */
const TRACK = 8.6;
const SPEED_B = 0.75;
const SPEED_MAX = 1.5;

type View = "track" | "inside";

/** FIG.01b — the same pendulum in three carriages at different steady speeds. */
export function InertialFramesScene() {
  const t = useTranslations("scenes.inertialFrames");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 440,
    minHeight: 252,
    initialWidth: 700,
    fullView: "fill",
  });
  const [view, setView] = useState<View>("track");
  const [speedC, setSpeedC] = useState(1.5);
  const rows = [
    { name: "A", v: 0, color: tokens.cyan },
    { name: "B", v: SPEED_B, color: tokens.magenta },
    { name: "C", v: speedC, color: tokens.amber },
  ];

  // ---- Layout ---- three rows: a line of text, the carriage, the rail.
  const u = (n: number) => n * tokens.scale;
  const rowH = height / rows.length;
  const titleH = u(18);
  const railH = u(14);
  const px = Math.min((width - u(12)) / TRACK, (rowH - titleH - railH) / CAR.height);
  const contentH = titleH + railH + CAR.height * px;
  const floorOf = (i: number) => i * rowH + (rowH - contentH) / 2 + titleH + CAR.height * px;
  const x0 = (width - TRACK * px) / 2 + 0.2 * px;
  const middle = (width - CAR.length * px) / 2;
  const o = (n: number) => n * Math.min(2.4, Math.max(tokens.scale, px / 48));
  const rearOf = (v: number, time: number) => (view === "track" ? x0 + v * time * px : middle);
  const bobOf = (i: number, time: number) => {
    const angle = (carriagePendulumAngle(AMPLITUDE, PENDULUM, time) * Math.PI) / 180;
    return {
      x: rearOf(rows[i].v, time) + (CAR.length / 2 + PENDULUM * Math.sin(angle)) * px,
      y: floorOf(i) - (CAR.height - PENDULUM * Math.cos(angle)) * px,
    };
  };

  const playbackRef = useRef<ScenePlayback | null>(null);
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const time = playbackRef.current?.getTime() ?? 0;
    const i = Math.min(rows.length - 1, Math.max(0, Math.floor(y / rowH)));
    const bob = bobOf(i, time);
    if (Math.hypot(x - bob.x, y - bob.y) <= u(12)) return "angle";
    const rear = rearOf(rows[i].v, time);
    if (y <= floorOf(i) && x >= rear && x <= rear + CAR.length * px) return i === 2 ? "speed" : "period";
    if (y > floorOf(i)) return "distance";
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

      rows.forEach(({ name, v, color }, i) => {
        const floor = floorOf(i);
        const rear = rearOf(v, time);
        const roof = floor - CAR.height * px;
        const speedOn = i === 2 && activeKey === "speed";

        drawLabel(ctx, `${name}: v = ${v.toFixed(2)} m/s`, Math.max(u(6), x0), roof - u(9), {
          bounds,
          color,
          font: tokens.fontHudSmall,
        });

        // Rail with a post every metre
        const railY = floor + u(6);
        ctx.strokeStyle = activeKey === "distance" ? tokens.textBright : tokens.axes;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, railY);
        ctx.lineTo(width, railY);
        const shift = view === "track" ? 0 : v * time * px;
        for (let x = (((x0 - shift) % px) + px) % px; x <= width; x += px) {
          ctx.moveTo(x, railY);
          ctx.lineTo(x, railY + u(5));
        }
        ctx.stroke();

        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = speedOn ? tokens.textBright : tokens.axes;
        ctx.lineWidth = u(speedOn ? 2.5 : 1.5);
        ctx.beginPath();
        ctx.rect(rear, roof, CAR.length * px, CAR.height * px);
        ctx.fill();
        ctx.stroke();
        for (const f of [0.18, 0.82]) {
          ctx.beginPath();
          ctx.arc(rear + CAR.length * px * f, floor + u(2.5), u(3), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // The line the bob has drawn in this picture
        ctx.strokeStyle = hexToRgba(color, 0.55);
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        for (let k = 0; k <= 96; k++) {
          const p = bobOf(i, (time * k) / 96);
          if (k === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        const nail = { x: rear + (CAR.length / 2) * px, y: roof };
        const bob = bobOf(i, time);
        if (activeKey === "angle") {
          ctx.strokeStyle = tokens.gridHeavy;
          ctx.setLineDash([u(3), u(3)]);
          ctx.beginPath();
          ctx.moveTo(nail.x, nail.y);
          ctx.lineTo(nail.x, nail.y + PENDULUM * px);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.strokeStyle = tokens.textDim;
        ctx.lineWidth = u(activeKey === "angle" ? 2 : 1.2);
        ctx.beginPath();
        ctx.moveTo(nail.x, nail.y);
        ctx.lineTo(bob.x, bob.y);
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(bob.x, bob.y, o(5), 0, Math.PI * 2);
        ctx.fill();
        if (activeKey === "angle" || activeKey === "period") {
          drawFocusRing(ctx, bob.x, bob.y, o(5) + u(5), color, tokens.scale);
        }
      });
    },
  });
  playbackRef.current = playback;

  const angle = carriagePendulumAngle(AMPLITUDE, PENDULUM, playback.time);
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
                label: t("angle"),
                value: `${angle < -0.05 ? "−" : ""}${Math.abs(angle).toFixed(1)}°`,
                guideKey: "angle",
              },
              { label: t("period"), value: `${PERIOD.toFixed(2)} s`, guideKey: "period" },
              {
                label: t("distance"),
                value: rows.map(({ v }) => (v * playback.time).toFixed(1)).join(" / ") + " m",
                guideKey: "distance",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ModeRow
            guideKey="view"
            label={t("view")}
            value={view}
            options={[
              { value: "track", label: t("track") },
              { value: "inside", label: t("inside") },
            ]}
            onChange={setView}
          />
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speedC}
            min={0}
            max={SPEED_MAX}
            step={0.25}
            onChange={setSpeedC}
            display={`${speedC.toFixed(2)} m/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
