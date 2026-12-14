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
import { relativeStrength } from "@/lib/physics/inverse-square";

const HEIGHT = 380;
/** Below this width the side view sits above the screen instead of beside it. */
const STACK_BELOW = 520;
/** Farthest position of the screen, m. Also the grid size of the front view. */
const D_MAX = 4;
/** The light is drawn as DOTS × DOTS dots, whatever the distance. */
const DOTS = 12;
/** Side of the hole in the card at 1 m, cm. */
const HOLE = 10;

/**
 * Light from a small lamp passes a square hole 1 m away and lands on a screen.
 * Moving the screen back spreads the same 144 dots of light over d² squares.
 */
export function InverseSquareSpreadScene() {
  const t = useTranslations("scenes.inverseSquareSpread");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: HEIGHT,
    minHeight: HEIGHT,
    initialWidth: 640,
    fullView: "fill",
  });
  const [distance, setDistance] = useState(2);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ----
  const stacked = width < STACK_BELOW * scale;
  const titleRow = u(26);
  const tickRow = u(24);
  const pad = u(14);
  const side = {
    left: pad,
    right: stacked ? width - u(22) : width * 0.52,
    top: titleRow,
    bottom: (stacked ? height * 0.38 : height) - tickRow,
  };
  const frontTop = (stacked ? height * 0.38 + u(6) : 0) + titleRow;
  const frontLeft = stacked ? pad : side.right + u(30);
  const frontSize = Math.min(width - pad - frontLeft, height - pad - frontTop);
  const front = {
    left: frontLeft + (width - pad - frontLeft - frontSize) / 2,
    top: frontTop + (height - pad - frontTop - frontSize) / 2,
    bottom: frontTop + (height - pad - frontTop + frontSize) / 2,
  };
  const cell = frontSize / D_MAX;

  const lampX = side.left + u(8);
  const pxPerMetre = (side.right - lampX) / D_MAX;
  const midY = (side.top + side.bottom) / 2;
  // The patch never grows taller than the front view shows it.
  const halfAtMax = Math.min((side.bottom - side.top) / 2 - u(4), frontSize / 2);
  const half = (d: number) => (d / D_MAX) * halfAtMax;
  const toX = (d: number) => lampX + d * pxPerMetre;

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (px >= front.left && px <= front.left + frontSize && py >= front.top && py <= front.bottom) {
      const col = (px - front.left) / cell;
      const row = (front.bottom - py) / cell;
      if (col <= 1 && row <= 1) return "share";
      return col <= distance && row <= distance ? "area" : null;
    }
    if (py >= side.top && py <= side.bottom && px <= side.right + u(9)) {
      if (Math.abs(px - toX(distance)) <= u(9)) return "distance";
      if (px > lampX && px < toX(distance)) {
        const reach = half((px - lampX) / pxPerMetre) + u(4);
        if (Math.abs(py - midY) <= reach) return "total";
      }
    }
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const light = tokens.amber;
    const totalOn = activeKey === "total";
    const distanceOn = activeKey === "distance";

    // ---- Side view ----
    const wedge = (from: number, to: number) => {
      ctx.beginPath();
      ctx.moveTo(toX(from), midY - half(from));
      ctx.lineTo(toX(to), midY - half(to));
      ctx.lineTo(toX(to), midY + half(to));
      ctx.lineTo(toX(from), midY + half(from));
      ctx.closePath();
    };
    ctx.fillStyle = hexToRgba(light, totalOn ? 0.35 : 0.18);
    wedge(0, distance);
    ctx.fill();
    // Where the light would go without the screen.
    if (distance < D_MAX) {
      ctx.strokeStyle = hexToRgba(light, 0.5);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      for (const s of [-1, 1]) {
        ctx.moveTo(toX(distance), midY + s * half(distance));
        ctx.lineTo(toX(D_MAX), midY + s * half(D_MAX));
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = light;
    ctx.lineWidth = u(totalOn ? 1.75 : 1);
    ctx.beginPath();
    for (const s of [-1, -0.5, 0, 0.5, 1]) {
      ctx.moveTo(lampX, midY);
      ctx.lineTo(toX(distance), midY + s * half(distance));
    }
    ctx.stroke();

    // The card with the hole, at 1 m.
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(3);
    ctx.beginPath();
    for (const s of [-1, 1]) {
      ctx.moveTo(toX(1), midY + s * half(1));
      ctx.lineTo(toX(1), midY + s * halfAtMax);
    }
    ctx.stroke();

    // The screen, lit part only.
    ctx.strokeStyle = distanceOn ? tokens.cyan : tokens.textBright;
    ctx.lineWidth = u(distanceOn ? 5 : 3.5);
    ctx.beginPath();
    ctx.moveTo(toX(distance), midY - half(distance));
    ctx.lineTo(toX(distance), midY + half(distance));
    ctx.stroke();

    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.arc(lampX, midY, u(5), 0, Math.PI * 2);
    ctx.fill();

    // Distance ruler
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(lampX, side.bottom);
    ctx.lineTo(toX(D_MAX), side.bottom);
    for (let d = 0; d <= D_MAX; d++) {
      ctx.moveTo(toX(d), side.bottom);
      ctx.lineTo(toX(d), side.bottom + u(4));
    }
    ctx.stroke();
    for (let d = 0; d <= D_MAX; d++) {
      drawLabel(ctx, d === D_MAX ? `${d} m` : String(d), toX(d), side.bottom + tickRow * 0.6, {
        bounds,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
        align: "center",
      });
    }

    // ---- The screen from the front ----
    const lit = distance * cell;
    ctx.fillStyle = hexToRgba(light, 0.32 * relativeStrength(distance, 2));
    ctx.fillRect(front.left, front.bottom - lit, lit, lit);
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= D_MAX; i++) {
      ctx.moveTo(front.left + i * cell, front.top);
      ctx.lineTo(front.left + i * cell, front.bottom);
      ctx.moveTo(front.left, front.top + i * cell);
      ctx.lineTo(front.left + frontSize, front.top + i * cell);
    }
    ctx.stroke();

    const spacing = lit / DOTS;
    const dotR = Math.min(Math.max(1, cell / 42), cell / DOTS / 2.6);
    ctx.fillStyle = light;
    for (let i = 0; i < DOTS; i++) {
      for (let j = 0; j < DOTS; j++) {
        ctx.beginPath();
        ctx.arc(
          front.left + (i + 0.5) * spacing,
          front.bottom - (j + 0.5) * spacing,
          dotR,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    }
    ctx.strokeStyle = activeKey === "area" ? light : hexToRgba(light, 0.7);
    ctx.lineWidth = u(activeKey === "area" ? 3 : 1.5);
    ctx.strokeRect(front.left, front.bottom - lit, lit, lit);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "share" ? 4 : 2.5);
    ctx.strokeRect(front.left, front.bottom - cell, cell, cell);

    // ---- Titles ----
    const title = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    drawLabel(ctx, t("sideView"), side.left, titleRow / 2, title);
    drawLabel(ctx, t("frontView"), front.left, front.top - titleRow / 2, title);
  });

  const share = relativeStrength(distance, 2);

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
                value: `${(HOLE * HOLE * distance * distance).toFixed(0)} cm²`,
                guideKey: "area",
              },
              {
                label: t("share"),
                value: `${(share * 100).toFixed(1)}%`,
                color: "var(--color-cyan)",
                guideKey: "share",
              },
              {
                label: t("total"),
                value: "100%",
                color: "var(--color-amber)",
                guideKey: "total",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={distance}
            min={1}
            max={D_MAX}
            step={0.1}
            onChange={setDistance}
            display={`${distance.toFixed(1)} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
