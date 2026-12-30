"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { MYOGLOBIN_HALF, oxygenSite } from "@/lib/physics/thermodynamics/dictionary-m6-1";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, pointedX, ticks } from "./m53-kit";

const P_TOP = 100;

/**
 * Grand canonical ensemble, dictionary figure: a protein with one place for an
 * oxygen molecule. Two terms make the whole grand sum, 1 for empty and P/P½
 * for full; their shares above, the curve they give below.
 */
export function OxygenSiteScene() {
  const t = useTranslations("scenes.oxygenSite");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 420, minHeight: 340, initialWidth: 640, fullView: "fill",
  });
  const [pressure, setPressure] = useState(20);
  const [half, setHalf] = useState(MYOGLOBIN_HALF);
  const { sum, bound, spread } = oxygenSite(pressure, half);

  const u = (n: number) => n * tokens.scale;
  const strip = { left: u(38), right: width - u(16), top: u(28), height: u(24) };
  const plot: Plot = { left: u(38), right: width - u(16), top: strip.top + strip.height + u(38), bottom: height - u(42), x: [0, P_TOP], y: [0, 105] };
  const cut = strip.left + (1 - bound) * (strip.right - strip.left);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y > strip.top - u(4) && y < strip.top + strip.height + u(4)) return x < cut ? "empty" : "bound";
    if (!inPlot(plot, x, y)) return null;
    if (Math.abs(x - toX(plot, half)) < u(6)) return "half";
    return "bound";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale } as const;

    // ---- The two states and their shares ----
    ctx.fillStyle = hexToRgba(tokens.textDim, activeKey === "empty" ? 0.5 : 0.25);
    ctx.fillRect(strip.left, strip.top, cut - strip.left, strip.height);
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "bound" ? 0.75 : 0.5);
    ctx.fillRect(cut, strip.top, strip.right - cut, strip.height);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.strokeRect(strip.left, strip.top, strip.right - strip.left, strip.height);
    drawLabel(ctx, `${t("empty")} ${(100 * (1 - bound)).toFixed(0)} %`, strip.left, strip.top - u(12), { ...small, color: tokens.textDim, direction: "inherit" });
    drawLabel(ctx, `${t("full")} ${(100 * bound).toFixed(0)} %`, strip.right, strip.top - u(12), { ...small, color: tokens.cyan, align: "right", direction: "inherit" });

    // ---- Filling against pressure ----
    drawGraphFrame(ctx, tokens, plot, { bounds, xTicks: ticks(0, P_TOP, 20), yTicks: ticks(0, 100, 50), yName: t("shareAxis"), xName: t("pressureAxis") });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "half" ? 2.5 : 1.2);
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, plot.left, toY(plot, 50), toX(plot, half), toY(plot, 50));
    strokeLine(ctx, toX(plot, half), toY(plot, 50), toX(plot, half), plot.bottom);
    ctx.setLineDash([]);
    drawCurve(ctx, plot, (p) => 100 * oxygenSite(p, half).bound, { stroke: tokens.cyan, width: u(activeKey === "bound" ? 3 : 2) });
    const x = toX(plot, pressure);
    const y = toY(plot, 100 * bound);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "spread" ? 3 : 1.4);
    strokeLine(ctx, x, toY(plot, Math.min(105, 100 * (bound + spread))), x, toY(plot, Math.max(0, 100 * (bound - spread))));
    hollowDot(ctx, x, y, u(activeKey === "pressure" ? 7 : 5), tokens.cyan, tokens.bg1, u(2));

    const p = pointedX(plot, pointer);
    if (p !== null && activeKey === "bound") {
      const v = 100 * oxygenSite(p, half).bound;
      drawGuides(ctx, tokens, plot, { x: p, y: v, xText: `${p.toFixed(1)} mmHg`, yText: `${v.toFixed(0)} %` }, tokens.cyan, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("sum"), value: sum.toFixed(2), guideKey: "sum" },
            { label: t("bound"), value: bound.toFixed(3), color: "var(--color-cyan)", guideKey: "bound" },
            { label: t("spread"), value: `± ${spread.toFixed(2)}`, guideKey: "spread" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("pressure")} guideKey="pressure" value={pressure} min={0} max={P_TOP} step={1} onChange={setPressure} display={`${pressure} mmHg`} />
        <SceneSlider label={t("half")} guideKey="half" value={half} min={1} max={30} step={0.1} onChange={setHalf} display={`${half.toFixed(1)} mmHg`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
