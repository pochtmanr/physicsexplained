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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { coneCut } from "@/lib/physics/ellipse";

const HEIGHT = 380;
/** Below this width the cut is shown under the cone instead of beside it. */
const STACK_BELOW = 520;
/** Angle between the cone's axis and its side: the sides rise at 60°. */
const HALF_ANGLE = Math.PI / 6;
/** Where the cut crosses the axis, measured from the tip, cm. */
const CROSSING = 10;
const TILT_MAX = 50;
const radians = (degrees: number) => (degrees * Math.PI) / 180;

const STEEPEST = coneCut(CROSSING, HALF_ANGLE, radians(TILT_MAX));
/** Height of the cone drawn, cm: a little below the lowest point of any cut. */
const CONE_H = CROSSING + STEEPEST.far * Math.sin(radians(TILT_MAX)) + 1.5;
const CONE_R = CONE_H * Math.tan(HALF_ANGLE);

/**
 * A cone seen exactly from the side, cut by a tilted plane, and the cut seen
 * face on at the same scale. The steeper the cut, the longer the ellipse.
 */
export function EllipseConeCutScene() {
  const t = useTranslations("scenes.ellipseConeCut");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: HEIGHT,
    minHeight: HEIGHT,
    initialWidth: 640,
    fullView: "fill",
  });
  const [tilt, setTilt] = useState(30);
  const cut = coneCut(CROSSING, HALF_ANGLE, radians(tilt));
  const cos = Math.cos(radians(tilt));
  const sin = Math.sin(radians(tilt));

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout: one scale for both views ----
  const stacked = width < STACK_BELOW * scale;
  const titleRow = u(28);
  const pad = u(12);
  /** Room for the letters at the ends of the cut. */
  const letter = u(20);
  const perCm = stacked
    ? Math.min(
        (width - 2 * letter - 2 * pad) / (2 * Math.max(CONE_R, STEEPEST.a)),
        (height - 2 * titleRow - 2 * pad) / (CONE_H + 2 * STEEPEST.b),
      )
    : Math.min(
        (width - 4 * letter - 3 * pad) / (2 * (CONE_R + STEEPEST.a)),
        (height - titleRow - pad) / CONE_H,
      );
  const coneW = 2 * CONE_R * perCm + 2 * letter;
  const faceW = 2 * STEEPEST.a * perCm + 2 * letter;
  const spare = stacked ? 0 : (width - coneW - faceW) / 3;
  const axisX = stacked ? width / 2 : spare + coneW / 2;
  const usedH = stacked ? titleRow + CONE_H * perCm : CONE_H * perCm;
  const tipY = stacked ? titleRow : titleRow + (height - titleRow - pad - usedH) / 2;
  const baseY = tipY + CONE_H * perCm;
  const face = {
    x: stacked ? width / 2 : width - spare - faceW / 2,
    top: stacked ? baseY + pad : 0,
    y: stacked
      ? (baseY + pad + titleRow + height - pad) / 2
      : (titleRow + height - pad) / 2,
  };
  const onCone = (s: number) => ({
    x: axisX + s * cos * perCm,
    y: tipY + (CROSSING + s * sin) * perCm,
  });
  const left = onCone(cut.near);
  const right = onCone(cut.far);
  const longPx = cut.a * perCm;
  const shortPx = cut.b * perCm;

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(9);
    const inFace = stacked ? py > baseY + pad / 2 : px > axisX + coneW / 2;
    if (inFace) {
      const dx = px - face.x;
      const dy = py - face.y;
      if (Math.hypot(dx / longPx, dy / shortPx) > 1.1) return null;
      if (Math.abs(dy) <= near && Math.abs(dx) > near) return "long";
      if (Math.abs(dx) <= near) return "short";
      return "roundness";
    }
    const dx = right.x - left.x;
    const dy = right.y - left.y;
    const f = ((px - left.x) * dx + (py - left.y) * dy) / (dx * dx + dy * dy);
    const off = Math.abs((px - left.x) * dy - (py - left.y) * dx) / Math.hypot(dx, dy);
    if (f >= -0.05 && f <= 1.05 && off <= near) return "long";
    const half = ((py - tipY) * Math.tan(HALF_ANGLE)) + near;
    return py >= tipY && py <= baseY && Math.abs(px - axisX) <= half ? "tilt" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const longOn = activeKey === "long";
    const shortOn = activeKey === "short";
    const shapeOn = activeKey === "roundness";
    const tiltOn = activeKey === "tilt";

    // ---- Cone from the side ----
    ctx.fillStyle = hexToRgba(tokens.axes, 0.14);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(axisX, tipY);
    ctx.lineTo(axisX + CONE_R * perCm, baseY);
    ctx.lineTo(axisX - CONE_R * perCm, baseY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(4)]);
    ctx.beginPath();
    ctx.moveTo(axisX, tipY);
    ctx.lineTo(axisX, baseY);
    ctx.stroke();

    // The tilt, between a level line and the cut
    const crossing = onCone(0);
    if (tiltOn && tilt > 0) {
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(crossing.x, crossing.y);
      ctx.lineTo(crossing.x + u(34), crossing.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(crossing.x, crossing.y, u(24), 0, radians(tilt));
      ctx.stroke();
    }
    ctx.setLineDash([]);

    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(longOn || tiltOn ? 4 : 2.5);
    ctx.beginPath();
    ctx.moveTo(left.x, left.y);
    ctx.lineTo(right.x, right.y);
    ctx.stroke();

    // ---- The cut, face on ----
    ctx.fillStyle = hexToRgba(tokens.cyan, shapeOn ? 0.28 : 0.14);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(shapeOn ? 3 : 2);
    ctx.beginPath();
    ctx.ellipse(face.x, face.y, longPx, shortPx, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(longOn ? 4 : 2.5);
    ctx.beginPath();
    ctx.moveTo(face.x - longPx, face.y);
    ctx.lineTo(face.x + longPx, face.y);
    ctx.stroke();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(shortOn ? 4 : 2.5);
    ctx.beginPath();
    ctx.moveTo(face.x, face.y - shortPx);
    ctx.lineTo(face.x, face.y + shortPx);
    ctx.stroke();

    // The same two ends in both views
    const ends = [
      { name: "A", x: left.x, y: left.y, side: -1 },
      { name: "B", x: right.x, y: right.y, side: 1 },
      { name: "A", x: face.x - longPx, y: face.y, side: -1 },
      { name: "B", x: face.x + longPx, y: face.y, side: 1 },
    ];
    for (const end of ends) {
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(end.x, end.y, u(3.5), 0, Math.PI * 2);
      ctx.fill();
      drawLabel(ctx, end.name, end.x + end.side * u(8), end.y, {
        bounds,
        color: tokens.textBright,
        align: end.side < 0 ? "right" : "left",
        font: tokens.fontHud,
      });
    }

    // ---- Titles ----
    const title = {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    } as const;
    // Stacked, the tip of the cone is in the middle, so its title keeps left.
    drawLabel(ctx, t("sideView"), stacked ? pad : axisX, titleRow / 2, {
      ...title,
      align: stacked ? "left" : "center",
    });
    drawLabel(ctx, t("faceView"), stacked ? pad : face.x, face.top + titleRow / 2, {
      ...title,
      align: stacked ? "left" : "center",
    });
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
                label: t("long"),
                value: `${(2 * cut.a).toFixed(1)} cm`,
                color: "var(--color-cyan)",
                guideKey: "long",
              },
              {
                label: t("short"),
                value: `${(2 * cut.b).toFixed(1)} cm`,
                color: "var(--color-amber)",
                guideKey: "short",
              },
              {
                label: t("roundness"),
                value: (cut.b / cut.a).toFixed(2),
                guideKey: "roundness",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("tilt")}
            guideKey="tilt"
            value={tilt}
            min={0}
            max={TILT_MAX}
            step={1}
            onChange={setTilt}
            display={`${tilt}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
