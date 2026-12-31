"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS, SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, SceneStage, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { TINY, tinyClasses, tinyEnergy, tinyMagnetization, tinyThermal } from "@/lib/physics/thermodynamics/dictionary-m7-4";
import { LinkedRow, strokeLine } from "./heat-kit";
import { inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";
import { inRect, pictureAndPlot } from "./m74-kit";

const CHECKERBOARD = 0b0101101001011010;
const MIXED = 0b0110111000101100;
const START = 0xffff ^ (1 << 5);
const E_TICKS = ticks(-32, 32, 16, (v) => String(v).replace("-", "−"));
const P_TICKS = ticks(0, 100, 50, (v) => `${v}%`);
const minus = (v: number, digits = 0) => v.toFixed(digits).replace("-", "−");
const percent = (p: number) => (p > 0 && p < 0.0005 ? "< 0.1%" : `${(100 * p).toFixed(1)}%`);

/**
 * Ising model, dictionary figure: sixteen spins the reader can turn, and the
 * chance of every energy, from all 65 536 states weighed by Boltzmann's factor.
 */
export function TinyLatticeScene() {
  const t = useTranslations("scenes.tinyLattice");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.52, maxHeight: 440, minHeight: 400, initialWidth: 640, fullView: "fill" });
  const [pattern, setPattern] = useState(START);
  const [T, setT] = useState(2);
  const all = tinyClasses();
  const thermal = tinyThermal(T);
  const energy = tinyEnergy(pattern);
  const mine = all.findIndex((c) => c.energy === energy);

  const u = (n: number) => n * tokens.scale;
  const { picture, plot: area } = pictureAndPlot(width, height, u);
  const plot: Plot = { ...area, x: [-35, 35], y: [0, 104] };
  const cell = (picture.right - picture.left) / 4;
  const siteAt = (x: number, y: number) =>
    inRect(picture, x, y) ? 4 * Math.min(3, Math.floor((y - picture.top) / cell)) + Math.min(3, Math.floor((x - picture.left) / cell)) : -1;
  const classAt = (x: number) => {
    const e = fromX(plot, x);
    return all.reduce((best, c, i) => (Math.abs(c.energy - e) < Math.abs(all[best].energy - e) ? i : best), 0);
  };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (siteAt(x, y) >= 0) return "energy";
    if (!inPlot(plot, x, y)) return null;
    return classAt(x) === mine ? "chance" : "states";
  });
  const flip = (e: MouseEvent<HTMLCanvasElement>) => {
    const site = siteAt(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    if (site >= 0) setPattern((p) => p ^ (1 << site));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const up = (x: number, y: number) => ((pattern >> (4 * ((y + 4) % 4) + ((x + 4) % 4))) & 1) === 1;

    // ---- The sixteen spins ----
    drawLabel(ctx, t("latticeTitle"), (picture.left + picture.right) / 2, u(13), {
      bounds, font: tokens.fontHudSmall, color: tokens.textDim, align: "center", direction: "inherit",
    });
    const under = pointer ? siteAt(pointer.x, pointer.y) : -1;
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        const [cx, cy] = [picture.left + (x + 0.5) * cell, picture.top + (y + 0.5) * cell];
        ctx.fillStyle = hexToRgba(tokens.cyan, up(x, y) ? 0.3 : 0.06);
        ctx.fillRect(cx - cell / 2, cy - cell / 2, cell, cell);
        const d = up(x, y) ? -1 : 1;
        const reach = cell * 0.27;
        ctx.strokeStyle = 4 * y + x === under ? tokens.textBright : up(x, y) ? tokens.cyan : tokens.textLabel;
        ctx.lineWidth = u(2.4);
        strokeLine(ctx, cx, cy - d * reach, cx, cy + d * reach);
        strokeLine(ctx, cx, cy + d * reach, cx - reach * 0.45, cy + d * reach * 0.5);
        strokeLine(ctx, cx, cy + d * reach, cx + reach * 0.45, cy + d * reach * 0.5);
      }
    }
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.axes;
    ctx.strokeRect(picture.left, picture.top, 4 * cell, 4 * cell);
    // A stroke between neighbours that disagree; those across an edge show on both edges.
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "energy" ? 4 : 2.6);
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x <= 4; x++) {
        const line = picture.left + x * cell;
        if (up(x - 1, y) !== up(x, y)) strokeLine(ctx, line, picture.top + y * cell, line, picture.top + (y + 1) * cell);
      }
    }
    for (let y = 0; y <= 4; y++) {
      for (let x = 0; x < 4; x++) {
        const line = picture.top + y * cell;
        if (up(x, y - 1) !== up(x, y)) strokeLine(ctx, picture.left + x * cell, line, picture.left + (x + 1) * cell, line);
      }
    }

    // ---- All states by energy: counted, and weighed ----
    drawAxes(ctx, tokens, plot, { bounds, xTicks: E_TICKS, yTicks: P_TICKS, title: t("chanceAxis"), xTitle: t("energyAxis") });
    const w = Math.max(2, (toX(plot, 4) - toX(plot, 0)) * 0.7);
    all.forEach((c, i) => {
      const x = toX(plot, c.energy) - w / 2;
      const y = toY(plot, 100 * thermal.chances[i]);
      ctx.fillStyle = i === mine ? tokens.amber : hexToRgba(tokens.cyan, activeKey === "chance" ? 0.35 : 0.65);
      ctx.fillRect(x, y, w, plot.bottom - y);
      const top = toY(plot, (100 * c.states) / TINY.states);
      ctx.strokeStyle = activeKey === "states" ? tokens.textBright : tokens.textLabel;
      ctx.lineWidth = u(activeKey === "states" ? 1.8 : 1);
      ctx.strokeRect(x, top, w, plot.bottom - top);
    });
    // The energy of the pattern, also where its bar is too low to see.
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    const [px, py] = [toX(plot, energy), Math.min(toY(plot, 100 * thermal.chances[mine]), toY(plot, (100 * all[mine].states) / TINY.states)) - u(5)];
    ctx.moveTo(px, py);
    ctx.lineTo(px - u(5), py - u(8));
    ctx.lineTo(px + u(5), py - u(8));
    ctx.closePath();
    ctx.fill();
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const i = classAt(pointer.x);
      drawLabel(ctx, `${minus(all[i].energy)} J: ${percent(thermal.chances[i])}`, plot.right, plot.top + u(8), {
        bounds, font: tokens.fontHudSmall, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, align: "right",
      });
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria", { energy: minus(energy) })} className={SCENE_CANVAS_CLASS} style={{ width, height }} onClick={flip} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("energy"), value: `${minus(energy)} J`, color: "var(--color-amber)", guideKey: "energy" },
              { label: t("m"), value: minus(tinyMagnetization(pattern), 3), guideKey: "m" },
              { label: t("states"), value: all[mine].states.toLocaleString("en-US"), guideKey: "states" },
              { label: t("chance"), value: percent(thermal.chances[mine]), color: "var(--color-amber)", guideKey: "chance" },
              { label: t("order"), value: thermal.order.toFixed(2), color: "var(--color-cyan)", guideKey: "order" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={0.5} max={8} step={0.1} onChange={(v) => setT(Math.round(v * 10) / 10)} display={`${T.toFixed(1)} J/k`} />
          <LinkedRow guideKey="patterns">
            {([["up", 0xffff], ["mixed", MIXED], ["checkerboard", CHECKERBOARD]] as const).map(([key, p]) => (
              <Button key={key} active={pattern === p} aria-pressed={pattern === p} onClick={() => setPattern(p)}>
                {t(key)}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
