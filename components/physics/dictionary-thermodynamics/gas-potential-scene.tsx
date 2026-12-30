"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { POTENTIAL_GASES, gasPotential, type PotentialGas } from "@/lib/physics/thermodynamics/dictionary-m6-1";
import { hollowDot, signed } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, pointedX, ticks } from "./m53-kit";
import { compact } from "./m61-kit";

const GASES = Object.keys(POTENTIAL_GASES) as PotentialGas[];
const barText = (bar: number) => `${Number(bar.toPrecision(2))} bar`;

/**
 * Chemical potential, dictionary figure: that of an ideal gas of atoms against
 * temperature, at the chosen pressure and, for comparison, at 1 bar.
 */
export function GasPotentialScene() {
  const t = useTranslations("scenes.gasPotential");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 410, minHeight: 320, initialWidth: 640, fullView: "fill",
  });
  const [gas, setGas] = useState<PotentialGas>("argon");
  const [temperature, setTemperature] = useState(298);
  const [logBar, setLogBar] = useState(0);
  const bar = 10 ** logBar;
  const { mu, crowding } = gasPotential(gas, temperature, bar);
  const curve = (pressure: number) => (T: number) => gasPotential(gas, T, pressure).mu;

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(42), right: width - u(16), top: u(30), bottom: height - u(42), x: [100, 600], y: [-1.4, 0] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const T = 100 + ((x - plot.left) / (plot.right - plot.left)) * 500;
    return Math.abs(y - toY(plot, curve(1)(T))) < Math.abs(y - toY(plot, curve(bar)(T))) ? "pressure" : "mu";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawGraphFrame(ctx, tokens, plot, { bounds, xTicks: ticks(100, 600, 100), yTicks: ticks(-1.2, 0, 0.4, (v) => signed(v, 1)), yName: t("muAxis"), xName: t("temperatureAxis") });
    drawCurve(ctx, plot, curve(1), { stroke: hexToRgba(tokens.amber, 0.9), width: u(activeKey === "pressure" ? 2.4 : 1.4), dash: [u(5), u(4)] });
    drawCurve(ctx, plot, curve(bar), { stroke: tokens.cyan, width: u(activeKey === "mu" ? 3.2 : 2.2) });
    hollowDot(ctx, toX(plot, temperature), toY(plot, mu), u(activeKey === "temperature" ? 7 : 5), tokens.cyan, tokens.bg1, u(2));
    drawLabel(ctx, t("reference"), plot.left + u(8), plot.bottom - u(12), { bounds, font: tokens.fontHudSmall, color: tokens.amber, direction: "inherit", plate: tokens.bg, scale: tokens.scale });
    const T = pointedX(plot, pointer);
    if (T !== null && activeKey === "mu") {
      const v = curve(bar)(T);
      drawGuides(ctx, tokens, plot, { x: T, y: v, xText: `${T.toFixed(0)} K`, yText: `${signed(v, 2)} eV` }, tokens.cyan, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: "μ", value: `${signed(mu, 3)} eV`, color: "var(--color-cyan)", guideKey: "mu" },
            { label: "nλ³", value: compact(crowding), guideKey: "crowding" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="gas" label={t("gas")} options={GASES.map((key) => ({ key, label: t(`gases.${key}`) }))} value={gas} onChange={setGas} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={temperature} min={100} max={600} step={1} onChange={setTemperature} display={`${temperature} K`} />
        <SceneSlider label={t("pressure")} guideKey="pressure" value={logBar} min={-3} max={1} step={0.1} onChange={setLogBar} display={barText(bar)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
