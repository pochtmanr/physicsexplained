"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout, SceneSlider, drawFocusRing, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { drawAxes, drawCurve, drawGuidelines, drawPoint, drawingAndGraph, graphOn } from "@/components/physics/dictionary-motion/force-graph";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { parallelPlateCapacitance, sphereCapacitance } from "@/lib/physics/capacitance";
import { coaxialCapacitancePerMetre } from "@/lib/physics/dictionary-capacitors";
import { formatSi } from "@/lib/physics/format-si";
import { PAIR_SIZE, line, plate, sign } from "./capacitor-kit";

type Shape = "plates" | "ball" | "cable";
/** Plates of 10 × 10 cm; a cable with a wire of 0.5 mm radius. */
const AREA = 0.01;
const WIRE = 0.5;
const VOLTS = 10;
const SHAPES: Record<Shape, { min: number; max: number; step: number; unit: string; digits: number; top: number; c: (x: number, k: number) => number }> = {
  plates: { min: 0.2, max: 5, step: 0.1, unit: "mm", digits: 1, top: 500, c: (d, k) => parallelPlateCapacitance(AREA, d / 1000, k) },
  ball: { min: 1, max: 50, step: 1, unit: "cm", digits: 0, top: 60, c: (r, k) => k * sphereCapacitance(r / 100) },
  cable: { min: 1, max: 10, step: 0.1, unit: "mm", digits: 1, top: 100, c: (b, k) => coaxialCapacitancePerMetre(WIRE, b, k) },
};

/** Three conductors whose capacitance has a simple formula, and how it follows their size. */
export function CapacitorShapesScene() {
  const t = useTranslations("scenes.capacitorShapes");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, PAIR_SIZE);
  const [shape, setShape] = useState<Shape>("plates");
  const [sizes, setSizes] = useState<Record<Shape, number>>({ plates: 1, ball: 10, cable: 1.8 });
  const [kappa, setKappa] = useState(1);
  const s = SHAPES[shape];
  const x = sizes[shape];
  const C = s.c(x, kappa);
  const top = s.top * (kappa > 2.5 ? 6 : kappa > 1 ? 2.5 : 1);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { drawing: D, graph } = drawingAndGraph(width, height, scale);
  const g = graphOn(graph, [0, s.max], [0, top]);
  const cx = D.x + D.w / 2;
  const cy = D.y + D.h / 2;
  const reach = Math.min(D.w, D.h) / 2 - u(16);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (g.inside(px, py)) return "curve";
    return px > D.x && px < D.x + D.w && py > D.y && py < D.y + D.h ? "size" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const lit = activeKey === "size";
    const label = { bounds, color: lit ? tokens.amber : tokens.textDim, font: tokens.fontLabel, plate: tokens.bg1, scale } as const;
    const filled = hexToRgba(tokens.amber, activeKey === "kappa" ? 0.3 : 0.04 + 0.03 * kappa);

    if (shape === "plates") {
      const w = Math.min(D.w - u(56), u(190));
      const gap = u(12) + (x / s.max) * (D.h * 0.62 - u(12));
      const [left, yTop, yBot] = [cx - w / 2 - u(10), cy - gap / 2, cy + gap / 2];
      if (kappa > 1) {
        ctx.fillStyle = filled;
        ctx.fillRect(left, yTop, w, gap);
      }
      plate(ctx, left, yTop - u(6), w, u(6), tokens.red, lit, scale);
      plate(ctx, left, yBot, w, u(6), tokens.blue, lit, scale);
      for (let i = 0; i < 6; i++) {
        sign(ctx, tokens, "+", left + ((i + 0.5) / 6) * w, yTop - u(15));
        sign(ctx, tokens, "−", left + ((i + 0.5) / 6) * w, yBot + u(15));
      }
      const bx = left + w + u(12);
      line(ctx, [[bx, yTop], [bx, yBot]], lit ? tokens.amber : tokens.textDim, u(1.5));
      drawLabel(ctx, "d", bx + u(8), cy, label);
    } else if (shape === "ball") {
      const r = u(5) + (x / s.max) * (reach - u(14));
      if (kappa > 1) {
        ctx.fillStyle = filled;
        ctx.fillRect(D.x, D.y, D.w, D.h);
      }
      ctx.fillStyle = hexToRgba(tokens.red, lit ? 0.4 : 0.22);
      ctx.strokeStyle = tokens.red;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 10; i++) {
        const a = ((i + 0.5) / 10) * 2 * Math.PI;
        sign(ctx, tokens, "+", cx + (r + u(9)) * Math.cos(a), cy + (r + u(9)) * Math.sin(a));
      }
      line(ctx, [[cx, cy], [cx + r, cy]], lit ? tokens.amber : tokens.textDim, u(1.5));
      if (r > u(24)) drawLabel(ctx, "R", cx + r / 2, cy - u(11), { ...label, align: "center" });
    } else {
      const per = reach / s.max;
      const [ra, rb] = [WIRE * per, x * per];
      if (kappa > 1) {
        ctx.fillStyle = filled;
        ctx.beginPath();
        ctx.arc(cx, cy, rb, 0, 2 * Math.PI);
        ctx.fill();
      }
      ctx.strokeStyle = tokens.blue;
      ctx.lineWidth = u(lit ? 5 : 3.5);
      ctx.beginPath();
      ctx.arc(cx, cy, rb + u(2), 0, 2 * Math.PI);
      ctx.stroke();
      ctx.fillStyle = tokens.red;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(u(2.5), ra), 0, 2 * Math.PI);
      ctx.fill();
      for (let i = 0; i < 8; i++) {
        const a = ((i + 0.5) / 8) * 2 * Math.PI;
        sign(ctx, tokens, "−", cx + (rb + u(11)) * Math.cos(a), cy + (rb + u(11)) * Math.sin(a));
      }
      line(ctx, [[cx, cy], [cx + rb, cy]], lit ? tokens.amber : tokens.textDim, u(1.5));
      if (rb > u(30)) drawLabel(ctx, "b", cx + rb * 0.62, cy - u(11), { ...label, align: "center" });
    }

    drawAxes(ctx, tokens, bounds, g, { x: `${t(`axis.${shape}`)} (${s.unit})`, y: shape === "cable" ? "C (pF/m)" : "C (pF)" });
    const on = activeKey === "curve" || activeKey === "capacitance";
    const f = (v: number) => s.c(v, kappa) * 1e12;
    if (kappa > 1) drawCurve(ctx, g, (v) => s.c(v, 1) * 1e12, { color: tokens.textDim, width: u(1.2), dash: [u(4), u(4)], from: s.min });
    drawCurve(ctx, g, f, { color: tokens.amber, width: u(on ? 3 : 2), from: s.min });
    if (pointer && g.inside(pointer.x, pointer.y)) {
      const v = Math.max(s.min, g.xAt(pointer.x));
      if (f(v) <= top) {
        drawGuidelines(ctx, tokens, bounds, g, { x: v, y: f(v), xText: `${v.toFixed(1)} ${s.unit}`, yText: formatSi(f(v) * 1e-12, "F"), color: tokens.amber });
      }
    } else {
      drawPoint(ctx, g.px(x), g.py(Math.min(top, f(x))), u(5), tokens.textBright);
      if (on) drawFocusRing(ctx, g.px(x), g.py(Math.min(top, f(x))), u(10), tokens.amber, scale);
    }
  });

  return (
    <FigureShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")} panel={
      <SceneReadout items={[
        { label: shape === "cable" ? t("perMetre") : "C", value: formatSi(C, "F"), color: "var(--color-amber)", guideKey: "capacitance" },
        { label: t("charge"), value: formatSi(C * VOLTS, "C"), color: "var(--color-red)", guideKey: "charge" },
      ]} />
    }>
      <ChoiceRow guideKey="shape" value={shape} onChange={setShape}
        options={(["plates", "ball", "cable"] as const).map((id) => ({ id, label: t(`shapes.${id}`) }))} />
      <SceneSlider label={t(`axis.${shape}`)} guideKey="size" value={x} min={s.min} max={s.max} step={s.step}
        onChange={(v) => setSizes({ ...sizes, [shape]: v })} display={`${x.toFixed(s.digits)} ${s.unit}`} />
      <SceneSlider label="κ" ariaLabel={t("kappa")} guideKey="kappa" value={kappa} min={1} max={6} step={0.05}
        onChange={setKappa} display={kappa.toFixed(2)} />
    </FigureShell>
  );
}
