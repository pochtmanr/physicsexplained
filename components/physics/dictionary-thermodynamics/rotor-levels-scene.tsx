"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { rotorLevels } from "@/lib/physics/thermodynamics/dictionary-m5-3";
import { hollowDot } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { ticks } from "./m53-kit";

const J_MAX = 30;
const X_TICKS = ticks(0, J_MAX, 5);

/**
 * Boltzmann distribution, dictionary figure: how the molecules of carbon
 * monoxide share themselves out over the levels of rotation. One state of a
 * level is less likely the higher it lies, but higher levels have more states,
 * so the fullest level is not the lowest.
 */
export function RotorLevelsScene() {
  const t = useTranslations("scenes.rotorLevels");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56, maxHeight: 400, minHeight: 320, initialWidth: 640, fullView: "fill",
  });
  const [T, setT] = useState(300);
  const [level, setLevel] = useState(7);
  const { factors, shares, Z, top } = rotorLevels(T);

  const u = (n: number) => n * tokens.scale;
  const yMax = 1.15 * 100 * shares[top];
  const yStep = yMax > 60 ? 20 : yMax > 25 ? 10 : yMax > 12 ? 5 : 2;
  const plot: Plot = { left: u(38), right: width - u(14), top: u(30), bottom: height - u(40), x: [-0.6, J_MAX + 0.6], y: [0, yMax] };
  // The factor of one state, drawn from the top of the graph down.
  const single = (J: number) => 100 * shares[top] * factors[J];

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const J = Math.round(plot.x[0] + ((x - plot.left) / (plot.right - plot.left)) * (plot.x[1] - plot.x[0]));
    if (J < 0 || J > J_MAX) return null;
    if (Math.abs(y - toY(plot, single(J))) < u(9)) return "factor";
    return J === level ? "share" : J === top ? "fullest" : "temperature";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawGraphFrame(ctx, tokens, plot, {
      bounds, xTicks: X_TICKS, yTicks: ticks(0, Math.floor(yMax / yStep) * yStep, yStep), yName: t("shareAxis"), xName: t("levelAxis"),
    });
    const w = ((plot.right - plot.left) / (J_MAX + 1.2)) * 0.72;
    for (let J = 0; J <= J_MAX; J++) {
      const color = J === level ? tokens.amber : J === top ? tokens.mint : tokens.cyan;
      const on = activeKey === (J === level ? "share" : J === top ? "fullest" : "temperature");
      const y = toY(plot, 100 * shares[J]);
      ctx.fillStyle = hexToRgba(color, on ? 0.85 : 0.5);
      ctx.fillRect(toX(plot, J) - w / 2, y, w, plot.bottom - y);
      if (J === level || J === top) {
        ctx.strokeStyle = color;
        ctx.lineWidth = u(1.75);
        ctx.strokeRect(toX(plot, J) - w / 2, y, w, plot.bottom - y);
      }
    }
    ctx.beginPath();
    for (let J = 0; J <= J_MAX; J++) {
      if (J === 0) ctx.moveTo(toX(plot, J), toY(plot, single(J)));
      else ctx.lineTo(toX(plot, J), toY(plot, single(J)));
    }
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "factor" ? 3 : 1.5);
    ctx.setLineDash([u(5), u(4)]);
    ctx.stroke();
    ctx.setLineDash([]);
    hollowDot(ctx, toX(plot, level), toY(plot, single(level)), u(activeKey === "factor" ? 6 : 4), tokens.magenta, tokens.bg1, u(2));
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("share"), value: share(shares[level]), color: "var(--color-amber)", guideKey: "share" },
            { label: t("factor"), value: factors[level] >= 0.001 ? factors[level].toFixed(3) : "< 0.001", color: "var(--color-magenta)", guideKey: "factor" },
            { label: t("states"), value: String(2 * level + 1), guideKey: "states" },
            { label: t("fullest"), value: `J = ${top}`, color: "var(--color-mint)", guideKey: "fullest" },
            { label: t("sum"), value: Z.toFixed(1), guideKey: "sum" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={5} max={600} step={5} onChange={setT} display={`${T} K`} />
        <SceneSlider label={t("level")} guideKey="level" value={level} min={0} max={20} step={1} onChange={setLevel} display={`J = ${level}`} />
      </SceneControlGroup>
    </SceneShell>
  );
}

const share = (p: number) => (p >= 0.0001 ? `${(100 * p).toFixed(2)} %` : "< 0.01 %");
