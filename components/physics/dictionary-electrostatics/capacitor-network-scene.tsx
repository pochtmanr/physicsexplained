"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { drawAxes, drawCurve, drawGuidelines, drawPoint, drawingAndGraph, graphOn } from "@/components/physics/dictionary-motion/force-graph";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { parallelCapacitance, seriesCapacitance } from "@/lib/physics/dictionary-capacitors";
import { PAIR_SIZE, line } from "./capacitor-kit";

const V0 = 12;
type Join = "parallel" | "series";
const total = (join: Join, a: number, b: number) => (join === "parallel" ? parallelCapacitance([a, b]) : seriesCapacitance([a, b]));

/** Two capacitors on one battery, side by side or in a row: how charge and voltage are shared. */
export function CapacitorNetworkScene() {
  const t = useTranslations("scenes.capacitorNetwork");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, PAIR_SIZE);
  const [join, setJoin] = useState<Join>("parallel");
  const [c1, setC1] = useState(2);
  const [c2, setC2] = useState(6);
  const C = total(join, c1, c2);
  // Microfarads times volts: microcoulombs.
  const parts = [c1, c2].map((c) => (join === "parallel" ? { c, V: V0, q: c * V0 } : { c, V: (C * V0) / c, q: C * V0 }));

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { drawing: D, graph } = drawingAndGraph(width, height, scale);
  const g = graphOn(graph, [0, 10], [0, 20]);
  const left = D.x + u(26);
  const right = D.x + D.w - u(join === "parallel" ? 44 : 60);
  const top = D.y + u(16);
  const bottom = D.y + D.h - u(16);
  const midY = (top + bottom) / 2;
  const spots = join === "parallel"
    ? [{ x: left + (right - left) * 0.5, y: midY }, { x: right, y: midY }]
    : [{ x: right, y: top + (bottom - top) * 0.28 }, { x: right, y: top + (bottom - top) * 0.72 }];

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (g.inside(px, py)) return "total";
    const i = spots.findIndex((s) => Math.abs(px - s.x) < u(34) && Math.abs(py - s.y) < u(26));
    return i < 0 ? null : (["first", "second"] as const)[i];
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const wire = tokens.textDim;
    // The battery, long line +.
    line(ctx, [[left, midY - u(4)], [left, top], [right, top]], wire, u(1.5));
    line(ctx, [[left, midY + u(4)], [left, bottom], [right, bottom]], wire, u(1.5));
    line(ctx, [[left - u(12), midY - u(4)], [left + u(12), midY - u(4)]], tokens.red, u(2));
    line(ctx, [[left - u(6), midY + u(4)], [left + u(6), midY + u(4)]], tokens.blue, u(3));
    drawLabel(ctx, `${V0} V`, left + u(12), midY + u(18), { bounds, color: tokens.textDim, font: tokens.fontHudSmall });
    // The capacitors: plates grow with C, one per wire.
    parts.forEach((p, i) => {
      const { x, y } = spots[i];
      const lit = activeKey === (i === 0 ? "first" : "second");
      const color = i === 0 ? tokens.cyan : tokens.magenta;
      const half = u(8 + 1.6 * p.c);
      const from = join === "parallel" || i === 0 ? top : midY;
      const to = join === "parallel" || i === 1 ? bottom : midY;
      line(ctx, [[x, from], [x, y - u(5)]], wire, u(1.5));
      line(ctx, [[x, y + u(5)], [x, to]], wire, u(1.5));
      line(ctx, [[x - half, y - u(5)], [x + half, y - u(5)]], color, u(lit ? 5 : 3));
      line(ctx, [[x - half, y + u(5)], [x + half, y + u(5)]], color, u(lit ? 5 : 3));
      const text = { bounds, color, font: tokens.fontHudSmall, align: "center", plate: tokens.bg1, scale } as const;
      // In series the two stand close above each other, so voltage and charge share a line.
      const [volts, charge] = [`${p.V.toFixed(1)} V`, `${p.q.toFixed(0)} µC`];
      if (join === "series") drawLabel(ctx, `${volts}, ${charge}`, x, y - u(21), text);
      else {
        drawLabel(ctx, volts, x, y - u(21), text);
        drawLabel(ctx, charge, x, y + u(21), text);
      }
    });

    drawAxes(ctx, tokens, bounds, g, { x: `C₂ (µF)`, y: t("totalAxis") });
    const f = (kind: Join) => (v: number) => total(kind, c1, Math.max(v, 1e-6));
    const other = join === "parallel" ? "series" : "parallel";
    drawCurve(ctx, g, () => c1, { color: tokens.cyan, width: u(activeKey === "first" ? 2 : 1), dash: [u(2), u(4)] });
    drawCurve(ctx, g, f(other), { color: tokens.textDim, width: u(1.3), dash: [u(5), u(4)] });
    drawCurve(ctx, g, f(join), { color: tokens.amber, width: u(activeKey === "total" ? 3 : 2) });
    drawLabel(ctx, "C₁", g.x + u(6), g.py(c1) - u(9), { bounds, color: tokens.cyan, font: tokens.fontHudSmall });
    if (pointer && g.inside(pointer.x, pointer.y)) {
      const v = g.xAt(pointer.x);
      drawGuidelines(ctx, tokens, bounds, g, { x: v, y: f(join)(v), xText: `${v.toFixed(1)} µF`, yText: `${f(join)(v).toFixed(2)} µF`, color: tokens.amber });
    } else {
      drawPoint(ctx, g.px(c2), g.py(C), u(5), tokens.textBright);
    }
  });

  return (
    <FigureShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")} panel={
      <SceneReadout items={[
        { label: t("total"), value: `${C.toFixed(2)} µF`, color: "var(--color-amber)", guideKey: "total" },
        { label: t("drawn"), value: `${(C * V0).toFixed(0)} µC`, guideKey: "drawn" },
      ]} />
    }>
      <ChoiceRow guideKey="join" value={join} onChange={setJoin}
        options={(["parallel", "series"] as const).map((id) => ({ id, label: t(id) }))} />
      <SceneSlider label="C₁" guideKey="first" value={c1} min={1} max={10} step={0.5} onChange={setC1} display={`${c1.toFixed(1)} µF`} />
      <SceneSlider label="C₂" guideKey="second" value={c2} min={1} max={10} step={0.5} onChange={setC2} display={`${c2.toFixed(1)} µF`} />
    </FigureShell>
  );
}
