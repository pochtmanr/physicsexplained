"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  SceneFrame, dot, drawPlot, inside, makePlot, probe, trace,
} from "@/components/physics/dictionary-motion/friction-drag-kit";
import { crossingDistance, fieldAheadOfTip, type Rod } from "@/lib/physics/lightning-rod";
import { AIR_BREAKDOWN_FIELD } from "@/lib/physics/sharp-conductor";

const HEIGHT = 10;
const SHARP: Rod = { height: HEIGHT, tip: 0.0005 };
/** Distance ahead of the tip, mm. */
const X_RANGE: readonly [number, number] = [0.1, 1000];
/** Field, MV/m. */
const Y_RANGE: readonly [number, number] = [0.01, 100];

/** Field ahead of a sharp and of a blunt rod of the same height, both scales in powers of ten. Static. */
export function RodTipFieldScene() {
  const t = useTranslations("scenes.rodTipField");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64, maxHeight: 430, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [storm, setStorm] = useState(10);
  const [tipMm, setTipMm] = useState(10);

  const blunt: Rod = { height: HEIGHT, tip: tipMm / 1000 };
  const field = (rod: Rod, mm: number) => (storm / 1000) * fieldAheadOfTip(rod, mm / 1000);
  const cross = crossingDistance(SHARP, blunt) * 1000;
  const breakdown = AIR_BREAKDOWN_FIELD / 1e6;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const plot = makePlot(
    { left: u(48), right: width - u(16), top: u(30), bottom: height - u(42) }, X_RANGE, Y_RANGE, { x: true, y: true },
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inside(plot, x, y)) return null;
    const mm = plot.xAt(x);
    if (Math.hypot(x - plot.x(cross), y - plot.y(field(SHARP, cross))) < u(12)) return "cross";
    const near = ([["sharp", SHARP], ["blunt", blunt]] as const)
      .map(([key, rod]) => [key, Math.abs(plot.y(field(rod, mm)) - y)] as const).sort((a, b) => a[1] - b[1])[0];
    if (near[1] < u(14)) return near[0];
    return Math.abs(plot.y(breakdown) - y) < u(9) ? "breakdown" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, direction: "inherit", scale } as const;

    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "breakdown" ? 0.18 : 0.08);
    ctx.fillRect(plot.left, plot.top, plot.right - plot.left, plot.y(breakdown) - plot.top);
    drawPlot(ctx, tokens, plot, {
      xTicks: [[0.1, "0.1"], [1, "1"], [10, "10"], [100, "100"], [1000, "1000"]],
      yTicks: [[0.01, "0.01"], [0.1, "0.1"], [1, "1"], [10, "10"], [100, "100"]],
      xTitle: t("distanceAxis"), yTitle: t("fieldAxis"), bounds,
    });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "breakdown" ? 2.6 : 1.4);
    ctx.setLineDash([u(6), u(4)]);
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.y(breakdown));
    ctx.lineTo(plot.right, plot.y(breakdown));
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, t("breaksDown"), plot.right - u(8), plot.y(breakdown) - u(11), { ...small, color: tokens.amber, align: "right" });

    for (const [key, rod, color] of [["sharp", SHARP, tokens.magenta], ["blunt", blunt, tokens.cyan]] as const) {
      const on = activeKey === key || (key === "blunt" && activeKey === "tip");
      trace(ctx, plot, (mm) => field(rod, mm), X_RANGE, { color, width: u(on ? 3.6 : 2.4) });
      const at = plot.x(0.1) + u(10);
      drawLabel(ctx, t(key), at, Math.max(plot.top + u(8), plot.y(field(rod, plot.xAt(at)))) + (key === "sharp" ? u(18) : u(14)), { ...small, color });
    }
    const crossY = plot.y(field(SHARP, cross));
    dot(ctx, plot.x(cross), crossY, u(5), tokens.textBright);
    if (activeKey === "cross") drawFocusRing(ctx, plot.x(cross), crossY, u(10), tokens.cyan, scale);

    if (pointer && inside(plot, pointer.x, pointer.y)) {
      const rod = activeKey === "sharp" ? SHARP : blunt;
      probe(ctx, tokens, plot, pointer.x, (mm) => field(rod, mm), {
        x: (v) => `${v < 10 ? v.toFixed(1) : Math.round(v)} mm`, y: (v) => v.toPrecision(2),
      }, activeKey === "sharp" ? tokens.magenta : tokens.cyan, bounds);
    }
  });

  const show = (mv: number) => `${mv.toPrecision(3)} MV/m`;
  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("sharpTip"), value: show(field(SHARP, 0)), color: "var(--color-magenta)", guideKey: "sharp" },
            { label: t("bluntTip"), value: show(field(blunt, 0)), color: "var(--color-cyan)", guideKey: "blunt" },
            { label: t("cross"), value: `${cross.toFixed(1)} mm`, guideKey: "cross" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("storm")} guideKey="storm" value={storm} min={1} max={20} step={0.5} onChange={setStorm} display={`${storm.toFixed(1)} kV/m`} />
        <SceneSlider label={t("tip")} guideKey="tip" value={tipMm} min={2} max={30} step={1} onChange={setTipMm} display={`${tipMm} mm`} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
