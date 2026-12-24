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
import { trainLightning, type PictureFrame } from "@/lib/physics/relativity/train-lightning";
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
/** Clock reading of either picture at the first and last moment shown (µs). */
const T_MIN = -1.1;
const T_MAX = 2.7;
const SECONDS_PER_US = 2;
const FRAMES: readonly PictureFrame[] = ["platform", "train"];

/**
 * FIG.05b — the same two strikes in two frames. Above, the platform's picture:
 * the train moves and is contracted, both strikes come at t = 0. Below, the
 * train's picture: the platform moves and is contracted, the passenger sits
 * still midway, light from both ends takes the same time, and the front strike
 * comes first by γvΔx/c². One scrubber sets the reading of each frame's clocks.
 * The numbers under the train are its own clocks: at each strike the clock on
 * the spot reads the same in both pictures.
 */
export function TwoFrameLightningScene() {
  const t = useTranslations("scenes.twoFrameLightning");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66,
    maxHeight: 480,
    minHeight: 430,
    initialWidth: 600,
    fullView: "fill",
  });
  const [beta, setBeta] = useState(0.6);
  const story = trainLightning(beta, REST_LENGTH);

  const u = (n: number) => n * tokens.scale;
  const band = height / 2;
  const bands = FRAMES.map((frame, i) => {
    const bandTop = i * band;
    const chart = chartLayout({
      width,
      bottom: bandTop + band,
      scale: tokens.scale,
      rowGap: 13,
      tMin: T_MIN,
      tMax: T_MAX,
    });
    const chartTop = chart.axisY - 2 * chart.rowGap;
    const top = bandTop + u(23);
    const room = chartTop - u(2) - top;
    const objectScale = pictureObjectScale(room, width, tokens.scale, true);
    const picture = pictureLayout({ frame, top, room, width, scale: tokens.scale, objectScale, clocks: true });
    return { frame, bandTop, chart, chartTop, objectScale, picture, times: story[frame] };
  });

  const hover = useSceneHover(canvasRef, (px, py) => {
    const b = bands[py < band ? 0 : 1];
    if (py > b.chartTop) {
      if (b.frame === "platform") return "trips";
      const nearStrike = [b.times.strikeFront, b.times.strikeRear].some(
        (s) => Math.abs(px - b.chart.toPx(s / US)) < u(12),
      );
      return nearStrike ? "gap" : "tripsTrain";
    }
    if (Math.abs(py - b.picture.clockY) < u(8)) return "clocks";
    const inCar = py > b.picture.carTop && py < b.picture.carBottom;
    const inSlab = py > b.picture.slabTop - u(4) && py < b.picture.slabBottom + u(4);
    return (b.frame === "platform" ? inCar : inSlab) ? "length" : null;
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: (T_MAX - T_MIN) * SECONDS_PER_US,
    draw: (sceneTime) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = T_MIN + sceneTime / SECONDS_PER_US;
      const letters = { P: t("letterP"), T: t("letterT"), R: t("letterR"), F: t("letterF") };

      for (const b of bands) {
        const trips = key === (b.frame === "platform" ? "trips" : "tripsTrain");
        drawLabel(ctx, t(b.frame === "platform" ? "platformFrame" : "trainFrame"), u(8), b.bandTop + u(12), {
          bounds,
          color: b.frame === "platform" ? tokens.cyan : tokens.magenta,
          font: tokens.fontLabel,
          direction: "inherit",
        });
        drawPicture(ctx, {
          layout: b.picture,
          frame: b.frame,
          story,
          beta,
          t: now * US,
          tokens,
          bounds,
          objectScale: b.objectScale,
          letters,
          clocks: true,
          emphasis: { length: key === "length", clocks: key === "clocks" },
        });
        const trip = (from: number, to: number) => ({ from: from / US, to: to / US, label: letters.T });
        drawChart(ctx, {
          layout: b.chart,
          rows: [
            { letter: letters.F, trip: trip(b.times.strikeFront, b.times.frontAtPassenger), emphasised: trips },
            { letter: letters.R, trip: trip(b.times.strikeRear, b.times.rearAtPassenger), emphasised: trips },
          ],
          now,
          color: b.frame === "platform" ? tokens.cyan : tokens.magenta,
          tokens,
          bounds,
          unit: "µs",
          cursorEmphasised: key === "scrub",
          strikesEmphasised: key === "gap",
        });
      }

      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, band);
      ctx.lineTo(width, band);
      ctx.stroke();
    },
  });

  const { platform, train } = story;
  const pair = (front: number, rear: number) => `${(front / US).toFixed(2)} / ${(rear / US).toFixed(2)} µs`;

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
                label: t("gap"),
                value: `${((train.strikeRear - train.strikeFront) / US).toFixed(2)} µs`,
                color: "var(--color-magenta)",
                guideKey: "gap",
              },
              {
                label: t("tripsTrain"),
                value: pair(train.frontAtPassenger - train.strikeFront, train.rearAtPassenger - train.strikeRear),
                color: "var(--color-magenta)",
                guideKey: "tripsTrain",
              },
              {
                label: t("trips"),
                value: pair(platform.frontAtPassenger, platform.rearAtPassenger),
                color: "var(--color-cyan)",
                guideKey: "trips",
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
