"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FLOW, flowPotentials, flowRun } from "@/lib/physics/thermodynamics/dictionary-m6-1";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { hollowDot, signed, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { ticks } from "./m53-kit";

/**
 * Chemical potential, dictionary figure: gas passes from one vessel to another
 * through a tube. The second may be larger, and it may lie higher in energy.
 * The flow ends when the two chemical potentials meet, not the two numbers.
 */
export function MatterFlowScene() {
  const t = useTranslations("scenes.matterFlow");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.76, maxHeight: 480, minHeight: 420, initialWidth: 640, fullView: "fill",
  });
  const [volume, setVolume] = useState(1);
  const [step, setStep] = useState(1);
  const run = useMemo(() => flowRun(volume, step), [volume, step]);
  /** Where each particle sits in its vessel, for A and for B. */
  const seats = useMemo(() => {
    const rng = createRng(6505);
    return Array.from({ length: FLOW.particles }, () => [rng(), rng(), rng(), rng()] as const);
  }, []);

  const u = (n: number) => n * tokens.scale;
  // ---- Vessels: same depth, width as the volume; B is raised by the step ----
  const upper = height * 0.46;
  const tall = (upper - u(30)) * 0.56;
  const rise = ((upper - u(30)) * 0.4 * step) / 3;
  const wide = (width - u(16 + 34)) / 4;
  const a = { x: u(8), y: upper - tall, w: wide, h: tall };
  const b = { x: u(8) + wide + u(34), y: upper - tall - rise, w: wide * volume, h: tall };
  const plot: Plot = { left: u(34), right: width - u(12), top: upper + u(40), bottom: height - u(42), x: [0, FLOW.duration], y: [-5, 1] };
  const sampleAt = (time: number) => Math.min(FLOW.samples, Math.max(0, Math.round((time / FLOW.duration) * FLOW.samples)));

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < upper + u(4)) return x < a.x + a.w ? "inA" : x > b.x && x < b.x + b.w ? "inB" : "step";
    if (!inPlot(plot, x, y)) return null;
    const s = sampleAt(((x - plot.left) / (plot.right - plot.left)) * FLOW.duration);
    const mu = flowPotentials(run.count[s], volume, step);
    return Math.abs(y - toY(plot, mu.a)) < Math.abs(y - toY(plot, mu.b)) ? "muA" : "muB";
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale } as const;
    const last = sampleAt(time);
    const inB = run.inB[last];

    // ---- The two vessels and the tube ----
    ctx.lineWidth = u(5);
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, a.x + a.w, a.y + a.h - u(8), b.x, b.y + b.h - u(8));
    for (const [v, color, on] of [[a, tokens.cyan, activeKey === "inA" || activeKey === "muA"], [b, tokens.magenta, activeKey === "inB" || activeKey === "muB" || activeKey === "volume"]] as const) {
      ctx.fillStyle = hexToRgba(color, on ? 0.2 : 0.08);
      ctx.fillRect(v.x, v.y, v.w, v.h);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? 2.4 : 1.4);
      ctx.strokeRect(v.x, v.y, v.w, v.h);
    }
    seats.forEach((seat, i) => {
      const box = inB[i] ? b : a;
      const [sx, sy] = inB[i] ? [seat[2], seat[3]] : [seat[0], seat[1]];
      ctx.fillStyle = inB[i] ? tokens.magenta : tokens.cyan;
      ctx.beginPath();
      ctx.arc(box.x + u(3) + sx * (box.w - u(6)), box.y + u(3) + sy * (box.h - u(6)), u(1.5), 0, Math.PI * 2);
      ctx.fill();
    });
    drawLabel(ctx, "A", a.x + a.w / 2, a.y - u(10), { ...small, color: tokens.cyan, align: "center" });
    drawLabel(ctx, "B", b.x + b.w / 2, b.y - u(10), { ...small, color: tokens.magenta, align: "center" });
    if (rise > u(6)) {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "step" ? 3 : 1.4);
      strokeLine(ctx, b.x + u(8), b.y + b.h, b.x + u(8), upper);
      strokeLine(ctx, b.x + u(3), upper, b.x + u(13), upper);
    }

    // ---- The two chemical potentials ----
    drawGraphFrame(ctx, tokens, plot, { bounds, xTicks: ticks(0, FLOW.duration, 5), yTicks: ticks(-4, 0, 2, (v) => signed(v, 0)), yName: t("muAxis"), xName: t("timeAxis") });
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    const at = (s: number) => toX(plot, (s / FLOW.samples) * FLOW.duration);
    for (const [key, color] of [["a", tokens.cyan], ["b", tokens.magenta]] as const) {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(activeKey === (key === "a" ? "muA" : "muB") ? 3.2 : 2);
      ctx.setLineDash(key === "b" ? [u(6), u(3)] : []);
      ctx.beginPath();
      for (let s = 0; s <= last; s++) {
        const y = toY(plot, Math.max(-9, flowPotentials(run.count[s], volume, step)[key]));
        if (s === 0) ctx.moveTo(at(0), y);
        else ctx.lineTo(at(s), y);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();
    const now = flowPotentials(run.count[last], volume, step);
    if (now.b >= -5) hollowDot(ctx, at(last), toY(plot, now.b), u(4), tokens.magenta, tokens.bg1, u(2));
    hollowDot(ctx, at(last), toY(plot, now.a), u(4), tokens.cyan, tokens.bg1, u(2));
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: FLOW.duration });
  const last = sampleAt(playback.time);
  const count = run.count[last];
  const mu = flowPotentials(count, volume, step);
  const kT = (v: number) => (Number.isFinite(v) ? `${signed(v, 2)} k_BT` : "−∞");

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" />
        <SceneReadout
          items={[
            { label: t("inA"), value: String(FLOW.particles - count), color: "var(--color-cyan)", guideKey: "inA" },
            { label: t("inB"), value: String(count), color: "var(--color-magenta)", guideKey: "inB" },
            { label: "μ_A", value: kT(mu.a), color: "var(--color-cyan)", guideKey: "muA" },
            { label: "μ_B", value: kT(mu.b), color: "var(--color-magenta)", guideKey: "muB" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("step")} guideKey="step" value={step} min={0} max={3} step={0.25} onChange={setStep} display={`${step} k_BT`} />
        <SceneSlider label={t("volume")} guideKey="volume" value={volume} min={0.5} max={3} step={0.25} onChange={setVolume} display={`${volume} ×`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
