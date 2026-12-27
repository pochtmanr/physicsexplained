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
import { PRESENT, log10AtMost, shareAfter, shareEntropy, shareIfOnlyNow } from "@/lib/physics/thermodynamics/dictionary-m4-4";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromLog10, ticks, traceIn } from "./m44-kit";

const N = PRESENT.molecules;
const SPAN = 1.5;
const percent = (s: number) => `${(100 * s).toFixed(0)}%`;
type Known = "start" | "only";

/**
 * Past hypothesis, dictionary figure: one present state and two histories.
 * Counting from the present alone gives a past with more entropy, the mirror
 * of the future. Add a special start, and the past has less.
 */
export function TwoPastsScene() {
  const t = useTranslations("scenes.twoPasts");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66, maxHeight: 430, minHeight: 370, initialWidth: 640, fullView: "fill",
  });
  const [known, setKnown] = useState<Known>("only");
  const [age, setAge] = useState(0.3);
  const [look, setLook] = useState(60);
  const places = useMemo(() => {
    const rng = createRng(2000);
    return Array.from({ length: N }, () => ({ x: rng(), y: rng() }));
  }, []);

  const now = shareAfter(age);
  const apart = (age * look) / 100;
  const pastOf = (which: Known, back: number) => (which === "only" ? shareIfOnlyNow(now, back) : shareAfter(age - back));
  const before = pastOf(known, apart);
  const after = shareIfOnlyNow(now, apart);
  const luckNow = -log10AtMost(N, Math.round(N * now));
  const luckStart = -log10AtMost(N, 0);

  // ---- Layout: three pictures above, the entropy below ----
  const u = (n: number) => n * tokens.scale;
  const gap = u(10);
  const boxW = (width - 2 * gap - u(8)) / 3;
  const boxTop = u(22);
  const boxH = Math.min(height * 0.28, boxW * 0.72);
  const boxX = (i: number) => u(4) + i * (boxW + gap);
  const plot: Plot = {
    left: u(42), right: width - u(14), top: boxTop + boxH + u(34), bottom: height - u(40), x: [-SPAN, SPAN], y: [0, 1.05],
  };
  const entropyAt = (which: Known, time: number) =>
    shareEntropy(time >= 0 ? shareIfOnlyNow(now, time) : pastOf(which, -time));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < boxTop + boxH) return x < boxX(1) - gap / 2 ? "before" : x < boxX(2) - gap / 2 ? "now" : "after";
    if (!inPlot(plot, x, y)) return null;
    if (Math.abs(x - toX(plot, 0)) < u(7)) return "now";
    return x < toX(plot, 0) ? "before" : "after";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- The gas before, now and after, all shared out as expected ----
    const shots = [
      { key: "before", share: before, color: known === "start" ? tokens.mint : tokens.magenta },
      { key: "now", share: now, color: tokens.amber },
      { key: "after", share: after, color: tokens.cyan },
    ] as const;
    shots.forEach(({ key, share, color }, i) => {
      const x0 = boxX(i);
      drawLabel(ctx, t(key), x0 + boxW / 2, u(10), {
        bounds, font: tokens.fontLabel, color, align: "center", direction: "inherit",
      });
      ctx.strokeStyle = activeKey === key ? color : tokens.textDim;
      ctx.lineWidth = u(activeKey === key ? 2.5 : 1.5);
      ctx.strokeRect(x0, boxTop, boxW, boxH);
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      strokeLine(ctx, x0 + boxW / 2, boxTop, x0 + boxW / 2, boxTop + boxH);
      const crossed = Math.round(N * share);
      const r = u(1.7);
      ctx.fillStyle = color;
      places.forEach((p, k) => {
        const half = k < crossed ? 1 : 0;
        ctx.beginPath();
        ctx.arc(x0 + r + (boxW / 2) * half + p.x * (boxW / 2 - 2 * r), boxTop + r + p.y * (boxH - 2 * r), r, 0, 2 * Math.PI);
        ctx.fill();
      });
    });

    // ---- Entropy before and after ----
    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: ticks([-1, 0, 1]), yTicks: [0, 0.5, 1].map((at) => ({ at, text: percent(at) })),
      title: t("entropyAxis"), xTitle: t("timeAxis"),
    });
    const line = (from: number, to: number, at: (time: number) => number) =>
      traceIn(ctx, plot, Array.from({ length: 121 }, (_, i) => {
        const time = from + ((to - from) * i) / 120;
        return [time, at(time)] as const;
      }));
    const past = (which: Known, color: string) => {
      const on = which === known;
      ctx.globalAlpha = on ? 1 : 0.45;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? (activeKey === "before" ? 3.5 : 2.4) : 1.5);
      ctx.setLineDash(on ? [] : [u(4), u(4)]);
      line(which === "start" ? -age : -SPAN, 0, (time) => entropyAt(which, time));
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    };
    past("only", tokens.magenta);
    past("start", tokens.mint);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "after" ? 3.5 : 2.4);
    line(0, SPAN, (time) => entropyAt(known, time));
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.6);
    ctx.lineWidth = u(activeKey === "now" ? 2.5 : 1);
    strokeLine(ctx, toX(plot, 0), plot.top, toX(plot, 0), plot.bottom);
    const dot = (time: number, s: number, color: string) =>
      hollowDot(ctx, toX(plot, time), toY(plot, s), u(4.5), color, tokens.bg1, u(2));
    dot(-apart, shareEntropy(before), known === "start" ? tokens.mint : tokens.magenta);
    dot(apart, shareEntropy(after), tokens.cyan);
    dot(0, shareEntropy(now), tokens.amber);
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const time = ((pointer.x - plot.left) / (plot.right - plot.left)) * 2 * SPAN - SPAN;
      if (time >= -age || known === "only") {
        const s = entropyAt(known, time);
        drawGuides(ctx, tokens, plot, { x: time, y: s, xText: time.toFixed(2).replace("-", "−"), yText: percent(s) }, tokens.textBright, bounds);
      }
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("entropyBefore"), value: percent(shareEntropy(before)), color: known === "start" ? "var(--color-mint)" : "var(--color-magenta)", guideKey: "before" },
            { label: t("entropyNow"), value: percent(shareEntropy(now)), color: "var(--color-amber)", guideKey: "now" },
            { label: t("entropyAfter"), value: percent(shareEntropy(after)), color: "var(--color-cyan)", guideKey: "after" },
            { label: t("luckNow"), value: t("oneIn", { n: fromLog10(luckNow) }), guideKey: "luckNow" },
            { label: t("luckStart"), value: t("oneIn", { n: fromLog10(luckStart) }), guideKey: "luckStart" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="known" label={t("known")} value={known} onChange={setKnown}
          options={[{ key: "only", label: t("only") }, { key: "start", label: t("start") }]} />
        <SceneSlider label={t("age")} guideKey="age" value={age} min={0.1} max={1.2} step={0.1} onChange={setAge} display={age.toFixed(1)} />
        <SceneSlider label={t("look")} guideKey="look" value={look} min={0} max={100} step={10} onChange={setLook} display={apart.toFixed(2)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
