"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { spinDraws, upChance } from "@/lib/physics/thermodynamics/dictionary-m7-4";
import { LinkedRow, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawCurve, drawPlate, drawPoint, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";
import { inRect, pictureAndPlot } from "./m74-kit";

const COUNT = 100;
const A_TICKS = ticks(0, 180, 90, (v) => `${v}°`);
const P_TICKS = ticks(0, 100, 50, (v) => `${v}%`);

/**
 * Spin, dictionary figure: atoms that one magnet has found "up" enter a second
 * magnet turned by an angle. Each gives up or down along the new direction;
 * only the share depends on the angle.
 */
export function TurnedMagnetScene() {
  const t = useTranslations("scenes.turnedMagnet");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.52, maxHeight: 440, minHeight: 400, initialWidth: 640, fullView: "fill" });
  const [angle, setAngle] = useState(60);
  const [seed, setSeed] = useState(1927);
  const draws = useMemo(() => spinDraws(COUNT, seed), [seed]);
  const chance = upChance(angle);
  const counted = draws.filter((d) => d < chance).length;

  const u = (n: number) => n * tokens.scale;
  const { picture, plot: area } = pictureAndPlot(width, height, u);
  const plot: Plot = { ...area, x: [0, 180], y: [0, 104] };
  const cell = (picture.right - picture.left) / 10;
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inRect(picture, x, y)) return "counted";
    if (!inPlot(plot, x, y)) return null;
    if (Math.hypot(x - toX(plot, angle), y - toY(plot, counted)) < u(9)) return "counted";
    return Math.abs(y - toY(plot, 100 * upChance(fromX(plot, x)))) < u(10) ? "chance" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- A hundred atoms, each an arrow along the second magnet, one way or the other ----
    drawLabel(ctx, t("atomsTitle"), (picture.left + picture.right) / 2, u(13), {
      bounds, font: tokens.fontHudSmall, color: tokens.textDim, align: "center", direction: "inherit",
    });
    const a = (angle * Math.PI) / 180;
    const [dx, dy] = [Math.sin(a), -Math.cos(a)];
    draws.forEach((d, i) => {
      const up = d < chance;
      const [cx, cy] = [picture.left + ((i % 10) + 0.5) * cell, picture.top + (Math.floor(i / 10) + 0.5) * cell];
      const reach = cell * 0.34 * (up ? 1 : -1);
      const [hx, hy] = [cx + dx * reach, cy + dy * reach];
      ctx.strokeStyle = up ? tokens.cyan : tokens.magenta;
      ctx.globalAlpha = activeKey === "counted" && !up ? 0.35 : 1;
      ctx.lineWidth = u(1.8);
      strokeLine(ctx, cx - dx * reach, cy - dy * reach, hx, hy);
      for (const s of [-1, 1]) strokeLine(ctx, hx, hy, hx - 0.5 * dx * reach + s * 0.35 * dy * reach, hy - 0.5 * dy * reach - s * 0.35 * dx * reach);
    });
    ctx.globalAlpha = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.8);
    ctx.lineWidth = 1;
    ctx.strokeRect(picture.left, picture.top, 10 * cell, 10 * cell);

    // ---- The share against the angle ----
    drawAxes(ctx, tokens, plot, { bounds, xTicks: A_TICKS, yTicks: P_TICKS, title: t("shareAxis"), xTitle: t("angleAxis") });
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "chance" ? 3.2 : 2);
    drawCurve(ctx, plot, 0, 180, (x) => 100 * upChance(x));
    drawPoint(ctx, tokens, plot, angle, 100 * chance, tokens.cyan, activeKey === "chance" || activeKey === "angle");
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(toX(plot, angle), toY(plot, counted), u(activeKey === "counted" ? 5.5 : 4), 0, 2 * Math.PI);
    ctx.fill();
    if (pointer && activeKey === "chance" && inPlot(plot, pointer.x, pointer.y)) {
      const x = fromX(plot, pointer.x);
      drawPlate(ctx, tokens, plot, x, 100 * upChance(x), `${Math.round(x)}°: ${(100 * upChance(x)).toFixed(0)}%`, tokens.textBright, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { angle, counted })}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("chance"), value: `${(100 * chance).toFixed(1)}%`, color: "var(--color-cyan)", guideKey: "chance" },
            { label: t("counted"), value: `${counted} / ${COUNT}`, color: "var(--color-amber)", guideKey: "counted" },
            { label: t("mean"), value: `${(2 * chance - 1).toFixed(2).replace("-0.00", "0.00").replace("-", "−")} × ħ/2`, guideKey: "mean" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("angle")} guideKey="angle" value={angle} min={0} max={180} step={5} onChange={setAngle} display={`${angle}°`} />
        <LinkedRow guideKey="fresh">
          <Button onClick={() => setSeed((s) => s + 1)}>{t("fresh")}</Button>
        </LinkedRow>
      </SceneControlGroup>
    </SceneShell>
  );
}
