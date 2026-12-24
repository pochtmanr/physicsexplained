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
  drawPlotFrame,
  type PlotView,
} from "@/components/physics/kinetic-energy-plot";
import { g_SI } from "@/lib/physics/constants";
import {
  rpmToRadPerSecond,
  spinningSurfaceHeight,
  spinningSurfaceRise,
  spinningSurfaceSlope,
} from "@/lib/physics/moving-frames";

/** The beaker: inner radius, height and depth of the water at rest, m. */
const RADIUS = 0.1;
const WALL = 0.26;
const DEPTH = 0.12;
const RPM_MAX = 200;
/** Top of the graph, cm. */
const RISE_MAX = 25;
/** Length of the longest arrow, px at full inline size. */
const ARROW = 52;

/**
 * Water in a beaker that has spun long enough to turn with it: the hollow
 * surface in cross-section, the two accelerations it balances at one point,
 * and the height of the water at the wall for every spin.
 */
export function SpinningWaterScene() {
  const t = useTranslations("scenes.spinningWater");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 460,
    minHeight: 460,
    initialWidth: 700,
    fullView: "fill",
  });
  const [rpm, setRpm] = useState(120);
  const [distanceCm, setDistanceCm] = useState(6);
  const spin = rpmToRadPerSecond(rpm);
  const r = distanceCm / 100;
  const outward = spin * spin * r;
  const rise = spinningSurfaceRise(spin, RADIUS);
  const slope = spinningSurfaceSlope(spin, r);

  // ---- Layout ---- the beaker, then the graph.
  const u = (n: number) => n * tokens.scale;
  const stacked = width < height * 1.2;
  const panelW = stacked ? width : width / 2;
  const panelH = stacked ? height / 2 : height;
  const titleRow = u(26);
  const pxPerM = Math.min((panelH - titleRow - u(40)) / WALL, (panelW * 0.72) / (2 * RADIUS));
  const o = (n: number) => n * Math.min(2.6, Math.max(tokens.scale, pxPerM / 800));
  const axisX = panelW / 2;
  const bottomY = titleRow + (panelH - titleRow - u(32) + WALL * pxPerM) / 2;
  const surfaceY = (x: number) =>
    bottomY - spinningSurfaceHeight(spin, Math.abs(x), RADIUS, DEPTH) * pxPerM;
  const point = { x: axisX + r * pxPerM, y: surfaceY(r) };
  // The arrows shrink together when the one for gravity would leave the picture.
  const px = Math.min(o(ARROW) / Math.hypot(outward, g_SI), (panelH - u(10) - point.y) / g_SI);
  const tips = {
    gravity: { x: point.x, y: point.y + g_SI * px },
    outward: { x: point.x + outward * px, y: point.y },
    total: { x: point.x + outward * px, y: point.y + g_SI * px },
  };
  const plotLeft = stacked ? 0 : panelW;
  const plotTop = stacked ? panelH : 0;
  const view: PlotView = {
    rect: {
      left: plotLeft + u(44),
      right: plotLeft + panelW - u(34),
      top: plotTop + titleRow + u(8),
      bottom: plotTop + panelH - u(30),
    },
    bounds: { width, height },
    toX: (x) => view.rect.left + (x / RPM_MAX) * (view.rect.right - view.rect.left),
    toY: (y) => view.rect.bottom - (y / RISE_MAX) * (view.rect.bottom - view.rect.top),
  };
  const { rect } = view;
  const rpmAt = (x: number) => ((x - rect.left) / (rect.right - rect.left)) * RPM_MAX;
  const inPlot = (x: number, y: number) =>
    x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) return "rise";
    const near = (tip: { x: number; y: number }) =>
      [0.5, 0.75, 1].some(
        (f) =>
          Math.hypot(x - point.x - (tip.x - point.x) * f, y - point.y - (tip.y - point.y) * f) <= u(8),
      );
    if (near(tips.outward)) return "outward";
    if (near(tips.total)) return "slope";
    if (Math.hypot(x - point.x, y - point.y) <= u(12)) return "distance";
    if (Math.abs(x - axisX) <= RADIUS * pxPerM && Math.abs(y - surfaceY((x - axisX) / pxPerM)) <= u(9)) {
      return "slope";
    }
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- The beaker, cut through the axis ----
    drawLabel(ctx, t("beakerTitle"), panelW / 2, u(14), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      align: "center",
      direction: "inherit",
    });
    const wallPx = RADIUS * pxPerM;
    const surface = (from: number, to: number) => {
      for (let i = 0; i <= 80; i++) {
        const x = from + ((to - from) * i) / 80;
        if (i === 0) ctx.moveTo(axisX + x * pxPerM, surfaceY(x));
        else ctx.lineTo(axisX + x * pxPerM, surfaceY(x));
      }
    };
    ctx.fillStyle = hexToRgba(tokens.blue, 0.22);
    ctx.beginPath();
    surface(-RADIUS, RADIUS);
    ctx.lineTo(axisX + wallPx, bottomY);
    ctx.lineTo(axisX - wallPx, bottomY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = tokens.blue;
    ctx.lineWidth = u(activeKey === "slope" || activeKey === "rise" ? 3.5 : 2.5);
    ctx.beginPath();
    surface(-RADIUS, RADIUS);
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = o(2.5);
    ctx.beginPath();
    ctx.moveTo(axisX - wallPx, bottomY - WALL * pxPerM);
    ctx.lineTo(axisX - wallPx, bottomY);
    ctx.lineTo(axisX + wallPx, bottomY);
    ctx.lineTo(axisX + wallPx, bottomY - WALL * pxPerM);
    ctx.stroke();
    // The axis, and the level at rest
    ctx.strokeStyle = tokens.textLabel;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    ctx.moveTo(axisX, bottomY - WALL * pxPerM);
    ctx.lineTo(axisX, bottomY);
    ctx.moveTo(axisX - wallPx, bottomY - DEPTH * pxPerM);
    ctx.lineTo(axisX + wallPx, bottomY - DEPTH * pxPerM);
    ctx.stroke();
    ctx.setLineDash([]);

    // The rise at the wall, beside the beaker
    if (activeKey === "rise") {
      const x = axisX - wallPx - u(10);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(x, surfaceY(0));
      ctx.lineTo(x, surfaceY(RADIUS));
      ctx.stroke();
    }
    if (activeKey === "distance") {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(axisX, point.y);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();
    }

    // The accelerations at the chosen point
    const arrow = (key: string, tip: { x: number; y: number }, color: string) => {
      const length = Math.hypot(tip.x - point.x, tip.y - point.y);
      if (length < u(4)) return;
      drawArrow(
        ctx,
        point.x,
        point.y,
        tip.x,
        tip.y,
        color,
        u(activeKey === key ? 3.5 : 2),
        Math.min(u(8), length * 0.6),
      );
    };
    arrow("gravity", tips.gravity, tokens.cyan);
    arrow("outward", tips.outward, tokens.amber);
    arrow("slope", tips.total, tokens.textBright);
    drawDot(ctx, point.x, point.y, u(4), tokens.textBright);
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
    drawLabel(ctx, "g", tips.gravity.x - u(6), tips.gravity.y, {
      ...small,
      color: tokens.cyan,
      align: "right",
    });
    if (outward * px > u(8)) {
      const crowded = tips.outward.x + u(44) > panelW;
      drawLabel(ctx, "Ω²r", crowded ? Math.min(tips.outward.x, panelW) : tips.outward.x + u(4), point.y - u(crowded ? 14 : 10), {
        ...small,
        color: tokens.amber,
        align: crowded ? "right" : "left",
      });
    }

    // ---- Rise at the wall against spin ----
    drawPlotFrame(ctx, tokens, view, {
      title: t("graphTitle"),
      titleY: plotTop + u(14),
      xTicks: [0, 50, 100, 150, 200],
      xUnit: "",
      yTicks: [0, 5, 10, 15, 20, 25],
      yFormat: String,
    });
    const riseCm = (x: number) => 100 * spinningSurfaceRise(rpmToRadPerSecond(x), RADIUS);
    drawCurve(ctx, view, riseCm, 0, RPM_MAX, tokens.magenta, u(activeKey === "rise" ? 3 : 2));
    drawDot(ctx, view.toX(rpm), view.toY(100 * rise), u(5), tokens.magenta);
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const x = rpmAt(pointer.x);
      drawMeasurement(ctx, tokens, view, {
        x,
        y: riseCm(x),
        xText: x.toFixed(0),
        yText: riseCm(x).toFixed(1),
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
                label: t("outward"),
                value: `${outward.toFixed(1)} m/s²`,
                color: "var(--color-amber)",
                guideKey: "outward",
              },
              { label: t("slope"), value: `${slope.toFixed(1)}°`, guideKey: "slope" },
              {
                label: t("rise"),
                value: `${(100 * rise).toFixed(1)} cm`,
                color: "var(--color-magenta)",
                guideKey: "rise",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("spin")}
            guideKey="spin"
            value={rpm}
            min={0}
            max={RPM_MAX}
            step={10}
            onChange={setRpm}
            display={`${rpm} ${t("rpm")}`}
          />
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={distanceCm}
            min={0}
            max={10}
            step={1}
            onChange={setDistanceCm}
            display={`${distanceCm} cm`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
