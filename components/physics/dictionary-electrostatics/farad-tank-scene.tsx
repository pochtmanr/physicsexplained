"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls, SceneReadout, SceneSlider, drawArrow, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback, useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { drawAxes, drawCurve, drawGuidelines, drawPoint, drawingAndGraph, graphOn } from "@/components/physics/dictionary-motion/force-graph";
import { constantCurrentVoltage } from "@/lib/physics/dictionary-capacitors";
import { PAIR_SIZE, line } from "./capacitor-kit";

const SPAN = 10;
const V_TOP = 10;
const C_MAX = 5;

/** The farad as a tank: capacitance is its width, voltage the level, charge what has been poured in. */
export function FaradTankScene() {
  const t = useTranslations("scenes.faradTank");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, PAIR_SIZE);
  const [C, setC] = useState(1);
  const [I, setI] = useState(1);
  /** The run ends after ten seconds, or when the capacitor reaches 10 V. */
  const duration = Math.min(SPAN, (V_TOP * C) / I);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { drawing: D, graph } = drawingAndGraph(width, height, scale);
  const g = graphOn(graph, [0, SPAN], [0, V_TOP]);
  const tank = { base: D.y + D.h - u(26), top: D.y + u(40), left: D.x + u(34), per: (D.w - u(48)) / C_MAX };
  const level = (v: number) => tank.base - (v / V_TOP) * (tank.base - tank.top);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (g.inside(px, py)) return "voltage";
    if (px < tank.left || px > tank.left + C * tank.per || py < tank.top || py > tank.base + u(8)) return null;
    return py > tank.base - u(6) ? "capacitance" : "charge";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const now = Math.min(time, duration);
      const V = constantCurrentVoltage(I, now, C);
      const w = C * tank.per;
      const y = level(V);
      ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "charge" ? 0.6 : 0.35);
      ctx.fillRect(tank.left, y, w, tank.base - y);
      line(ctx, [[tank.left, y], [tank.left + w, y]], tokens.cyan, u(activeKey === "voltage" ? 3.5 : 2));
      line(ctx, [[tank.left, tank.top], [tank.left, tank.base], [tank.left + w, tank.base], [tank.left + w, tank.top]], tokens.textDim, u(2));
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      for (const v of [0, 5, 10]) {
        line(ctx, [[tank.left - u(4), level(v)], [tank.left, level(v)]], tokens.axes, 1);
        drawLabel(ctx, `${v}${v === 10 ? " V" : ""}`, tank.left - u(6), level(v), { ...small, align: "right" });
      }
      drawLabel(ctx, `C = ${C.toFixed(1)} F`, tank.left + w / 2, tank.base + u(14), {
        ...small, align: "center", color: activeKey === "capacitance" ? tokens.textBright : tokens.textLabel,
      });
      if (time < duration) drawArrow(ctx, tank.left + w / 2, tank.top - u(30), tank.left + w / 2, tank.top - u(4), tokens.magenta, u(1 + 2.5 * I), u(8));
      drawLabel(ctx, `${I.toFixed(1)} A`, tank.left + w / 2 + u(10), tank.top - u(20), { bounds, color: tokens.magenta, font: tokens.fontHudSmall });

      drawAxes(ctx, tokens, bounds, g, { x: t("time"), y: t("volts") });
      const f = (s: number) => constantCurrentVoltage(I, s, C);
      drawCurve(ctx, g, (s) => s, { color: tokens.textDim, width: u(1.2), dash: [u(4), u(4)] });
      drawCurve(ctx, g, f, { color: hexToRgba(tokens.cyan, 0.4), width: u(1.5), to: duration });
      drawCurve(ctx, g, f, { color: tokens.cyan, width: u(activeKey === "voltage" ? 3.2 : 2.3), to: now });
      if (pointer && g.inside(pointer.x, pointer.y) && g.xAt(pointer.x) <= duration) {
        const s = g.xAt(pointer.x);
        drawGuidelines(ctx, tokens, bounds, g, { x: s, y: f(s), xText: `${s.toFixed(1)} s`, yText: `${f(s).toFixed(1)} V`, color: tokens.cyan });
      } else {
        drawPoint(ctx, g.px(now), g.py(V), u(4.5), tokens.textBright);
      }
    },
  });

  const s = Math.min(playback.time, duration);
  return (
    <FigureShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")} panel={
      <>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout items={[
          { label: "Q", value: `${(I * s).toFixed(1)} C`, color: "var(--color-amber)", guideKey: "charge" },
          { label: "V", value: `${constantCurrentVoltage(I, s, C).toFixed(1)} V`, color: "var(--color-cyan)", guideKey: "voltage" },
        ]} />
      </>
    }>
      <SceneSlider label="C" ariaLabel={t("capacitance")} guideKey="capacitance" value={C} min={0.2} max={C_MAX} step={0.1} onChange={setC} display={`${C.toFixed(1)} F`} />
      <SceneSlider label="I" ariaLabel={t("current")} guideKey="current" value={I} min={0.1} max={2} step={0.1} onChange={setI} display={`${I.toFixed(1)} A`} />
    </FigureShell>
  );
}
