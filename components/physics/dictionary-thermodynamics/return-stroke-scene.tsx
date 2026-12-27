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
import { molarPressure, returnCycle } from "@/lib/physics/thermodynamics/dictionary-m3-3";
import { hollowDot, signed } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, drawGuides, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";

/** Litres: where the gas starts, and how far it goes. */
const V1 = 10;
const V2 = 25;
const litres = (V: number) => V / 1000;
const kPa = (T: number, V: number) => molarPressure(T, litres(V)) / 1000;
type Stage = "out" | "cycle";

/**
 * Kelvin–Planck statement, dictionary figure: one mole of gas turns all its
 * heat into work on the way out. An engine has to bring it back, and what is
 * left of the work depends on the temperature of the way home.
 */
export function ReturnStrokeScene() {
  const t = useTranslations("scenes.returnStroke");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 420, minHeight: 350, initialWidth: 640, fullView: "fill",
  });
  const [stage, setStage] = useState<Stage>("out");
  const [hot, setHot] = useState(600);
  const [back, setBack] = useState(600);
  const cycle = stage === "cycle";
  const c = returnCycle(hot, back, V2 / V1);
  const net = cycle ? c.net : c.heatIn;
  const rejected = cycle ? c.workBack : 0;

  // ---- Layout: the graph, then a bar that shares out the heat ----
  const u = (n: number) => n * tokens.scale;
  const barH = u(20);
  const barTop = height - barH - u(22);
  const plot: Plot = {
    left: u(42), right: width - u(14), top: u(30), bottom: barTop - u(66), x: [8, 27], y: [0, 600],
  };
  const bar = { left: u(8), right: width - u(8) };
  const split = bar.left + (net / c.heatIn) * (bar.right - bar.left);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y >= barTop - u(18)) return x <= split ? "net" : "rejected";
    if (!inPlot(plot, x, y)) return null;
    const V = plot.x[0] + ((x - plot.left) / (plot.right - plot.left)) * (plot.x[1] - plot.x[0]);
    if (V < V1 || V > V2) return null;
    if (Math.abs(y - toY(plot, kPa(hot, V))) < u(9)) return "heatIn";
    if (cycle && Math.abs(y - toY(plot, kPa(back, V))) < u(9)) return "rejected";
    if (y > toY(plot, kPa(hot, V)) && (!cycle || y < toY(plot, kPa(back, V)))) return "net";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale } as const;
    const N = 60;
    const curve = (T: number, reverse = false) =>
      Array.from({ length: N + 1 }, (_, i) => {
        const V = V1 + ((V2 - V1) * (reverse ? N - i : i)) / N;
        return [toX(plot, V), toY(plot, kPa(T, V))] as const;
      });
    const trace = (points: readonly (readonly [number, number])[]) =>
      points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));

    drawPlotFrame(ctx, tokens, plot, {
      bounds, xTicks: [10, 15, 20, 25], yTicks: [0, 200, 400, 600], title: t("pressure"), xTitle: t("volume"),
    });

    // ---- Area: the work that is left ----
    const out = curve(hot);
    ctx.beginPath();
    trace(cycle ? [...out, ...curve(back, true)] : [...out, [toX(plot, V2), plot.bottom], [toX(plot, V1), plot.bottom]]);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.mint, on("net") ? 0.4 : 0.2);
    ctx.fill();

    const stroke = (points: readonly (readonly [number, number])[], color: string, strong: boolean) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong ? 4 : 2.5);
      ctx.beginPath();
      trace(points);
      ctx.stroke();
    };
    if (cycle) {
      ctx.setLineDash([u(3), u(4)]);
      for (const V of [V1, V2]) {
        stroke([[toX(plot, V), toY(plot, kPa(hot, V))], [toX(plot, V), toY(plot, kPa(back, V))]], tokens.textDim, false);
      }
      ctx.setLineDash([]);
      stroke(curve(back), tokens.blue, on("rejected"));
    }
    stroke(out, tokens.red, on("heatIn"));
    // Arrowheads part of the way along, for the direction of travel.
    const head = (T: number, V: number, dir: 1 | -1, color: string) => {
      const [x0, y0] = [toX(plot, V), toY(plot, kPa(T, V))];
      const [x1, y1] = [toX(plot, V + dir), toY(plot, kPa(T, V + dir))];
      const a = Math.atan2(y1 - y0, x1 - x0);
      const s = u(9);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x0 + s * Math.cos(a), y0 + s * Math.sin(a));
      ctx.lineTo(x0 + s * Math.cos(a + 2.5), y0 + s * Math.sin(a + 2.5));
      ctx.lineTo(x0 + s * Math.cos(a - 2.5), y0 + s * Math.sin(a - 2.5));
      ctx.fill();
    };
    head(hot, 14, 1, tokens.red);
    if (cycle) head(back, 19, -1, tokens.blue);
    hollowDot(ctx, toX(plot, V1), toY(plot, kPa(hot, V1)), u(5), tokens.textBright, tokens.bg1, u(2));
    if (!cycle) hollowDot(ctx, toX(plot, V2), toY(plot, kPa(hot, V2)), u(5), tokens.magenta, tokens.bg1, u(2));
    drawLabel(ctx, `${hot} K`, toX(plot, 14.5), toY(plot, kPa(hot, 14.5)) - u(16), { ...small, color: tokens.red });
    if (cycle && hot - back > 0) {
      drawLabel(ctx, `${back} K`, toX(plot, 14), toY(plot, kPa(back, 14)) + u(16), { ...small, color: tokens.blue, align: "right" });
    }

    // ---- The heat taken in, shared out ----
    drawLabel(ctx, t("shareTitle"), bar.left, barTop - u(13), { ...small, color: tokens.textDim, direction: "inherit" });
    ctx.fillStyle = hexToRgba(tokens.mint, on("net") ? 0.7 : 0.45);
    ctx.fillRect(bar.left, barTop, split - bar.left, barH);
    ctx.fillStyle = hexToRgba(tokens.blue, on("rejected") ? 0.7 : 0.45);
    ctx.fillRect(split, barTop, bar.right - split, barH);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.strokeRect(bar.left, barTop, bar.right - bar.left, barH);
    drawLabel(ctx, `${t("work")} ${((100 * net) / c.heatIn).toFixed(0)}%`, bar.left, barTop + barH + u(12), {
      ...small, color: tokens.mint, direction: "inherit",
    });
    drawLabel(ctx, `${t("given")} ${((100 * rejected) / c.heatIn).toFixed(0)}%`, bar.right, barTop + barH + u(12), {
      ...small, color: tokens.blue, align: "right", direction: "inherit",
    });

    if (pointer && (on("heatIn") || on("rejected")) && inPlot(plot, pointer.x, pointer.y)) {
      const V = plot.x[0] + ((pointer.x - plot.left) / (plot.right - plot.left)) * (plot.x[1] - plot.x[0]);
      const P = kPa(on("heatIn") ? hot : back, V);
      drawGuides(ctx, tokens, plot, { x: V, y: P, xText: `${V.toFixed(1)} L`, yText: `${P.toFixed(0)} kPa` },
        on("heatIn") ? tokens.red : tokens.blue, bounds);
    }
  });

  const joules = (J: number) => `${signed(J, 0)} J`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <p className="mt-2 px-2 text-sm text-[var(--color-fg-1)]" aria-live="polite">
          {t(!cycle ? "textOut" : back === hot ? "textOne" : "textTwo")}
        </p>
        <SceneReadout
          items={[
            { label: t("heatIn"), value: joules(c.heatIn), color: "var(--color-red)", guideKey: "heatIn" },
            { label: t("net"), value: joules(net), color: "var(--color-mint)", guideKey: "net" },
            { label: t("rejected"), value: joules(rejected), color: "var(--color-blue)", guideKey: "rejected" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow
          guideKey="stage"
          label={t("stage")}
          value={stage}
          onChange={setStage}
          options={[{ key: "out", label: t("stageOut") }, { key: "cycle", label: t("stageCycle") }]}
        />
        <SceneSlider
          label={t("hot")} guideKey="hot" value={hot} min={400} max={700} step={10}
          onChange={(v) => { setHot(v); setBack((b) => Math.min(b, v)); }}
          display={`${hot} K`}
        />
        <SceneSlider
          label={t("back")} guideKey="back" value={back} min={200} max={700} step={10}
          onChange={(v) => { setBack(Math.min(v, hot)); setStage("cycle"); }}
          display={`${back} K`}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
