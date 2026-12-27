"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
import { mixingEntropyPerMole, separationWork } from "@/lib/physics/thermodynamics/dictionary-m3-3";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { hollowDot } from "./heat-kit";
import { SceneShell, drawGuides, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";

const DOTS = 200;
const X_TICKS = [0, 25, 50, 75, 100] as const;
const entropyAt = (percent: number) => mixingEntropyPerMole([percent / 100, 1 - percent / 100]);
/** Least work per mole of A, kJ. */
const workAt = (percent: number, T: number) => separationWork(percent / 100, T) / 1000;

/**
 * Entropy of mixing, dictionary figure: the entropy one mole of a mixture has
 * gained, against its composition, and the least work that wins back one mole
 * of the first substance. The rarer it is, the dearer.
 */
export function UnmixingCostScene() {
  const t = useTranslations("scenes.unmixingCost");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72, maxHeight: 460, minHeight: 400, initialWidth: 640, fullView: "fill",
  });
  const [share, setShare] = useState(50);
  const [T, setT] = useState(300);
  // Two hundred places in a fixed random order; the first ones are substance A.
  const dots = useMemo(() => {
    const rng = createRng(33);
    const order = Array.from({ length: DOTS }, (_, i) => ({ i, key: rng() })).sort((a, b) => a.key - b.key);
    const rank = new Array<number>(DOTS);
    order.forEach((d, n) => { rank[d.i] = n; });
    return Array.from({ length: DOTS }, (_, i) => ({ rank: rank[i], dx: rng() - 0.5, dy: rng() - 0.5 }));
  }, []);

  // ---- Layout: the mixture, then two graphs on one composition axis ----
  const u = (n: number) => n * tokens.scale;
  const left = u(42);
  const right = width - u(14);
  const strip = { left: u(8), right: width - u(8), top: u(26), bottom: u(26) + Math.max(u(44), height * 0.13) };
  const first = strip.bottom + u(34);
  const plotH = (height - u(40) - first - u(32)) / 2;
  const upper: Plot = { left, right, top: first, bottom: first + plotH, x: [0, 100], y: [0, 6] };
  const lower: Plot = { left, right, top: height - u(40) - plotH, bottom: height - u(40), x: [0, 100], y: [0, 20] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < strip.bottom) return "share";
    if (inPlot(upper, x, y)) return "entropy";
    if (inPlot(lower, x, y)) return "work";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale } as const;

    // ---- The mixture ----
    drawLabel(ctx, `● ${t("a")} ${share}%`, strip.left, u(12), { ...small, color: tokens.red, direction: "inherit" });
    drawLabel(ctx, `○ ${t("b")} ${100 - share}%`, strip.right, u(12), { ...small, color: tokens.cyan, align: "right", direction: "inherit" });
    ctx.strokeStyle = activeKey === "share" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(activeKey === "share" ? 2.5 : 1.2);
    ctx.strokeRect(strip.left, strip.top, strip.right - strip.left, strip.bottom - strip.top);
    const w = strip.right - strip.left;
    const h = strip.bottom - strip.top;
    const rows = Math.max(3, Math.round(Math.sqrt((DOTS * h) / w)));
    const columns = Math.ceil(DOTS / rows);
    const [sx, sy] = [w / columns, h / rows];
    const r = Math.min(sx, sy) * 0.24;
    dots.forEach((d, i) => {
      const x = strip.left + ((i % columns) + 0.5 + d.dx * 0.4) * sx;
      const y = strip.top + (Math.floor(i / columns) + 0.5 + d.dy * 0.4) * sy;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      if (d.rank < (share / 100) * DOTS) {
        ctx.fillStyle = tokens.red;
        ctx.fill();
      } else {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1);
        ctx.stroke();
      }
    });

    // ---- The two graphs ----
    drawPlotFrame(ctx, tokens, upper, { bounds, xTicks: X_TICKS, yTicks: [0, 2, 4, 6], title: t("entropyAxis") });
    drawPlotFrame(ctx, tokens, lower, {
      bounds, xTicks: X_TICKS, yTicks: [0, 5, 10, 15, 20], title: t("workAxis"), xTitle: t("shareAxis"),
    });
    const curves = [
      { key: "entropy", plot: upper, color: tokens.amber, at: entropyAt, unit: "J/K" },
      { key: "work", plot: lower, color: tokens.mint, at: (p: number) => workAt(p, T), unit: "kJ" },
    ] as const;
    for (const c of curves) {
      ctx.strokeStyle = c.color;
      ctx.lineWidth = u(activeKey === c.key ? 3.5 : 2.4);
      ctx.lineJoin = "round";
      ctx.beginPath();
      for (let i = 0; i <= 196; i++) {
        const p = 1 + i / 2;
        if (i === 0) ctx.moveTo(toX(c.plot, p), toY(c.plot, c.at(p)));
        else ctx.lineTo(toX(c.plot, p), toY(c.plot, c.at(p)));
      }
      ctx.stroke();
      hollowDot(ctx, toX(c.plot, share), toY(c.plot, c.at(share)), u(5), c.color, tokens.bg1, u(2.5));
      if (pointer && inPlot(c.plot, pointer.x, pointer.y)) {
        const p = Math.min(99, Math.max(1, ((pointer.x - left) / (right - left)) * 100));
        drawGuides(ctx, tokens, c.plot, { x: p, y: c.at(p), xText: `${p.toFixed(0)}%`, yText: `${c.at(p).toFixed(1)} ${c.unit}` }, c.color, bounds);
      }
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("entropy"), value: `${entropyAt(share).toFixed(2)} J/K`, color: "var(--color-amber)", guideKey: "entropy" },
            { label: t("work"), value: `${workAt(share, T).toFixed(2)} kJ`, color: "var(--color-mint)", guideKey: "work" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("share")} guideKey="share" value={share} min={1} max={99} step={1} onChange={setShare} display={`${share}%`} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={200} max={400} step={10} onChange={setT} display={`${T} K`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
