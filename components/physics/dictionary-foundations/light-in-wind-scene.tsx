"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawArrow, drawFocusRing, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { TermFigureCards, toRad, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { drawingAndGraph } from "@/components/physics/dictionary-motion/force-graph";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { roundTripSpeed, speedInWind } from "@/lib/physics/aether-terms";

/** What a still aether should do to light in a moving laboratory: the flash is blown back, and its speed depends on direction. */
export function LightInWindScene() {
  const t = useTranslations("scenes.lightInWind");
  const figure = useTermFigure({ ratio: 0.58, maxHeight: 380, minHeight: 420 });
  const { width, height, u, tokens } = figure;
  const [beta, setBeta] = useState(0.3);
  const [deg, setDeg] = useState(0);

  const { drawing, graph } = drawingAndGraph(width, height, tokens.scale);
  const plot = makePlot({ left: graph.x, right: graph.x + graph.w, top: graph.y, bottom: graph.y + graph.h }, [0, 360], [0.4, 1.6]);
  const oneWay = (d: number) => speedInWind(beta, toRad(d));
  const both = (d: number) => roundTripSpeed(beta, toRad(d));
  const cx = drawing.x + drawing.w / 2;
  const cy = drawing.y + drawing.h / 2;
  const r = Math.min(drawing.w / 3.1, drawing.h / 2.15);
  const lab = { x: cx + (beta * r) / 2, y: cy };
  const flash = { x: lab.x - beta * r, y: cy };

  const { activeKey, pointer } = useSceneHover(figure.canvasRef, (x, y) => {
    if (plot.inside(x, y)) {
      const d = plot.xAt(x);
      return Math.abs(y - plot.y(both(d))) < Math.abs(y - plot.y(oneWay(d))) ? "roundTrip" : "oneWay";
    }
    const from = Math.hypot(x - flash.x, y - flash.y);
    if (Math.abs(from - r) < u(9)) return "flash";
    return from < r ? "direction" : "wind";
  });

  useDrawing(figure, (pen) => {
    const { ctx } = pen;
    const on = (k: string) => activeKey === k;
    // The aether streams past the laboratory, against its motion.
    if (beta > 0) {
      const len = u(10) + beta * r * 0.7;
      for (let i = 0; i < 6; i++) {
        const y = drawing.y + ((i + 0.5) * drawing.h) / 6;
        for (const x of [drawing.x + drawing.w * 0.16, drawing.x + drawing.w * 0.96]) {
          drawArrow(ctx, x, y, x - len, y, hexToRgba(tokens.purple, on("wind") ? 1 : 0.55), u(1.4), u(7));
        }
      }
    }
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("flash") ? 3.2 : 2);
    ctx.beginPath();
    ctx.arc(flash.x, flash.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    line(ctx, flash.x - u(4), flash.y, flash.x + u(4), flash.y);
    line(ctx, flash.x, flash.y - u(4), flash.x, flash.y + u(4));
    const a = toRad(deg);
    const go = oneWay(deg) * r;
    const back = oneWay(deg + 180) * r;
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.6);
    ctx.setLineDash([u(4), u(4)]);
    line(ctx, lab.x, lab.y, lab.x - back * Math.cos(a), lab.y + back * Math.sin(a));
    ctx.setLineDash([]);
    drawArrow(ctx, lab.x, lab.y, lab.x + go * Math.cos(a), lab.y - go * Math.sin(a), tokens.amber, u(on("direction") || on("oneWay") ? 4 : 2.6), u(9));
    dot(ctx, lab.x, lab.y, u(6), tokens.cyan);
    if (on("direction")) drawFocusRing(ctx, lab.x, lab.y, u(12), tokens.cyan, tokens.scale);

    drawFrame(pen, plot, {
      xTicks: [0, 90, 180, 270, 360],
      yTicks: [0.4, 0.6, 0.8, 1, 1.2, 1.4, 1.6],
      xText: (v) => `${v}°`,
      yText: (v) => v.toFixed(1),
      xTitle: t("angleAxis"),
      yTitle: t("speedAxis"),
      direction: "inherit",
    });
    drawCurve(pen, plot, oneWay, { color: tokens.amber, width: u(on("oneWay") ? 3.2 : 2.2) });
    drawCurve(pen, plot, both, { color: tokens.mint, width: u(on("roundTrip") ? 3.2 : 2.2), dash: [u(7), u(4)] });
    dot(ctx, plot.x(deg), plot.y(oneWay(deg)), u(5), tokens.amber);
    dot(ctx, plot.x(deg), plot.y(both(deg)), u(5), tokens.mint);
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const d = plot.xAt(pointer.x);
      const f = on("roundTrip") ? both : oneWay;
      drawProbe(pen, plot, d, f(d), on("roundTrip") ? tokens.mint : tokens.amber, `${d.toFixed(0)}°`, f(d).toFixed(2));
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("oneWay"), value: `${oneWay(deg).toFixed(3)} c`, color: "var(--color-amber)", guideKey: "oneWay" },
            { label: t("back"), value: `${oneWay(deg + 180).toFixed(3)} c`, guideKey: "oneWay" },
            { label: t("roundTrip"), value: `${both(deg).toFixed(3)} c`, color: "var(--color-mint)", guideKey: "roundTrip" },
          ]}
        />
      }
    >
      <SceneSlider label={t("wind")} guideKey="wind" value={beta} min={0} max={0.5} step={0.05} onChange={setBeta} display={`${beta.toFixed(2)} c`} />
      <SceneSlider label={t("direction")} guideKey="direction" value={deg} min={0} max={360} step={5} onChange={setDeg} display={`${deg}°`} />
    </TermFigureCards>
  );
}
