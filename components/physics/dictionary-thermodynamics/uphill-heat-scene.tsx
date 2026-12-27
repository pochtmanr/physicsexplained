"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ZERO_CELSIUS } from "@/lib/physics/thermodynamics/entropy-ledger";
import { liftLedger } from "@/lib/physics/thermodynamics/dictionary-m3-3";
import { hollowDot, signed, strokeLine } from "./heat-kit";
import { SceneShell, drawCross, drawGuides, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";

const HEAT = 1000;
const WORK_MAX = 600;

/**
 * Clausius statement, dictionary figure: 1000 J is lifted from a cold body to
 * a warmer one. The graph is the total entropy change against the work put in.
 * Without work it is below zero, and that machine is refused.
 */
export function UphillHeatScene() {
  const t = useTranslations("scenes.uphillHeat");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66, maxHeight: 430, minHeight: 370, initialWidth: 640, fullView: "fill",
  });
  const [work, setWork] = useState(0);
  const [cold, setCold] = useState(-18);
  const [hot, setHot] = useState(25);
  const tCold = cold + ZERO_CELSIUS;
  const tHot = hot + ZERO_CELSIUS;
  const now = liftLedger(HEAT, tCold, tHot, work);
  const total = (w: number) => liftLedger(HEAT, tCold, tHot, w).dsTotal;

  // ---- Layout: cold body, machine, warm body in a row; the graph below ----
  const u = (n: number) => n * tokens.scale;
  const boxW = Math.max(u(58), width * 0.2);
  const row = { top: u(12), bottom: Math.max(u(96), height * 0.3) };
  const midY = (row.top + row.bottom) / 2 - u(4);
  const cx = width / 2;
  const r = u(17);
  const coldBox = { left: u(8), right: u(8) + boxW };
  const hotBox = { left: width - u(8) - boxW, right: width - u(8) };
  const workTop = midY + r + u(5);
  const workBottom = row.bottom + u(14);
  const plot: Plot = {
    left: u(42), right: width - u(14), top: workBottom + u(44), bottom: height - u(40),
    x: [0, WORK_MAX], y: [-1.5, 2.5],
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < workBottom) {
      if (x < coldBox.right) return "cold";
      if (x > hotBox.left) return "hot";
      if (y > midY + r) return "work";
      return x > cx ? "delivered" : null;
    }
    if (!inPlot(plot, x, y)) return null;
    if (Math.abs(x - toX(plot, now.leastWork)) < u(7)) return "least";
    return "total";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textBright, align: "center" } as const;
    const verdict = now.allowed ? tokens.mint : tokens.red;

    // ---- The two bodies ----
    for (const [box, key, color, celsius] of [
      [coldBox, "cold", tokens.blue, cold],
      [hotBox, "hot", tokens.red, hot],
    ] as const) {
      ctx.fillStyle = hexToRgba(color, on(key) ? 0.4 : 0.22);
      ctx.fillRect(box.left, row.top, box.right - box.left, row.bottom - row.top);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on(key) ? 2 : 1);
      ctx.strokeRect(box.left, row.top, box.right - box.left, row.bottom - row.top);
      const x = (box.left + box.right) / 2;
      drawLabel(ctx, t(`${key}Name`), x, midY - u(9), { ...small, direction: "inherit" });
      drawLabel(ctx, `${signed(celsius, 0)} °C`, x, midY + u(9), small);
    }

    // ---- The machine and its three streams ----
    const gap = u(4);
    const arrow = (x0: number, y0: number, x1: number, y1: number, J: number, ink: string, strong: boolean) => {
      const w = u(1.5 + 3 * Math.sqrt(J / HEAT)) + (strong ? u(1.5) : 0);
      drawArrow(ctx, x0, y0, x1, y1, ink, w, w + u(6));
    };
    arrow(coldBox.right + gap, midY, cx - r - gap, midY, HEAT, tokens.blue, false);
    arrow(cx + r + gap, midY, hotBox.left - gap, midY, now.delivered, tokens.red, on("delivered"));
    if (work > 0) arrow(cx, workBottom, cx, workTop, work, tokens.amber, on("work"));
    ctx.fillStyle = hexToRgba(verdict, 0.15);
    ctx.strokeStyle = verdict;
    ctx.lineWidth = u(2.5);
    ctx.beginPath();
    ctx.arc(cx, midY, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (!now.allowed) drawCross(ctx, cx, midY, r * 0.5, tokens.red, u(3));
    drawLabel(ctx, `${HEAT} J`, (coldBox.right + cx - r) / 2, midY - u(14), { ...small, color: tokens.blue });
    drawLabel(ctx, `${now.delivered} J`, (cx + r + hotBox.left) / 2, midY - u(14), { ...small, color: tokens.red });
    drawLabel(ctx, `${t("work")} ${work} J`, cx + u(10), workBottom - u(4), {
      ...small, align: "left", color: work > 0 ? tokens.amber : tokens.textLabel, direction: "inherit",
    });

    // ---- Total entropy against work ----
    const least = toX(plot, now.leastWork);
    ctx.fillStyle = hexToRgba(tokens.red, 0.1);
    ctx.fillRect(plot.left, plot.top, least - plot.left, plot.bottom - plot.top);
    drawPlotFrame(ctx, tokens, plot, {
      bounds, xTicks: [0, 150, 300, 450, 600], yTicks: [-1, 0, 1, 2], title: t("axis"), xTitle: t("workAxis"),
    });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("least") ? 2.5 : 1.2);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, least, plot.top, least, plot.bottom);
    ctx.setLineDash([]);
    ctx.lineWidth = u(on("total") ? 3.5 : 2.5);
    for (const [from, to, color] of [
      [0, now.leastWork, tokens.red],
      [now.leastWork, WORK_MAX, tokens.mint],
    ] as const) {
      ctx.strokeStyle = color;
      strokeLine(ctx, toX(plot, from), toY(plot, total(from)), toX(plot, to), toY(plot, total(to)));
    }
    hollowDot(ctx, toX(plot, work), toY(plot, now.dsTotal), u(5), verdict, tokens.bg1, u(2.5));
    if (on("total") && !pointer) {
      drawFocusRing(ctx, toX(plot, work), toY(plot, now.dsTotal), u(11), verdict, tokens.scale);
    }
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const w = ((pointer.x - plot.left) / (plot.right - plot.left)) * WORK_MAX;
      drawGuides(ctx, tokens, plot, {
        x: w, y: total(w), xText: `${w.toFixed(0)} J`, yText: `${signed(total(w), 2)} J/K`,
      }, w >= now.leastWork ? tokens.mint : tokens.red, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <p className="mt-2 px-2 text-sm text-[var(--color-fg-1)]" aria-live="polite">
          {t(now.allowed ? "allowed" : work === 0 ? "refusedFree" : "refused")}
        </p>
        <SceneReadout
          items={[
            { label: t("least"), value: `${now.leastWork.toFixed(0)} J`, color: "var(--color-amber)", guideKey: "least" },
            { label: t("delivered"), value: `${now.delivered.toFixed(0)} J`, color: "var(--color-red)", guideKey: "delivered" },
            {
              label: t("total"),
              value: `${signed(Math.abs(now.dsTotal) < 0.005 ? 0 : now.dsTotal, 2)} J/K`,
              color: now.allowed ? "var(--color-mint)" : "var(--color-red)",
              guideKey: "total",
            },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("work")} guideKey="work" value={work} min={0} max={WORK_MAX} step={5} onChange={setWork} display={`${work} J`} />
        <SceneSlider label={t("coldName")} guideKey="cold" value={cold} min={-40} max={20} step={1} onChange={setCold} display={`${signed(cold, 0)} °C`} />
        <SceneSlider label={t("hotName")} guideKey="hot" value={hot} min={20} max={60} step={1} onChange={setHot} display={`${hot} °C`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
