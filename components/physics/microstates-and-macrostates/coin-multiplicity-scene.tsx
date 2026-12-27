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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  gaussianProbability,
  lnBinomial,
  occupancyStdDev,
  macrostateProbability,
  relativeFluctuation,
} from "@/lib/physics/thermodynamics/multiplicity";
import { COINS, microstate, sampleCounts, samplesBy, tally, tallySpread } from "@/lib/physics/thermodynamics/state-counting";
import { drawCountAxes, drawCountBars, drawCountReading, formatWays, percent, plotX, plotY, type CountPlot } from "./counting-kit";

const CURVE_POINTS = 300;
/** Half-width of the close-up, in standard deviations. */
const CLOSE_UP = 4.5;

/** Rows and columns that give `n` coins the largest cells in the area. */
function coinGrid(n: number, width: number, height: number, largest: number) {
  let best = { cell: 0, cols: n };
  for (let rows = 1; rows <= n; rows++) {
    const cols = Math.ceil(n / rows);
    const cell = Math.min(width / cols, height / rows, largest);
    if (cell > best.cell) best = { cell, cols };
    if (height / rows < best.cell) break;
  }
  return best;
}

/**
 * FIG.13a — N coins are thrown together, again and again. The coins of the
 * last throw are one microstate; the number of heads among them is the
 * macrostate, and it adds one to the bar of that number.
 */
export function CoinMultiplicityScene({ coins = 50 }: { coins?: number }) {
  const t = useTranslations("scenes.coinMultiplicity");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 330,
    fullView: "fill",
  });
  const [n, setN] = useState(coins);
  const [closeUp, setCloseUp] = useState(false);
  const counts = useMemo(() => sampleCounts(COINS.seed, n, COINS.throws), [n]);
  const sigma = occupancyStdDev(n);
  const peak = macrostateProbability(n, Math.round(n / 2));

  // ---- Layout: the last throw above, the tally below ----
  const u = (v: number) => v * tokens.scale;
  const strip = { left: u(8), right: width - u(8), top: u(24), bottom: u(24) + Math.max(u(40), height * 0.17) };
  const lo = closeUp ? Math.max(0, n / 2 - CLOSE_UP * sigma) - 0.5 : -0.5;
  const plotOf = (max: number): CountPlot => ({
    left: u(38),
    right: width - u(16),
    top: strip.bottom + u(30),
    bottom: height - u(38),
    lo,
    hi: n - lo,
    max,
  });
  const frame = plotOf(1);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < strip.bottom + u(6)) return "last";
    if (x < frame.left || y < frame.top || y > frame.bottom) return null;
    return Math.abs(x - plotX(frame, n / 2)) < plotX(frame, sigma) - plotX(frame, 0) ? "spread" : "throws";
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const taken = samplesBy(time, COINS.duration, COINS.throws);
    const bins = tally(counts, n, taken);
    const last = counts[taken - 1];

    // ---- The coins of the last throw ----
    drawLabel(ctx, `${t("lastTitle")} (● ${t("heads")}, ○ ${t("tails")})`, strip.left, u(12), {
      bounds, font: tokens.fontHudSmall, direction: "inherit",
      color: activeKey === "last" ? tokens.textBright : tokens.textLabel,
    });
    const thrown = microstate(COINS.seed, taken - 1, n);
    const { cell, cols } = coinGrid(n, strip.right - strip.left, strip.bottom - strip.top, u(26));
    const rows = Math.ceil(n / cols);
    const x0 = (strip.left + strip.right - cols * cell) / 2;
    const y0 = (strip.top + strip.bottom - rows * cell) / 2;
    const r = cell * 0.38;
    ctx.fillStyle = tokens.magenta;
    ctx.strokeStyle = activeKey === "last" ? tokens.textDim : tokens.textLabel;
    ctx.lineWidth = Math.min(u(1.2), Math.max(0.5, cell * 0.12));
    for (let i = 0; i < n; i++) {
      ctx.beginPath();
      ctx.arc(x0 + ((i % cols) + 0.5) * cell, y0 + (Math.floor(i / cols) + 0.5) * cell, r, 0, Math.PI * 2);
      if (thrown[i]) ctx.fill();
      else ctx.stroke();
    }

    // ---- The tally ----
    const plot = plotOf(Math.max(peak * 1.18, (Math.max(...bins) / taken) * 1.05));
    const share = (k: number) => bins[k] / taken;
    const band = [Math.max(plot.left, plotX(plot, n / 2 - sigma)), Math.min(plot.right, plotX(plot, n / 2 + sigma))];
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "spread" || activeKey === "relative" ? 0.26 : 0.1);
    ctx.fillRect(band[0], plot.top, band[1] - band[0], plot.bottom - plot.top);
    drawCountAxes(ctx, tokens, plot, { x: t("axisHeads"), y: t("axisShare") }, bounds);
    drawCountBars(ctx, tokens, plot, share, activeKey === "throws");
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "expected" ? 3 : 1.8);
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let i = 0; i <= CURVE_POINTS; i++) {
      const k = plot.lo + (i / CURVE_POINTS) * (plot.hi - plot.lo);
      const x = plotX(plot, k);
      const y = plotY(plot, gaussianProbability(n, k));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    if (last >= plot.lo && last <= plot.hi) {
      ctx.fillStyle = tokens.magenta;
      ctx.beginPath();
      ctx.arc(plotX(plot, last), plot.bottom, u(activeKey === "last" ? 5.5 : 4), 0, Math.PI * 2);
      ctx.fill();
    }
    if (pointer && pointer.x > plot.left && pointer.x < plot.right && pointer.y > plot.top && pointer.y < plot.bottom) {
      const k = Math.min(n, Math.max(0, Math.round(plot.lo + ((pointer.x - plot.left) / (plot.right - plot.left)) * (plot.hi - plot.lo))));
      drawCountReading(ctx, tokens, plot, k, { counted: share(k), expected: macrostateProbability(n, k) }, bounds);
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: COINS.duration });
  const taken = samplesBy(playback.time, COINS.duration, COINS.throws);
  const last = counts[taken - 1];
  const { props: viewLink } = useFigureLinkTarget("view", "scene");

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
              { label: t("throws"), value: taken.toLocaleString("en-US"), color: "var(--color-cyan)", guideKey: "throws" },
              { label: t("last"), value: `${last} / ${n}`, color: "var(--color-magenta)", guideKey: "last" },
              { label: t("ways"), value: formatWays(lnBinomial(n, last)), guideKey: "ways" },
              { label: t("spread"), value: tallySpread(tally(counts, n, taken)).toFixed(2), guideKey: "spread" },
              { label: t("expected"), value: sigma.toFixed(2), color: "var(--color-amber)", guideKey: "expected" },
              { label: t("relative"), value: percent(relativeFluctuation(n)), color: "var(--color-amber)", guideKey: "relative" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("coins")} guideKey="coins" value={n} min={10} max={1000} step={10} onChange={setN} />
          <div className="figure-link flex flex-wrap items-center gap-2" {...viewLink}>
            <Button active={!closeUp} aria-pressed={!closeUp} onClick={() => setCloseUp(false)}>
              {t("whole")}
            </Button>
            <Button active={closeUp} aria-pressed={closeUp} onClick={() => setCloseUp(true)}>
              {t("closeUp")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
