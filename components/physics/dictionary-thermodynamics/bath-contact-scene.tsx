"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  BATH, BATH_SIZES, bathRun, bathTally, canonicalShare, finiteBathSpread, type BathSize,
} from "@/lib/physics/thermodynamics/dictionary-m6-1";
import { hollowDot } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { ticks } from "./m53-kit";

/**
 * Canonical ensemble, dictionary figure: three oscillators trade quanta with a
 * bath. The share of time at each energy settles on the canonical law, and the
 * better so the larger the bath.
 */
export function BathContactScene() {
  const t = useTranslations("scenes.bathContact");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66, maxHeight: 450, minHeight: 380, initialWidth: 640, fullView: "fill",
  });
  const [bath, setBath] = useState<BathSize>(300);
  const run = useMemo(() => bathRun(bath), [bath]);

  const u = (n: number) => n * tokens.scale;
  const free = height - u(30 + 74 + 42);
  const trace: Plot = { left: u(34), right: width - u(12), top: u(30), bottom: u(30) + free * 0.45, x: [0, BATH.duration], y: [0, BATH.top + 1] };
  const bars: Plot = { left: u(34), right: width - u(12), top: trace.bottom + u(74), bottom: height - u(42), x: [-0.6, BATH.top + 0.6], y: [0, 26] };
  const sampleAt = (time: number) => Math.min(BATH.samples, Math.max(0, Math.round((time / BATH.duration) * BATH.samples)));

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(trace, x, y)) return "now";
    if (!inPlot(bars, x, y)) return null;
    const q = Math.round(-0.6 + ((x - bars.left) / (bars.right - bars.left)) * (BATH.top + 1.2));
    return Math.abs(y - toY(bars, 100 * canonicalShare(Math.max(0, q)))) < u(9) ? "law" : "spread";
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const last = sampleAt(time);
    const tally = bathTally(run, last);
    drawGraphFrame(ctx, tokens, trace, { bounds, xTicks: ticks(0, BATH.duration, 5), yTicks: ticks(0, 15, 5), yName: t("energyAxis"), xName: t("timeAxis") });
    drawGraphFrame(ctx, tokens, bars, { bounds, xTicks: ticks(0, BATH.top, 2), yTicks: ticks(0, 20, 10), yName: t("shareAxis"), xName: t("quantaAxis") });

    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "now" ? 2 : 1.2);
    ctx.beginPath();
    const at = (s: number) => toX(trace, (s / BATH.samples) * BATH.duration);
    ctx.moveTo(at(0), toY(trace, run[0]));
    for (let s = 1; s <= last; s++) {
      if (run[s] !== run[s - 1]) ctx.lineTo(at(s), toY(trace, run[s - 1]));
      ctx.lineTo(at(s), toY(trace, run[s]));
    }
    ctx.stroke();
    hollowDot(ctx, at(last), toY(trace, run[last]), u(4), tokens.cyan, tokens.bg1, u(2));

    const w = ((bars.right - bars.left) / (BATH.top + 1.2)) * 0.68;
    tally.shares.forEach((share, q) => {
      const top = toY(bars, Math.min(26, 100 * share));
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "spread" || q === run[last] ? 0.75 : 0.45);
      ctx.fillRect(toX(bars, q) - w / 2, top, w, bars.bottom - top);
    });
    for (let q = 0; q <= BATH.top; q++) {
      hollowDot(ctx, toX(bars, q), toY(bars, 100 * canonicalShare(q)), u(activeKey === "law" ? 5 : 3.5), tokens.amber, tokens.bg1, u(2));
    }
    drawLabel(ctx, t("law"), bars.right, bars.top + u(6), {
      bounds, font: tokens.fontHudSmall, color: tokens.amber, align: "right", direction: "inherit",
    });
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: BATH.duration });
  const last = sampleAt(playback.time);
  const tally = bathTally(run, last);

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" />
        <SceneReadout
          items={[
            { label: t("now"), value: `${run[last]} ε`, color: "var(--color-cyan)", guideKey: "now" },
            { label: t("mean"), value: `${tally.mean.toFixed(2)} ε`, guideKey: "mean" },
            { label: t("spread"), value: `${tally.spread.toFixed(2)} ε`, color: "var(--color-cyan)", guideKey: "spread" },
            { label: t("expected"), value: `${finiteBathSpread(bath).toFixed(2)} ε`, guideKey: "expected" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="bath" label={t("bath")} options={BATH_SIZES.map((n) => ({ key: String(n), label: String(n) }))} value={String(bath)} onChange={(k) => setBath(Number(k) as BathSize)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
