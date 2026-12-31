"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { paintSpins } from "@/components/physics/the-ising-model/ising-kit";
import { CORRELATION_FIGURE, correlationSample, decayAmplitude, planarDecay } from "@/lib/physics/thermodynamics/dictionary-m7-3";
import { squareCorrelationLength } from "@/lib/physics/thermodynamics/ising-figures";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes } from "./m43-kit";
import { drawCurve, ticks } from "./m53-kit";
import { fillDot } from "./m62-kit";

const { side: SIDE, reach: REACH } = CORRELATION_FIGURE;
const T = { min: 2.35, max: 4.5, step: 0.05, start: 2.5 } as const;
/** Below this the points are only the noise of a finite sample. */
const FLOOR = 0.01;

/**
 * Correlation length, dictionary figure: a square lattice of spins above its
 * critical temperature, and how fast the agreement of two spins fades with the
 * distance between them, on a logarithmic scale.
 */
export function CorrelationDecayScene() {
  const t = useTranslations("scenes.correlationDecay");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pictureRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.56, maxHeight: 420, minHeight: 440, initialWidth: 640, fullView: "fill" });
  const [temperature, setTemperature] = useState<number>(T.start);
  const [distance, setDistance] = useState(6);
  const { spins, correlation } = useMemo(() => correlationSample(temperature), [temperature]);
  const xi = squareCorrelationLength(temperature);
  const amplitude = useMemo(() => decayAmplitude(correlation, xi), [correlation, xi]);
  const pair = correlation[distance];

  const u = (n: number) => n * tokens.scale;
  const beside = width > u(560);
  const size = beside ? Math.min(height - u(16), width * 0.5) : Math.min(width - u(16), height - u(220));
  const picture = { left: beside ? u(8) : (width - size) / 2, top: u(8) };
  const cell = size / SIDE;
  const plot: Plot = {
    left: (beside ? picture.left + size : 0) + u(46), right: width - u(14),
    top: (beside ? 0 : picture.top + size) + u(34), bottom: height - u(42),
    x: [0, REACH], y: [Math.log10(FLOOR), 0.05],
  };
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x >= picture.left && x <= picture.left + size && y >= picture.top && y <= picture.top + size) return "xi";
    if (!inPlot(plot, x, y)) return null;
    return Math.abs(x - toX(plot, distance)) < u(8) ? "distance" : "pair";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const image = (pictureRef.current ??= document.createElement("canvas"));
    paintSpins(image, spins, SIDE, tokens);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(image, picture.left, picture.top, size, size);
    ctx.restore();
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.strokeRect(picture.left, picture.top, size, size);
    // ---- A ruler as long as the correlation length ----
    const [x0, y0] = [picture.left + u(12), picture.top + u(16)];
    drawLabel(ctx, "ξ", x0 + xi * cell + u(12), y0, { bounds, font: tokens.fontHud, color: tokens.amber, plate: tokens.bg1, scale: tokens.scale });
    ctx.fillStyle = tokens.bg1;
    ctx.fillRect(x0 - u(4), y0 - u(7), xi * cell + u(8), u(14));
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "xi" ? 5 : 3.5);
    strokeLine(ctx, x0, y0, x0 + xi * cell, y0);

    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: ticks(0, REACH, 6), yTicks: [{ at: -2, text: "0.01" }, { at: -1, text: "0.1" }, { at: 0, text: "1" }], title: "", xTitle: t("xAxis"),
    });
    // The graph may stand beside the picture, so its title starts at the graph, not at the edge of the canvas.
    drawLabel(ctx, t("yAxis"), plot.left - u(34), plot.top - u(14), { bounds, font: tokens.fontHudSmall, color: tokens.textDim, direction: "inherit" });
    drawCurve(ctx, plot, (r) => (r < 0.5 ? NaN : Math.log10(amplitude * planarDecay(r, xi))), { stroke: tokens.amber, width: u(activeKey === "xi" ? 2.8 : 1.6), dash: [u(5), u(4)] });
    correlation.forEach((c, r) => {
      if (c >= FLOOR) fillDot(ctx, toX(plot, r), toY(plot, Math.log10(c)), u(activeKey === "pair" ? 4 : 3), tokens.cyan);
    });
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "distance" ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    strokeLine(ctx, toX(plot, distance), plot.top, toX(plot, distance), plot.bottom);
    ctx.setLineDash([]);
    if (pair >= FLOOR) hollowDot(ctx, toX(plot, distance), toY(plot, Math.log10(pair)), u(6), tokens.textBright, tokens.bg1, u(2.2));
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { xi: xi.toFixed(1) })}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("xi"), value: t("sites", { n: xi.toFixed(1) }), color: "var(--color-amber)", guideKey: "xi" },
            { label: t("pair"), value: pair < FLOOR ? "< 0.01" : pair.toFixed(2), color: "var(--color-cyan)", guideKey: "pair" },
            { label: t("same"), value: pair < FLOOR ? "50%" : `${(50 * (1 + pair)).toFixed(0)}%`, guideKey: "same" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={temperature} min={T.min} max={T.max} step={T.step} onChange={(v) => setTemperature(Math.round(v * 100) / 100)} display={`${temperature.toFixed(2)} J/k`} />
        <SceneSlider label={t("distance")} guideKey="distance" value={distance} min={1} max={REACH} step={1} onChange={setDistance} display={t("sites", { n: distance })} />
      </SceneControlGroup>
    </SceneShell>
  );
}
