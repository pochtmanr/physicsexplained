"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawArrow, drawLabel, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { Choices, TermFigureCards, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { contractedLength } from "@/lib/physics/relativity/length-contraction";
import { gamma } from "@/lib/physics/relativity/types";

const REST = 100; // m, both the train and the platform
const share = (beta: number) => contractedLength(1, Math.min(beta, 0.99999));

/** A train and a platform of equal rest length, drawn at one moment of either frame, and the graph of L/L₀. Static. */
export function TrainAndPlatformLengthScene() {
  const t = useTranslations("scenes.trainAndPlatformLength");
  const figure = useTermFigure({ ratio: 0.64, maxHeight: 420, minHeight: 400 });
  const { width, height, u, tokens } = figure;
  const [beta, setBeta] = useState(0.6);
  const [frame, setFrame] = useState<"platform" | "train">("platform");

  const split = height * 0.42;
  const x0 = width * 0.12;
  const full = width * 0.7;
  const moving = contractedLength(REST, beta);
  const metres = (m: number) => (m / REST) * full;
  const train = metres(frame === "platform" ? moving : REST);
  const platform = metres(frame === "train" ? moving : REST);
  const trainH = u(30);
  const rail = split * 0.56;
  const platformH = u(16);
  const plot = makePlot({ left: u(46), right: width - u(16), top: split + u(28), bottom: height - u(44) }, [0, 1], [0, 1.08]);

  const { activeKey, pointer } = useSceneHover(figure.canvasRef, (x, y) => {
    if (plot.inside(x, y)) return "graph";
    if (y > split) return null;
    const isMoving = y < rail ? frame === "platform" : frame === "train";
    return isMoving ? "moving" : "rest";
  });

  useDrawing(figure, (pen) => {
    const { ctx, bounds } = pen;
    const on = (k: string) => activeKey === k;
    const prose = { bounds, font: tokens.fontLabel, direction: "inherit" } as const;
    const bar = (w: number, y: number, h: number, color: string, isMoving: boolean, name: string, labelY: number) => {
      const strong = on(isMoving ? "moving" : "rest");
      ctx.fillStyle = hexToRgba(color, strong ? 0.4 : 0.2);
      ctx.fillRect(x0, y, w, h);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong ? 3 : 1.8);
      ctx.strokeRect(x0, y, w, h);
      if (isMoving) {
        ctx.setLineDash([u(4), u(4)]);
        ctx.lineWidth = 1;
        ctx.strokeRect(x0, y, full, h);
        ctx.setLineDash([]);
      }
      drawLabel(ctx, `${name}: ${((w / full) * REST).toFixed(1)} m`, x0, labelY, { ...prose, color });
    };
    bar(train, rail - trainH - u(4), trainH, tokens.magenta, frame === "platform", t("train"), rail - trainH - u(18));
    bar(platform, rail + u(4), platformH, tokens.cyan, frame === "train", t("platform"), rail + platformH + u(18));
    // The body that moves in this frame, and which way
    if (beta > 0) {
      const len = u(12) + beta * u(34);
      if (frame === "platform") {
        const y = rail - trainH / 2 - u(4);
        drawArrow(ctx, x0 + full + u(8), y, Math.min(width - u(4), x0 + full + u(8) + len), y, tokens.magenta, u(2.4), u(8));
      } else {
        const y = rail + u(4) + platformH / 2;
        drawArrow(ctx, x0 - u(6), y, Math.max(u(4), x0 - u(6) - len), y, tokens.cyan, u(2.4), u(8));
      }
    }
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    line(ctx, 0, split, width, split);

    drawFrame(pen, plot, {
      xTicks: [0, 0.2, 0.4, 0.6, 0.8, 1],
      yTicks: [0, 0.25, 0.5, 0.75, 1],
      xText: (v) => String(v),
      xTitle: "v / c",
      yTitle: "L / L₀",
    });
    drawCurve(pen, plot, share, { color: tokens.amber, width: u(on("graph") ? 3.2 : 2.2), samples: 400 });
    dot(ctx, plot.x(beta), plot.y(share(beta)), u(5.5), tokens.amber);
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const b = Math.min(plot.xAt(pointer.x), 0.9999);
      drawProbe(pen, plot, b, share(b), tokens.amber, b.toFixed(2), share(b).toFixed(3));
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("rest"), value: `${REST} m`, guideKey: "rest" },
            { label: t("moving"), value: `${moving.toFixed(2)} m`, color: "var(--color-amber)", guideKey: "moving" },
            { label: "γ", value: gamma(beta).toFixed(3), guideKey: "gamma" },
          ]}
        />
      }
    >
      <SceneSlider label={t("speed")} guideKey="speed" value={beta} min={0} max={0.99} step={0.01} onChange={setBeta} display={`${beta.toFixed(2)} c`} />
      <Choices guideKey="frame" value={frame} onChange={setFrame} options={(["platform", "train"] as const).map((f) => ({ value: f, label: t(`frames.${f}`) }))} />
    </TermFigureCards>
  );
}
