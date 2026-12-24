"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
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
import { dartHeight, lateRelease, monkeyHeight } from "@/lib/physics/dictionary-throws";
import { G_EARTH } from "@/lib/physics/projectile";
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

/** Where the monkey hangs, m from the muzzle; the same as in MonkeyHunterScene. */
const D = 9;
const H = 5;
/** Moon: 1.62 m/s², NASA fact sheet. */
const GRAVITY = { earth: G_EARTH, moon: 1.62, none: 0 } as const;
type Place = keyof typeof GRAVITY;
const PLACES = Object.keys(GRAVITY) as Place[];
/** What the drawing shows, m. */
const VIEW = { x0: -0.8, x1: 10.8, y0: -0.4, y1: 7.7 };

/**
 * The shot seen by someone who falls along from the instant of firing, above
 * the heights of dart and monkey in time. A monkey that lets go late is above
 * the dart when it arrives.
 */
export function MonkeyHeightsScene() {
  const t = useTranslations("scenes.monkeyHeights");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, TWO_PART_SIZE);
  const [speed, setSpeed] = useState(16);
  const [delay, setDelay] = useState(0);
  const [place, setPlace] = useState<Place>("earth");
  const g = GRAVITY[place];
  const shot = lateRelease(speed, D, H, delay, g);
  const T = shot.tCross;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { picture, graph } = twoParts(width, height, scale, 0.5);
  const perM = Math.min(
    (picture.right - picture.left) / (VIEW.x1 - VIEW.x0),
    (picture.bottom - picture.top - u(18)) / (VIEW.y1 - VIEW.y0),
  );
  const cx = (picture.left + picture.right) / 2;
  const toX = (x: number) => cx + (x - (VIEW.x0 + VIEW.x1) / 2) * perM;
  const toY = (y: number) => picture.bottom - (y - VIEW.y0) * perM;
  /** Added to a height, it gives the height in the view that falls along. */
  const lift = (time: number) => 0.5 * g * time * time;
  const dartAt = (time: number) => dartHeight(time, speed, D, H, g);
  const monkeyAt = (time: number) => monkeyHeight(time, H, delay, g);

  const plot = plotOn(graph, bounds, [0, 1], [0, 6]);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inBox(graph, x, y)) {
      const time = (x - graph.left) / (graph.right - graph.left);
      if (time > T + 0.02) return null;
      return Math.abs(y - plot.toY(monkeyAt(time))) < Math.abs(y - plot.toY(dartAt(time))) ? "monkey" : "dart";
    }
    if (Math.hypot(x - toX(D), y - toY(H)) <= u(22)) return "monkey";
    return toSegment(x, y, toX(0), toY(0), toX(D), toY(H)) <= u(10) ? "dart" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const dartOn = activeKey === "dart";
      const monkeyOn = activeKey === "monkey";

      // ---- The view that falls along ----
      ctx.save();
      ctx.beginPath();
      ctx.rect(picture.left, picture.top + u(18), picture.right - picture.left, picture.bottom - picture.top - u(18));
      ctx.clip();
      // The ground and the branch rush up at g
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = u(2);
      segment(ctx, picture.left, toY(lift(now)), picture.right, toY(lift(now)));
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(4);
      const branch = toY(H + 0.45 + lift(now));
      segment(ctx, toX(D - 1.1), branch, toX(D + 1.1), branch);
      // Line of aim, and the straight way of the dart
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(4)]);
      segment(ctx, toX(0), toY(0), toX(D), toY(H));
      ctx.setLineDash([]);
      const dart = { x: (D * now) / T, y: dartAt(now) + lift(now) };
      const monkey = { x: D, y: monkeyAt(now) + lift(now) };
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(dartOn ? 3.5 : 2.5);
      segment(ctx, toX(0), toY(0), toX(dart.x), toY(dart.y));
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(1.5);
      segment(ctx, toX(D), toY(H), toX(monkey.x), toY(monkey.y));
      drawDot(ctx, toX(monkey.x), toY(monkey.y), u(8), tokens.amber);
      drawDot(ctx, toX(dart.x), toY(dart.y), u(4.5), tokens.cyan);
      if (monkeyOn) drawFocusRing(ctx, toX(monkey.x), toY(monkey.y), u(14), tokens.amber, scale);
      if (dartOn) drawFocusRing(ctx, toX(dart.x), toY(dart.y), u(10), tokens.cyan, scale);
      ctx.restore();
      drawLabel(ctx, t("viewTitle"), u(6), picture.top + u(3), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });

      // ---- Heights above the ground in time ----
      drawGraphFrame(ctx, tokens, plot, {
        title: t("graphTitle"),
        x: { ticks: [0, 0.2, 0.4, 0.6, 0.8, 1], step: 0.2 },
        y: { ticks: [0, 1, 2, 3, 4, 5, 6], step: 1 },
        xUnit: " s",
      });
      if (delay > 0) {
        ctx.strokeStyle = activeKey === "delay" ? tokens.amber : tokens.textLabel;
        ctx.lineWidth = u(activeKey === "delay" ? 2 : 1);
        ctx.setLineDash([u(2), u(4)]);
        segment(ctx, plot.toX(delay), graph.top, plot.toX(delay), graph.bottom);
        ctx.setLineDash([]);
      }
      trace(ctx, sample(monkeyAt, 0, T), plot.toX, plot.toY, hexToRgba(tokens.amber, 0.4), u(1.25));
      trace(ctx, sample(dartAt, 0, T), plot.toX, plot.toY, hexToRgba(tokens.cyan, 0.4), u(1.25));
      if (now > 0) {
        trace(ctx, sample(monkeyAt, 0, now), plot.toX, plot.toY, tokens.amber, u(monkeyOn ? 3.5 : 2.5));
        trace(ctx, sample(dartAt, 0, now), plot.toX, plot.toY, tokens.cyan, u(dartOn ? 3.5 : 2.5));
      }
      // The gap when the dart arrives
      if (shot.miss > 0.005) {
        const on = activeKey === "miss";
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = u(on ? 4 : 2.5);
        segment(ctx, plot.toX(T), plot.toY(shot.monkeyHeight), plot.toX(T), plot.toY(shot.dartHeight));
      } else if (activeKey === "miss" || activeKey === "meet") {
        drawFocusRing(ctx, plot.toX(T), plot.toY(shot.dartHeight), u(11), tokens.textBright, scale);
      }
      drawDot(ctx, plot.toX(now), plot.toY(monkeyAt(now)), u(5.5), tokens.amber);
      drawDot(ctx, plot.toX(now), plot.toY(dartAt(now)), u(4), tokens.cyan);

      const time = pointer ? (pointer.x - graph.left) / (graph.right - graph.left) : -1;
      if (pointer && inBox(graph, pointer.x, pointer.y) && time <= T) {
        const value = monkeyOn ? monkeyAt(time) : dartAt(time);
        drawMeasurement(ctx, tokens, plot, {
          x: time,
          y: value,
          xText: time.toFixed(2),
          yText: value.toFixed(2),
          color: monkeyOn ? tokens.amber : tokens.cyan,
        });
      }
    },
  });

  // A new speed keeps the shot at the same share of its way.
  const changeSpeed = (next: number) => {
    playback.seek((playback.getTime() / T) * lateRelease(next, D, H, delay, g).tCross);
    setSpeed(next);
  };

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("meet"), value: `${T.toFixed(2)} s`, guideKey: "meet" },
            {
              label: t("dart"),
              value: `${shot.dartHeight.toFixed(2)} m`,
              color: "var(--color-cyan)",
              guideKey: "dart",
            },
            {
              label: t("monkey"),
              value: `${shot.monkeyHeight.toFixed(2)} m`,
              color: "var(--color-amber)",
              guideKey: "monkey",
            },
            {
              label: t("miss"),
              value: `${Math.abs(shot.miss).toFixed(2)} m`,
              color: "var(--color-magenta)",
              guideKey: "miss",
            },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("speed")}
          guideKey="speed"
          value={speed}
          min={11}
          max={28}
          step={1}
          onChange={changeSpeed}
          display={`${speed} m/s`}
        />
        <SceneSlider
          label={t("delay")}
          guideKey="delay"
          value={delay}
          min={0}
          max={0.3}
          step={0.05}
          onChange={setDelay}
          display={`${delay.toFixed(2)} s`}
        />
        <ChoiceRow
          guideKey="gravity"
          value={place}
          options={PLACES.map((id) => ({ id, label: t(id) }))}
          onChange={setPlace}
        />
      </SceneControlGroup>
    </FigureFrame>
  );
}
