"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { DIAL_RATES, closestRecords, dialAngle, meanReturn, type Approach } from "@/lib/physics/thermodynamics/dictionary-m4-4";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, powerOf10, traceIn } from "./m44-kit";

const TURNS = 10000;
const LOW = -1.2;
const HIGH = Math.log10(180);
const count = (turns: number) => (turns < 100 ? turns.toFixed(1) : Math.round(turns).toLocaleString("en-US"));

/**
 * Poincaré recurrence, dictionary figure: hands that turn at rates with no
 * common beat. The longer the wait, the closer they have all come to where
 * they began. Every extra hand makes the wait for the same closeness far longer.
 */
export function ReturningHandsScene() {
  const t = useTranslations("scenes.returningHands");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.7, maxHeight: 440, minHeight: 370, initialWidth: 640, fullView: "fill",
  });
  const [hands, setHands] = useState(3);
  const [near, setNear] = useState(10);
  const [logWait, setLogWait] = useState(2);
  const all = useMemo(() => [2, 3, 4].map((n) => closestRecords(n, TURNS)), []);
  const records = all[hands - 2];
  const wait = 10 ** logWait;
  const best: Approach = records.filter((r) => r.time <= wait).at(-1) ?? { time: 0, distance: 180 };
  const first = records.find((r) => r.distance <= near);
  const back = best.time > 0 && best.distance <= near;

  // ---- Layout: the dials above, the records of closeness below ----
  const u = (n: number) => n * tokens.scale;
  const dialsBottom = height * 0.32;
  const radius = Math.min(dialsBottom / 2 - u(8), width / (2 * hands) - u(6));
  const dialX = (i: number) => (width * (i + 0.5)) / hands;
  const dialY = dialsBottom / 2 + u(3);
  const plot: Plot = {
    left: u(38), right: width - u(16), top: dialsBottom + u(32), bottom: height - u(40), x: [0, 4], y: [LOW, HIGH],
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(plot, x, y)) {
      if (Math.abs(y - toY(plot, Math.log10(near))) < u(7)) return "near";
      return Math.abs(x - toX(plot, logWait)) < u(7) ? "wait" : "closest";
    }
    return y < dialsBottom && Math.abs(x - dialX(Math.floor((x / width) * hands))) < radius ? "hands" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- The hands at the closest return so far; the wedge is what counts as back ----
    for (let i = 0; i < hands; i++) {
      const x = dialX(i);
      const half = (near * Math.PI) / 180;
      ctx.fillStyle = hexToRgba(tokens.mint, activeKey === "near" ? 0.4 : 0.2);
      ctx.beginPath();
      ctx.moveTo(x, dialY);
      ctx.arc(x, dialY, radius, -Math.PI / 2 - half, -Math.PI / 2 + half);
      ctx.fill();
      ctx.strokeStyle = activeKey === "hands" ? tokens.textDim : tokens.axes;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(x, dialY, radius, 0, 2 * Math.PI);
      ctx.stroke();
      const angle = (dialAngle(DIAL_RATES[i], best.time) * Math.PI) / 180;
      ctx.strokeStyle = back ? tokens.mint : tokens.cyan;
      ctx.lineWidth = u(3);
      strokeLine(ctx, x, dialY, x + radius * 0.88 * Math.sin(angle), dialY - radius * 0.88 * Math.cos(angle));
      hollowDot(ctx, x, dialY, u(3), tokens.textDim, tokens.bg1, u(1.5));
    }

    // ---- The closest return so far, against the wait ----
    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: [0, 1, 2, 3, 4].map((at) => ({ at, text: powerOf10(at) })),
      yTicks: [["0.1°", -1], ["1°", 0], ["10°", 1], ["100°", 2]].map(([text, at]) => ({ text: text as string, at: at as number })),
      title: t("closestAxis"), xTitle: t("waitAxis"),
    });
    const stairs = (list: readonly Approach[]) => {
      const out: [number, number][] = [[0, HIGH]];
      let last = HIGH;
      for (const r of list) {
        const x = Math.log10(Math.max(1, r.time));
        out.push([x, last]);
        last = Math.log10(Math.max(1e-6, r.distance));
        out.push([x, last]);
      }
      out.push([4, last]);
      return out;
    };
    all.forEach((list, i) => {
      const on = i === hands - 2;
      ctx.strokeStyle = on ? tokens.cyan : hexToRgba(tokens.cyan, 0.3);
      ctx.lineWidth = u(on ? (activeKey === "closest" ? 3.5 : 2.4) : 1.2);
      traceIn(ctx, plot, stairs(list));
    });
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "near" ? 2.5 : 1.5);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, plot.left, toY(plot, Math.log10(near)), plot.right, toY(plot, Math.log10(near)));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "wait" ? 3 : 1.5);
    strokeLine(ctx, toX(plot, logWait), plot.top, toX(plot, logWait), plot.bottom);
    if (first) hollowDot(ctx, toX(plot, Math.log10(first.time)), toY(plot, Math.log10(near)), u(5), tokens.mint, tokens.bg1, u(2));
    if (pointer && activeKey === "closest" && inPlot(plot, pointer.x, pointer.y)) {
      const x = ((pointer.x - plot.left) / (plot.right - plot.left)) * 4;
      const r = records.filter((a) => a.time <= 10 ** x).at(-1);
      if (r && r.distance > 0.07) {
        drawGuides(ctx, tokens, plot, { x, y: Math.log10(r.distance), xText: count(10 ** x), yText: `${r.distance.toFixed(1)}°` }, tokens.cyan, bounds);
      }
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("closest"), value: `${best.distance.toFixed(best.distance < 1 ? 2 : 1)}°`, color: "var(--color-cyan)", guideKey: "closest" },
            { label: t("first"), value: first ? count(first.time) : t("later"), color: "var(--color-mint)", guideKey: "first" },
            { label: t("mean"), value: count(meanReturn(hands, near)), guideKey: "mean" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("wait")} guideKey="wait" value={logWait} min={0} max={4} step={0.1} onChange={setLogWait} display={t("turns", { n: count(wait) })} />
        <SceneSlider label={t("near")} guideKey="near" value={near} min={5} max={60} step={5} onChange={setNear} display={`${near}°`} />
        <SceneSlider label={t("hands")} guideKey="hands" value={hands} min={2} max={4} step={1} onChange={setHands} display={String(hands)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
