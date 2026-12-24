"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot, drawMeasurement } from "@/components/physics/kinetic-energy-plot";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { g_SI } from "@/lib/physics/constants";
import {
  rideAcceleration,
  rideDuration,
  rideState,
  scaleForce,
  scaleKilograms,
  type RideKind,
} from "@/lib/physics/weight-readings";
import {
  FigureFrame,
  TWO_PART_SIZE,
  drawGraphFrame,
  inBox,
  plotOn,
  sample,
  segment,
  toSegment,
  trace,
  twoParts,
} from "./picture-and-graph";

/** The person of the lift example in Newton's three laws. */
const MASS = 70;
const WEIGHT = MASS * g_SI;
const RIDES: readonly RideKind[] = ["up", "down", "drop"];
/** Distance between the marks in the shaft, m. */
const FLOOR = 3;

const signed = (n: number, digits: number) =>
  `${n < -0.5 * 10 ** -digits ? "−" : ""}${Math.abs(n).toFixed(digits)}`;

/**
 * A person on a scale in a lift or a drop tower. The pull of the Earth stays
 * the same all the way; the push of the scale changes with the acceleration.
 */
export function LiftScaleScene() {
  const t = useTranslations("scenes.liftScale");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, TWO_PART_SIZE);
  const [ride, setRide] = useState<RideKind>("up");
  const [push, setPush] = useState(1.5);
  const duration = rideDuration(ride);
  const reading = (time: number) => scaleForce(MASS, rideAcceleration(ride, push, time));
  const curve = useMemo(
    () => sample((x) => scaleForce(MASS, rideAcceleration(ride, push, x)), 0, duration, 240),
    [ride, push, duration],
  );

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { picture, graph } = twoParts(width, height, scale, 0.54);

  // ---- The cabin, in the middle of the picture ----
  const cabinH = (picture.bottom - picture.top) * 0.84;
  const cabinW = Math.min(cabinH * 1.05, (picture.right - picture.left) * 0.6);
  const cx = (picture.left + picture.right) / 2;
  const cabin = {
    left: cx - cabinW / 2,
    right: cx + cabinW / 2,
    top: (picture.top + picture.bottom - cabinH) / 2,
    bottom: (picture.top + picture.bottom + cabinH) / 2,
  };
  const plateH = cabinH * 0.05;
  const feet = cabin.bottom - plateH;
  const body = cabinH * 0.46;
  /** Newtons to pixels, the same for both arrows; twice the weight fits. */
  const perN = (cabinH * 0.36) / WEIGHT;
  const wx = cx - cabinW * 0.27;
  const nx = cx + cabinW * 0.27;
  const wTop = feet - body * 0.55 - (WEIGHT * perN) / 2;

  const plot = plotOn(graph, bounds, [0, duration], [0, 1500]);
  const clock = useRef(0);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inBox(graph, x, y)) return Math.abs(y - plot.toY(WEIGHT)) <= u(6) ? "weight" : "reading";
    if (toSegment(x, y, wx, wTop, wx, wTop + WEIGHT * perN) <= u(10)) return "weight";
    if (toSegment(x, y, nx, feet, nx, feet - reading(clock.current) * perN) <= u(10)) return "reading";
    return inBox(cabin, x, y) && y > feet - u(6) ? "kilograms" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration,
    draw: (now) => {
      clock.current = now;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const state = rideState(ride, push, now);
      const force = scaleForce(MASS, state.a);
      const weightOn = activeKey === "weight";
      const readingOn = activeKey === "reading";

      // ---- Shaft: marks 3 m apart slide past the cabin ----
      const perM = cabinH / 2.8;
      const shaftL = cabin.left - u(26);
      const shaftR = cabin.right + u(26);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      segment(ctx, shaftL, picture.top, shaftL, picture.bottom);
      segment(ctx, shaftR, picture.top, shaftR, picture.bottom);
      ctx.lineWidth = u(2);
      const shift = (((state.y % FLOOR) + FLOOR) % FLOOR) * perM;
      for (let y = cabin.bottom + shift - 2 * FLOOR * perM; y <= picture.bottom; y += FLOOR * perM) {
        if (y < picture.top) continue;
        segment(ctx, shaftL, y, shaftL + u(14), y);
        segment(ctx, shaftR - u(14), y, shaftR, y);
      }

      // ---- Cabin, scale and person ----
      ctx.fillStyle = tokens.bg1;
      ctx.fillRect(cabin.left, cabin.top, cabinW, cabinH);
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = u(2);
      ctx.strokeRect(cabin.left, cabin.top, cabinW, cabinH);
      const plateOn = activeKey === "kilograms";
      ctx.fillStyle = plateOn ? tokens.cyan : hexToRgba(tokens.cyan, 0.6);
      ctx.fillRect(cx - cabinW * 0.17, feet, cabinW * 0.34, plateH);
      const skin = hexToRgba(tokens.textDim, 0.75);
      ctx.fillStyle = skin;
      ctx.strokeStyle = skin;
      ctx.beginPath();
      ctx.arc(cx, feet - body * 0.89, body * 0.1, 0, 2 * Math.PI);
      ctx.fill();
      ctx.lineCap = "round";
      ctx.lineWidth = body * 0.17;
      segment(ctx, cx, feet - body * 0.67, cx, feet - body * 0.45);
      ctx.lineWidth = body * 0.08;
      segment(ctx, cx - body * 0.05, feet - body * 0.42, cx - body * 0.06, feet - body * 0.05);
      segment(ctx, cx + body * 0.05, feet - body * 0.42, cx + body * 0.06, feet - body * 0.05);
      segment(ctx, cx - body * 0.13, feet - body * 0.68, cx - body * 0.16, feet - body * 0.4);
      segment(ctx, cx + body * 0.13, feet - body * 0.68, cx + body * 0.16, feet - body * 0.4);
      ctx.lineCap = "butt";

      // ---- The two forces on the person, one scale ----
      drawArrow(ctx, wx, wTop, wx, wTop + WEIGHT * perN, tokens.magenta, u(weightOn ? 5 : 3), u(10));
      if (force * perN > u(3)) {
        drawArrow(ctx, nx, feet, nx, feet - force * perN, tokens.cyan, u(readingOn ? 5 : 3), Math.min(u(10), force * perN));
      } else {
        drawDot(ctx, nx, feet, u(3), tokens.cyan);
      }
      const label = { bounds, font: tokens.fontLabel, plate: tokens.bg1, scale } as const;
      drawLabel(ctx, "W", wx - u(9), wTop + (WEIGHT * perN) / 2, { ...label, color: tokens.magenta, align: "right" });
      drawLabel(ctx, "N", nx + u(9), feet - Math.max(u(8), (force * perN) / 2), { ...label, color: tokens.cyan });
      // What the scale prints
      drawLabel(ctx, `${scaleKilograms(force).toFixed(1)} kg`, cx, cabin.top + u(15), {
        ...label,
        font: tokens.fontHudLarge,
        color: plateOn ? tokens.cyan : tokens.textBright,
        align: "center",
      });

      // ---- Reading against time ----
      drawGraphFrame(ctx, tokens, plot, {
        title: t("graphTitle"),
        x: { ticks: Array.from({ length: Math.floor(duration / 2) + 1 }, (_, i) => 2 * i), step: 2 },
        y: { ticks: [0, 500, 1000, 1500], step: 500 },
        xUnit: " s",
      });
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(weightOn ? 3 : 1.75);
      ctx.setLineDash([u(6), u(4)]);
      segment(ctx, graph.left, plot.toY(WEIGHT), graph.right, plot.toY(WEIGHT));
      ctx.setLineDash([]);
      trace(ctx, curve, plot.toX, plot.toY, hexToRgba(tokens.cyan, 0.4), u(1.5));
      if (now > 0) {
        trace(ctx, sample(reading, 0, now, 200), plot.toX, plot.toY, tokens.cyan, u(readingOn ? 3.5 : 2.5));
      }
      drawDot(ctx, plot.toX(now), plot.toY(force), u(5), tokens.cyan);
      if (readingOn) drawFocusRing(ctx, plot.toX(now), plot.toY(force), u(10), tokens.cyan, scale);
      if (pointer && inBox(graph, pointer.x, pointer.y)) {
        const time = ((pointer.x - graph.left) / (graph.right - graph.left)) * duration;
        drawMeasurement(ctx, tokens, plot, {
          x: time,
          y: reading(time),
          xText: time.toFixed(1),
          yText: reading(time).toFixed(0),
          color: tokens.cyan,
        });
      }
    },
  });

  const state = rideState(ride, push, playback.time);
  const force = scaleForce(MASS, state.a);
  const changeRide = (next: RideKind) => {
    playback.seek((playback.getTime() / duration) * rideDuration(next));
    setRide(next);
  };

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("weight"), value: `${WEIGHT.toFixed(1)} N`, color: "var(--color-magenta)", guideKey: "weight" },
            { label: t("reading"), value: `${force.toFixed(1)} N`, color: "var(--color-cyan)", guideKey: "reading" },
            { label: t("kilograms"), value: `${scaleKilograms(force).toFixed(1)} kg`, guideKey: "kilograms" },
            { label: t("acceleration"), value: `${signed(state.a, 1)} m/s²`, guideKey: "acceleration" },
            { label: t("velocity"), value: `${signed(state.v, 1)} m/s`, guideKey: "velocity" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow
          guideKey="ride"
          value={ride}
          options={RIDES.map((id) => ({ id, label: t(id) }))}
          onChange={changeRide}
        />
        {ride !== "drop" && (
          <SceneSlider
            label={t("push")}
            guideKey="push"
            value={push}
            min={0.5}
            max={2.5}
            step={0.5}
            onChange={setPush}
            display={`${push.toFixed(1)} m/s²`}
          />
        )}
      </SceneControlGroup>
    </FigureFrame>
  );
}
