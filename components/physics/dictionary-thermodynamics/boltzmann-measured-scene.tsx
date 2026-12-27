"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { K_HISTORY, kDeviation } from "@/lib/physics/thermodynamics/dictionary-m4-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, tenTo } from "./m43-kit";

const X_TICKS = [1900, 1925, 1950, 1975, 2000].map((at) => ({ at, text: String(at) }));
const Y_TICKS = [-8, -6, -4, -2, 0].map((at) => ({ at, text: tenTo(at) }));
const POINTS = K_HISTORY.map((m) => ({
  ...m,
  off: Math.log10(Math.abs(kDeviation(m.value))),
  bar: m.stated === null ? null : Math.log10(m.stated),
}));

/** A share as per cent while it is large, then in parts per million. */
const shareText = (share: number) =>
  share >= 0.001 ? `${(share * 100).toPrecision(2)}%` : `${Number((share * 1e6).toPrecision(2))} ppm`;

/**
 * Boltzmann constant, dictionary figure: how far the measured values lay from
 * the one fixed in 2019, and how far off their authors thought they might be.
 */
export function BoltzmannMeasuredScene() {
  const t = useTranslations("scenes.boltzmannMeasured");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 420, minHeight: 350, initialWidth: 640, fullView: "fill",
  });
  const [index, setIndex] = useState(0);
  const chosen = POINTS[index];

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(42), right: width - u(16), top: u(64), bottom: height - u(40), x: [1894, 2024], y: [-8.4, 0.2] };
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    for (const p of POINTS) {
      if (Math.abs(toX(plot, p.year) - x) > u(7)) continue;
      if (Math.abs(toY(plot, p.off) - y) < u(9)) return "distance";
      if (p.bar !== null && Math.abs(toY(plot, p.bar) - y) < u(7)) return "stated";
    }
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, { bounds, xTicks: X_TICKS, yTicks: Y_TICKS, title: t("shareAxis"), xTitle: t("yearAxis") });
    const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale, direction: "inherit" } as const;
    drawLabel(ctx, `○ ${t("distanceKey")}`, u(6), u(14), { ...small, color: tokens.amber });
    drawLabel(ctx, `▬ ${t("statedKey")}`, u(6), u(32), { ...small, color: tokens.cyan });

    // From 2019 on there is nothing left to measure.
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(2);
    strokeLine(ctx, toX(plot, 2019.4), plot.top, toX(plot, 2019.4), plot.bottom);

    POINTS.forEach((p, i) => {
      const on = i === index;
      const x = toX(plot, p.year);
      ctx.globalAlpha = on ? 1 : 0.6;
      if (on) {
        ctx.strokeStyle = tokens.textDim;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(3), u(3)]);
        strokeLine(ctx, x, plot.top, x, plot.bottom);
        ctx.setLineDash([]);
      }
      if (p.bar !== null) {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(on || activeKey === "stated" ? 4 : 2.5);
        strokeLine(ctx, x - u(6), toY(plot, p.bar), x + u(6), toY(plot, p.bar));
      }
      hollowDot(ctx, x, toY(plot, p.off), u(on || activeKey === "distance" ? 5.5 : 4), tokens.amber, tokens.bg1, u(2.2));
      ctx.globalAlpha = 1;
    });
  });

  const off = kDeviation(chosen.value);
  const decimals = chosen.year < 1950 ? 3 : chosen.year < 1990 ? 6 : chosen.year < 2012 ? 7 : 8;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("value"), value: `${chosen.value.toFixed(decimals)} × ${tenTo(-23)} J/K`, guideKey: "value" },
            { label: t("distance"), value: `${off < 0 ? "−" : "+"}${shareText(Math.abs(off))}`, color: "var(--color-amber)", guideKey: "distance" },
            { label: t("stated"), value: chosen.stated === null ? "–" : `± ${shareText(chosen.stated)}`, color: "var(--color-cyan)", guideKey: "stated" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("source")} guideKey="source" value={index} min={0} max={POINTS.length - 1} step={1} onChange={setIndex} display={`${chosen.year}, ${t(`sources.${chosen.id}`)}`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
