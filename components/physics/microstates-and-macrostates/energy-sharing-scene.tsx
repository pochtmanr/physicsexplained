"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  EXCHANGE,
  energySharing,
  entropySlope,
  exchangeAt,
  exchangeRun,
  lnSolidMultiplicity,
} from "@/lib/physics/thermodynamics/energy-sharing";
import { drawCountBars, formatWays, percent, plotX, plotY, type CountPlot } from "./counting-kit";

const CURVE_POINTS = 160;

/**
 * FIG.13c — solids A and B share a fixed number of energy quanta. Above, the
 * chance of every split; below, the entropies of A, of B and of both, with the
 * slopes that are one over the two temperatures. Play lets quanta wander.
 */
export function EnergySharingScene({
  a = 100,
  b = 200,
  quanta = 150,
  share: startShare = 0.9,
}: {
  a?: number;
  b?: number;
  quanta?: number;
  /** Part of the energy that begins in A, 0 to 1. */
  share?: number;
}) {
  const t = useTranslations("scenes.energySharing");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68,
    maxHeight: 460,
    minHeight: 370,
    fullView: "fill",
  });
  const [nA, setNA] = useState(a);
  const [nB, setNB] = useState(b);
  const [q, setQ] = useState(quanta);
  const [share, setShare] = useState(startShare);
  const start = Math.round(share * q);
  const { chance, peak } = useMemo(() => energySharing(nA, nB, q), [nA, nB, q]);
  const path = useMemo(() => exchangeRun(nA, nB, q, start), [nA, nB, q, start]);
  const curves = useMemo(
    () =>
      Array.from({ length: CURVE_POINTS + 1 }, (_, i) => {
        const x = (i / CURVE_POINTS) * q;
        const sA = lnSolidMultiplicity(nA, x);
        const sB = lnSolidMultiplicity(nB, q - x);
        return { x, sA, sB, both: sA + sB };
      }),
    [nA, nB, q],
  );
  const sMax = Math.max(...curves.map((c) => c.both)) * 1.08;

  // ---- Layout: chances above, entropies below, one axis of q_A ----
  const u = (v: number) => v * tokens.scale;
  const left = u(38);
  const right = width - u(14);
  const room = height - u(24) - u(30) - u(38);
  const upper: CountPlot = {
    left, right, top: u(24), bottom: u(24) + room * 0.38, lo: -0.5, hi: q + 0.5, max: chance[peak] * 1.15,
  };
  const lower: CountPlot = { ...upper, top: upper.bottom + u(30), bottom: height - u(38), max: sMax };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < left || x > right) return null;
    if (y < upper.bottom) return Math.abs(x - plotX(upper, peak)) < u(9) ? "peak" : "both";
    if (y < lower.top || y > lower.bottom) return null;
    const c = curves[Math.min(CURVE_POINTS, Math.max(0, Math.round(((x - plotX(lower, 0)) / (plotX(lower, q) - plotX(lower, 0))) * CURVE_POINTS)))];
    const near = [
      { key: "tA", d: Math.abs(y - plotY(lower, c.sA)) },
      { key: "tB", d: Math.abs(y - plotY(lower, c.sB)) },
      { key: "both", d: Math.abs(y - plotY(lower, c.both)) },
    ].sort((m, n) => m.d - n.d)[0];
    return near.d < u(10) ? near.key : null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const now = exchangeAt(path, time);
    /** The ways of a solid and its temperature are read off the same curve. */
    const lit = activeKey === "waysA" ? "tA" : activeKey === "waysB" ? "tB" : activeKey;
    const at = plotX(upper, now);

    // ---- Axes of both plots ----
    ctx.lineWidth = 1;
    for (const [plot, factor] of [[upper, 100], [lower, 1]] as const) {
      const { ticks, step } = niceTicks(0, plot.max * factor, Math.max(2, Math.min(5, (plot.bottom - plot.top) / u(34))));
      for (const v of ticks) {
        const y = plotY(plot, v / factor);
        ctx.strokeStyle = tokens.grid;
        line(plot.left, y, plot.right, y);
        drawLabel(ctx, formatTick(v, step), plot.left - u(6), y, { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.gridHeavy;
      line(plot.left, plot.top, plot.left, plot.bottom);
      line(plot.left, plot.bottom, plot.right, plot.bottom);
    }
    const xs = niceTicks(0, q, Math.max(2, Math.min(8, (right - left) / u(56))));
    for (const v of xs.ticks) {
      if (!Number.isInteger(v)) continue;
      ctx.strokeStyle = tokens.axes;
      line(plotX(lower, v), lower.bottom, plotX(lower, v), lower.bottom + u(4));
      drawLabel(ctx, String(v), plotX(lower, v), lower.bottom + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, t("axisQuanta"), (left + right) / 2, lower.bottom + u(27), { ...small, align: "center", direction: "inherit" });
    drawLabel(ctx, t("axisChance"), left, upper.top - u(11), { ...small, direction: "inherit" });
    drawLabel(ctx, t("axisEntropy"), left, lower.top - u(11), { ...small, direction: "inherit" });

    // ---- Chance of every split ----
    drawCountBars(ctx, tokens, upper, (k) => chance[k], lit === "both");
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "peak" ? 2.5 : 1.2);
    ctx.setLineDash([u(5), u(4)]);
    line(plotX(upper, peak), upper.top, plotX(upper, peak), upper.bottom);
    line(plotX(lower, peak), lower.top, plotX(lower, peak), lower.bottom);
    ctx.setLineDash([]);

    // ---- Entropies ----
    const styles = [
      { key: "both", name: "A+B", color: tokens.amber, dash: [] as number[], value: (c: (typeof curves)[number]) => c.both, wide: 2.6 },
      { key: "tB", name: "B", color: tokens.cyan, dash: [u(7), u(4)], value: (c: (typeof curves)[number]) => c.sB, wide: 1.8 },
      { key: "tA", name: "A", color: tokens.red, dash: [] as number[], value: (c: (typeof curves)[number]) => c.sA, wide: 1.8 },
    ];
    const picked = styles.some((s) => s.key === lit);
    let legend = right;
    for (const s of styles) {
      const on = lit === s.key;
      ctx.strokeStyle = hexToRgba(s.color, picked && !on ? 0.35 : 1);
      ctx.lineWidth = u(on ? s.wide + 1 : s.wide);
      ctx.setLineDash(s.dash);
      ctx.lineJoin = "round";
      ctx.beginPath();
      curves.forEach((c, i) => {
        const y = plotY(lower, s.value(c));
        if (i === 0) ctx.moveTo(plotX(lower, c.x), y);
        else ctx.lineTo(plotX(lower, c.x), y);
      });
      ctx.stroke();
      const name = drawLabel(ctx, s.name, legend, lower.top - u(11), { ...small, color: s.color, align: "right", margin: 0 });
      line(name.x - u(15), lower.top - u(11), name.x - u(3), lower.top - u(11));
      ctx.setLineDash([]);
      legend = name.x - u(21);
    }

    // ---- The split now, and the two slopes ----
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "split" ? 3 : 1.5);
    line(at, upper.top, at, upper.bottom);
    line(at, lower.top, at, lower.bottom);
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, lower.top, right - left, lower.bottom - lower.top);
    ctx.clip();
    const reach = q * 0.17;
    for (const s of [
      { key: "tA", color: tokens.red, value: lnSolidMultiplicity(nA, now), slope: entropySlope(nA, now) },
      { key: "tB", color: tokens.cyan, value: lnSolidMultiplicity(nB, q - now), slope: -entropySlope(nB, q - now) },
    ]) {
      const y = (dx: number) => plotY(lower, s.value + s.slope * dx);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(lit === s.key ? 3 : 1.6);
      line(plotX(lower, now - reach), y(-reach), plotX(lower, now + reach), y(reach));
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(at, y(0), u(4.5), 0, Math.PI * 2);
      ctx.fill();
      if (lit === s.key) drawFocusRing(ctx, at, y(0), u(9), s.color, tokens.scale);
    }
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(at, plotY(lower, lnSolidMultiplicity(nA, now) + lnSolidMultiplicity(nB, q - now)), u(4.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (pointer && pointer.x > left && pointer.x < right && pointer.y > upper.top && pointer.y < upper.bottom) {
      const k = Math.min(q, Math.max(0, Math.round(upper.lo + ((pointer.x - left) / (right - left)) * (upper.hi - upper.lo))));
      const read = { ...small, align: "center", plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, String(k), plotX(upper, k), upper.bottom - u(10), { ...read, color: tokens.textBright });
      drawLabel(ctx, percent(chance[k]), plotX(upper, k), upper.top + u(9), { ...read, color: tokens.cyan });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: EXCHANGE.duration, autoplay: false });
  /** Every setting puts the energy back where the reader placed it. */
  const change = (set: (v: number) => void) => (v: number) => {
    set(v);
    playback.pause();
    playback.seek(0);
  };
  const now = exchangeAt(path, playback.time);
  const lnA = lnSolidMultiplicity(nA, now);
  const lnB = lnSolidMultiplicity(nB, q - now);
  const temperature = (n: number, held: number) => `${(1 / entropySlope(n, held)).toFixed(2)} ε/k_B`;
  const flow = Math.abs(now - peak) <= 1 ? "none" : now > peak ? "aToB" : "bToA";

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { a: nA, b: nB, q })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="run" />
          <SceneReadout
            items={[
              { label: t("split"), value: `${now} + ${q - now}`, guideKey: "split" },
              { label: t("tA"), value: temperature(nA, now), color: "var(--color-red)", guideKey: "tA" },
              { label: t("tB"), value: temperature(nB, q - now), color: "var(--color-cyan)", guideKey: "tB" },
              { label: t("waysA"), value: formatWays(lnA), color: "var(--color-red)", guideKey: "waysA" },
              { label: t("waysB"), value: formatWays(lnB), color: "var(--color-cyan)", guideKey: "waysB" },
              { label: t("both"), value: formatWays(lnA + lnB), color: "var(--color-amber)", guideKey: "both" },
              { label: t("peak"), value: `${peak} + ${q - peak}`, color: "var(--color-mint)", guideKey: "peak" },
              { label: t("flow"), value: t(flow), guideKey: "flow" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("start")}
            guideKey="start"
            value={start}
            min={0}
            max={q}
            step={1}
            onChange={change((v) => setShare(v / q))}
            display={`${start} / ${q}`}
          />
          <SceneSlider label={t("sizeA")} guideKey="sizes" value={nA} min={10} max={200} step={10} onChange={change(setNA)} />
          <SceneSlider label={t("sizeB")} guideKey="sizes" value={nB} min={10} max={200} step={10} onChange={change(setNB)} />
          <SceneSlider label={t("quanta")} guideKey="quanta" value={q} min={10} max={300} step={10} onChange={change(setQ)} />
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => change((v) => setShare(v / q))(peak)}>{t("toPeak")}</Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
