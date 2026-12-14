"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  drawCurve,
  drawDot,
  drawMeasurement,
  type PlotView,
} from "@/components/physics/kinetic-energy-plot";
import { freeLevelPath, horizontalCoriolis, inertiaCircleHours } from "@/lib/physics/coriolis";

/** Fastest motion, m/s. */
const SPEED_MAX = 100;
/** Top and bottom of the graph, mm/s². */
const ACCEL_MAX = 16;
const X_TICKS = [-90, -45, 0, 45, 90];
const Y_TICKS = [-10, 0, 10];
/** The picture shows this much free motion, s. */
const PATH_TIME = 3 * 3600;

const signed = (n: number, digits = 0) => {
  const text = Math.abs(n).toFixed(digits);
  return n < 0 && Number(text) !== 0 ? `−${text}` : text;
};

/**
 * The sideways acceleration of level motion on the turning Earth at every
 * latitude, with the path of something moving freely at the chosen one.
 */
export function CoriolisLatitudeScene() {
  const t = useTranslations("scenes.coriolisLatitude");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 410,
    minHeight: 380,
    initialWidth: 640,
    fullView: "fill",
  });
  const [latitude, setLatitude] = useState(45);
  const [speed, setSpeed] = useState(50);

  /** Sideways acceleration in mm/s², positive to the right. */
  const accel = (lat: number) => horizontalCoriolis(lat, speed) * 1000;
  const now = accel(latitude);
  const hours = inertiaCircleHours(latitude);
  const sideKey = latitude > 0 ? "toRight" : latitude < 0 ? "toLeft" : "none";

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ---- the path seen from above on top, the graph below.
  const cx = width / 2;
  const captionRow = u(22);
  const startY = captionRow + u(104);
  const pathLength = u(88);
  const pictureBottom = startY + u(10);
  const titleRow = u(26);
  const view: PlotView = {
    rect: {
      left: u(44),
      right: width - u(24),
      top: pictureBottom + titleRow,
      bottom: height - u(42),
    },
    bounds: { width, height },
    toX: (lat) => view.rect.left + ((lat + 90) / 180) * (view.rect.right - view.rect.left),
    toY: (a) =>
      view.rect.bottom -
      ((a + ACCEL_MAX) / (2 * ACCEL_MAX)) * (view.rect.bottom - view.rect.top),
  };
  const { rect } = view;
  /** The free path, drawn at one length whatever the speed. */
  const pathPoint = (f: number) => {
    const p = freeLevelPath(latitude, 1, PATH_TIME * f);
    return {
      x: cx + (p.x / PATH_TIME) * pathLength,
      y: startY - (p.y / PATH_TIME) * pathLength,
    };
  };
  const latitudeAt = (px: number) => ((px - rect.left) / (rect.right - rect.left)) * 180 - 90;
  const inPlot = (x: number, y: number) =>
    x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) {
      if (Math.abs(y - view.toY(accel(latitudeAt(x)))) <= u(9)) return "accel";
      return Math.abs(x - view.toX(latitude)) <= u(8) ? "latitude" : null;
    }
    return y < pictureBottom && Math.abs(x - cx) <= u(70) ? "circle" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

    // ---- The free path, seen from above ----
    drawLabel(ctx, t("pathTitle"), cx, captionRow / 2 + u(1), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      align: "center",
      direction: "inherit",
    });
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    ctx.moveTo(cx, startY);
    ctx.lineTo(cx, startY - pathLength);
    ctx.stroke();
    ctx.setLineDash([]);
    const pathOn = activeKey === "circle" || activeKey === "latitude";
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(pathOn ? 3.5 : 2.5);
    ctx.beginPath();
    ctx.moveTo(cx, startY);
    for (let i = 1; i <= 38; i++) {
      const p = pathPoint(i / 40);
      ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    const before = pathPoint(0.95);
    const tip = pathPoint(1);
    const step = Math.hypot(tip.x - before.x, tip.y - before.y);
    drawArrow(
      ctx,
      tip.x - ((tip.x - before.x) / step) * u(9),
      tip.y - ((tip.y - before.y) / step) * u(9),
      tip.x,
      tip.y,
      tokens.cyan,
      u(pathOn ? 3.5 : 2.5),
      u(9),
    );
    drawDot(ctx, cx, startY, u(4.5), tokens.textBright);

    // ---- The graph ----
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const a of Y_TICKS) {
      if (a === 0) continue;
      ctx.moveTo(rect.left, view.toY(a));
      ctx.lineTo(rect.right, view.toY(a));
    }
    for (const lat of X_TICKS) {
      ctx.moveTo(view.toX(lat), rect.top);
      ctx.lineTo(view.toX(lat), rect.bottom);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(rect.left, rect.top);
    ctx.lineTo(rect.left, rect.bottom);
    ctx.lineTo(rect.right, rect.bottom);
    ctx.moveTo(rect.left, view.toY(0));
    ctx.lineTo(rect.right, view.toY(0));
    ctx.stroke();
    for (const a of Y_TICKS) {
      drawLabel(ctx, signed(a), rect.left - u(6), view.toY(a), { ...small, align: "right" });
    }
    for (const lat of X_TICKS) {
      drawLabel(ctx, `${signed(lat)}°`, view.toX(lat), rect.bottom + u(14), {
        ...small,
        align: "center",
      });
    }
    drawLabel(ctx, t("accelAxis"), u(10), pictureBottom + titleRow / 2, {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    drawLabel(ctx, t("latitudeAxis"), (rect.left + rect.right) / 2, height - u(12), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      align: "center",
      direction: "inherit",
    });

    ctx.strokeStyle = activeKey === "latitude" ? tokens.cyan : tokens.textBright;
    ctx.lineWidth = u(activeKey === "latitude" ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(view.toX(latitude), rect.top);
    ctx.lineTo(view.toX(latitude), rect.bottom);
    ctx.stroke();
    ctx.setLineDash([]);

    const curveOn = activeKey === "accel" || activeKey === "speed";
    drawCurve(ctx, view, accel, -90, 90, tokens.magenta, u(curveOn ? 3 : 2));

    // The curve leaves these two corners free at every speed.
    const corner = { ...small, plate: tokens.bg1, scale, direction: "inherit" } as const;
    drawLabel(ctx, t("south"), rect.left + u(6), rect.top + u(10), corner);
    drawLabel(ctx, t("north"), rect.right - u(6), rect.bottom - u(10), {
      ...corner,
      align: "right",
    });
    drawDot(ctx, view.toX(latitude), view.toY(now), u(5), tokens.cyan);

    if (pointer && inPlot(pointer.x, pointer.y)) {
      const lat = latitudeAt(pointer.x);
      drawMeasurement(ctx, tokens, view, {
        x: lat,
        y: accel(lat),
        xText: `${signed(lat)}°`,
        yText: signed(accel(lat), 1),
        color: tokens.magenta,
      });
    }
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
          <SceneReadout
            items={[
              {
                label: t("accel"),
                value: `${Math.abs(now).toFixed(2)} mm/s²`,
                color: "var(--color-magenta)",
                guideKey: "accel",
              },
              { label: t("side"), value: t(sideKey), guideKey: "side" },
              {
                label: t("circle"),
                value: Number.isFinite(hours) ? `${hours.toFixed(1)} h` : t("never"),
                color: "var(--color-cyan)",
                guideKey: "circle",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("latitude")}
            guideKey="latitude"
            value={latitude}
            min={-90}
            max={90}
            step={1}
            onChange={setLatitude}
            display={`${signed(latitude)}°`}
          />
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={5}
            max={SPEED_MAX}
            step={5}
            onChange={setSpeed}
            display={`${speed} m/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
