"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
import { MAGNETS, flipOrder, peakReading, peakWidth, relativeWays } from "@/lib/physics/thermodynamics/dictionary-m4-1";
import { formatWays } from "../microstates-and-macrostates/counting-kit";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame, drawPointer } from "./m41-kit";

const SMALLEST = MAGNETS.sizes[0];
const X_TICKS = [0, 25, 50, 75, 100].map((v) => ({ at: v, text: String(v) }));
const Y_TICKS = [0, 0.25, 0.5, 0.75, 1].map((v) => ({ at: v, text: v.toFixed(2) }));

/** Percent of magnets up at which the curve is drawn: even steps, and close ones across the peak. */
function curveAt(n: number): number[] {
  const half = Math.min(50, peakWidth(n) * 300);
  const near = Array.from({ length: 121 }, (_, i) => 50 - half + (half * i) / 60);
  const even = Array.from({ length: 101 }, (_, i) => i);
  return [...near, ...even].sort((a, b) => a - b);
}

/**
 * Multiplicity, dictionary figure: atomic magnets that point up or down, and
 * the number of ways to have a given share of them up, compared with the most
 * there can be. The more magnets, the narrower the peak.
 */
export function MultiplicityPeakScene() {
  const t = useTranslations("scenes.multiplicityPeak");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56, maxHeight: 420, minHeight: 340, initialWidth: 640, fullView: "fill",
  });
  const [size, setSize] = useState(2);
  const [share, setShare] = useState(60);
  const n = MAGNETS.sizes[size];
  const drawn = Math.min(n, MAGNETS.drawn);
  const now = peakReading(n, share / 100);
  const up = (now.up / n) * 100;
  const wide = useMemo(() => peakWidth(n), [n]);
  const order = useMemo(() => flipOrder(drawn), [drawn]);
  const curve = useMemo(() => curveAt(n).map((x) => ({ x, y: relativeWays(n, x / 100) })), [n]);
  const small10 = useMemo(() => curveAt(SMALLEST).map((x) => ({ x, y: relativeWays(SMALLEST, x / 100) })), []);

  // ---- Layout: the magnets, and the graph under them ----
  const u = (v: number) => v * tokens.scale;
  const strip = { left: u(8), right: width - u(8), top: u(24), height: Math.max(u(46), height * 0.16) };
  const plot: Plot = {
    left: u(40), right: width - u(14), top: strip.top + strip.height + u(30), bottom: height - u(38), x: [0, 100], y: [0, 1.06],
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < strip.top + strip.height) return "up";
    if (!inPlot(plot, x, y)) return null;
    if (Math.hypot(x - toX(plot, up), y - toY(plot, relativeWays(n, up / 100))) < u(12)) return "here";
    return Math.abs(x - toX(plot, 50)) < Math.max(u(8), (toX(plot, wide * 100) - toX(plot, 0)) / 2) ? (y < toY(plot, 0.85) ? "most" : "width") : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;

    // ---- One arrangement with this many up ----
    drawLabel(ctx, n > drawn ? t("sample", { drawn, n: n.toLocaleString("en-US") }) : t("all", { n }), strip.left, u(11), { ...small, direction: "inherit" });
    const w = strip.right - strip.left;
    const rows = Math.max(1, Math.min(5, Math.round(Math.sqrt((drawn * strip.height) / w))));
    const columns = Math.ceil(drawn / rows);
    const [sx, sy] = [Math.min(w / columns, u(40)), strip.height / rows];
    const r = Math.min(sx * 0.42, sy * 0.36, u(9));
    const start = strip.left + (w - sx * columns) / 2;
    ctx.fillStyle = tokens.cyan;
    ctx.strokeStyle = activeKey === "up" ? tokens.textBright : tokens.magenta;
    ctx.lineWidth = u(1.2);
    const upDrawn = Math.round((now.up / n) * drawn);
    for (let i = 0; i < drawn; i++) {
      drawPointer(ctx, start + ((i % columns) + 0.5) * sx, strip.top + (Math.floor(i / columns) + 0.5) * sy, r, order[i] < upDrawn);
    }

    // ---- The number of ways, against the share that points up ----
    drawGraphFrame(ctx, tokens, plot, { bounds, xTicks: X_TICKS, yTicks: Y_TICKS, yName: t("waysAxis"), xName: t("upAxis") });
    const trace = (points: readonly { x: number; y: number }[]) => {
      ctx.beginPath();
      points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(toX(plot, p.x), toY(plot, p.y));
        else ctx.lineTo(toX(plot, p.x), toY(plot, p.y));
      });
    };
    ctx.lineJoin = "round";
    if (n !== SMALLEST) {
      ctx.setLineDash([u(5), u(4)]);
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = u(1.4);
      trace(small10);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, `N = ${SMALLEST}`, plot.left + u(8), plot.top + u(10), small);
    }
    trace(curve);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "most" ? 3.4 : 2.2);
    ctx.stroke();
    trace(curve);
    ctx.lineTo(toX(plot, 100), plot.bottom);
    ctx.lineTo(toX(plot, 0), plot.bottom);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.amber, 0.14);
    ctx.fill();
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "width" ? 4 : 2);
    strokeLine(ctx, toX(plot, 50 - wide * 50), toY(plot, 0.5), toX(plot, 50 + wide * 50), toY(plot, 0.5));
    const hereY = Math.exp(now.lnWays - now.lnPeak);
    hollowDot(ctx, toX(plot, up), toY(plot, hereY), u(activeKey === "here" || activeKey === "ratio" ? 7 : 5), tokens.cyan, tokens.bg1, u(2.5));
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const x = Math.min(100, Math.max(0, ((pointer.x - plot.left) / (plot.right - plot.left)) * 100));
      const y = relativeWays(n, x / 100);
      drawGuides(ctx, tokens, plot, { x, y, xText: `${x.toFixed(0)} %`, yText: y >= 0.001 ? y.toFixed(3) : "< 0.001" }, tokens.amber, bounds);
    }
  });

  const width100 = wide * 100;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { n })}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("up"), value: `${now.up.toLocaleString("en-US")} / ${n.toLocaleString("en-US")}`, guideKey: "up" },
            { label: t("here"), value: formatWays(now.lnWays), color: "var(--color-cyan)", guideKey: "here" },
            { label: t("most"), value: formatWays(now.lnPeak), color: "var(--color-amber)", guideKey: "most" },
            { label: t("ratio"), value: formatRatio(now.lnPeak - now.lnWays), guideKey: "ratio" },
            { label: t("width"), value: `${width100.toFixed(width100 >= 10 ? 0 : width100 >= 1 ? 1 : 2)} %`, color: "var(--color-mint)", guideKey: "width" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("magnets")} guideKey="magnets" value={size} min={0} max={MAGNETS.sizes.length - 1} step={1}
          onChange={setSize} display={n.toLocaleString("en-US")}
        />
        <SceneSlider label={t("share")} guideKey="share" value={share} min={0} max={100} step={1} onChange={setShare} display={`${share} %`} />
      </SceneControlGroup>
    </SceneShell>
  );
}

/** A ratio of two counts: one decimal while it is small, else as a number of ways. */
const formatRatio = (ln: number) => (ln < Math.log(100) ? Math.exp(ln).toFixed(1) : formatWays(ln));
