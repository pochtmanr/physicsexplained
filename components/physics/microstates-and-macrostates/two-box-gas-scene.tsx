"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { macrostateProbability, occupancyStdDev } from "@/lib/physics/thermodynamics/multiplicity";
import { TWO_BOX, gasAt, makeFreeGas, sampleCounts, samplesBy, tally } from "@/lib/physics/thermodynamics/state-counting";
import { drawCountAxes, drawCountBars, drawCountReading, formatWays, percent, plotX, plotY, type CountPlot } from "./counting-kit";

const SIZES = TWO_BOX.sizes;

/**
 * FIG.13b — molecules cross freely between the two halves of one box. The
 * picture follows them slowly. The bars tally many counts of the first half,
 * each made after the gas has had time to forget the one before.
 */
export function TwoBoxGasScene({ molecules = 20 }: { molecules?: number }) {
  const t = useTranslations("scenes.twoBoxGas");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: 420,
    minHeight: 360,
    fullView: "fill",
  });
  const [size, setSize] = useState(() => Math.max(0, SIZES.findIndex((s) => s >= molecules)));
  const n = SIZES[size];
  const gas = useMemo(() => makeFreeGas(n, TWO_BOX.seed), [n]);
  const counts = useMemo(() => sampleCounts(TWO_BOX.seed, n, TWO_BOX.samples), [n]);
  const peak = macrostateProbability(n, n / 2);
  const sigma = occupancyStdDev(n);

  // ---- Layout: box and tally side by side, or one above the other ----
  const u = (v: number) => v * tokens.scale;
  const beside = width > u(560);
  const box = beside
    ? { left: u(8), right: width * 0.42, top: u(26), bottom: height - u(10) }
    : { left: u(8), right: width - u(8), top: u(26), bottom: u(26) + (height - u(26)) * 0.38 };
  const plotOf = (max: number): CountPlot => ({
    left: (beside ? box.right : 0) + u(40),
    right: width - u(16),
    top: beside ? u(26) : box.bottom + u(30),
    bottom: height - u(38),
    lo: -0.5,
    hi: n + 0.5,
    max,
  });
  const frame = plotOf(1);
  const middle = (box.left + box.right) / 2;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x > box.left && x < box.right && y < box.bottom) return "now";
    if (x < frame.left || y < frame.top || y > frame.bottom) return null;
    return Math.abs(x - plotX(frame, n / 2)) < plotX(frame, sigma) - plotX(frame, 0) ? "spread" : "counts";
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- The box ----
    if (activeKey === "now" || activeKey === "all") {
      ctx.fillStyle = hexToRgba(tokens.cyan, 0.12);
      ctx.fillRect(box.left, box.top, middle - box.left, box.bottom - box.top);
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    ctx.strokeRect(box.left, box.top, box.right - box.left, box.bottom - box.top);
    ctx.strokeStyle = tokens.textLabel;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    ctx.moveTo(middle, box.top);
    ctx.lineTo(middle, box.bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    const title = { bounds, font: tokens.fontLabel, align: "center", direction: "inherit" } as const;
    drawLabel(ctx, `● ${t("first")}`, (box.left + middle) / 2, u(13), { ...title, color: tokens.cyan });
    drawLabel(ctx, `○ ${t("second")}`, (middle + box.right) / 2, u(13), { ...title, color: tokens.magenta });
    const r = u(Math.max(1.8, Math.min(5, 28 / Math.sqrt(n))));
    const inner = r + u(2);
    const X = (f: number) => box.left + inner + f * (box.right - box.left - 2 * inner);
    const Y = (f: number) => box.top + inner + f * (box.bottom - box.top - 2 * inner);
    ctx.fillStyle = tokens.cyan;
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(1.2);
    let now = 0;
    for (const m of gasAt(gas, time)) {
      ctx.beginPath();
      ctx.arc(X(m.x), Y(m.y), r, 0, Math.PI * 2);
      if (m.x < 0.5) {
        now++;
        ctx.fill();
      } else ctx.stroke();
    }

    // ---- The tally ----
    const taken = samplesBy(time, TWO_BOX.duration, TWO_BOX.samples);
    const bins = tally(counts, n, taken);
    const plot = plotOf(Math.max(peak * 1.18, (Math.max(...bins) / taken) * 1.05));
    const share = (k: number) => bins[k] / taken;
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "spread" ? 0.26 : 0.1);
    ctx.fillRect(plotX(plot, n / 2 - sigma), plot.top, plotX(plot, 2 * sigma) - plotX(plot, 0), plot.bottom - plot.top);
    drawCountAxes(ctx, tokens, plot, { x: t("axisCount"), y: t("axisShare") }, bounds);
    drawCountBars(ctx, tokens, plot, share, activeKey === "counts");
    ctx.strokeStyle = tokens.amber;
    ctx.fillStyle = tokens.amber;
    ctx.lineWidth = u(1.8);
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let k = 0; k <= n; k++) {
      const y = plotY(plot, macrostateProbability(n, k));
      if (k === 0) ctx.moveTo(plotX(plot, k), y);
      else ctx.lineTo(plotX(plot, k), y);
    }
    ctx.stroke();
    if (plotX(plot, 1) - plotX(plot, 0) > u(7)) {
      for (let k = 0; k <= n; k++) {
        ctx.beginPath();
        ctx.arc(plotX(plot, k), plotY(plot, macrostateProbability(n, k)), u(3), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(plotX(plot, now), plot.bottom, u(activeKey === "now" ? 5.5 : 4), 0, Math.PI * 2);
    ctx.fill();
    if (pointer && pointer.x > plot.left && pointer.x < plot.right && pointer.y > plot.top && pointer.y < plot.bottom) {
      const k = Math.min(n, Math.max(0, Math.round(plot.lo + ((pointer.x - plot.left) / (plot.right - plot.left)) * (plot.hi - plot.lo))));
      drawCountReading(ctx, tokens, plot, k, { counted: share(k), expected: macrostateProbability(n, k) }, bounds);
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: TWO_BOX.duration });
  const now = gasAt(gas, playback.time).filter((m) => m.x < 0.5).length;
  const taken = samplesBy(playback.time, TWO_BOX.duration, TWO_BOX.samples);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { n })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="run" />
          <SceneReadout
            items={[
              { label: t("now"), value: `${now} / ${n} = ${percent(now / n)}`, guideKey: "now" },
              { label: t("counts"), value: taken.toLocaleString("en-US"), color: "var(--color-cyan)", guideKey: "counts" },
              { label: t("spread"), value: `± ${percent(sigma / n)}`, color: "var(--color-amber)", guideKey: "spread" },
              { label: t("all"), value: formatWays(n * Math.LN2), guideKey: "all" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("molecules")}
            guideKey="molecules"
            value={size}
            min={0}
            max={SIZES.length - 1}
            step={1}
            onChange={setSize}
            display={String(n)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
