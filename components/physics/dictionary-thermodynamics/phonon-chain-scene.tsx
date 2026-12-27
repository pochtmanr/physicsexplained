"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawFocusRing,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  CHAIN_ATOMS,
  CHAIN_LENGTH,
  CHAIN_MAX_PHONONS,
  CHAIN_MAX_WAVES,
  CHAIN_TOP_FREQUENCY,
  chainAmplitude,
  chainEnergy,
  chainFrequency,
  chainPhase,
  chainSoundFrequency,
  meanPhonons,
  quantumKelvin,
  quantumMeV,
} from "@/lib/physics/thermodynamics/dictionary-m5-4";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, ticks, traceIn } from "./m44-kit";

const DURATION = 12;
/** Seconds on screen for one swing of the fastest wave. */
const FASTEST_PERIOD = 1.2;
const THZ = 1e12;
const CURVE = Array.from({ length: 97 }, (_, i) => (i / 96) * CHAIN_MAX_WAVES);

/**
 * Phonon, dictionary figure: one wave in a chain of atoms. Its frequency is
 * read off the dispersion curve, and its energy can only climb in steps hν.
 */
export function PhononChainScene() {
  const t = useTranslations("scenes.phononChain");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 420, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [waves, setWaves] = useState(3);
  const [phonons, setPhonons] = useState(2);
  const frequency = chainFrequency(waves);
  const step = quantumMeV(frequency);

  // ---- Layout: the chain above, frequency and energy below ----
  const u = (n: number) => n * tokens.scale;
  const chain = { left: u(12), right: width - u(12), top: u(6), bottom: height * 0.34 };
  const middle = (chain.top + chain.bottom) / 2;
  const gap = (chain.right - chain.left) / CHAIN_LENGTH;
  const reach = (chain.bottom - chain.top) / 2 - u(8);
  const top = chain.bottom + u(32);
  const curve: Plot = { left: u(24), right: width * 0.6, top, bottom: height - u(42), x: [0, CHAIN_MAX_WAVES], y: [0, 8] };
  const ladder: Plot = { left: width * 0.6 + u(44), right: width - u(12), top, bottom: height - u(42), x: [0, 1], y: [0, 170] };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < chain.bottom) return "wavelength";
    if (inPlot(ladder, x, y)) return Math.abs(y - toY(ladder, chainEnergy(waves, phonons))) < u(6) ? "energy" : "step";
    if (!inPlot(curve, x, y)) return null;
    const m = curve.x[0] + ((x - curve.left) / (curve.right - curve.left)) * CHAIN_MAX_WAVES;
    return Math.abs(y - toY(curve, chainSoundFrequency(m) / THZ)) < u(5) && m > 5 ? "sound" : "frequency";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const on = (key: string) => activeKey === key;
      const bounds = { width, height };

      // ---- The chain ----
      const size = reach * chainAmplitude(waves, phonons);
      const turned = (2 * Math.PI * time * (frequency / CHAIN_TOP_FREQUENCY)) / FASTEST_PERIOD;
      const atoms = Array.from({ length: CHAIN_ATOMS }, (_, i) => ({
        x: chain.left + i * gap,
        y: middle - size * Math.cos(chainPhase(waves) * i - turned),
      }));
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      strokeLine(ctx, chain.left, middle, chain.right, middle);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      atoms.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
      const r = Math.min(gap * 0.34, u(7));
      for (const p of atoms) {
        ctx.fillStyle = tokens.cyan;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, 2 * Math.PI);
        ctx.fill();
      }
      if (on("wavelength")) {
        // One wavelength, marked under the chain.
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(2);
        const end = chain.left + gap * (CHAIN_LENGTH / waves);
        const y = chain.bottom - u(1);
        strokeLine(ctx, chain.left, y, end, y);
        for (const x of [chain.left, end]) strokeLine(ctx, x, y - u(4), x, y + u(4));
      }

      // ---- Frequency of every wave that fits ----
      drawAxes(ctx, tokens, curve, {
        bounds, xTicks: ticks([0, 4, 8, 12]), yTicks: ticks([0, 2, 4, 6, 8]), title: t("frequencyAxis"), xTitle: t("wavesAxis"),
      });
      ctx.strokeStyle = on("sound") ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(on("sound") ? 2 : 1);
      ctx.setLineDash([u(4), u(4)]);
      traceIn(ctx, curve, CURVE.map((m) => [m, chainSoundFrequency(m) / THZ] as const));
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(on("frequency") ? 3 : 2);
      traceIn(ctx, curve, CURVE.map((m) => [m, chainFrequency(m) / THZ] as const));
      for (let m = 1; m <= CHAIN_MAX_WAVES; m++) {
        ctx.fillStyle = tokens.cyan;
        ctx.beginPath();
        ctx.arc(toX(curve, m), toY(curve, chainFrequency(m) / THZ), u(2.5), 0, 2 * Math.PI);
        ctx.fill();
      }
      const here = { x: toX(curve, waves), y: toY(curve, frequency / THZ) };
      hollowDot(ctx, here.x, here.y, u(5), tokens.amber, tokens.bg1, u(2.5));
      if (on("frequency") || on("waves")) {
        drawFocusRing(ctx, here.x, here.y, u(10), tokens.amber, tokens.scale);
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        strokeLine(ctx, curve.left, here.y, here.x, here.y);
        strokeLine(ctx, here.x, here.y, here.x, curve.bottom);
        ctx.setLineDash([]);
      }

      // ---- The energies this wave may have ----
      drawAxes(ctx, tokens, ladder, { bounds, xTicks: [], yTicks: ticks([0, 50, 100, 150]), title: t("energyAxis") });
      for (let n = 0; n <= CHAIN_MAX_PHONONS; n++) {
        const y = toY(ladder, chainEnergy(waves, n));
        const chosen = n === phonons;
        ctx.strokeStyle = chosen ? tokens.amber : hexToRgba(tokens.cyan, on("step") ? 1 : 0.6);
        ctx.lineWidth = u(chosen ? (on("energy") || on("phonons") ? 4 : 3) : 1.25);
        strokeLine(ctx, ladder.left + u(4), y, ladder.right, y);
      }
    },
  });

  const mean = meanPhonons(frequency, 300);
  return (
    <SceneShell containerRef={containerRef} canvasRef={canvasRef} width={width} height={height} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" note={t("slowed")} noteKey="slowed" />
        <SceneReadout
          items={[
            { label: t("wavelength"), value: t("spacings", { value: (CHAIN_LENGTH / waves).toFixed(1) }), guideKey: "wavelength" },
            { label: "ν", value: `${(frequency / THZ).toFixed(2)} THz`, color: "var(--color-cyan)", guideKey: "frequency" },
            { label: "hν", value: `${step.toFixed(1)} meV, ${quantumKelvin(frequency).toFixed(0)} K`, guideKey: "step" },
            { label: "E", value: `${chainEnergy(waves, phonons).toFixed(1)} meV`, color: "var(--color-amber)", guideKey: "energy" },
            { label: t("mean"), value: mean.toFixed(2), guideKey: "mean" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("waves")}
          guideKey="waves"
          value={waves}
          min={1}
          max={CHAIN_MAX_WAVES}
          step={1}
          onChange={setWaves}
          display={String(waves)}
        />
        <SceneSlider
          label={t("phonons")}
          guideKey="phonons"
          value={phonons}
          min={0}
          max={CHAIN_MAX_PHONONS}
          step={1}
          onChange={setPhonons}
          display={String(phonons)}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
