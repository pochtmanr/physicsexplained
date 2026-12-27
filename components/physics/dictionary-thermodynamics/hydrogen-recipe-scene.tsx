"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { H2_MASS, O2_MASS, burnHydrogen } from "@/lib/physics/thermodynamics/dictionary-m5-1";
import { strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";
import { traceIn } from "./m44-kit";

const H_MAX = 8;
const grams = (g: number) => `${g.toFixed(1)} g`;

/**
 * Mole, second dictionary figure: hydrogen burnt in oxygen. The water made
 * grows until the two moles of hydrogen for each mole of oxygen are there,
 * and not a gram further. Bars and graph share the axis of grams.
 */
export function HydrogenRecipeScene() {
  const t = useTranslations("scenes.hydrogenRecipe");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 400, minHeight: 300, initialWidth: 640, fullView: "fill",
  });
  const [hydrogen, setHydrogen] = useState(6);
  const [oxygen, setOxygen] = useState(32);
  const burn = burnHydrogen(hydrogen, oxygen);
  const exact = (2 * oxygen * H2_MASS) / O2_MASS;

  const u = (n: number) => n * tokens.scale;
  const bars = Math.min(u(260), Math.max(u(100), width * 0.32));
  const plot: Plot = {
    left: u(30), right: width - bars - u(12), top: u(30), bottom: height - u(40), x: [0, 8.3], y: [0, 76],
  };
  const barW = bars * 0.38;
  const barX = [width - bars + bars * 0.06, width - bars + bars * 0.54] as const;
  const gramAt = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * plot.x[1];

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= barX[1] && x <= barX[1] + barW) {
      const g = ((plot.bottom - y) / (plot.bottom - plot.top)) * plot.y[1];
      if (g < 0 || g > hydrogen + oxygen) return null;
      return g < burn.water ? "water" : burn.oxygenLeft > 0 ? "oxygenLeft" : "hydrogenLeft";
    }
    if (!inPlot(plot, x, y)) return null;
    if (gramAt(x) <= H_MAX && Math.abs(y - toY(plot, burnHydrogen(gramAt(x), oxygen).water)) < u(9)) return "water";
    return Math.abs(x - toX(plot, hydrogen)) < u(6) ? "hydrogen" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    drawPlotFrame(ctx, tokens, plot, {
      bounds, xTicks: [0, 2, 4, 6, 8], yTicks: [0, 20, 40, 60], title: t("waterAxis"), xTitle: t("hydrogenAxis"),
    });
    // The amount of hydrogen that uses up the oxygen exactly.
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(3), u(3)]);
    if (exact <= H_MAX) strokeLine(ctx, toX(plot, exact), plot.top, toX(plot, exact), plot.bottom);
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "water" ? 3.6 : 2.2);
    const corners = [0, Math.min(exact, H_MAX), H_MAX];
    traceIn(ctx, plot, corners.map((h) => [h, burnHydrogen(h, oxygen).water] as const));
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(toX(plot, hydrogen), toY(plot, burn.water), u(activeKey === "hydrogen" ? 7 : 5), 0, Math.PI * 2);
    ctx.fill();

    // Before and after: two stacks of the same height.
    const stack = (x: number, parts: readonly { grams: number; color: string; name: string; on: boolean }[]) => {
      let from = 0;
      for (const part of parts) {
        const top = toY(plot, from + part.grams);
        const h = toY(plot, from) - top;
        from += part.grams;
        if (part.grams < 0.005) continue;
        ctx.fillStyle = hexToRgba(part.color, part.on ? 0.75 : 0.4);
        ctx.fillRect(x, top, barW, h);
        ctx.strokeStyle = part.color;
        ctx.lineWidth = u(1);
        ctx.strokeRect(x, top, barW, h);
        if (h > u(15)) drawLabel(ctx, part.name, x + barW / 2, top + h / 2, { ...small, color: tokens.textBright, align: "center" });
      }
    };
    stack(barX[0], [
      { grams: oxygen, color: tokens.magenta, name: "O₂", on: activeKey === "oxygen" },
      { grams: hydrogen, color: tokens.amber, name: "H₂", on: activeKey === "hydrogen" },
    ]);
    stack(barX[1], [
      { grams: burn.water, color: tokens.cyan, name: "H₂O", on: activeKey === "water" },
      { grams: burn.oxygenLeft, color: tokens.magenta, name: "O₂", on: activeKey === "oxygenLeft" },
      { grams: burn.hydrogenLeft, color: tokens.amber, name: "H₂", on: activeKey === "hydrogenLeft" },
    ]);
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, barX[0], plot.bottom, barX[1] + barW, plot.bottom);
    for (const [i, key] of (["before", "after"] as const).entries()) {
      drawLabel(ctx, t(key), barX[i]! + barW / 2, plot.bottom + u(11), { ...small, align: "center", direction: "inherit", margin: 1 });
    }

    if (pointer && activeKey === "water" && inPlot(plot, pointer.x, pointer.y)) {
      const h = gramAt(pointer.x);
      const w = burnHydrogen(h, oxygen).water;
      drawGuides(ctx, tokens, plot, { x: h, y: w, xText: grams(h), yText: grams(w) }, tokens.cyan, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("water"), value: `${grams(burn.water)} (${burn.moles.toFixed(2)} mol)`, color: "var(--color-cyan)", guideKey: "water" },
            { label: t("hydrogenLeft"), value: grams(burn.hydrogenLeft), color: "var(--color-amber)", guideKey: "hydrogenLeft" },
            { label: t("oxygenLeft"), value: grams(burn.oxygenLeft), color: "var(--color-magenta)", guideKey: "oxygenLeft" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("hydrogen")} guideKey="hydrogen" value={hydrogen} min={0} max={H_MAX} step={0.1} onChange={setHydrogen} display={`${grams(hydrogen)} = ${(hydrogen / H2_MASS).toFixed(2)} mol`} />
        <SceneSlider label={t("oxygen")} guideKey="oxygen" value={oxygen} min={8} max={64} step={1} onChange={setOxygen} display={`${grams(oxygen)} = ${(oxygen / O2_MASS).toFixed(2)} mol`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
