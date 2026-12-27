"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { eightSpeeds, rmsRecipe, spreadSpeeds } from "@/lib/physics/thermodynamics/dictionary-m5-3";
import { strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { ticks } from "./m53-kit";

const EIGHT = eightSpeeds();
const V_TICKS = ticks(0, 1000, 500);
const SQUARE_TICKS = ticks(0, 1.2, 0.4, (v) => v.toFixed(1));

/**
 * rms speed, dictionary figure: eight molecules, their speeds, the squares of
 * the speeds, and the two averages. The mean stays put while the speeds are
 * spread; the rms speed rises, because the squares of the fast ones weigh most.
 */
export function RmsRecipeScene() {
  const t = useTranslations("scenes.rmsRecipe");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 440, minHeight: 380, initialWidth: 640, fullView: "fill",
  });
  const [spread, setSpread] = useState(100);
  const speeds = spreadSpeeds(EIGHT, spread / 100);
  const { mean, meanSquare, rms } = rmsRecipe(speeds);

  const u = (v: number) => v * tokens.scale;
  const gap = u(46);
  const half = (height - u(34) - gap - u(24)) / 2;
  const frame = { left: u(42), right: width - u(12), x: [0, 8] as const };
  const top: Plot = { ...frame, top: u(34), bottom: u(34) + half, y: [0, 1150] };
  const low: Plot = { ...frame, top: top.bottom + gap, bottom: top.bottom + gap + half, y: [0, 1.32] };
  const slot = (frame.right - frame.left) / 8;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(low, x, y)) return "meanSquare";
    if (!inPlot(top, x, y)) return null;
    if (Math.abs(y - toY(top, rms)) < u(6)) return "rms";
    if (Math.abs(y - toY(top, mean)) < u(6)) return "mean";
    return "spread";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const xTicks = speeds.map((_, i) => ({ at: i + 0.5, text: String(i + 1) }));
    drawGraphFrame(ctx, tokens, top, { bounds, xTicks: [], yTicks: V_TICKS, yName: t("speedAxis") });
    drawGraphFrame(ctx, tokens, low, { bounds, xTicks, yTicks: SQUARE_TICKS, yName: t("squareAxis") });

    speeds.forEach((v, i) => {
      const x = frame.left + (i + 0.5) * slot;
      const w = Math.min(slot * 0.62, u(46));
      const square = (v * v) / 1e6;
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "spread" ? 0.75 : 0.5);
      ctx.fillRect(x - w / 2, toY(top, v), w, top.bottom - toY(top, v));
      ctx.fillStyle = hexToRgba(tokens.magenta, activeKey === "meanSquare" ? 0.75 : 0.5);
      ctx.fillRect(x - w / 2, toY(low, square), w, low.bottom - toY(low, square));
    });

    const line = (p: Plot, y: number, color: string, dash: number[], on: boolean) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? 3.2 : 1.8);
      ctx.setLineDash(dash.map(u));
      strokeLine(ctx, p.left, toY(p, y), p.right, toY(p, y));
      ctx.setLineDash([]);
    };
    line(top, mean, tokens.amber, [6, 4], activeKey === "mean");
    line(top, rms, tokens.mint, [], activeKey === "rms");
    line(low, meanSquare / 1e6, tokens.magenta, [], activeKey === "meanSquare");

    // The numbers last, so that the lines of the averages do not cross them.
    const label = { bounds, font: tokens.fontHudSmall, color: tokens.textBright, align: "center", plate: tokens.bg1, scale: tokens.scale } as const;
    speeds.forEach((v, i) => {
      const x = frame.left + (i + 0.5) * slot;
      drawLabel(ctx, v.toFixed(0), x, toY(top, v) - u(9), label);
      drawLabel(ctx, ((v * v) / 1e6).toFixed(slot < u(31) ? 1 : 2), x, toY(low, (v * v) / 1e6) - u(9), label);
    });
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("mean"), value: `${mean.toFixed(0)} m/s`, color: "var(--color-amber)", guideKey: "mean" },
            { label: t("meanSquare"), value: `${(meanSquare / 1e6).toFixed(3)} × 10⁶ m²/s²`, color: "var(--color-magenta)", guideKey: "meanSquare" },
            { label: t("rms"), value: `${rms.toFixed(0)} m/s`, color: "var(--color-mint)", guideKey: "rms" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("spread")} guideKey="spread" value={spread} min={0} max={150} step={5} onChange={setSpread} display={`${spread} %`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
