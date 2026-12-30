"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { PARTICLES, wavelengthAtRmsSpeed, type ParticleName } from "@/lib/physics/thermodynamics/dictionary-m6-1";
import { thermalWavelength } from "@/lib/physics/thermodynamics/partition-function";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, ticks } from "./m53-kit";
import { kelvinText, lengthText, powerOf10 } from "./m61-kit";

const NAMES = Object.keys(PARTICLES) as ParticleName[];

/**
 * Thermal de Broglie wavelength, dictionary figure: the wavelength against
 * temperature on logarithmic axes. Every particle gives a straight line with
 * the same slope; a lighter one lies higher.
 */
export function WavelengthRangeScene() {
  const t = useTranslations("scenes.wavelengthRange");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 440, minHeight: 340, initialWidth: 640, fullView: "fill",
  });
  const [particle, setParticle] = useState<ParticleName>("argon");
  const [logT, setLogT] = useState(Math.log10(300));
  const temperature = 10 ** logT;
  const wavelength = thermalWavelength(temperature, PARTICLES[particle]);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(48), right: width - u(16), top: u(30), bottom: height - u(42), x: [-8, 4], y: [-12, -3] };
  const line = (name: ParticleName) => (x: number) => Math.log10(thermalWavelength(10 ** x, PARTICLES[name]));
  const atomSize = -10;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const v = -8 + ((x - plot.left) / (plot.right - plot.left)) * 12;
    if (Math.abs(y - toY(plot, line(particle)(v))) < u(9)) return "wavelength";
    if (Math.abs(y - toY(plot, atomSize)) < u(6)) return "atom";
    return "particle";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawGraphFrame(ctx, tokens, plot, {
      bounds,
      xTicks: ticks(-8, 4, 4, powerOf10),
      yTicks: ticks(-12, -3, 3, powerOf10),
      yName: t("lengthAxis"),
      xName: t("temperatureAxis"),
    });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "atom" ? 2.5 : 1.2);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, plot.left, toY(plot, atomSize), plot.right, toY(plot, atomSize));
    ctx.setLineDash([]);
    for (const name of NAMES) {
      if (name !== particle) drawCurve(ctx, plot, line(name), { stroke: hexToRgba(tokens.textDim, activeKey === "particle" ? 0.9 : 0.45), width: u(1.2) });
    }
    drawCurve(ctx, plot, line(particle), { stroke: tokens.cyan, width: u(activeKey === "wavelength" ? 3.4 : 2.4) });
    const x = toX(plot, logT);
    const y = toY(plot, Math.log10(wavelength));
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, plot.left, y, x, y);
    strokeLine(ctx, x, y, x, plot.bottom);
    ctx.setLineDash([]);
    hollowDot(ctx, x, y, u(activeKey === "temperature" ? 7 : 5), tokens.cyan, tokens.bg1, u(2));
    const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale, plate: tokens.bg } as const;
    drawLabel(ctx, t("atom"), plot.left + u(6), toY(plot, atomSize) + u(10), { ...small, color: tokens.amber, direction: "inherit" });
    drawLabel(ctx, t(`particles.${particle}`), plot.right - u(4), plot.top + u(10), { ...small, color: tokens.cyan, align: "right", direction: "inherit" });
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("wavelength"), value: lengthText(wavelength), color: "var(--color-cyan)", guideKey: "wavelength" },
            { label: t("atRms"), value: lengthText(wavelengthAtRmsSpeed(temperature, PARTICLES[particle])), guideKey: "atRms" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="particle" label={t("particle")} options={NAMES.map((key) => ({ key, label: t(`particles.${key}`) }))} value={particle} onChange={setParticle} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={logT} min={-8} max={4} step={0.01} onChange={setLogT} display={kelvinText(temperature)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
