"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawArrow, drawLabel, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { Choices, TermFigureCards, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { drawingAndGraph } from "@/components/physics/dictionary-motion/force-graph";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { fringesPassed, ringBrightness, twoBeamBrightness } from "@/lib/physics/two-beam-instruments";

/** Laser lines, nm. */
const LASERS = [532, 633] as const;
const TRAVEL = 1000;
/** Wavelengths by which one arm is longer at the start; it sets how many rings are seen. */
const START_WAVES = 200;
/** Angle at the rim of the view, radians. */
const VIEW = 0.14;

/** A Michelson interferometer: move one mirror by nanometres and the rings on the screen brighten and darken. Static. */
export function MovingMirrorScene() {
  const t = useTranslations("scenes.movingMirror");
  const figure = useTermFigure({ ratio: 0.62, maxHeight: 400, minHeight: 440 });
  const { width, height, u, tokens } = figure;
  const [move, setMove] = useState(0);
  const [wave, setWave] = useState<(typeof LASERS)[number]>(633);

  const { drawing, graph } = drawingAndGraph(width, height, tokens.scale);
  const plot = makePlot({ left: graph.x, right: graph.x + graph.w, top: graph.y, bottom: graph.y + graph.h }, [0, TRAVEL], [0, 1.08]);
  const light = (d: number) => twoBeamBrightness(2 * d, wave);
  const s = Math.min(drawing.w, drawing.h);
  const cx = drawing.x + drawing.w / 2 - s * 0.05;
  const cy = drawing.y + drawing.h / 2 - s * 0.04;
  const arm = s * 0.33;
  const plate = s * 0.09;
  const screen = { x: cx, y: cy + s * 0.36, r: s * 0.15 };
  const mirror = cx + arm + (move / TRAVEL) * s * 0.07;

  const { activeKey, pointer } = useSceneHover(figure.canvasRef, (x, y) => {
    if (plot.inside(x, y)) return "brightness";
    if (Math.hypot(x - screen.x, y - screen.y) < screen.r) return "rings";
    if (Math.abs(x - mirror) < u(14) && Math.abs(y - cy) < plate * 1.6) return "move";
    return Math.hypot(x - cx, y - cy) < plate * 1.4 ? "splitter" : null;
  });

  useDrawing(figure, (pen) => {
    const { ctx, bounds } = pen;
    const on = (k: string) => activeKey === k;
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;
    const beam = tokens.amber;
    ctx.strokeStyle = beam;
    ctx.lineWidth = u(2);
    line(ctx, cx - arm, cy, mirror, cy);
    line(ctx, cx, cy - arm, cx, screen.y);
    // Source
    ctx.fillStyle = tokens.textDim;
    ctx.fillRect(cx - arm - s * 0.1, cy - s * 0.035, s * 0.1, s * 0.07);
    // Fixed mirror, moving mirror, beam splitter
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(4);
    line(ctx, cx - plate, cy - arm, cx + plate, cy - arm);
    ctx.lineWidth = u(on("move") ? 6 : 4);
    line(ctx, mirror, cy - plate, mirror, cy + plate);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("splitter") ? 4 : 2);
    line(ctx, cx - plate * 0.8, cy + plate * 0.8, cx + plate * 0.8, cy - plate * 0.8);
    drawArrow(ctx, mirror - u(2), cy + plate + u(9), mirror + u(20), cy + plate + u(9), tokens.cyan, u(1.6), u(6));
    drawLabel(ctx, t("source"), cx - arm - s * 0.05, cy + s * 0.07, { ...small, align: "center" });
    drawLabel(ctx, t("fixed"), cx + plate + u(6), cy - arm, { ...small });
    drawLabel(ctx, t("moving"), mirror, cy - plate - u(10), { ...small, align: "center" });
    drawLabel(ctx, t("screen"), screen.x + screen.r + u(8), screen.y + screen.r * 0.6, { ...small });

    // Rings, from the brightness at each angle
    const steps = Math.ceil(screen.r);
    ctx.fillStyle = tokens.bg1;
    ctx.beginPath();
    ctx.arc(screen.x, screen.y, screen.r, 0, Math.PI * 2);
    ctx.fill();
    const gap = (START_WAVES * wave) / 2 + move;
    for (let i = 0; i < steps; i++) {
      const r = ((i + 0.5) / steps) * screen.r;
      ctx.strokeStyle = hexToRgba(beam, ringBrightness(gap, (r / screen.r) * VIEW, wave));
      ctx.lineWidth = screen.r / steps + 0.5;
      ctx.beginPath();
      ctx.arc(screen.x, screen.y, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = on("rings") ? tokens.textBright : tokens.axes;
    ctx.lineWidth = u(on("rings") ? 2.5 : 1);
    ctx.beginPath();
    ctx.arc(screen.x, screen.y, screen.r, 0, Math.PI * 2);
    ctx.stroke();

    drawFrame(pen, plot, {
      xTicks: [0, 250, 500, 750, 1000],
      yTicks: [0, 0.5, 1],
      xTitle: t("moveAxis"),
      yTitle: t("brightnessAxis"),
      direction: "inherit",
    });
    drawCurve(pen, plot, light, { color: beam, width: u(on("brightness") ? 3.2 : 2.2) });
    dot(ctx, plot.x(move), plot.y(light(move)), u(5.5), beam);
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const at = plot.xAt(pointer.x);
      drawProbe(pen, plot, at, light(at), beam, `${at.toFixed(0)} nm`, light(at).toFixed(2));
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("path"), value: `${2 * move} nm`, guideKey: "path" },
            { label: t("fringes"), value: fringesPassed(move, wave).toFixed(2), guideKey: "fringes" },
            { label: t("brightness"), value: `${(100 * light(move)).toFixed(0)} %`, color: "var(--color-amber)", guideKey: "brightness" },
          ]}
        />
      }
    >
      <SceneSlider label={t("move")} guideKey="move" value={move} min={0} max={TRAVEL} step={5} onChange={setMove} display={`${move} nm`} />
      <Choices guideKey="laser" label={t("laser")} value={wave} onChange={setWave} options={LASERS.map((w) => ({ value: w, label: `${w} nm` }))} />
    </TermFigureCards>
  );
}
