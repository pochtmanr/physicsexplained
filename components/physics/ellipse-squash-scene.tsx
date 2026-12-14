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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  ellipseArea,
  ellipsePerimeter,
  perimeterFromMeanRadius,
  plateTilt,
} from "@/lib/physics/ellipse";

const HEIGHT = 380;
/** Below this width the drawing sits above the graph instead of beside it. */
const STACK_BELOW = 520;
/** Vertical strips drawn across the circle. */
const STRIPS = 15;

const CURVES = ["area", "perimeter", "shortcut"] as const;
type Curve = (typeof CURVES)[number];

/** Share of the circle that is left at height ÷ width = k, as a fraction. */
const shareOf = (curve: Curve, k: number) =>
  curve === "area"
    ? ellipseArea(1, k) / ellipseArea(1, 1)
    : curve === "perimeter"
      ? ellipsePerimeter(1, k) / ellipsePerimeter(1, 1)
      : perimeterFromMeanRadius(1, k) / perimeterFromMeanRadius(1, 1);

/**
 * A circle squashed to an ellipse. The area keeps pace with the height, the
 * perimeter does not: a graph shows both as a share of the circle's, with the
 * perimeter the average radius would give.
 */
export function EllipseSquashScene() {
  const t = useTranslations("scenes.ellipseSquash");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: HEIGHT,
    // Room for both parts when they are stacked on a phone.
    minHeight: HEIGHT,
    initialWidth: 640,
    fullView: "fill",
  });
  const [k, setK] = useState(0.5);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ----
  const stacked = width < STACK_BELOW * scale;
  const pad = u(14);
  const shapeW = stacked ? width : width * 0.42;
  const shapeH = stacked ? height * 0.42 : height;
  const radius = Math.min(shapeW / 2, shapeH / 2) - pad;
  const cx = shapeW / 2;
  const cy = shapeH / 2;
  const titleRow = u(26);
  const tickRow = u(24);
  const plot = {
    left: (stacked ? 0 : shapeW) + u(46),
    right: width - u(18),
    top: (stacked ? shapeH : 0) + titleRow,
    bottom: height - tickRow,
  };
  const toX = (at: number) => plot.left + at * (plot.right - plot.left);
  const toY = (share: number) => plot.bottom - share * (plot.bottom - plot.top);
  const toK = (px: number) =>
    Math.min(1, Math.max(0, (px - plot.left) / (plot.right - plot.left)));
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (inPlot(px, py)) {
      const near = CURVES.map((curve) => ({
        curve,
        d: Math.abs(py - toY(shareOf(curve, toK(px)))),
      })).sort((p, q) => p.d - q.d)[0]!;
      if (near.d <= u(9)) return near.curve;
      return Math.abs(px - toX(k)) <= u(6) ? "ratio" : null;
    }
    if (px > shapeW || py > shapeH) return null;
    const dx = (px - cx) / radius;
    const dy = (py - cy) / radius;
    const r = Math.hypot(dx, k > 0.02 ? dy / k : dy * 50);
    const slack = u(6) / (radius * Math.max(k, 0.1));
    if (Math.abs(r - 1) <= slack) return "perimeter";
    if (r < 1) return "area";
    return Math.abs(Math.hypot(dx, dy) - 1) <= u(6) / radius ? "ratio" : null;
  });
  const focus = CURVES.find((curve) => curve === activeKey) ?? null;

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const colors: Record<Curve, string> = {
      area: tokens.amber,
      perimeter: tokens.cyan,
      shortcut: tokens.purple,
    };

    // ---- The circle and the ellipse ----
    const ratioOn = activeKey === "ratio";
    ctx.strokeStyle = ratioOn ? tokens.textBright : tokens.axes;
    ctx.lineWidth = ratioOn ? u(2) : 1;
    ctx.setLineDash([u(3), u(4)]);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Every strip shrinks by the same factor.
    for (let i = 0; i < STRIPS; i++) {
      const at = -1 + (2 * (i + 0.5)) / STRIPS;
      const half = radius * Math.sqrt(1 - at * at);
      const x = cx + at * radius;
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, cy - half);
      ctx.lineTo(x, cy + half);
      ctx.stroke();
      ctx.strokeStyle = hexToRgba(tokens.amber, activeKey === "area" ? 0.75 : 0.4);
      ctx.lineWidth = ((2 * radius) / STRIPS) * 0.6;
      ctx.beginPath();
      ctx.moveTo(x, cy - half * k);
      ctx.lineTo(x, cy + half * k);
      ctx.stroke();
    }
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "perimeter" ? 4 : 2.5);
    ctx.beginPath();
    ctx.ellipse(cx, cy, radius, radius * k, 0, 0, Math.PI * 2);
    ctx.stroke();

    // ---- The graph ----
    const ticks = [0, 0.25, 0.5, 0.75, 1];
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const tick of ticks) {
      ctx.moveTo(plot.left, toY(tick));
      ctx.lineTo(plot.right, toY(tick));
      ctx.moveTo(toX(tick), plot.top);
      ctx.lineTo(toX(tick), plot.bottom);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const tickY = plot.bottom + tickRow / 2 + u(1);
    for (const tick of ticks) {
      drawLabel(ctx, `${tick * 100}%`, plot.left - u(6), toY(tick), { ...small, align: "right" });
      drawLabel(ctx, String(tick), toX(tick), tickY, { ...small, align: "center" });
    }
    drawLabel(ctx, t("title"), plot.left, plot.top - titleRow / 2, {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });

    for (const curve of ["shortcut", "area", "perimeter"] as const) {
      ctx.globalAlpha = focus !== null && focus !== curve ? 0.35 : 1;
      ctx.strokeStyle = colors[curve];
      ctx.lineWidth = u(focus === curve ? 3 : 2);
      ctx.setLineDash(curve === "shortcut" ? [u(5), u(4)] : []);
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const y = toY(shareOf(curve, i / 100));
        if (i === 0) ctx.moveTo(toX(0), y);
        else ctx.lineTo(toX(i / 100), y);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // The chosen shape
    ctx.globalAlpha = 1;
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(ratioOn ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(toX(k), plot.top);
    ctx.lineTo(toX(k), plot.bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    for (const curve of CURVES) {
      const y = toY(shareOf(curve, k));
      ctx.globalAlpha = focus !== null && focus !== curve ? 0.35 : 1;
      ctx.fillStyle = colors[curve];
      ctx.beginPath();
      ctx.arc(toX(k), y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      if (focus === curve) drawFocusRing(ctx, toX(k), y, u(9), colors[curve], scale);
    }

    // Measurement on the curve that is pointed at
    if (pointer && focus !== null && inPlot(pointer.x, pointer.y)) {
      const at = toK(pointer.x);
      const share = shareOf(focus, at);
      const y = toY(share);
      ctx.strokeStyle = colors[focus];
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plot.left, y);
      ctx.lineTo(pointer.x, y);
      ctx.lineTo(pointer.x, plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = {
        bounds,
        color: colors[focus],
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale,
      } as const;
      drawLabel(ctx, `${(share * 100).toFixed(1)}%`, plot.left + u(3), y, plate);
      drawLabel(ctx, at.toFixed(2), pointer.x, tickY, { ...plate, align: "center" });
    }
  });

  const percent = (curve: Curve) => `${(shareOf(curve, k) * 100).toFixed(1)}%`;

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
                label: t("area"),
                value: percent("area"),
                color: "var(--color-amber)",
                guideKey: "area",
              },
              {
                label: t("perimeter"),
                value: percent("perimeter"),
                color: "var(--color-cyan)",
                guideKey: "perimeter",
              },
              {
                label: t("shortcut"),
                value: percent("shortcut"),
                color: "var(--color-purple)",
                guideKey: "shortcut",
              },
              { label: t("tilt"), value: `${plateTilt(k).toFixed(0)}°`, guideKey: "tilt" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("ratio")}
            guideKey="ratio"
            value={k}
            min={0}
            max={1}
            step={0.01}
            onChange={setK}
            display={k.toFixed(2)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
