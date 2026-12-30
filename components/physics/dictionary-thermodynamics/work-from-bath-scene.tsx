"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { BATH, bathWork } from "@/lib/physics/thermodynamics/dictionary-m6-2";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, pointedX, ticks } from "./m53-kit";
import { fillDot, scatter } from "./m62-kit";

const DOTS = scatter(26, 62);

/**
 * Helmholtz free energy, main dictionary figure: a gas in a bath lets its
 * piston out. The fall of F is the most work it can do; how much it really
 * does depends on how hard the outside pushes back.
 */
export function WorkFromBathScene() {
  const t = useTranslations("scenes.workFromBath");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 430, minHeight: 370, initialWidth: 640, fullView: "fill",
  });
  const [litres, setLitres] = useState(25);
  const [percent, setPercent] = useState(70);
  const r = percent / 100;
  const now = bathWork(litres, r);

  // ---- Layout: the cylinder in its bath, the graph below ----
  const u = (n: number) => n * tokens.scale;
  const bath = { x: u(10), y: u(10), w: width - u(20), h: Math.max(u(108), height * 0.3) };
  const cyl = { x: bath.x + u(14), y: bath.y + u(26), w: bath.w - u(28), h: bath.h - u(56) };
  const pistonX = cyl.x + (litres / (BATH.max + 6)) * cyl.w;
  const plot: Plot = {
    left: u(34), right: width - u(16), top: bath.y + bath.h + u(32), bottom: height - u(40), x: [BATH.start, BATH.max], y: [0, 3.6],
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(plot, x, y)) {
      const at = pointedX(plot, { x, y })!;
      const v = plot.y[1] * (1 - (y - plot.top) / (plot.bottom - plot.top));
      const { limit, work } = bathWork(at, r);
      if (Math.abs(v - limit / 1000) < 0.18) return "limit";
      if (Math.abs(v - work / 1000) < 0.18) return "work";
      return v < limit / 1000 && v > work / 1000 ? "wasted" : null;
    }
    if (y > cyl.y + cyl.h && y < bath.y + bath.h) return "heat";
    if (Math.abs(x - pistonX) < u(12) && y > cyl.y && y < cyl.y + cyl.h) return "volume";
    return y > cyl.y && y < cyl.y + cyl.h && x > pistonX ? "resistance" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;

    // ---- The bath, and the heat it gives ----
    ctx.fillStyle = hexToRgba(tokens.blue, 0.1);
    ctx.fillRect(bath.x, bath.y, bath.w, bath.h);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.strokeRect(bath.x, bath.y, bath.w, bath.h);
    drawLabel(ctx, t("bath"), bath.x + u(8), bath.y + u(13), small);
    const heat = now.work / 3458;
    for (const f of [0.25, 0.5, 0.75]) {
      if (heat < 0.02) break;
      const x = cyl.x + f * (pistonX - cyl.x);
      drawArrow(ctx, x, bath.y + bath.h - u(4), x, bath.y + bath.h - u(12) - heat * u(12), tokens.orange, u(on("heat") ? 3 : 2), u(6));
    }

    // ---- The cylinder: gas, piston and the load on it ----
    ctx.fillStyle = tokens.bg;
    ctx.fillRect(cyl.x, cyl.y, cyl.w, cyl.h);
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.12);
    ctx.fillRect(cyl.x, cyl.y, pistonX - cyl.x, cyl.h);
    for (const d of DOTS) fillDot(ctx, cyl.x + u(5) + d.x * (pistonX - cyl.x - u(10)), cyl.y + u(5) + d.y * (cyl.h - u(10)), u(2.2), tokens.cyan);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(cyl.x + cyl.w, cyl.y);
    ctx.lineTo(cyl.x, cyl.y);
    ctx.lineTo(cyl.x, cyl.y + cyl.h);
    ctx.lineTo(cyl.x + cyl.w, cyl.y + cyl.h);
    ctx.stroke();
    ctx.fillStyle = tokens.textBright;
    ctx.fillRect(pistonX, cyl.y + u(1), u(6), cyl.h - u(2));
    if (on("volume")) drawFocusRing(ctx, pistonX + u(3), cyl.y + cyl.h / 2, u(14), tokens.cyan, tokens.scale);
    if (r > 0) {
      const reach = Math.max(u(12), r * u(34)) * (on("resistance") ? 1.15 : 1);
      drawArrow(ctx, pistonX + u(9) + reach, cyl.y + cyl.h / 2, pistonX + u(9), cyl.y + cyl.h / 2, tokens.amber, u(on("resistance") ? 3.5 : 2.5), u(7));
    }

    // ---- The most work, and the work done ----
    drawGraphFrame(ctx, tokens, plot, { bounds, xTicks: ticks(10, 40, 10), yTicks: ticks(0, 3, 1), yName: t("workAxis"), xName: t("volumeAxis") });
    const X = toX(plot, litres);
    ctx.fillStyle = hexToRgba(tokens.orange, on("wasted") ? 0.45 : 0.22);
    ctx.beginPath();
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const v = BATH.start + (i / steps) * (litres - BATH.start);
      ctx.lineTo(toX(plot, v), toY(plot, bathWork(v, r).limit / 1000));
    }
    for (let i = steps; i >= 0; i--) {
      const v = BATH.start + (i / steps) * (litres - BATH.start);
      ctx.lineTo(toX(plot, v), toY(plot, bathWork(v, r).work / 1000));
    }
    ctx.closePath();
    ctx.fill();
    drawCurve(ctx, plot, (v) => bathWork(v, r).limit / 1000, { stroke: tokens.mint, width: u(on("limit") ? 3.4 : 2), dash: [u(7), u(4)] });
    drawCurve(ctx, plot, (v) => bathWork(v, r).work / 1000, { stroke: tokens.amber, width: u(on("work") ? 3.4 : 2.2) });
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    strokeLine(ctx, X, plot.top, X, plot.bottom);
    hollowDot(ctx, X, toY(plot, now.limit / 1000), u(4.5), tokens.mint, tokens.bg1, u(2));
    hollowDot(ctx, X, toY(plot, now.work / 1000), u(4.5), tokens.amber, tokens.bg1, u(2));

    const at = pointedX(plot, pointer);
    if (at !== null && (on("limit") || on("work"))) {
      const y = bathWork(at, r)[activeKey as "limit" | "work"] / 1000;
      drawGuides(ctx, tokens, plot, { x: at, y, xText: `${at.toFixed(0)} L`, yText: `${y.toFixed(2)} kJ` }, on("limit") ? tokens.mint : tokens.amber, bounds);
    }
  });

  const joules = (x: number) => `${Math.round(x)} J`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("limit"), value: joules(now.limit), color: "var(--color-mint)", guideKey: "limit" },
            { label: t("work"), value: joules(now.work), color: "var(--color-amber)", guideKey: "work" },
            { label: t("heat"), value: joules(now.work), color: "var(--color-orange)", guideKey: "heat" },
            { label: t("wasted"), value: joules(now.wasted), guideKey: "wasted" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("volume")} guideKey="volume" value={litres} min={BATH.start} max={BATH.max} step={1} onChange={setLitres} display={`${litres} L`} />
        <SceneSlider label={t("resistance")} guideKey="resistance" value={percent} min={0} max={100} step={5} onChange={setPercent} display={`${percent} %`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
