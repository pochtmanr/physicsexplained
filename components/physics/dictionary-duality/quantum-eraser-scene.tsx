"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  dotSize,
  drawProbe,
  inPlot,
  toX,
  traceCurve,
  type PlotBox,
} from "@/components/physics/the-double-slit-one-at-a-time/pattern-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { landingPoints, seededRandom } from "@/lib/physics/double-slit";
import { NEBRASKA } from "@/lib/physics/quantum/one-at-a-time";
import {
  answerPattern,
  countInBins,
  halfContrast,
  markedPattern,
  markerAnswers,
  type MarkerAnswer,
  type MarkerQuestion,
} from "@/lib/physics/quantum/quantum-eraser";

/** Half of the screen shown, in mrad (1 mrad is 1 mm at 1 m). */
const HALF = 0.6;
const MRAD = 1e-3;
const BINS = 60;
const MAX_HITS = 6000;

type Asked = "nothing" | MarkerQuestion;

/** Area under the whole pattern across the screen, for turning chances into counts. */
const TOTAL = (() => {
  const n = 2000;
  let sum = 0;
  for (let i = 0; i < n; i++) sum += markedPattern(-HALF * MRAD + ((i + 0.5) / n) * 2 * HALF * MRAD, NEBRASKA);
  return sum / n;
})();

/**
 * A quantum eraser as bookkeeping. The screen at the top never changes when a
 * question is put to the markers; only the two graphs of sorted hits do, and
 * they always add up to the same total. Static.
 */
export function QuantumEraserScene() {
  const t = useTranslations("scenes.quantumEraser");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68,
    maxHeight: 520,
    minHeight: 500,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const [asked, setAsked] = useState<Asked>("nothing");
  const [count, setCount] = useState(4000);

  const run = useMemo(() => {
    const across = Float32Array.from({ length: MAX_HITS }, seededRandom(1982));
    const along = Float32Array.from({ length: MAX_HITS }, seededRandom(2208));
    const sort = Float32Array.from({ length: MAX_HITS }, seededRandom(25));
    const hits = landingPoints(across, (y) => markedPattern(y * MRAD, NEBRASKA), HALF);
    const metres = Float32Array.from(hits, (y) => y * MRAD);
    return {
      along,
      hits,
      path: markerAnswers(metres, sort, NEBRASKA, "path"),
      eraser: markerAnswers(metres, sort, NEBRASKA, "eraser"),
    };
  }, []);
  const bars = useMemo(() => {
    const all = countInBins(run.hits, count, HALF, BINS);
    if (asked === "nothing") return { all, one: null, two: null };
    const answers = run[asked];
    return {
      all,
      one: countInBins(run.hits, count, HALF, BINS, (i) => answers[i] === 1),
      two: countInBins(run.hits, count, HALF, BINS, (i) => answers[i] === 2),
    };
  }, [run, count, asked]);
  const sum = (b: number[] | null) => (b ? b.reduce((x, y) => x + y, 0) : null);
  const ones = sum(bars.one);
  const twos = sum(bars.two);

  /** Expected hits in a bin at y (mrad). */
  const perBin = count / BINS / TOTAL;
  const curveAll = (y: number) => markedPattern(y * MRAD, NEBRASKA) * perBin;
  const curveOf = (answer: MarkerAnswer) => (y: number) =>
    asked === "nothing" ? 0 : answerPattern(y * MRAD, NEBRASKA, asked, answer) * perBin;
  const yTop = Math.max(2 * perBin * 1.3, 1.05 * Math.max(...bars.all));
  const yStep = niceTicks(0, yTop, 3);

  // Wide: screen over total beside the two halves. Narrow: one stack.
  const wide = width >= u(560);
  const gutter = u(34);
  const colW = wide ? (width - u(12)) / 2 : width;
  const titleH = u(24);
  const axisH = u(38);
  const box = (col: number, top: number, bottom: number): PlotBox => ({
    left: col * (colW + u(12)) + gutter,
    right: col * (colW + u(12)) + colW - u(10),
    top,
    bottom,
    x0: -HALF,
    x1: HALF,
  });
  let screen: PlotBox;
  let total: PlotBox;
  let first: PlotBox;
  let second: PlotBox;
  if (wide) {
    const h = (height - 2 * titleH - axisH) / 2;
    screen = box(0, titleH, titleH + h);
    total = box(0, 2 * titleH + h, 2 * titleH + 2 * h);
    first = box(1, titleH, titleH + h);
    second = box(1, 2 * titleH + h, 2 * titleH + 2 * h);
  } else {
    const h = (height - 4 * titleH - axisH) / 4;
    const row = (i: number) => box(0, titleH * (i + 1) + h * i, (titleH + h) * (i + 1));
    screen = row(0);
    first = row(1);
    second = row(2);
    total = row(3);
  }
  const plots = [
    { key: "first", box: first, bars: bars.one, color: tokens.cyan, curve: curveOf(1), title: t("first"), ticks: false },
    { key: "second", box: second, bars: bars.two, color: tokens.magenta, curve: curveOf(2), title: t("second"), ticks: wide },
    { key: "total", box: total, bars: bars.all, color: tokens.textDim, curve: curveAll, title: t("total"), ticks: true },
  ];

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(screen, x, y)) return "screen";
    return plots.find((p) => inPlot(p.box, x, y))?.key ?? null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const heading = (text: string, b: PlotBox, color: string) =>
      drawLabel(ctx, text, b.left, b.top - u(11), {
        bounds,
        color,
        font: tokens.fontLabel,
        direction: "inherit",
      });

    // The screen: the same dots, in one colour, whatever is asked
    const w = screen.right - screen.left;
    const h = screen.bottom - screen.top;
    ctx.fillStyle = tokens.bg1;
    ctx.fillRect(screen.left, screen.top, w, h);
    const dot = dotSize(count, w * h, scale);
    const pad = u(3);
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = tokens.textBright;
    for (let i = 0; i < count; i++) {
      const y = screen.top + pad + run.along[i] * (h - 2 * pad);
      ctx.fillRect(toX(screen, run.hits[i]) - dot / 2, y - dot / 2, dot, dot);
    }
    ctx.globalAlpha = 1;
    const screenOn = activeKey === "screen" || activeKey === "electrons";
    ctx.strokeStyle = screenOn ? tokens.textBright : tokens.gridHeavy;
    ctx.lineWidth = screenOn ? u(2) : 1;
    ctx.strokeRect(screen.left, screen.top, w, h);
    heading(t("screen"), screen, tokens.textBright);

    const { ticks: xTicks, step: xStep } = niceTicks(-HALF, HALF, wide ? 5 : 6);
    for (const p of plots) {
      const b = p.box;
      const on = activeKey === p.key || (activeKey === "ask" && p.key !== "total");
      const toY = (v: number) => b.bottom - (v / yTop) * (b.bottom - b.top);
      ctx.lineWidth = 1;
      for (const v of yStep.ticks) {
        if (v > yTop) continue;
        ctx.strokeStyle = v === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.3);
        ctx.beginPath();
        ctx.moveTo(b.left, toY(v));
        ctx.lineTo(b.right, toY(v));
        ctx.stroke();
        drawLabel(ctx, formatTick(v, yStep.step), b.left - u(5), toY(v), {
          bounds,
          color: tokens.textLabel,
          font: tokens.fontHudSmall,
          align: "right",
        });
      }
      ctx.strokeStyle = tokens.axes;
      for (const v of xTicks) {
        ctx.beginPath();
        ctx.moveTo(toX(b, v), b.bottom);
        ctx.lineTo(toX(b, v), b.bottom + u(3));
        ctx.stroke();
        if (p.ticks)
          drawLabel(ctx, formatTick(v, xStep), toX(b, v), b.bottom + u(12), {
            bounds,
            color: tokens.textLabel,
            font: tokens.fontHudSmall,
            align: "center",
          });
      }
      if (p.ticks)
        drawLabel(ctx, t("angleAxis"), (b.left + b.right) / 2, b.bottom + u(27), {
          bounds,
          color: tokens.textLabel,
          font: tokens.fontHudSmall,
          align: "center",
          direction: "inherit",
        });
      heading(p.title, b, p.color);

      if (!p.bars) {
        drawLabel(ctx, t("notAsked"), (b.left + b.right) / 2, (b.top + b.bottom) / 2, {
          bounds,
          color: tokens.textDim,
          font: tokens.fontHudSmall,
          align: "center",
          direction: "inherit",
        });
        continue;
      }

      // Bars. In the total, the second half stands on the first.
      const bw = (b.right - b.left) / BINS;
      const gap = bw > u(3) ? u(0.6) : 0;
      const stack = (counts: number[], base: number[] | null, color: string) => {
        ctx.fillStyle = hexToRgba(color, on ? 0.6 : 0.42);
        counts.forEach((c, i) => {
          const from = base ? base[i] : 0;
          const top = Math.max(b.top, toY(from + c));
          ctx.fillRect(b.left + i * bw, top, bw - gap, Math.max(0, toY(from) - top));
        });
      };
      if (p.key === "total" && bars.one && bars.two) {
        stack(bars.one, null, tokens.cyan);
        stack(bars.two, bars.one, tokens.magenta);
      } else stack(p.bars, null, p.color);
      ctx.strokeStyle = p.key === "total" ? tokens.textBright : p.color;
      ctx.lineWidth = u(on ? 3 : 2);
      ctx.lineJoin = "round";
      traceCurve(ctx, b, yTop, p.curve);
      if (pointer && inPlot(b, pointer.x, pointer.y)) {
        drawProbe(
          ctx,
          tokens,
          b,
          yTop,
          pointer.x,
          p.curve,
          { x: (v) => v.toFixed(2), y: (v) => v.toFixed(0) },
          p.key === "total" ? tokens.textBright : p.color,
          bounds,
        );
      }
    }
  });

  const shown = (n: number | null) => (n === null ? "–" : n.toLocaleString("en-US"));

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("firstHits"), value: shown(ones), color: "var(--color-cyan)", guideKey: "first" },
              { label: t("secondHits"), value: shown(twos), color: "var(--color-magenta)", guideKey: "second" },
              {
                label: t("halfContrast"),
                value: asked === "nothing" ? "–" : String(halfContrast(asked)),
                guideKey: "contrast",
              },
              { label: t("totalContrast"), value: "0", guideKey: "total" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="ask"
            value={asked}
            onChange={setAsked}
            options={[
              { id: "nothing", label: t("askNothing") },
              { id: "path", label: t("askPath") },
              { id: "eraser", label: t("askEraser") },
            ]}
          />
          <SceneSlider
            label={t("electrons")}
            guideKey="electrons"
            value={count}
            min={200}
            max={MAX_HITS}
            step={200}
            onChange={setCount}
            display={count.toLocaleString("en-US")}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
