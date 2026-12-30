"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { momentumOf, splitRectangle, type MotionLaw } from "@/lib/physics/thermodynamics/dictionary-m6-2";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, ticks } from "./m53-kit";

/**
 * Legendre transform, second dictionary figure: momentum against velocity.
 * The curve cuts the rectangle p·v in two. The area under it is the function
 * of velocity (L), the area beside it the function of momentum (H).
 */
export function RectangleSplitScene() {
  const t = useTranslations("scenes.rectangleSplit");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 300, initialWidth: 640, fullView: "fill",
  });
  const [b, setB] = useState(0.8);
  const [law, setLaw] = useState<MotionLaw>("einstein");
  const p = momentumOf(b, law);
  const { pv, L, H } = splitRectangle(b, law);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(36), right: width - u(14), top: u(30), bottom: height - u(40), x: [0, 1], y: [0, 2.2] };

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (!inPlot(plot, px, py)) return null;
    const v = (px - plot.left) / (plot.right - plot.left);
    const q = plot.y[1] * (1 - (py - plot.top) / (plot.bottom - plot.top));
    if (v > b || q > p) return "momentum";
    return q < momentumOf(v, law) ? "under" : "beside";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const [X, Y] = [toX(plot, b), toY(plot, p)];
    drawGraphFrame(ctx, tokens, plot, { bounds, xTicks: ticks(0, 1, 0.25, String), yTicks: ticks(0, 2, 0.5, String), yName: t("momentumAxis"), xName: t("velocityAxis") });

    // ---- The two parts of the rectangle; the upper one is hatched as well ----
    const curve = Array.from({ length: 81 }, (_, i) => {
      const v = (i / 80) * b;
      return [toX(plot, v), toY(plot, momentumOf(v, law))] as const;
    });
    const part = (corner: readonly [number, number]) => {
      ctx.beginPath();
      ctx.moveTo(...corner);
      for (const c of curve) ctx.lineTo(...c);
      ctx.closePath();
    };
    part([X, plot.bottom]);
    ctx.fillStyle = hexToRgba(tokens.cyan, on("under") ? 0.5 : 0.25);
    ctx.fill();
    part([plot.left, Y]);
    ctx.fillStyle = hexToRgba(tokens.magenta, on("beside") ? 0.45 : 0.2);
    ctx.fill();
    ctx.save();
    part([plot.left, Y]);
    ctx.clip();
    ctx.strokeStyle = hexToRgba(tokens.magenta, 0.5);
    ctx.lineWidth = 1;
    const tall = plot.bottom - Y;
    for (let x = plot.left - tall; x < X; x += u(9)) strokeLine(ctx, x, plot.bottom, x + tall, Y);
    ctx.restore();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(on("rectangle") ? 2.6 : 1.4);
    ctx.strokeRect(plot.left, Y, X - plot.left, plot.bottom - Y);

    drawCurve(ctx, plot, (v) => (v >= 0.9999 && law === "einstein" ? 99 : momentumOf(v, law)), { stroke: tokens.amber, width: u(on("momentum") ? 3.4 : 2.2) });
    hollowDot(ctx, X, Y, u(5), tokens.amber, tokens.bg1, u(2.2));
    if (X - plot.left > u(80) && plot.bottom - Y > u(70)) {
      const name = { bounds, font: tokens.fontHudLarge, align: "center", plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, "H", plot.left + (X - plot.left) * 0.25, Y + (plot.bottom - Y) * 0.25, { ...name, color: tokens.magenta });
      drawLabel(ctx, "L", plot.left + (X - plot.left) * 0.8, plot.bottom - (plot.bottom - Y) * 0.18, { ...name, color: tokens.cyan });
    }
  });

  const energy = (x: number) => `${x.toFixed(3)} mc²`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("momentum"), value: `${p.toFixed(2)} mc`, color: "var(--color-amber)", guideKey: "momentum" },
            { label: t("rectangle"), value: energy(pv), guideKey: "rectangle" },
            { label: t("under"), value: energy(L), color: "var(--color-cyan)", guideKey: "under" },
            { label: t("beside"), value: energy(H), color: "var(--color-magenta)", guideKey: "beside" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("velocity")} guideKey="velocity" value={b} min={0.1} max={0.9} step={0.05} onChange={setB} display={`${b.toFixed(2)} c`} />
        <ChoiceRow guideKey="law" label={t("law")} value={law} onChange={setLaw} options={[{ key: "newton", label: t("newton") }, { key: "einstein", label: t("einstein") }]} />
      </SceneControlGroup>
    </SceneShell>
  );
}
