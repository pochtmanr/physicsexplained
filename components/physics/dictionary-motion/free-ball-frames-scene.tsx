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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  drawCurve,
  drawDot,
  drawMeasurement,
  drawPlotFrame,
  type PlotView,
} from "@/components/physics/kinetic-energy-plot";
import {
  ballSpeedInCarriage,
  ballTravelInCarriage,
  ballTravelOnTrack,
  trainTravel,
  type FreeBallInTrain,
} from "@/lib/physics/moving-frames";

/** Length of the run, s, and speed of the ball over the floor at its start, m/s. */
const RUN = 4;
const ROLL = 1;
/** Length of the carriage and distance of the ball from its rear wall at the start, m. */
const CARRIAGE = 10;
const START = 1.5;
/** Stretch of track in the upper picture, and spacing of the posts beside it, m. */
const TRACK = 28;
const POST = 4;
/** Top of the graph, m. */
const Y_MAX = 16;
const signed = (n: number, digits: number) =>
  `${n < -1e-9 ? "−" : ""}${Math.abs(n).toFixed(digits)}`;

/**
 * A ball that no horizontal force acts on, in a train: seen from the track,
 * seen from the carriage, and the distance it covers in each frame.
 */
export function FreeBallFramesScene() {
  const t = useTranslations("scenes.freeBallFrames");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 460,
    minHeight: 440,
    initialWidth: 700,
    fullView: "fill",
  });
  const [train, setTrain] = useState(2);
  const [acceleration, setAcceleration] = useState(0.5);
  const run: FreeBallInTrain = { train, acceleration, roll: ROLL };

  // ---- Layout ---- the track, the carriage, then the graph.
  const u = (n: number) => n * tokens.scale;
  const rowH = Math.max(u(92), height * 0.22);
  const side = u(12);
  const trackPx = (width - 2 * side) / TRACK;
  const cabinPx = (width - 2 * side) / (CARRIAGE + 1);
  const floorA = rowH - u(18);
  const floorB = 2 * rowH - u(18);
  const boxH = rowH - u(52);
  const o = (n: number) => n * Math.min(2.4, Math.max(tokens.scale, boxH / u(42)));
  const view: PlotView = {
    rect: { left: u(40), right: width - u(24), top: 2 * rowH + u(30), bottom: height - u(26) },
    bounds: { width, height },
    toX: (s) => view.rect.left + (s / RUN) * (view.rect.right - view.rect.left),
    toY: (m) => view.rect.bottom - (m / Y_MAX) * (view.rect.bottom - view.rect.top),
  };
  const { rect } = view;
  const timeAt = (px: number) => ((px - rect.left) / (rect.right - rect.left)) * RUN;
  const inPlot = (x: number, y: number) =>
    x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  const nearer = (x: number, y: number) => {
    const s = timeAt(x);
    const track = Math.abs(y - view.toY(ballTravelOnTrack(run, s)));
    const cabin = Math.abs(y - view.toY(ballTravelInCarriage(run, s)));
    return track < cabin ? "track" : "carriage";
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) return nearer(x, y);
    if (y < rowH) return "track";
    if (y < 2 * rowH) return "carriage";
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
      const title = {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        align: "center",
        direction: "inherit",
      } as const;
      const moved = trainTravel(run, time);

      const car = (left: number, floor: number, w: number, focus: boolean) => {
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = focus ? tokens.textBright : tokens.axes;
        ctx.lineWidth = u(focus ? 2.5 : 1.5);
        ctx.beginPath();
        ctx.rect(left, floor - boxH, w, boxH);
        ctx.fill();
        ctx.stroke();
        for (const f of [0.18, 0.82]) {
          ctx.beginPath();
          ctx.arc(left + w * f, floor + u(5), u(4), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      };
      const ball = (x: number, floor: number, color: string) => {
        ctx.fillStyle = color;
        ctx.shadowColor = hexToRgba(color, 0.5);
        ctx.shadowBlur = o(6);
        ctx.beginPath();
        ctx.arc(x, floor - o(6), o(5.5), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      };
      /** Rail with posts; `shift` is how far the posts have slid back, m. */
      const rail = (floor: number, scale: number, shift: number) => {
        const y = floor + u(10);
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        const step = POST * scale;
        const first = (((side - shift * scale) % step) + step) % step;
        for (let x = first; x <= width; x += step) {
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + u(5));
        }
        ctx.stroke();
      };

      // ---- From the track: the train and the ball both move ----
      drawLabel(ctx, t("trackTitle"), width / 2, u(14), title);
      rail(floorA, trackPx, 0);
      const carLeft = side + moved * trackPx;
      car(carLeft, floorA, CARRIAGE * trackPx, activeKey === "train" || activeKey === "acceleration");
      const onTrack = START + ballTravelOnTrack(run, time);
      ctx.strokeStyle = hexToRgba(tokens.cyan, activeKey === "track" ? 1 : 0.6);
      ctx.lineWidth = u(activeKey === "track" ? 3 : 2);
      ctx.beginPath();
      ctx.moveTo(side + START * trackPx, floorA - u(2));
      ctx.lineTo(side + onTrack * trackPx, floorA - u(2));
      ctx.stroke();
      ball(side + onTrack * trackPx, floorA, tokens.cyan);

      // ---- In the carriage: the floor stands still ----
      drawLabel(ctx, t("carriageTitle"), width / 2, rowH + u(14), title);
      rail(floorB, cabinPx, moved);
      const cabinLeft = (width - CARRIAGE * cabinPx) / 2;
      car(cabinLeft, floorB, CARRIAGE * cabinPx, false);
      const cabinX = (s: number) => cabinLeft + (START + ballTravelInCarriage(run, s)) * cabinPx;
      ctx.strokeStyle = hexToRgba(tokens.magenta, activeKey === "carriage" ? 1 : 0.6);
      ctx.lineWidth = u(activeKey === "carriage" ? 3 : 2);
      ctx.beginPath();
      ctx.moveTo(cabinX(0), floorB - u(2));
      for (let i = 1; i <= 40; i++) ctx.lineTo(cabinX((time * i) / 40), floorB - u(2));
      ctx.stroke();
      // Where the ball was at each half second
      ctx.fillStyle = hexToRgba(tokens.magenta, 0.45);
      for (let s = 0; s <= time + 1e-6; s += 0.5) {
        ctx.beginPath();
        ctx.arc(cabinX(s), floorB - o(6), u(2), 0, Math.PI * 2);
        ctx.fill();
      }
      ball(cabinX(time), floorB, tokens.magenta);

      // ---- Distance against time ----
      drawPlotFrame(ctx, tokens, view, {
        title: t("graphTitle"),
        titleY: 2 * rowH + u(14),
        xTicks: [0, 1, 2, 3, 4],
        xUnit: "s",
        yTicks: [0, 4, 8, 12, 16],
        yFormat: String,
      });
      const curve = (key: string, f: (s: number) => number, color: string) => {
        const dim = (activeKey === "track" || activeKey === "carriage") && activeKey !== key;
        const w = u(activeKey === key ? 3 : 2);
        drawCurve(ctx, view, f, 0, RUN, hexToRgba(color, dim ? 0.15 : 0.35), u(1.5));
        if (time > 0) drawCurve(ctx, view, f, 0, time, hexToRgba(color, dim ? 0.35 : 1), w);
        drawDot(ctx, view.toX(time), view.toY(f(time)), u(4.5), color);
      };
      const track = (s: number) => ballTravelOnTrack(run, s);
      const cabin = (s: number) => ballTravelInCarriage(run, s);
      curve("track", track, tokens.cyan);
      curve("carriage", cabin, tokens.magenta);
      if (pointer && inPlot(pointer.x, pointer.y)) {
        const s = timeAt(pointer.x);
        const onTrackCurve = nearer(pointer.x, pointer.y) === "track";
        const m = onTrackCurve ? track(s) : cabin(s);
        drawMeasurement(ctx, tokens, view, {
          x: s,
          y: m,
          xText: `${s.toFixed(1)} s`,
          yText: signed(m, 1),
          color: onTrackCurve ? tokens.cyan : tokens.magenta,
        });
      }
    },
  });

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
                label: t("track"),
                value: `${(train + ROLL).toFixed(1)} m/s`,
                color: "var(--color-cyan)",
                guideKey: "track",
              },
              {
                label: t("carriage"),
                value: `${signed(ballSpeedInCarriage(run, playback.time), 2)} m/s`,
                color: "var(--color-magenta)",
                guideKey: "carriage",
              },
              {
                label: t("kind"),
                value: acceleration === 0 ? t("inertial") : t("notInertial"),
                guideKey: "kind",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("train")}
            guideKey="train"
            value={train}
            min={1}
            max={3}
            step={0.5}
            onChange={setTrain}
            display={`${train.toFixed(1)} m/s`}
          />
          <SceneSlider
            label={t("acceleration")}
            guideKey="acceleration"
            value={acceleration}
            min={-0.5}
            max={0.5}
            step={0.1}
            onChange={(v) => setAcceleration(Math.round(v * 10) / 10)}
            display={`${signed(acceleration, 1)} m/s²`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
