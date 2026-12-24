"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout, SceneSlider, drawFocusRing, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { drawAxes, drawCurve, drawGuidelines, drawPoint, graphOn } from "@/components/physics/dictionary-motion/force-graph";
import { chargeTime } from "@/lib/physics/dictionary-capacitors";
import { rcCharge, rcDischarge, rcTimeConstant } from "@/lib/physics/electromagnetism/rc-circuits";
import { formatSi } from "@/lib/physics/format-si";
import { line } from "./capacitor-kit";

/** Seconds on the time axis. */
const SPAN = 10;

/** Charging and discharging through a resistor as a clock: when does the voltage cross a chosen mark? */
export function CapacitorTimerScene() {
  const t = useTranslations("scenes.capacitorTimer");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.48, maxHeight: 340, minHeight: 260, initialWidth: 640, fullView: "fill",
  });
  const [kohm, setKohm] = useState(20);
  const [uF, setUF] = useState(100);
  const [mark, setMark] = useState(63);
  const R = kohm * 1000;
  const C = uF * 1e-6;
  const tau = rcTimeConstant(R, C);
  const hit = chargeTime(mark / 100, R, C);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const g = graphOn({ x: u(44), y: u(28), w: width - u(62), h: height - u(28 + 42) }, [0, SPAN], [0, 100]);
  const up = (s: number) => 100 * rcCharge(1, R, C, s);
  const down = (s: number) => 100 * rcDischarge(1, R, C, s);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (!g.inside(px, py)) return null;
    const s = g.xAt(px);
    if (Math.abs(py - g.py(up(s))) < u(9)) return "charging";
    if (Math.abs(py - g.py(down(s))) < u(9)) return "discharging";
    if (Math.abs(py - g.py(mark)) < u(7)) return "mark";
    return Math.abs(px - g.px(tau)) < u(7) ? "tau" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (k: string) => activeKey === k;
    drawAxes(ctx, tokens, bounds, g, { x: t("time"), y: t("percent") });
    if (tau < SPAN) {
      line(ctx, [[g.px(tau), g.y], [g.px(tau), g.y + g.h]], tokens.textDim, u(on("tau") ? 2 : 1), [u(3), u(4)]);
      drawLabel(ctx, "τ", g.px(tau) + u(6), g.y + u(11), { bounds, color: tokens.textDim, font: tokens.fontLabel });
    }
    line(ctx, [[g.x, g.py(mark)], [g.x + g.w, g.py(mark)]], tokens.magenta, u(on("mark") ? 2.5 : 1.3), [u(6), u(4)]);
    drawCurve(ctx, g, down, { color: tokens.cyan, width: u(on("discharging") ? 3.2 : 1.8) });
    drawCurve(ctx, g, up, { color: tokens.amber, width: u(on("charging") ? 3.2 : 2.2) });
    if (hit < SPAN) {
      line(ctx, [[g.px(hit), g.py(mark)], [g.px(hit), g.y + g.h]], tokens.magenta, u(1.5), [u(3), u(3)]);
      drawPoint(ctx, g.px(hit), g.py(mark), u(5), tokens.textBright);
      if (on("reached")) drawFocusRing(ctx, g.px(hit), g.py(mark), u(10), tokens.magenta, scale);
    }
    if (pointer && g.inside(pointer.x, pointer.y)) {
      const s = g.xAt(pointer.x);
      const falling = on("discharging");
      const y = falling ? down(s) : up(s);
      drawGuidelines(ctx, tokens, bounds, g, { x: s, y, xText: `${s.toFixed(1)} s`, yText: `${y.toFixed(0)}%`, color: falling ? tokens.cyan : tokens.amber });
    }
  });

  return (
    <FigureShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")} panel={
      <SceneReadout items={[
        { label: "τ = RC", value: formatSi(tau, "s"), guideKey: "tau" },
        { label: t("reached"), value: formatSi(hit, "s"), color: "var(--color-magenta)", guideKey: "reached" },
      ]} />
    }>
      <SceneSlider label="R" ariaLabel={t("resistance")} guideKey="resistance" value={kohm} min={1} max={50} step={1} onChange={setKohm} display={`${kohm} kΩ`} />
      <SceneSlider label="C" ariaLabel={t("capacitance")} guideKey="capacitance" value={uF} min={10} max={200} step={10} onChange={setUF} display={`${uF} µF`} />
      <SceneSlider label={t("mark")} guideKey="mark" value={mark} min={5} max={99} step={1} onChange={setMark} display={`${mark}%`} />
    </FigureShell>
  );
}
