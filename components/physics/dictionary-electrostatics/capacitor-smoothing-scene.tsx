"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { drawAxes, drawCurve, drawGuidelines, graphOn } from "@/components/physics/dictionary-motion/force-graph";
import { smoothedMinimum, smoothedVoltage } from "@/lib/physics/dictionary-capacitors";
import { formatSi } from "@/lib/physics/format-si";
import { line } from "./capacitor-kit";

const PEAK = 12;
const MAINS = 50;
/** Milliseconds shown: two full periods of the mains. */
const SPAN = 40;
/** Capacitances the slider steps through, µF; 0 is no capacitor. */
const STEPS = [0, 47, 100, 220, 470, 1000, 2200, 4700, 10000];

/** Rectified mains with a capacitor across the load: it fills at each peak and feeds the load between them. */
export function CapacitorSmoothingScene() {
  const t = useTranslations("scenes.capacitorSmoothing");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.46, maxHeight: 320, minHeight: 250, initialWidth: 640, fullView: "fill",
  });
  const [index, setIndex] = useState(STEPS.indexOf(470));
  const [load, setLoad] = useState(100);
  const C = STEPS[index] * 1e-6;
  const low = smoothedMinimum(PEAK, MAINS, load, C);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const g = graphOn({ x: u(44), y: u(28), w: width - u(60), h: height - u(28 + 42) }, [0, SPAN], [0, 14]);
  const out = (ms: number) => smoothedVoltage(ms / 1000, PEAK, MAINS, load, C);
  const raw = (ms: number) => smoothedVoltage(ms / 1000, PEAK, MAINS, load, 0);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (!g.inside(px, py)) return null;
    const ms = g.xAt(px);
    if (py < g.py(out(ms)) - u(9)) return null;
    if (Math.abs(py - g.py(out(ms))) < u(9)) return "output";
    return py < g.py(raw(ms)) ? "supplied" : "source";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    drawAxes(ctx, tokens, bounds, g, { x: t("time"), y: t("volts") });
    // Where the output stands above the source, the capacitor feeds the load.
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "supplied" ? 0.4 : 0.18);
    ctx.beginPath();
    const n = Math.ceil(g.w);
    for (let i = 0; i <= n; i++) ctx.lineTo(g.x + (i / n) * g.w, g.py(out((i / n) * SPAN)));
    for (let i = n; i >= 0; i--) ctx.lineTo(g.x + (i / n) * g.w, g.py(raw((i / n) * SPAN)));
    ctx.fill();
    drawCurve(ctx, g, raw, { color: tokens.textDim, width: u(activeKey === "source" ? 2.5 : 1.3), dash: [u(5), u(4)] });
    drawCurve(ctx, g, out, { color: tokens.cyan, width: u(activeKey === "output" ? 3.2 : 2.2) });
    if (activeKey === "ripple" || activeKey === "lowest") {
      line(ctx, [[g.x, g.py(low)], [g.x + g.w, g.py(low)]], tokens.magenta, u(1.5), [u(4), u(3)]);
      if (activeKey === "ripple") line(ctx, [[g.x, g.py(PEAK)], [g.x + g.w, g.py(PEAK)]], tokens.magenta, u(1.5), [u(4), u(3)]);
    }
    if (pointer && g.inside(pointer.x, pointer.y)) {
      const ms = g.xAt(pointer.x);
      drawGuidelines(ctx, tokens, bounds, g, { x: ms, y: out(ms), xText: `${ms.toFixed(1)} ms`, yText: `${out(ms).toFixed(1)} V`, color: tokens.cyan });
    }
    drawLabel(ctx, t("source"), g.px(20), g.py(0) - u(12), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center", plate: tokens.bg1, scale, direction: "inherit" });
  });

  return (
    <FigureShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")} panel={
      <SceneReadout items={[
        { label: t("lowest"), value: `${low.toFixed(1)} V`, color: "var(--color-cyan)", guideKey: "lowest" },
        { label: t("ripple"), value: `${(PEAK - low).toFixed(1)} V`, color: "var(--color-magenta)", guideKey: "ripple" },
        { label: "RC", value: formatSi(load * C, "s"), guideKey: "tau" },
      ]} />
    }>
      <SceneSlider label="C" ariaLabel={t("capacitance")} guideKey="capacitance" value={index} min={0} max={STEPS.length - 1} step={1}
        onChange={setIndex} display={C === 0 ? t("none") : `${STEPS[index]} µF`} />
      <SceneSlider label="R" ariaLabel={t("load")} guideKey="load" value={load} min={20} max={500} step={10} onChange={setLoad}
        display={`${load} Ω`} />
    </FigureShell>
  );
}
