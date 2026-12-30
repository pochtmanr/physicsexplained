"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, niceTicks, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { scientific, significant } from "@/lib/physics/thermodynamics/dictionary-m5-2";
import { LIGHT_WAVE, bosonShare, bosonSpread, meanPhotons, photonRatio, poisson } from "@/lib/physics/thermodynamics/dictionary-m6-3";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";

/** log10 of the wavelength in metres and of the temperature in kelvin. */
const PRESETS = {
  sun: [Math.log10(500e-9), Math.log10(5772)],
  oven: [-5, Math.log10(500)],
  sky: [Math.log10(1.87e-3), Math.log10(2.725)],
} as const;
type Preset = keyof typeof PRESETS;
const NAMES = Object.keys(PRESETS) as Preset[];

/** A number that may be tiny. */
const shown = (v: number) => (v >= 1000 ? Math.round(v).toLocaleString("en-US") : v >= 0.001 ? significant(v, 3) : scientific(v));
const percent = (p: number) => `${100 * p > 99.995 ? "> 99.99" : (100 * p).toFixed(100 * p < 1 ? 2 : 1)}%`;
const wave = (metres: number) => (metres >= 1e-3 ? `${(metres * 1e3).toFixed(2)} mm` : `${significant(metres * 1e6, 3)} µm`);

/**
 * Bose–Einstein distribution, dictionary figure: how many photons one wave
 * holds in a hot box. The chances fall by the same factor from each number to
 * the next, whatever the mean, unlike those of independent particles.
 */
export function PhotonsInAWaveScene() {
  const t = useTranslations("scenes.photonsInAWave");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 410, minHeight: 320, initialWidth: 640, fullView: "fill",
  });
  const [logWavelength, setLogWavelength] = useState<number>(LIGHT_WAVE.logWavelength.start);
  const [logT, setLogT] = useState<number>(LIGHT_WAVE.logT.start);
  const wavelength = 10 ** logWavelength;
  const T = 10 ** logT;
  const mean = meanPhotons(wavelength, T);
  const preset = NAMES.find((k) => Math.abs(PRESETS[k][0] - logWavelength) < 0.005 && Math.abs(PRESETS[k][1] - logT) < 0.005);

  const u = (n: number) => n * tokens.scale;
  const nMax = Math.max(6, Math.ceil(4 * mean));
  const top = 1.1 * Math.max(bosonShare(0, mean), poisson(Math.floor(mean), mean));
  const plot: Plot = { left: u(50), right: width - u(14), top: u(30), bottom: height - u(40), x: [-0.5, nMax + 0.5], y: [0, top] };
  const at = (x: number) => Math.min(nMax, Math.max(0, Math.round(fromX(plot, x))));
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    if (Math.abs(x - toX(plot, mean)) < u(6)) return "mean";
    if (Math.abs(y - toY(plot, poisson(at(x), mean))) < u(8)) return "independent";
    return at(x) === 0 ? "empty" : "spread";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const yTicks = niceTicks(0, top, 4).ticks.filter((v) => v <= top).map((v) => ({ at: v, text: `${Number((100 * v).toPrecision(2))}%` }));
    const xTicks = niceTicks(0, nMax, 5).ticks.filter((v) => Number.isInteger(v) && v <= nMax).map((v) => ({ at: v, text: String(v) }));
    drawAxes(ctx, tokens, plot, { bounds, xTicks, yTicks, title: t("shareAxis"), xTitle: t("numberAxis") });
    const slot = toX(plot, 1) - toX(plot, 0);
    const w = slot > 4 ? slot * 0.72 : slot + 0.5;
    for (let n = 0; n <= nMax; n++) {
      const y = toY(plot, bosonShare(n, mean));
      const strong = activeKey === (n === 0 ? "empty" : "spread");
      ctx.fillStyle = hexToRgba(n === 0 ? tokens.mint : tokens.cyan, strong ? 0.85 : 0.5);
      ctx.fillRect(toX(plot, n) - w / 2, y, w, plot.bottom - y);
    }
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "independent" ? 3 : 1.6);
    ctx.setLineDash([u(5), u(4)]);
    ctx.beginPath();
    for (let n = 0; n <= nMax; n++) ctx.lineTo(toX(plot, n), toY(plot, poisson(n, mean)));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "mean" ? 3 : 1.8);
    strokeLine(ctx, toX(plot, mean), plot.top, toX(plot, mean), plot.bottom);
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const n = at(pointer.x);
      drawLabel(ctx, `n = ${n}: ${percent(bosonShare(n, mean))}`, plot.right, plot.top + u(8), {
        bounds, font: tokens.fontHudSmall, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, align: "right",
      });
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("ratio"), value: significant(photonRatio(wavelength, T), 3), guideKey: "ratio" },
            { label: t("mean"), value: shown(mean), color: "var(--color-magenta)", guideKey: "mean" },
            { label: t("spread"), value: shown(bosonSpread(mean)), color: "var(--color-cyan)", guideKey: "spread" },
            { label: t("empty"), value: percent(bosonShare(0, mean)), color: "var(--color-mint)", guideKey: "empty" },
            { label: t("independent"), value: percent(poisson(0, mean)), color: "var(--color-amber)", guideKey: "independent" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("wavelength")} guideKey="wavelength" value={logWavelength} min={LIGHT_WAVE.logWavelength.min} max={LIGHT_WAVE.logWavelength.max}
          step={0.01} onChange={setLogWavelength} display={wave(wavelength)} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={logT} min={LIGHT_WAVE.logT.min} max={LIGHT_WAVE.logT.max} step={0.01}
          onChange={setLogT} display={`${significant(T, 3)} K`} />
        <ChoiceRow
          guideKey="preset" label={t("preset")} value={preset ?? ""} options={NAMES.map((key) => ({ key: key as string, label: t(`presets.${key}`) }))}
          onChange={(key) => {
            setLogWavelength(PRESETS[key as Preset][0]);
            setLogT(PRESETS[key as Preset][1]);
          }}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
