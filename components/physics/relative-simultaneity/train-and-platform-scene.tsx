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
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { pictureX, trainLightning } from "@/lib/physics/relativity/train-lightning";
import {
  BETA_MAX,
  REST_LENGTH,
  chartLayout,
  drawChart,
  drawPicture,
  pictureLayout,
  pictureObjectScale,
} from "./train-picture";

const US = 1e-6;
/** The platform's clocks at the first and last moment shown (µs). */
const T_MIN = -0.5;
const T_MAX = 2.7;
/** One microsecond of the story takes this many seconds on the screen. */
const SECONDS_PER_US = 2;

/**
 * FIG.05a — the platform's picture. Lightning strikes both ends of the moving
 * train at t = 0. P, at rest midway between the marks, gets both flashes at
 * once; the passenger T, moving towards one mark, gets the front flash first.
 * Everything is told on the platform's clocks; the train is contracted.
 */
export function TrainAndPlatformScene() {
  const t = useTranslations("scenes.trainAndPlatform");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: 360,
    minHeight: 270,
    initialWidth: 600,
    fullView: "fill",
  });
  const [beta, setBeta] = useState(0.6);
  const story = trainLightning(beta, REST_LENGTH);
  const times = story.platform;

  const u = (n: number) => n * tokens.scale;
  const chart = chartLayout({ width, bottom: height, scale: tokens.scale, rowGap: 26, tMin: T_MIN, tMax: T_MAX });
  const chartTop = chart.axisY - 2 * chart.rowGap;
  const top = u(24);
  const room = chartTop - u(4) - top;
  const objectScale = pictureObjectScale(room, width, tokens.scale, false);
  const picture = pictureLayout({
    frame: "platform",
    top,
    room,
    width,
    scale: tokens.scale,
    objectScale,
    clocks: false,
  });
  const nowUs = (sceneTime: number) => T_MIN + sceneTime / SECONDS_PER_US;

  const sceneTimeRef = useRef(0);
  const hover = useSceneHover(canvasRef, (px, py) => {
    const passengerPx = picture.toPx(pictureX(0, "train", "platform", nowUs(sceneTimeRef.current) * US, beta));
    const carMid = (picture.carTop + picture.carBottom) / 2;
    if (Math.hypot(px - passengerPx, py - carMid) < picture.radius + u(6)) return "frontAtT";
    if (Math.hypot(px - picture.toPx(0), py - picture.observerY) < picture.radius + u(6)) return "atP";
    if (py > picture.carTop && py < picture.carBottom) return "length";
    if (py < chartTop || py > chart.axisY + u(4)) return null;
    if (py < chartTop + chart.rowGap) return "atP";
    const middle = (chart.toPx(times.frontAtPassenger / US) + chart.toPx(times.rearAtPassenger / US)) / 2;
    return px < middle ? "frontAtT" : "rearAtT";
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: (T_MAX - T_MIN) * SECONDS_PER_US,
    draw: (sceneTime) => {
      sceneTimeRef.current = sceneTime;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = nowUs(sceneTime);
      const letters = { P: t("letterP"), T: t("letterT"), R: t("letterR"), F: t("letterF") };

      drawLabel(ctx, t("frame"), u(8), u(12), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });
      drawPicture(ctx, {
        layout: picture,
        frame: "platform",
        story,
        beta,
        t: now * US,
        tokens,
        bounds,
        objectScale,
        letters,
        clocks: false,
        emphasis: {
          length: key === "length",
          passenger: key === "frontAtT" || key === "rearAtT",
          platformObserver: key === "atP",
        },
      });
      drawChart(ctx, {
        layout: chart,
        rows: [
          {
            letter: letters.P,
            dots: [
              { at: times.bothAtPlatform / US, label: letters.F },
              { at: times.bothAtPlatform / US, label: letters.R },
            ],
            emphasised: key === "atP",
          },
          {
            letter: letters.T,
            dots: [
              { at: times.frontAtPassenger / US, label: letters.F },
              { at: times.rearAtPassenger / US, label: letters.R },
            ],
            emphasised: key === "frontAtT" || key === "rearAtT",
          },
        ],
        now,
        color: tokens.cyan,
        tokens,
        bounds,
        unit: "µs",
        cursorEmphasised: key === "scrub",
      });
    },
  });

  const us = (seconds: number) => `${(seconds / US).toFixed(2)} µs`;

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("slowed")} noteKey="slowed" />
          <SceneReadout
            items={[
              {
                label: t("atP"),
                value: us(times.bothAtPlatform),
                color: "var(--color-cyan)",
                guideKey: "atP",
              },
              {
                label: t("frontAtT"),
                value: us(times.frontAtPassenger),
                color: "var(--color-magenta)",
                guideKey: "frontAtT",
              },
              {
                label: t("rearAtT"),
                value: us(times.rearAtPassenger),
                color: "var(--color-magenta)",
                guideKey: "rearAtT",
              },
              { label: t("length"), value: `${story.trainLength.toFixed(0)} m`, guideKey: "length" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={beta}
            min={0}
            max={BETA_MAX}
            step={0.05}
            onChange={setBeta}
            display={`${beta.toFixed(2)} c`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
