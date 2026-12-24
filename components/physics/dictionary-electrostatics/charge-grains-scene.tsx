"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { SceneReadout, SceneSlider, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { drawingAndGraph } from "@/components/physics/dictionary-motion/force-graph";
import { SHEET, averageSigma, electronsInside, sheetElectrons } from "@/lib/physics/field-and-flux-terms";
import { LinkedRow, dot, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { TermFigureCards, useDrawing, useTermFigure } from "./field-terms-kit";

const MIN = 0.4; // µm
const TOP = 3; // µC/m²
/** Square sides the slider can take, µm: even steps on a scale of powers. */
const SIDES = [0.4, 0.5, 0.7, 1, 1.5, 2, 3, 5, 7, 10, 15, 20, 30, 40] as const;
const micro = (v: number) => v * 1e6;

/** Charge density as an average: jumpy over a few electrons, steady over many. */
export function ChargeGrainsScene() {
  const t = useTranslations("scenes.chargeGrains");
  const figure = useTermFigure({ ratio: 0.58, maxHeight: 380, minHeight: 420 });
  const { width, height, u, tokens } = figure;
  const [step, setStep] = useState(3);
  const [seed, setSeed] = useState(1);
  const electrons = useMemo(() => sheetElectrons(seed), [seed]);
  const side = SIDES[step];
  const count = electronsInside(electrons, side);
  const sigma = averageSigma(count, side);
  const average = (s: number) => micro(averageSigma(electronsInside(electrons, s), s));

  const { drawing, graph } = drawingAndGraph(width, height, tokens.scale);
  const box = Math.min(drawing.w, drawing.h);
  const cx = drawing.x + drawing.w / 2;
  const cy = drawing.y + drawing.h / 2;
  // The view is wider than the square, up to the edge of the simulated sheet.
  const view = Math.min(SHEET.side, side * 1.6);
  const pxPer = box / view;
  const plot = makePlot({ left: graph.x, right: graph.x + graph.w, top: graph.y, bottom: graph.y + graph.h }, [MIN, SHEET.side], [0, TOP], true);

  const { activeKey, pointer } = useSceneHover(figure.canvasRef, (x, y) => {
    if (plot.inside(x, y)) return Math.abs(y - plot.y(average(plot.xAt(x)))) < u(12) ? "sigma" : Math.abs(y - plot.y(1)) < u(8) ? "expected" : null;
    const d = Math.max(Math.abs(x - cx), Math.abs(y - cy));
    return d < (side / 2) * pxPer ? "count" : d < box / 2 ? "electrons" : null;
  });

  useDrawing(figure, (pen) => {
    const { ctx } = pen;
    const on = (k: string) => activeKey === k;
    const inView = electronsInside(electrons, view);
    const r = Math.max(u(0.8), Math.min(u(5), 0.05 * pxPer));
    ctx.fillStyle = hexToRgba(tokens.amber, on("count") || on("side") ? 0.28 : 0.14);
    const half = (side / 2) * pxPer;
    ctx.fillRect(cx - half, cy - half, 2 * half, 2 * half);
    for (let i = 0; i < inView; i++) {
      const e = electrons[i];
      ctx.fillStyle = hexToRgba(tokens.blue, i < count || on("electrons") ? 1 : 0.4);
      ctx.beginPath();
      ctx.arc(cx + e.x * pxPer, cy - e.y * pxPer, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("side") ? 3 : 2);
    ctx.strokeRect(cx - half, cy - half, 2 * half, 2 * half);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.strokeRect(cx - box / 2, cy - box / 2, box, box);

    drawFrame(pen, plot, {
      xTicks: [0.5, 1, 2, 5, 10, 20, 40],
      yTicks: [0, 1, 2, 3],
      xTitle: t("sideAxis"),
      yTitle: "|σ| (µC/m²)",
      direction: "inherit",
    });
    ctx.strokeStyle = on("expected") ? tokens.textBright : tokens.axes;
    ctx.lineWidth = u(on("expected") ? 2.5 : 1.2);
    ctx.setLineDash([u(5), u(4)]);
    line(ctx, plot.left, plot.y(1), plot.right, plot.y(1));
    ctx.setLineDash([]);
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("sigma") ? 2.8 : 1.8);
    ctx.beginPath();
    for (let px = plot.left; px <= plot.right; px += 1) {
      const y = plot.y(average(plot.xAt(px)));
      if (px === plot.left) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();
    ctx.restore();
    dot(ctx, plot.x(side), plot.y(Math.min(TOP, micro(sigma))), u(5), tokens.amber);
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const at = plot.xAt(pointer.x);
      const v = average(at);
      drawProbe(pen, plot, at, v, tokens.cyan, `${at < 10 ? at.toFixed(1) : at.toFixed(0)} µm`, v.toFixed(2));
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("count"), value: String(count), color: "var(--color-blue)", guideKey: "count" },
            { label: t("sigma"), value: `−${micro(sigma).toFixed(2)} µC/m²`, color: "var(--color-cyan)", guideKey: "sigma" },
            { label: t("expected"), value: "−1.00 µC/m²", guideKey: "expected" },
          ]}
        />
      }
    >
      <SceneSlider
        label={t("side")}
        guideKey="side"
        value={step}
        min={0}
        max={SIDES.length - 1}
        step={1}
        onChange={setStep}
        display={`${side} µm`}
      />
      <LinkedRow guideKey="spot">
        <Button onClick={() => setSeed((s) => s + 1)}>{t("spot")}</Button>
      </LinkedRow>
    </TermFigureCards>
  );
}
