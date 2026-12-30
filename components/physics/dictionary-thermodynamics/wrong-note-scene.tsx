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
import { BOLTZMANN_CONSTANT } from "@/lib/physics/constants";
import { bitsLearnt, noisyWork } from "@/lib/physics/thermodynamics/dictionary-m6-2";
import { hollowDot, signed, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, pointedX, ticks } from "./m53-kit";
import { fillDot } from "./m62-kit";

/** k_BT at 300 K in zeptojoules. */
const KT = BOLTZMANN_CONSTANT * 300 * 1e21;
const minus = (v: number) => String(v).replace("-", "−");

/**
 * Szilárd's engine, second dictionary figure: the note can be wrong. The mean
 * work against how far the piston is let out; the best place is 1 − e, and
 * the work there is k_BT ln 2 times the bits really learnt.
 */
export function WrongNoteScene() {
  const t = useTranslations("scenes.wrongNote");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 430, minHeight: 370, initialWidth: 640, fullView: "fill",
  });
  const [error, setError] = useState(10);
  const [out, setOut] = useState(70);
  const e = error / 100;
  const v = out / 100;
  const now = noisyWork(v, e);
  const best = Math.min(0.99, 1 - e);
  const bits = bitsLearnt(e);
  const top = KT * Math.LN2 * bits;

  // ---- Layout: the box after a right and after a wrong note, the graph below ----
  const u = (n: number) => n * tokens.scale;
  const boxH = Math.max(u(34), height * 0.1);
  const boxW = (width - u(20) - u(20)) / 2;
  const boxes = [
    { key: "right", x: u(10), y: u(28) },
    { key: "wrong", x: u(30) + boxW, y: u(28) },
  ] as const;
  const plot: Plot = { left: u(34), right: width - u(16), top: boxes[0].y + boxH + u(56), bottom: height - u(40), x: [0.5, 1], y: [-7, 3] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < boxes[0].y + boxH + u(24)) return x < width / 2 ? "right" : "wrong";
    if (!inPlot(plot, x, y)) return null;
    return Math.abs(x - toX(plot, best)) < u(8) ? "best" : "mean";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // ---- Where the molecule really is: in the growing part, or in the shrinking one ----
    for (const { key, x, y } of boxes) {
      const color = key === "right" ? tokens.cyan : tokens.magenta;
      const wall = x + v * boxW;
      const [from, to] = key === "right" ? [x, wall] : [wall, x + boxW];
      ctx.fillStyle = hexToRgba(color, on(key) ? 0.35 : 0.18);
      ctx.fillRect(from, y, to - from, boxH);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.6);
      ctx.strokeRect(x, y, boxW, boxH);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      strokeLine(ctx, x + boxW / 2, y, x + boxW / 2, y + boxH);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.textBright;
      ctx.fillRect(wall - u(2), y, u(4), boxH);
      fillDot(ctx, (from + to) / 2, y + boxH / 2, Math.max(u(1.2), Math.min(u(4.5), (to - from) * 0.3)), color);
      const word = { bounds, font: tokens.fontHudSmall, align: "center", color } as const;
      drawLabel(ctx, t(`${key}Name`), x + boxW / 2, y - u(12), { ...word, direction: "inherit" });
      const share = key === "right" ? 100 - error : error;
      drawLabel(ctx, `${share} %: ${signed(KT * now[key], 2)} zJ`, x + boxW / 2, y + boxH + u(12), word);
    }

    drawGraphFrame(ctx, tokens, plot, {
      bounds, xTicks: ticks(0.5, 1, 0.1, (x) => x.toFixed(1)), yTicks: ticks(-6, 2, 2, minus), yName: t("workAxis"), xName: t("roomAxis"),
    });
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    strokeLine(ctx, plot.left, toY(plot, 0), plot.right, toY(plot, 0));
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("best") ? 2.4 : 1.2);
    ctx.setLineDash([u(3), u(4)]);
    strokeLine(ctx, toX(plot, best), toY(plot, top), toX(plot, best), plot.bottom);
    ctx.setLineDash([]);
    const mean = (x: number) => KT * noisyWork(Math.min(x, 0.9999), e).mean;
    drawCurve(ctx, plot, mean, { stroke: tokens.amber, width: u(on("mean") ? 3.4 : 2.2) });
    hollowDot(ctx, toX(plot, best), toY(plot, top), u(4), tokens.mint, tokens.mint, u(1));
    hollowDot(ctx, toX(plot, v), toY(plot, KT * now.mean), u(5.5), tokens.amber, tokens.bg1, u(2.2));

    const at = pointedX(plot, pointer);
    if (at !== null && on("mean") && mean(at) > plot.y[0]) {
      drawGuides(ctx, tokens, plot, { x: at, y: mean(at), xText: at.toFixed(2), yText: `${signed(mean(at), 2)} zJ` }, tokens.amber, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("mean"), value: `${signed(Math.abs(KT * now.mean) < 0.005 ? 0 : KT * now.mean, 2)} zJ`, color: "var(--color-amber)", guideKey: "mean" },
            { label: t("best"), value: `${Math.abs(top).toFixed(2)} zJ`, color: "var(--color-mint)", guideKey: "best" },
            { label: t("bits"), value: `${Math.abs(bits).toFixed(2)} bit`, guideKey: "bits" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("error")} guideKey="error" value={error} min={0} max={50} step={1} onChange={setError} display={`${error} %`} />
        <SceneSlider label={t("room")} guideKey="room" value={out} min={50} max={99} step={1} onChange={setOut} display={v.toFixed(2)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
