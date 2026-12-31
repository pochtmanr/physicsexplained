"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { ISOBUTANE_DOME, enthalpyCorners } from "@/lib/physics/thermodynamics/dictionary-m8a-2";
import { CONDENSING_C, EVAPORATING_C } from "@/lib/physics/thermodynamics/refrigerants";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";

const BARS = [0.3, 1, 3, 10, 30];
const celsius = (c: number) => `${String(c).replace("-", "−")} °C`;

/**
 * Vapour-compression cycle, dictionary figure: one kilogram of isobutane on a
 * graph of pressure (logarithmic) against enthalpy. Level lengths are energies.
 */
export function PressureEnthalpyScene() {
  const t = useTranslations("scenes.pressureEnthalpy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.62, maxHeight: 420, minHeight: 320, initialWidth: 620, fullView: "fill" });
  const [cold, setCold] = useState(-25);
  const [hot, setHot] = useState(40);
  const [quality, setQuality] = useState(70);
  const r = enthalpyCorners(cold, hot, quality / 100);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = {
    left: u(38), right: width - u(14), top: u(30), bottom: height - u(40),
    x: [-40, 660], y: [Math.log(0.2), Math.log(50)],
  };
  const X = (h: number) => toX(plot, h);
  const Y = (bar: number) => toY(plot, Math.log(bar));
  const [yLow, yHigh] = [Y(r.low), Y(r.high)];

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const reach = u(9);
    const along = (a: number, b: number) => x >= a - reach && x <= b + reach;
    if (Math.abs(y - yHigh) < reach && along(X(r.h3), X(r.h2))) return "heatOut";
    if (Math.abs(y - yLow) < reach && along(X(r.h3), X(r.h1))) return Math.abs(x - X(r.h3)) < reach ? "flash" : "heatIn";
    if (y > yHigh && y < yLow) {
      if (Math.abs(x - X(r.h3)) < reach) return "flash";
      const xs = X(r.h1) + ((yLow - y) / (yLow - yHigh)) * (X(r.h2) - X(r.h1));
      if (Math.abs(x - xs) < reach) return "work";
    }
    return "dome";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: ticks(0, 600, 200),
      yTicks: BARS.map((b) => ({ at: Math.log(b), text: String(b) })),
      title: t("pressureAxis"),
      xTitle: t("enthalpyAxis"),
    });

    // ---- Liquid and vapour together ----
    ctx.beginPath();
    ISOBUTANE_DOME.forEach((d, i) => (i === 0 ? ctx.moveTo(X(d.liquid), Y(d.bar)) : ctx.lineTo(X(d.liquid), Y(d.bar))));
    [...ISOBUTANE_DOME].reverse().forEach((d) => ctx.lineTo(X(d.vapour), Y(d.bar)));
    ctx.fillStyle = hexToRgba(tokens.blue, on("dome") ? 0.16 : 0.08);
    ctx.fill();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(on("dome") ? 2.2 : 1.4);
    ctx.stroke();

    // ---- The lap ----
    const leg = (key: string, color: string, points: readonly (readonly [number, number])[], dash: number[] = []) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on(key) ? 4 : 2.6);
      ctx.setLineDash(dash.map(u));
      strokeLine(ctx, points[0][0], points[0][1], points[1][0], points[1][1]);
      ctx.setLineDash([]);
    };
    leg("heatIn", tokens.blue, [[X(r.h3), yLow], [X(r.h1), yLow]]);
    leg("work", tokens.amber, [[X(r.h1), yLow], [X(r.h2), yHigh]]);
    leg("heatOut", tokens.red, [[X(r.h2), yHigh], [X(r.h3), yHigh]]);
    leg("flash", tokens.textBright, [[X(r.h3), yHigh], [X(r.h3), yLow]], [5, 4]);
    const head = (x0: number, y0: number, x1: number, y1: number, color: string) => {
      const [mx, my] = [(x0 + x1) / 2, (y0 + y1) / 2];
      const d = Math.hypot(x1 - x0, y1 - y0);
      const [dx, dy] = [((x1 - x0) / d) * u(8), ((y1 - y0) / d) * u(8)];
      drawArrow(ctx, mx - dx, my - dy, mx + dx, my + dy, color, u(2.6), u(10));
    };
    head(X(r.h3), yLow, X(r.h1), yLow, tokens.blue);
    head(X(r.h1), yLow, X(r.h2), yHigh, tokens.amber);
    head(X(r.h2), yHigh, X(r.h3), yHigh, tokens.red);
    head(X(r.h3), yHigh, X(r.h3), yLow, tokens.textBright);

    // ---- How long each stretch is on the energy axis: the work, dropped to the axis ----
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.7);
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(3)]);
    if (on("work")) {
      strokeLine(ctx, X(r.h1), yLow, X(r.h1), plot.bottom);
      strokeLine(ctx, X(r.h2), yHigh, X(r.h2), plot.bottom);
    }
    ctx.setLineDash([]);

    const label = { bounds, font: tokens.fontLabel, color: tokens.textBright, plate: tokens.bg, scale: tokens.scale } as const;
    for (const [n, h, y, dx, dy] of [["1", r.h1, yLow, 10, 12], ["2", r.h2, yHigh, 8, -12], ["3", r.h3, yHigh, -12, -12], ["4", r.h3, yLow, -12, 12]] as const) {
      hollowDot(ctx, X(h), y, u(4.5), tokens.textBright, tokens.bg1, u(2));
      drawLabel(ctx, n, X(h) + u(dx), y + u(dy), { ...label, align: "center" });
    }
    const small = { bounds, font: tokens.fontHudSmall, direction: "inherit" as const, plate: tokens.bg, scale: tokens.scale, align: "center" as const };
    drawLabel(ctx, t("both"), X(320), Math.max(plot.top + u(8), Math.min(Y(16), yHigh - u(26))), { ...small, plate: undefined, color: tokens.textLabel });
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, plot.left, pointer.y, pointer.x, pointer.y);
      strokeLine(ctx, pointer.x, pointer.y, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      const span = plot.y[1] - plot.y[0];
      const bar = Math.exp(plot.y[0] + ((plot.bottom - pointer.y) / (plot.bottom - plot.top)) * span);
      drawLabel(ctx, `${fromX(plot, pointer.x).toFixed(0).replace("-", "−")} kJ/kg, ${bar.toPrecision(2)} bar`, pointer.x, pointer.y - u(14), {
        ...small, plate: tokens.bg1, color: tokens.textBright,
      });
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("heatIn"), value: `${r.heatIn.toFixed(0)} kJ/kg`, color: "var(--color-blue)", guideKey: "heatIn" },
            { label: t("work"), value: `${r.work.toFixed(0)} kJ/kg`, color: "var(--color-amber)", guideKey: "work" },
            { label: t("heatOut"), value: `${r.heatOut.toFixed(0)} kJ/kg`, color: "var(--color-red)", guideKey: "heatOut" },
            { label: t("cop"), value: r.cop.toFixed(2), guideKey: "cop" },
            { label: t("flash"), value: `${(100 * r.flash).toFixed(0)} %`, guideKey: "flash" },
            { label: t("ratio"), value: (r.high / r.low).toFixed(1), guideKey: "ratio" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("cold")} guideKey="cold" value={cold} min={EVAPORATING_C[0]} max={EVAPORATING_C[EVAPORATING_C.length - 1]} step={5} onChange={setCold} display={celsius(cold)} />
        <SceneSlider label={t("hot")} guideKey="hot" value={hot} min={CONDENSING_C[0]} max={CONDENSING_C[CONDENSING_C.length - 1]} step={5} onChange={setHot} display={celsius(hot)} />
        <SceneSlider label={t("quality")} guideKey="quality" value={quality} min={50} max={100} step={5} onChange={setQuality} display={`${quality} %`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
