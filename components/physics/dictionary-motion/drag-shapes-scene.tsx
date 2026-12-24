"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawLabel, formatTick, hexToRgba, niceTicks,
  syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { SHAPE_COEFFICIENTS, equalDragDisc, shapeDrag, type ShapeId } from "@/lib/physics/fluid-drag";
import { GuideRow, SceneFrame, inside, makePlot } from "./friction-drag-kit";

const SHAPES = Object.keys(SHAPE_COEFFICIENTS) as ShapeId[];
const WIDTH_MAX = 20;

/** Side view of a round shape of radius r, stream arriving from the start of the x axis. */
function shapePath(ctx: CanvasRenderingContext2D, id: ShapeId, x: number, y: number, r: number): void {
  ctx.beginPath();
  if (id === "disc") ctx.rect(x - r * 0.08, y - r, r * 0.16, r * 2);
  else if (id === "sphere") ctx.arc(x, y, r, 0, Math.PI * 2);
  else if (id === "dome") {
    ctx.arc(x + r * 0.5, y, r, Math.PI / 2, (Math.PI * 3) / 2);
    ctx.closePath();
  } else if (id === "cup") {
    ctx.arc(x - r * 0.5, y, r, -Math.PI / 2, Math.PI / 2);
    ctx.arc(x - r * 0.5, y, r * 0.86, Math.PI / 2, -Math.PI / 2, true);
    ctx.closePath();
  } else {
    // Rounded nose, long tail; the control points make its half-width r.
    ctx.moveTo(x - r * 1.7, y);
    ctx.bezierCurveTo(x - r * 1.7, y - r * 1.39, x - r * 0.2, y - r * 1.28, x + r * 2.1, y);
    ctx.bezierCurveTo(x - r * 0.2, y + r * 1.28, x - r * 1.7, y + r * 1.39, x - r * 1.7, y);
  }
}

/** Five round bodies of one width in the same wind: only the shape differs, and the drag spreads over thirtyfold. Static. */
export function DragShapesScene() {
  const t = useTranslations("scenes.dragShapes");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 420, minHeight: 340, initialWidth: 640, fullView: "fill",
  });
  const [shape, setShape] = useState<ShapeId>("streamlined");
  const [speed, setSpeed] = useState(30);
  const [cm, setCm] = useState(10);
  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  const w = cm / 100;
  const force = shapeDrag(shape, w, speed);
  const { ticks, step } = niceTicks(0, shapeDrag("cup", w, speed) * 1.08, 4);
  const plot = makePlot(
    { left: u(48), right: width - u(12), top: height * 0.5, bottom: height - u(20) },
    [0, SHAPES.length], [0, shapeDrag("cup", w, speed) * 1.08],
  );
  const col = (plot.right - plot.left) / SHAPES.length;
  const xOf = (i: number) => plot.left + (i + 0.5) * col;
  const rowY = height * 0.25;
  const r = (cm / WIDTH_MAX) * Math.min(col * 0.23, height * 0.17);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (inside(plot, x, y)) return "force";
    if (x < plot.left || y > plot.top - u(24)) return null;
    return SHAPES[Math.min(SHAPES.length - 1, Math.floor((x - plot.left) / col))] === shape ? "disc" : "shape";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    for (const dy of [-0.5, 0, 0.5]) {
      const y = rowY + dy * height * 0.22;
      drawArrow(ctx, u(8), y, u(16) + (speed / 60) * u(26), y, tokens.cyan, u(activeKey === "speed" ? 2.5 : 1.5), u(6));
    }
    drawLabel(ctx, t("forceAxis"), plot.left - u(30), plot.top - u(14), { ...small, color: tokens.textDim, direction: "inherit" });
    for (const v of ticks) {
      ctx.strokeStyle = v === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.3);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(plot.left, plot.y(v));
      ctx.lineTo(plot.right, plot.y(v));
      ctx.stroke();
      drawLabel(ctx, formatTick(v, step), plot.left - u(6), plot.y(v), { ...small, align: "right" });
    }
    SHAPES.forEach((id, i) => {
      const x = xOf(i);
      const on = id === shape;
      const f = shapeDrag(id, w, speed);
      ctx.fillStyle = hexToRgba(on ? tokens.magenta : tokens.axes, on ? 0.85 : 0.5);
      ctx.fillRect(x - col * 0.28, plot.y(f), col * 0.56, plot.bottom - plot.y(f));
      if (on && activeKey === "force") {
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(2);
        ctx.strokeRect(x - col * 0.28, plot.y(f), col * 0.56, plot.bottom - plot.y(f));
      }
      drawLabel(ctx, SHAPE_COEFFICIENTS[id].toFixed(2), x, plot.bottom + u(11), { ...small, color: on ? tokens.magenta : tokens.textLabel, align: "center" });
      shapePath(ctx, id, x, rowY, r);
      ctx.fillStyle = hexToRgba(on ? tokens.cyan : tokens.axes, on ? 0.55 : 0.35);
      ctx.strokeStyle = on ? tokens.cyan : tokens.axes;
      ctx.lineWidth = u(activeKey === "shape" ? 2.5 : 1.5);
      ctx.fill();
      ctx.stroke();
    });
    // The flat disc with the same drag, seen edge-on in front of the chosen shape.
    const dr = r * (equalDragDisc(shape, w) / w);
    const dx = xOf(SHAPES.indexOf(shape)) - col * 0.42;
    ctx.fillStyle = tokens.amber;
    ctx.fillRect(dx - u(1.5), rowY - dr, u(activeKey === "disc" ? 5 : 3), dr * 2);
  });

  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: <>C<sub>d</sub></>, value: SHAPE_COEFFICIENTS[shape].toFixed(2), guideKey: "shape" },
            { label: t("force"), value: `${force.toPrecision(3)} N`, color: "var(--color-magenta)", guideKey: "force" },
            { label: t("equal"), value: `${(equalDragDisc(shape, w) * 100).toFixed(1)} cm`, color: "var(--color-amber)", guideKey: "disc" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <GuideRow guideKey="shape">
          {SHAPES.map((id) => (
            <Button key={id} active={shape === id} aria-pressed={shape === id} onClick={() => setShape(id)}>{t(id)}</Button>
          ))}
        </GuideRow>
        <SceneSlider label={t("speed")} guideKey="speed" value={speed} min={5} max={60} step={1} onChange={setSpeed} display={`${speed} m/s`} />
        <SceneSlider label={t("width")} guideKey="width" value={cm} min={5} max={WIDTH_MAX} step={1} onChange={setCm} display={`${cm} cm`} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
