"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawArrow, drawFocusRing, drawLabel, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { drawingAndGraph } from "@/components/physics/dictionary-motion/force-graph";
import { DEBYE, WATER_ANGLE, WATER_BOND_D, bentMoment } from "@/lib/physics/field-and-flux-terms";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { Choices, TermFigureCards, toRad, useDrawing, useTermFigure } from "./field-terms-kit";

const MIN = 90;
const MAX = 180;
const total = (deg: number) => bentMoment(WATER_BOND_D, deg);

/** Two bonds, each a dipole, add up to the dipole moment of a molecule; if it is straight they cancel. */
export function BondDipoleScene() {
  const t = useTranslations("scenes.bondDipole");
  const figure = useTermFigure({ ratio: 0.58, maxHeight: 380, minHeight: 400 });
  const { width, height, u, tokens } = figure;
  const [deg, setDeg] = useState(WATER_ANGLE);
  const p = total(deg);

  const { drawing, graph } = drawingAndGraph(width, height, tokens.scale);
  const plot = makePlot({ left: graph.x, right: graph.x + graph.w, top: graph.y, bottom: graph.y + graph.h }, [MIN, MAX], [0, 2.5]);
  const size = Math.min(drawing.w / 2, drawing.h / 1.75) * 0.82;
  const oxygen = { x: drawing.x + drawing.w / 2, y: drawing.y + drawing.h * 0.68 };
  const half = toRad(deg / 2);
  /** Unit vectors from the oxygen to each hydrogen, y down. */
  const bonds = [-1, 1].map((s) => ({ x: s * Math.sin(half), y: -Math.cos(half) }));
  const hydrogens = bonds.map((b) => ({ x: oxygen.x + b.x * size, y: oxygen.y + b.y * size }));
  const perDebye = size * 0.42; // px per debye, the same for all three arrows
  const rO = size * 0.24;
  const rH = size * 0.15;
  const from = rO + u(4);

  const { activeKey, pointer } = useSceneHover(figure.canvasRef, (x, y) => {
    if (plot.inside(x, y)) return Math.abs(y - plot.y(total(plot.xAt(x)))) < u(10) ? "total" : null;
    if (Math.hypot(x - oxygen.x, y - oxygen.y) < rO) return "oxygen";
    if (hydrogens.some((h) => Math.hypot(x - h.x, y - h.y) < rH + u(3))) return "hydrogen";
    if (Math.abs(x - oxygen.x) < u(12) && y < oxygen.y && y > oxygen.y - from - p * perDebye) return "total";
    if (hydrogens.some((h) => Math.abs((x - oxygen.x) * (h.y - oxygen.y) - (y - oxygen.y) * (h.x - oxygen.x)) / size < u(10)) && y < oxygen.y) return "bond";
    return null;
  });

  useDrawing(figure, (pen) => {
    const { ctx, bounds } = pen;
    const on = (k: string) => activeKey === k;
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(5);
    for (const h of hydrogens) line(ctx, oxygen.x, oxygen.y, h.x, h.y);
    if (on("angle")) {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(oxygen.x, oxygen.y, size * 0.42, -Math.PI / 2 - half, -Math.PI / 2 + half);
      ctx.stroke();
    }
    const ball = (at: { x: number; y: number }, r: number, color: string, text: string) => {
      ctx.fillStyle = tokens.bg;
      ctx.beginPath();
      ctx.arc(at.x, at.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = hexToRgba(color, 0.25);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = u(1.5);
      ctx.stroke();
      drawLabel(ctx, text, at.x, at.y, { bounds, color: tokens.textBright, font: tokens.fontHudLarge, align: "center" });
    };
    ball(oxygen, rO, tokens.blue, "O δ−");
    for (const h of hydrogens) ball(h, rH, tokens.red, "H δ+");
    if (on("oxygen")) drawFocusRing(ctx, oxygen.x, oxygen.y, rO + u(4), tokens.cyan, tokens.scale);
    if (on("hydrogen")) for (const h of hydrogens) drawFocusRing(ctx, h.x, h.y, rH + u(4), tokens.cyan, tokens.scale);

    // Moments point from the negative side to the positive one.
    for (const b of bonds) {
      // Drawn beside the bond so that the bond stays visible.
      const side = { x: Math.sign(b.x) * Math.cos(half) * u(9), y: Math.sin(half) * u(9) };
      const x = oxygen.x + b.x * from + side.x;
      const y = oxygen.y + b.y * from + side.y;
      drawArrow(ctx, x, y, x + b.x * WATER_BOND_D * perDebye, y + b.y * WATER_BOND_D * perDebye, tokens.amber, u(on("bond") ? 3.5 : 2.2), u(8));
    }
    if (p * perDebye > u(3)) {
      drawArrow(ctx, oxygen.x, oxygen.y - from, oxygen.x, oxygen.y - from - p * perDebye, tokens.cyan, u(on("total") ? 5 : 3.5), Math.min(u(11), p * perDebye));
    }

    drawFrame(pen, plot, {
      xTicks: [90, 120, 150, 180],
      yTicks: [0, 0.5, 1, 1.5, 2, 2.5],
      xText: (v) => `${v}°`,
      xTitle: t("angleAxis"),
      yTitle: "p (D)",
      direction: "inherit",
    });
    drawCurve(pen, plot, total, { color: tokens.cyan, width: u(on("total") ? 3.2 : 2.2) });
    dot(ctx, plot.x(deg), plot.y(p), u(5), tokens.cyan);
    if (on("angle")) drawFocusRing(ctx, plot.x(deg), plot.y(p), u(11), tokens.cyan, tokens.scale);
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const at = plot.xAt(pointer.x);
      drawProbe(pen, plot, at, total(at), tokens.cyan, `${at.toFixed(0)}°`, total(at).toFixed(2));
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("bond"), value: `${WATER_BOND_D.toFixed(2)} D`, color: "var(--color-amber)", guideKey: "bond" },
            { label: t("total"), value: `${p.toFixed(2)} D`, color: "var(--color-cyan)", guideKey: "total" },
            { label: t("si"), value: `${((p * DEBYE) / 1e-30).toFixed(2)} × 10⁻³⁰ C·m`, guideKey: "si" },
          ]}
        />
      }
    >
      <SceneSlider
        label={t("angle")}
        guideKey="angle"
        value={deg}
        min={MIN}
        max={MAX}
        step={0.5}
        onChange={setDeg}
        display={`${deg.toFixed(1)}°`}
      />
      <Choices
        guideKey="preset"
        value={deg === WATER_ANGLE ? "water" : deg === 180 ? "straight" : null}
        onChange={(v) => setDeg(v === "water" ? WATER_ANGLE : 180)}
        options={[
          { value: "water", label: t("presets.water") },
          { value: "straight", label: t("presets.straight") },
        ]}
      />
    </TermFigureCards>
  );
}
