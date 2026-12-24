"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { drawCurve, drawGuidelines, drawPoint, drawingAndGraph, graphOn } from "@/components/physics/dictionary-motion/force-graph";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { plateSideFor } from "@/lib/physics/dictionary-capacitors";
import { PAIR_SIZE, drawNamedAxes, line } from "./capacitor-kit";

/** Gap and dielectric constant. Oxide: 1.4 nm per volt of rating, κ = 9.6, here for 10 V. */
const FILLINGS = { air: { d: 1e-3, kappa: 1 }, paper: { d: 1e-4, kappa: 3.7 }, oxide: { d: 14e-9, kappa: 9.6 } } as const;
type Filling = keyof typeof FILLINGS;
const LIST = ["air", "paper", "oxide"] as const;
/** Things of known size to stand beside the plate, m. */
const THINGS = [["grain", 1e-3], ["thumb", 0.02], ["person", 1.7], ["pitch", 105], ["everest", 8849]] as const;
const DECADES = [-12, -9, -6, -3, 0] as const;
const NAMES = ["1 pF", "1 nF", "1 µF", "1 mF", "1 F"];

function length(m: number): string {
  if (m >= 1000) return `${(m / 1000).toFixed(1)} km`;
  if (m >= 1) return `${m.toFixed(m < 10 ? 1 : 0)} m`;
  return m >= 0.01 ? `${(m * 100).toFixed(1)} cm` : `${(m * 1000).toFixed(2)} mm`;
}
function farads(exp: number): string {
  const i = Math.min(4, Math.floor((exp + 12) / 3));
  return `${10 ** (exp + 12 - 3 * i)} ${["pF", "nF", "µF", "mF", "F"][i]}`;
}

/** The size of two flat plates that would give a chosen capacitance, up to one farad. */
export function FaradPlatesScene() {
  const t = useTranslations("scenes.faradPlates");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, PAIR_SIZE);
  const [exp, setExp] = useState(0);
  const [filling, setFilling] = useState<Filling>("air");
  const side = (e: number, f: Filling) => plateSideFor(10 ** e, FILLINGS[f].d, FILLINGS[f].kappa);
  const a = side(exp, filling);
  // The largest thing that is not much bigger than the plate.
  const thing = [...THINGS].reverse().find(([, size]) => size <= 1.6 * a) ?? THINGS[0];

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { drawing: D, graph } = drawingAndGraph(width, height, scale);
  const g = graphOn(graph, [-12, 0], [-5, 5]);
  const box = Math.min(D.w * 0.62, D.h - u(52));
  const px = box / Math.max(a, thing[1]);
  const base = D.y + D.h / 2 + box / 2;
  const x0 = D.x + u(8);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (g.inside(x, y)) return "curve";
    if (x > x0 && x < x0 + a * px && y < base && y > base - a * px) return "side";
    return x > x0 + a * px && x < D.x + D.w && y > D.y ? "compare" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const lit = activeKey === "side";
    const s = Math.max(u(1.5), a * px);
    ctx.fillStyle = hexToRgba(tokens.amber, lit ? 0.4 : 0.2);
    ctx.fillRect(x0, base - s, s, s);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.5);
    ctx.strokeRect(x0, base - s, s, s);
    drawLabel(ctx, length(a), x0 + s / 2, base + u(14), { bounds, color: tokens.amber, font: tokens.fontLabel, align: "center" });
    const bx = x0 + s + u(16);
    const h = Math.max(u(1.5), thing[1] * px);
    line(ctx, [[bx, base], [bx, base - h]], tokens.cyan, u(activeKey === "compare" ? 6 : 4));
    drawLabel(ctx, t(`things.${thing[0]}`), x0, base - box - u(14), { bounds, color: tokens.cyan, font: tokens.fontHudSmall, direction: "inherit" });

    drawNamedAxes(ctx, tokens, bounds, g, {
      x: DECADES.map((e, i) => [e, NAMES[i]] as const),
      y: ([[-3, "1 mm"], [0, "1 m"], [3, "1 km"]] as const),
      xName: t("capacitance"), yName: t("side"),
    });
    for (const f of LIST) {
      const on = f === filling;
      drawCurve(ctx, g, (e) => Math.log10(side(e, f)), {
        color: on ? tokens.amber : tokens.textDim, width: u(on ? (activeKey === "curve" ? 3 : 2) : 1.1), dash: on ? undefined : [u(4), u(4)],
      });
    }
    if (pointer && g.inside(pointer.x, pointer.y)) {
      const e = g.xAt(pointer.x);
      drawGuidelines(ctx, tokens, bounds, g, {
        x: e, y: Math.log10(side(e, filling)), xText: `10^${e.toFixed(1)} F`.replace("-", "−"), yText: length(side(e, filling)), color: tokens.amber,
      });
    } else {
      drawPoint(ctx, g.px(exp), g.py(Math.log10(a)), u(5), tokens.textBright);
    }
  });

  return (
    <FigureShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")} panel={
      <SceneReadout items={[
        { label: t("sideReadout"), value: length(a), color: "var(--color-amber)", guideKey: "side" },
        { label: t("charge"), value: farads(exp).replace("F", "C"), guideKey: "charge" },
      ]} />
    }>
      <ChoiceRow guideKey="filling" value={filling} onChange={setFilling} options={LIST.map((id) => ({ id, label: t(`fillings.${id}`) }))} />
      <SceneSlider label="C" ariaLabel={t("capacitance")} guideKey="capacitance" value={exp} min={-12} max={0} step={1} onChange={setExp} display={farads(exp)} />
    </FigureShell>
  );
}
