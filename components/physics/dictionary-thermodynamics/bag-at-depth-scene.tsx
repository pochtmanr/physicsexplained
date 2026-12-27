"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { pressureAtDepth, volumeAtDepth } from "@/lib/physics/thermodynamics/dictionary-m5-1";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";
import { traceIn } from "./m44-kit";
import { gasDots } from "./m51-kit";

const FILLS = ["0", "10", "30"] as const;
type Fill = (typeof FILLS)[number];
const DEEPEST = 40;
const DOTS = gasDots(30);
const litres = (v: number) => `${v.toFixed(2)} L`;

/**
 * Boyle's law, dictionary figure: a soft closed bag of air in the sea. Bag and
 * graph share the depth axis, so the bag hangs level with its own point.
 */
export function BagAtDepthScene() {
  const t = useTranslations("scenes.bagAtDepth");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 420, minHeight: 320, initialWidth: 640, fullView: "fill",
  });
  const [depth, setDepth] = useState(10);
  const [fill, setFill] = useState<Fill>("0");
  const filledAt = Number(fill);
  const volume = volumeAtDepth(1, filledAt, depth);
  const pressure = pressureAtDepth(depth);

  const u = (n: number) => n * tokens.scale;
  const seaWidth = Math.min(u(230), Math.max(u(64), width * 0.3));
  const plot: Plot = {
    left: u(30), right: width - seaWidth - u(18), top: u(44), bottom: height - u(40), x: [0, 4.2], y: [DEEPEST, 0],
  };
  const seaLeft = width - seaWidth - u(6);
  const bagX = seaLeft + seaWidth / 2;
  const biggest = Math.min(seaWidth * 0.42, u(38), (plot.bottom - plot.top) * 0.16);
  const radius = biggest * Math.cbrt(volume / volumeAtDepth(1, 30, 0));
  const depthAt = (y: number) => ((y - plot.top) / (plot.bottom - plot.top)) * DEEPEST;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - bagX, y - toY(plot, depth)) < radius + u(6)) return "volume";
    if (!inPlot(plot, x, y)) return null;
    if (Math.abs(x - toX(plot, volumeAtDepth(1, filledAt, depthAt(y)))) < u(10)) return "volume";
    return Math.abs(y - toY(plot, depth)) < u(6) ? "depth" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;

    drawPlotFrame(ctx, tokens, plot, {
      bounds, xTicks: [0, 1, 2, 3, 4], yTicks: [0, 10, 20, 30, 40], title: t("depthAxis"), xTitle: t("volumeAxis"),
    });
    // Water, with its surface level with zero depth.
    ctx.fillStyle = hexToRgba(tokens.blue, 0.16);
    ctx.fillRect(seaLeft, plot.top, seaWidth, plot.bottom - plot.top);
    ctx.strokeStyle = tokens.blue;
    ctx.lineWidth = u(1.5);
    strokeLine(ctx, seaLeft, plot.top, seaLeft + seaWidth, plot.top);
    drawLabel(ctx, t("sea"), bagX, plot.bottom + u(11), { ...small, align: "center", direction: "inherit" });

    ctx.strokeStyle = activeKey === "depth" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(activeKey === "depth" ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    strokeLine(ctx, plot.left, toY(plot, depth), bagX, toY(plot, depth));
    ctx.setLineDash([]);

    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "volume" ? 3.4 : 2.2);
    traceIn(ctx, plot, Array.from({ length: 81 }, (_, i) => {
      const d = (i / 80) * DEEPEST;
      return [volumeAtDepth(1, filledAt, d), d] as const;
    }));
    // Where the bag was filled and closed.
    hollowDot(ctx, toX(plot, 1), toY(plot, filledAt), u(5), tokens.amber, tokens.bg1, u(activeKey === "filled" ? 3 : 2));
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(toX(plot, volume), toY(plot, depth), u(4.5), 0, Math.PI * 2);
    ctx.fill();

    // The bag: always the same air, in more or less room.
    const y = toY(plot, depth);
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "volume" ? 3 : 2);
    ctx.beginPath();
    ctx.arc(bagX, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = tokens.textBright;
    for (const d of DOTS) {
      const r = Math.sqrt(d.x) * (radius - u(3));
      ctx.beginPath();
      ctx.arc(bagX + r * Math.cos(d.y * Math.PI * 2), y + r * Math.sin(d.y * Math.PI * 2), u(1), 0, Math.PI * 2);
      ctx.fill();
    }

    if (pointer && activeKey === "volume" && inPlot(plot, pointer.x, pointer.y)) {
      const d = depthAt(pointer.y);
      const v = volumeAtDepth(1, filledAt, d);
      drawGuides(ctx, tokens, plot, { x: v, y: d, xText: litres(v), yText: `${d.toFixed(0)} m` }, tokens.cyan, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("pressure"), value: `${pressure.toFixed(2)} atm`, guideKey: "pressure" },
            { label: t("volume"), value: litres(volume), color: "var(--color-cyan)", guideKey: "volume" },
            { label: t("product"), value: `${(pressure * volume).toFixed(2)} L·atm`, color: "var(--color-mint)", guideKey: "product" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("depth")} guideKey="depth" value={depth} min={0} max={DEEPEST} step={1} onChange={setDepth} display={`${depth} m`} />
        <OptionRow guideKey="filled" label={t("filled")} options={FILLS.map((key) => ({ key, label: `${key} m` }))} value={fill} onChange={setFill} />
      </SceneControlGroup>
    </SceneShell>
  );
}
