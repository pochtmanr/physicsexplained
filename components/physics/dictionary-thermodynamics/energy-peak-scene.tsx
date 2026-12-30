"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  PEAK_ATOMS, PEAK_AXIS, energyPeak, likeliestPerAtom, meanPerAtom, relativeEnergySpread,
} from "@/lib/physics/thermodynamics/dictionary-m6-1";
import { strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, inPlot, toX, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, pointedX, ticks } from "./m53-kit";

/**
 * Canonical ensemble, dictionary figure: a gas of N atoms at a fixed
 * temperature. States multiply with energy, the Boltzmann factor falls, and
 * their product is a peak that sharpens as atoms are added.
 */
export function EnergyPeakScene() {
  const t = useTranslations("scenes.energyPeak");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 440, minHeight: 370, initialWidth: 640, fullView: "fill",
  });
  const [size, setSize] = useState(3);
  const [temperature, setTemperature] = useState(300);
  const atoms = PEAK_ATOMS[size];
  const mean = meanPerAtom(temperature);
  const spread = relativeEnergySpread(atoms);
  const at = (e: number) => energyPeak(atoms, temperature, e);

  const u = (n: number) => n * tokens.scale;
  const half = (height - u(30 + 40 + 42)) / 2;
  const frame = { left: u(28), right: width - u(16), x: [0, PEAK_AXIS] as const, y: [0, 1.08] as const };
  const parts: Plot = { ...frame, top: u(30), bottom: u(30) + half };
  const peak: Plot = { ...frame, top: parts.bottom + u(40), bottom: height - u(42) };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(peak, x, y)) return Math.abs(x - toX(peak, mean)) < u(6) ? "mean" : "spread";
    if (!inPlot(parts, x, y)) return null;
    const p = at(((x - parts.left) / (parts.right - parts.left)) * PEAK_AXIS);
    const v = ((parts.bottom - y) / (parts.bottom - parts.top)) * 1.08;
    return Math.abs(v - p.states) < Math.abs(v - p.factor) ? "states" : "factor";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, direction: "inherit" } as const;
    const yTicks = ticks(0, 1, 1);
    drawGraphFrame(ctx, tokens, parts, { bounds, xTicks: [], yTicks, yName: "" });
    drawGraphFrame(ctx, tokens, peak, { bounds, xTicks: ticks(0, PEAK_AXIS, 40), yTicks, yName: t("peakAxis"), xName: t("energyAxis") });
    drawLabel(ctx, t("factor"), parts.left, parts.top - u(12), { ...small, color: tokens.magenta });
    drawLabel(ctx, t("states"), parts.right, parts.top - u(12), { ...small, color: tokens.cyan, align: "right" });

    drawCurve(ctx, parts, (e) => at(e).factor, { stroke: tokens.magenta, width: u(activeKey === "factor" ? 3 : 2), dash: [u(6), u(3)] });
    drawCurve(ctx, parts, (e) => at(e).states, { stroke: tokens.cyan, width: u(activeKey === "states" || activeKey === "atoms" ? 3 : 2) });
    drawCurve(ctx, peak, (e) => at(e).probability, { stroke: tokens.mint, width: u(2), fill: hexToRgba(tokens.mint, 0.18) });

    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "spread" ? 0.35 : 0.14);
    const from = toX(peak, Math.max(0, mean * (1 - spread)));
    ctx.fillRect(from, peak.top, toX(peak, mean * (1 + spread)) - from, peak.bottom - peak.top);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "mean" || activeKey === "temperature" ? 2.5 : 1.3);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, toX(peak, mean), peak.top, toX(peak, mean), peak.bottom);
    ctx.setLineDash([]);

    const e = pointedX(peak, pointer);
    if (e !== null) {
      const v = at(e).probability;
      drawGuides(ctx, tokens, peak, { x: e, y: v, xText: `${e.toFixed(1)} meV`, yText: v.toFixed(2) }, tokens.mint, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("mean"), value: `${mean.toFixed(1)} meV`, color: "var(--color-amber)", guideKey: "mean" },
            { label: t("likeliest"), value: `${likeliestPerAtom(atoms, temperature).toFixed(1)} meV`, color: "var(--color-mint)", guideKey: "likeliest" },
            { label: t("spread"), value: `± ${(100 * spread).toFixed(spread < 0.1 ? 1 : 0)} %`, color: "var(--color-amber)", guideKey: "spread" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("atoms")} guideKey="atoms" value={size} min={0} max={PEAK_ATOMS.length - 1} step={1} onChange={setSize} display={`N = ${atoms}`} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={temperature} min={100} max={600} step={10} onChange={setTemperature} display={`${temperature} K`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
