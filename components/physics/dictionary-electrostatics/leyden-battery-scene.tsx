"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout, SceneSlider, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { drawAxes, drawCurve, drawGuidelines, drawPoint, drawingAndGraph, graphOn } from "@/components/physics/dictionary-motion/force-graph";
import { energyStored } from "@/lib/physics/capacitance";
import { g_SI } from "@/lib/physics/constants";
import { parallelCapacitance } from "@/lib/physics/dictionary-capacitors";
import { formatSi } from "@/lib/physics/format-si";
import { PAIR_SIZE, line } from "./capacitor-kit";

/** One pint-sized jar, about a nanofarad. */
const JAR = 1e-9;
const MOST = 20;

/** Leyden jars joined side by side: the energy grows with their number and with the square of the voltage. */
export function LeydenBatteryScene() {
  const t = useTranslations("scenes.leydenBattery");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, PAIR_SIZE);
  const [jars, setJars] = useState(6);
  const [kv, setKv] = useState(20);
  const C = parallelCapacitance(Array<number>(jars).fill(JAR));
  const U = energyStored(C, kv * 1000);
  const top = jars > 10 ? 10 : jars > 4 ? 5 : 2;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { drawing: D, graph } = drawingAndGraph(width, height, scale);
  const g = graphOn(graph, [0, 30], [0, top]);
  const cell = { w: D.w / 5, h: Math.min(D.h / 4, D.w / 3.4) };
  const y0 = D.y + (D.h - 4 * cell.h) / 2;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (g.inside(px, py)) return "energy";
    const i = Math.floor((px - D.x) / cell.w) + 5 * Math.floor((py - y0) / cell.h);
    return px >= D.x && px < D.x + D.w && py >= y0 && i < jars ? "jars" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const lit = activeKey === "jars" || activeKey === "capacitance";
    for (let i = 0; i < MOST; i++) {
      const there = i < jars;
      const x = D.x + ((i % 5) + 0.5) * cell.w;
      const bottom = y0 + (Math.floor(i / 5) + 1) * cell.h - u(5);
      const [w, h] = [cell.w * 0.5, cell.h * 0.52];
      const edge = there ? tokens.textDim : tokens.grid;
      ctx.fillStyle = there ? hexToRgba(tokens.amber, (lit ? 0.3 : 0.1) + 0.4 * (kv / 30)) : "transparent";
      ctx.fillRect(x - w / 2, bottom - h * 0.75, w, h * 0.75);
      ctx.strokeStyle = edge;
      ctx.lineWidth = u(1.2);
      ctx.strokeRect(x - w / 2, bottom - h, w, h);
      if (!there) continue;
      const knob = bottom - h - cell.h * 0.2;
      line(ctx, [[x, bottom - h * 0.3], [x, knob]], tokens.amber, u(1.5));
      drawPoint(ctx, x, knob, u(3), tokens.amber);
      // Inner coatings joined through the knobs, outer coatings through the tray.
      if (i % 5 > 0) line(ctx, [[x - cell.w, knob], [x, knob]], tokens.red, u(1.2));
      if (i >= 5) line(ctx, [[x, knob], [x, knob - cell.h * 0.1]], tokens.red, u(1.2));
      line(ctx, [[x - cell.w / 2, bottom + u(2)], [x + cell.w / 2, bottom + u(2)]], tokens.blue, u(1.5));
    }

    drawAxes(ctx, tokens, bounds, g, { x: t("voltsAxis"), y: t("energyAxis") });
    const f = (v: number) => energyStored(C, v * 1000);
    drawCurve(ctx, g, (v) => energyStored(JAR, v * 1000), { color: tokens.textDim, width: u(1.3), dash: [u(5), u(4)] });
    drawCurve(ctx, g, f, { color: tokens.amber, width: u(activeKey === "energy" ? 3.2 : 2.2) });
    if (pointer && g.inside(pointer.x, pointer.y)) {
      const v = g.xAt(pointer.x);
      drawGuidelines(ctx, tokens, bounds, g, { x: v, y: f(v), xText: `${v.toFixed(1)} kV`, yText: formatSi(f(v), "J"), color: tokens.amber });
    } else {
      drawPoint(ctx, g.px(kv), g.py(U), u(5), tokens.textBright);
    }
  });

  return (
    <FigureShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")} panel={
      <SceneReadout items={[
        { label: "C", value: formatSi(C, "F"), guideKey: "capacitance" },
        { label: "Q", value: formatSi(C * kv * 1000, "C"), guideKey: "charge" },
        { label: "U", value: formatSi(U, "J"), color: "var(--color-amber)", guideKey: "energy" },
        { label: t("lift"), value: `${((100 * U) / g_SI).toFixed(1)} cm`, guideKey: "lift" },
      ]} />
    }>
      <SceneSlider label={t("jars")} guideKey="jars" value={jars} min={1} max={MOST} step={1} onChange={setJars} display={String(jars)} />
      <SceneSlider label={t("voltage")} guideKey="voltage" value={kv} min={1} max={30} step={1} onChange={setKv} display={`${kv} kV`} />
    </FigureShell>
  );
}
