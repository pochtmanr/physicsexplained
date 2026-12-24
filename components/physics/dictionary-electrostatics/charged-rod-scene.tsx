"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawLabel, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { ROD, rodChargeUpTo, rodDensity, rodMarks } from "@/lib/physics/field-and-flux-terms";
import { drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { TermFigureCards, useDrawing, useTermFigure } from "./field-terms-kit";

/** Marks on the rod; each stands for 0.5 nC. */
const MARKS = 40;
const nano = (v: number) => v * 1e9;

/** Charge per metre along a rod, and the charge on a piece of it as the area under the graph. */
export function ChargedRodScene() {
  const t = useTranslations("scenes.chargedRod");
  const figure = useTermFigure({ ratio: 0.6, maxHeight: 390, minHeight: 300 });
  const { width, height, u, tokens } = figure;
  const [uneven, setUneven] = useState(1);
  const [middle, setMiddle] = useState(0.1);
  const [piece, setPiece] = useState(0.2);

  const from = Math.max(0, middle - piece / 2);
  const to = Math.min(ROD.length, middle + piece / 2);
  const charge = rodChargeUpTo(to, uneven) - rodChargeUpTo(from, uneven);
  const marks = useMemo(() => rodMarks(MARKS, uneven), [uneven]);

  const rodH = u(26);
  const rodY = u(20);
  const plot = makePlot({ left: u(44), right: width - u(18), top: rodY + rodH + u(34), bottom: height - u(40) }, [0, ROD.length], [0, 45]);

  const { activeKey, pointer } = useSceneHover(figure.canvasRef, (x, y) => {
    if (y > rodY - u(4) && y < rodY + rodH + u(4)) return x > plot.x(from) && x < plot.x(to) ? "charge" : "marks";
    if (!plot.inside(x, y)) return null;
    const at = plot.xAt(x);
    if (Math.abs(y - plot.y(nano(rodDensity(at, uneven)))) < u(9)) return "density";
    return at > from && at < to && y > plot.y(nano(rodDensity(at, uneven))) ? "charge" : null;
  });

  useDrawing(figure, (pen) => {
    const { ctx, bounds } = pen;
    const on = (k: string) => activeKey === k;
    ctx.fillStyle = hexToRgba(tokens.axes, 0.15);
    ctx.fillRect(plot.left, rodY, plot.right - plot.left, rodH);
    ctx.fillStyle = hexToRgba(tokens.amber, on("charge") || on("piece") ? 0.45 : 0.25);
    ctx.fillRect(plot.x(from), rodY, plot.x(to) - plot.x(from), rodH);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1.5);
    ctx.strokeRect(plot.left, rodY, plot.right - plot.left, rodH);
    ctx.strokeStyle = tokens.red;
    ctx.lineWidth = u(on("marks") ? 2.2 : 1.6);
    const arm = u(3.5);
    marks.forEach((x, i) => {
      const y = rodY + rodH * (i % 2 ? 0.7 : 0.3);
      line(ctx, plot.x(x) - arm, y, plot.x(x) + arm, y);
      line(ctx, plot.x(x), y - arm, plot.x(x), y + arm);
    });

    drawFrame(pen, plot, {
      xTicks: [0, 0.2, 0.4, 0.6, 0.8, 1],
      yTicks: [0, 10, 20, 30, 40],
      xTitle: t("placeAxis"),
      yTitle: "λ (nC/m)",
      direction: "inherit",
    });
    // The charge on the piece is the area over it.
    ctx.fillStyle = hexToRgba(tokens.amber, on("charge") ? 0.5 : 0.28);
    ctx.beginPath();
    ctx.moveTo(plot.x(from), plot.bottom);
    for (let i = 0; i <= 60; i++) {
      const x = from + ((to - from) * i) / 60;
      ctx.lineTo(plot.x(x), plot.y(nano(rodDensity(x, uneven))));
    }
    ctx.lineTo(plot.x(to), plot.bottom);
    ctx.fill();
    ctx.strokeStyle = on("average") ? tokens.amber : hexToRgba(tokens.amber, 0.7);
    ctx.lineWidth = u(on("average") ? 3 : 1.5);
    ctx.setLineDash([u(5), u(3)]);
    const mean = nano(charge / (to - from));
    line(ctx, plot.x(from), plot.y(mean), plot.x(to), plot.y(mean));
    ctx.setLineDash([]);
    drawCurve(pen, plot, (x) => nano(rodDensity(x, uneven)), { color: tokens.cyan, width: u(on("density") ? 3.2 : 2.2) });
    if (on("uneven")) {
      drawLabel(ctx, "20 nC / 1 m", plot.x(0.5), plot.y(20) - u(10), {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center", plate: tokens.bg1, scale: tokens.scale,
      });
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      line(ctx, plot.left, plot.y(20), plot.right, plot.y(20));
    }
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const at = plot.xAt(pointer.x);
      const v = nano(rodDensity(at, uneven));
      drawProbe(pen, plot, at, v, tokens.cyan, `${at.toFixed(2)} m`, v.toFixed(1));
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("charge"), value: `${nano(charge).toFixed(2)} nC`, color: "var(--color-amber)", guideKey: "charge" },
            { label: t("average"), value: `${nano(charge / (to - from)).toFixed(1)} nC/m`, color: "var(--color-amber)", guideKey: "average" },
            { label: t("density"), value: `${nano(rodDensity(middle, uneven)).toFixed(1)} nC/m`, color: "var(--color-cyan)", guideKey: "density" },
          ]}
        />
      }
    >
      <SceneSlider label={t("place")} guideKey="place" value={middle} min={0.1} max={0.9} step={0.05} onChange={setMiddle} display={`${middle.toFixed(2)} m`} />
      <SceneSlider label={t("piece")} guideKey="piece" value={piece} min={0.02} max={0.2} step={0.02} onChange={setPiece} display={`${(piece * 100).toFixed(0)} cm`} />
      <SceneSlider label={t("uneven")} guideKey="uneven" value={uneven} min={0} max={1} step={0.1} onChange={setUneven} display={`${(uneven * 100).toFixed(0)} %`} />
    </TermFigureCards>
  );
}
