"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawArrow, drawChargeGlyph, drawFocusRing, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { drawingAndGraph } from "@/components/physics/dictionary-motion/force-graph";
import { electricDipoleTorque } from "@/lib/physics/electric-dipole";
import { DEBYE, WATER_MOMENT_D, alignmentRatio, dipoleEnergyInField } from "@/lib/physics/field-and-flux-terms";
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { TermFigureCards, toRad, useDrawing, useTermFigure } from "./field-terms-kit";

const P = WATER_MOMENT_D * DEBYE;
const ROOM = 298.15; // K
/** Both curves in units of pE, so they keep their shape when the field changes. */
const torqueShare = (deg: number) => electricDipoleTorque(1, 1, toRad(deg));
const energyShare = (deg: number) => dipoleEnergyInField(1, 1, toRad(deg));

/** A dipole in an even field: two equal and opposite pushes turn it but do not carry it away. */
export function DipoleInFieldScene() {
  const t = useTranslations("scenes.dipoleInField");
  const figure = useTermFigure({ ratio: 0.58, maxHeight: 380, minHeight: 400 });
  const { width, height, u, tokens } = figure;
  const [deg, setDeg] = useState(60);
  const [field, setField] = useState(3); // MV/m

  const { drawing, graph } = drawingAndGraph(width, height, tokens.scale);
  const plot = makePlot({ left: graph.x, right: graph.x + graph.w, top: graph.y, bottom: graph.y + graph.h }, [0, 180], [-1.1, 1.1]);
  const cx = drawing.x + drawing.w / 2;
  const cy = drawing.y + drawing.h / 2;
  const arm = Math.min(drawing.w * 0.24, drawing.h * 0.3);
  const ball = arm * 0.24;
  const a = toRad(deg);
  const plus = { x: cx + arm * Math.cos(a), y: cy - arm * Math.sin(a) };
  const minus = { x: 2 * cx - plus.x, y: 2 * cy - plus.y };
  const push = (drawing.w / 2 - arm - ball) * 0.3 * (0.4 + 0.6 * (field / 10));
  const e = field * 1e6;

  const { activeKey, pointer } = useSceneHover(figure.canvasRef, (x, y) => {
    if (plot.inside(x, y)) {
      const at = plot.xAt(x);
      if (Math.abs(y - plot.y(torqueShare(at))) < u(9)) return "torque";
      if (Math.abs(y - plot.y(energyShare(at))) < u(9)) return "energy";
      return null;
    }
    if (Math.hypot(x - cx, y - cy) < arm + ball) return "dipole";
    return x < drawing.x + drawing.w && y < drawing.y + drawing.h ? "field" : null;
  });

  useDrawing(figure, (pen) => {
    const { ctx } = pen;
    const on = (k: string) => activeKey === k;
    const rows = 7;
    const color = hexToRgba(tokens.cyan, on("field") ? 0.9 : 0.35);
    for (let i = 0; i < rows; i++) {
      const y = drawing.y + ((i + 0.5) * drawing.h) / rows;
      drawArrow(ctx, drawing.x, y, drawing.x + drawing.w, y, color, u(1.2), u(8));
    }
    if (on("angle")) {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(cx, cy, arm * 0.45, -a, 0);
      ctx.stroke();
      ctx.setLineDash([u(3), u(3)]);
      line(ctx, cx, cy, cx + arm, cy);
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(4);
    line(ctx, minus.x, minus.y, plus.x, plus.y);
    drawArrow(ctx, plus.x, plus.y, plus.x + ball + push, plus.y, tokens.amber, u(on("torque") ? 4 : 2.6), u(9));
    drawArrow(ctx, minus.x, minus.y, minus.x - ball - push, minus.y, tokens.amber, u(on("torque") ? 4 : 2.6), u(9));
    for (const [at, q] of [[plus, 1], [minus, -1]] as const) {
      ctx.fillStyle = tokens.bg;
      ctx.beginPath();
      ctx.arc(at.x, at.y, ball, 0, Math.PI * 2);
      ctx.fill();
      drawChargeGlyph(ctx, tokens, at.x, at.y, ball, q, u(1.5));
    }
    if (on("dipole")) drawFocusRing(ctx, cx, cy, arm + ball + u(3), tokens.cyan, tokens.scale);

    drawFrame(pen, plot, {
      xTicks: [0, 45, 90, 135, 180],
      yTicks: [-1, -0.5, 0, 0.5, 1],
      xText: (v) => `${v}°`,
      xTitle: t("angleAxis"),
      yTitle: t("shareAxis"),
      direction: "inherit",
    });
    drawCurve(pen, plot, torqueShare, { color: tokens.amber, width: u(on("torque") ? 3.2 : 2.2) });
    drawCurve(pen, plot, energyShare, { color: tokens.mint, width: u(on("energy") ? 3.2 : 2.2) });
    dot(ctx, plot.x(deg), plot.y(torqueShare(deg)), u(5), tokens.amber);
    dot(ctx, plot.x(deg), plot.y(energyShare(deg)), u(5), tokens.mint);
    if (pointer && plot.inside(pointer.x, pointer.y) && (on("torque") || on("energy"))) {
      const at = plot.xAt(pointer.x);
      const v = (on("torque") ? torqueShare : energyShare)(at);
      drawProbe(pen, plot, at, v, on("torque") ? tokens.amber : tokens.mint, `${at.toFixed(0)}°`, fixed(v, 2));
    }
  });

  const tiny = (v: number, unit: string) => `${fixed(v / 1e-24, 1)} × 10⁻²⁴ ${unit}`;
  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("torque"), value: tiny(electricDipoleTorque(P, e, a), "N·m"), color: "var(--color-amber)", guideKey: "torque" },
            { label: t("energy"), value: tiny(dipoleEnergyInField(P, e, a), "J"), color: "var(--color-mint)", guideKey: "energy" },
            { label: "pE / kT", value: alignmentRatio(P, e, ROOM).toFixed(4), guideKey: "heat" },
          ]}
        />
      }
    >
      <SceneSlider label="θ" ariaLabel={t("angle")} guideKey="angle" value={deg} min={0} max={180} step={5} onChange={setDeg} display={`${deg}°`} />
      <SceneSlider label="E" ariaLabel={t("strength")} guideKey="field" value={field} min={1} max={10} step={1} onChange={setField} display={`${field} MV/m`} />
    </TermFigureCards>
  );
}
