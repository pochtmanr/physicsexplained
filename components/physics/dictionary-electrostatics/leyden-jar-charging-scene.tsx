"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls, SceneReadout, SceneSlider, drawArrow, drawFocusRing, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback,
  useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { drawAxes, drawCurve, drawGuidelines, drawPoint, drawingAndGraph, graphOn } from "@/components/physics/dictionary-motion/force-graph";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { jarCapacitance, jarCharging } from "@/lib/physics/dictionary-capacitors";
import { formatSi } from "@/lib/physics/format-si";
import { PAIR_SIZE, line, sign } from "./capacitor-kit";

/** A pint-sized jar of glass with κ = 5, coated 10 cm high. */
const JAR = { diameter: 0.08, coat: 0.1, kappa: 5 };
/** Current of the machine, capacitance between the outer coating and the room, voltage at which the jar leaks and sparks. */
const CURRENT = 2e-6;
const STRAY = 10e-12;
const LIMIT = 20e3;
const SPAN = 14;
type Outer = "earthed" | "insulated";

/** A Leyden jar on an electrical machine: it fills only while its outer coating can lose charge to the ground. */
export function LeydenJarChargingScene() {
  const t = useTranslations("scenes.leydenJarCharging");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ...PAIR_SIZE, minHeight: 400, maxHeight: 400 });
  const [outer, setOuter] = useState<Outer>("earthed");
  const [glass, setGlass] = useState(2);
  const C = jarCapacitance(JAR.diameter, JAR.coat, glass / 1000, JAR.kappa);
  const at = (time: number, o: Outer = outer) => jarCharging(time, CURRENT, C, STRAY, o === "earthed", LIMIT);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { drawing: D, graph } = drawingAndGraph(width, height, scale);
  const g = graphOn(graph, [0, SPAN], [0, 24]);
  // The jar, seen cut open.
  const cx = D.x + D.w / 2;
  const jarH = Math.min(D.h * 0.6, u(250));
  const jarW = Math.min(D.w * 0.42, jarH * 0.72);
  const base = D.y + D.h - u(26);
  const topY = base - jarH;
  const wall = u(3 + 2 * glass);
  const coatTop = base - jarH * 0.68;
  const ball = { x: cx, y: Math.max(D.y + u(14), topY - u(26)) };

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (g.inside(px, py)) return "voltage";
    if (Math.hypot(px - ball.x, py - ball.y) < u(16)) return "voltage";
    if (py < topY - u(8) || py > base + u(12) || Math.abs(px - cx) > jarW / 2 + wall + u(20)) return null;
    const off = Math.abs(px - cx) - jarW / 2;
    return off < 0 ? "charge" : off < wall ? "glass" : "outer";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: SPAN,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const s = at(time);
      const inX = jarW / 2;
      const outX = inX + wall;
      const lit = (k: string) => activeKey === k;
      // Glass: wall, base and shoulders.
      ctx.fillStyle = hexToRgba(tokens.textDim, lit("glass") ? 0.45 : 0.22);
      ctx.beginPath();
      ctx.moveTo(cx - outX, topY);
      ctx.lineTo(cx - outX, base);
      ctx.lineTo(cx + outX, base);
      ctx.lineTo(cx + outX, topY);
      ctx.lineTo(cx + inX, topY);
      ctx.lineTo(cx + inX, base - wall);
      ctx.lineTo(cx - inX, base - wall);
      ctx.lineTo(cx - inX, topY);
      ctx.fill();
      // Coatings, the rod with its ball, and the chain to the inner coating.
      const foil = u(2.5);
      line(ctx, [[cx - inX + foil, coatTop], [cx - inX + foil, base - wall - foil], [cx + inX - foil, base - wall - foil], [cx + inX - foil, coatTop]], tokens.red, foil * (lit("charge") ? 1.8 : 1));
      line(ctx, [[cx - outX - foil, coatTop], [cx - outX - foil, base + foil], [cx + outX + foil, base + foil], [cx + outX + foil, coatTop]], tokens.blue, foil * (lit("outer") ? 1.8 : 1));
      line(ctx, [[cx, ball.y], [cx, base - wall - foil]], tokens.amber, u(2));
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, u(7), 0, 2 * Math.PI);
      ctx.fill();
      if (lit("voltage")) drawFocusRing(ctx, ball.x, ball.y, u(13), tokens.amber, scale);
      drawArrow(ctx, ball.x - Math.min(u(74), ball.x - D.x), ball.y, ball.x - u(11), ball.y, tokens.red, u(1.5), u(6));
      drawLabel(ctx, t("machine"), ball.x - u(16), ball.y - u(12), { bounds, color: tokens.textDim, font: tokens.fontHudSmall, align: "right", direction: "inherit" });
      // Charge marks: up to seven a side when the jar is full; the insulated jar takes a trace.
      const share = s.q / (jarCapacitance(JAR.diameter, JAR.coat, 0.001, JAR.kappa) * LIMIT);
      const marks = s.q > 0 ? Math.max(1, Math.round(7 * Math.sqrt(share))) : 0;
      for (let i = 0; i < marks; i++) {
        const y = coatTop + ((i + 0.5) / marks) * (base - wall - coatTop);
        for (const side of [-1, 1]) {
          sign(ctx, tokens, "+", cx + side * (inX - u(12)), y);
          sign(ctx, tokens, "−", cx + side * (outX + u(11)), y);
          if (outer === "insulated") sign(ctx, tokens, "+", cx + side * (outX + u(23)), y);
        }
      }
      if (outer === "earthed") {
        const gx = cx + outX + u(14);
        line(ctx, [[cx + outX + foil, base + foil], [gx, base + foil], [gx, base + u(12)]], tokens.mint, u(2));
        for (let i = 0; i < 3; i++) line(ctx, [[gx - u(9 - 3 * i), base + u(12 + 4 * i)], [gx + u(9 - 3 * i), base + u(12 + 4 * i)]], tokens.mint, u(1.5));
      } else {
        ctx.fillStyle = hexToRgba(tokens.magenta, 0.35);
        ctx.fillRect(cx - outX, base + u(6), 2 * outX, u(12));
      }

      drawAxes(ctx, tokens, bounds, g, { x: t("time"), y: t("volts") });
      const curve = (o: Outer) => (x: number) => at(x, o).V / 1000;
      const other = outer === "earthed" ? "insulated" : "earthed";
      drawCurve(ctx, g, curve(other), { color: tokens.textDim, width: u(1.2), dash: [u(4), u(4)] });
      drawCurve(ctx, g, curve(outer), { color: hexToRgba(tokens.amber, 0.4), width: u(1.5) });
      drawCurve(ctx, g, curve(outer), { color: tokens.amber, width: u(lit("voltage") ? 3.2 : 2.3), to: time });
      if (pointer && g.inside(pointer.x, pointer.y)) {
        const x = g.xAt(pointer.x);
        drawGuidelines(ctx, tokens, bounds, g, { x, y: curve(outer)(x), xText: `${x.toFixed(1)} s`, yText: `${curve(outer)(x).toFixed(1)} kV`, color: tokens.amber });
      } else {
        drawPoint(ctx, g.px(time), g.py(s.V / 1000), u(4.5), tokens.textBright);
      }
    },
  });

  const now = at(playback.time);
  return (
    <FigureShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")} panel={
      <>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout items={[
          { label: t("ballVoltage"), value: formatSi(now.V, "V"), color: "var(--color-amber)", guideKey: "voltage" },
          { label: t("charge"), value: formatSi(now.q, "C"), color: "var(--color-red)", guideKey: "charge" },
          { label: t("across"), value: formatSi(now.glass, "V"), guideKey: "across" },
          { label: t("energy"), value: formatSi(now.energy, "J"), guideKey: "energy" },
        ]} />
      </>
    }>
      <ChoiceRow guideKey="outer" value={outer} onChange={setOuter}
        options={(["earthed", "insulated"] as const).map((id) => ({ id, label: t(id) }))} />
      <SceneSlider label={t("glass")} guideKey="glass" value={glass} min={1} max={4} step={0.1} onChange={setGlass}
        display={`${glass.toFixed(1)} mm · ${formatSi(C, "F")}`} />
    </FigureShell>
  );
}
