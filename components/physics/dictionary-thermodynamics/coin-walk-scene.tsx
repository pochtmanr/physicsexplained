"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover,
  useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { COIN_WALK, bell, coinWalks, walkShares, walkStatistics } from "@/lib/physics/thermodynamics/dictionary-m5-5";
import { LinkedRow, hollowDot, signed, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes } from "./m43-kit";

const { steps: STEPS, counts: COUNTS, traces: TRACES, bin: BIN, duration: DURATION } = COIN_WALK;
const HIGH = 64;
const X_TICKS = [0, 100, 200, 300, 400].map((at) => ({ at, text: String(at) }));
const Y_TICKS = [-60, -40, -20, 0, 20, 40, 60].map((at) => ({ at, text: String(at).replace("-", "−") }));

/**
 * Random walk, dictionary figure: many walkers on a line, each tossing a coin
 * for every step. The crowd stays centred on its start and widens as √N.
 */
export function CoinWalkScene() {
  const t = useTranslations("scenes.coinWalk");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 420, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [size, setSize] = useState(1);
  const [run, setRun] = useState(0);
  const [followed, setFollowed] = useState(1);
  const walkers = COUNTS[size];
  const walks = useMemo(() => coinWalks(walkers, run), [walkers, run]);

  const u = (n: number) => n * tokens.scale;
  const side = width * 0.2;
  const plot: Plot = { left: u(34), right: width - side - u(14), top: u(32), bottom: height - u(40), x: [0, STEPS], y: [-HIGH, HIGH] };
  const bars = { left: plot.right + u(8), right: width - u(8) };
  const now = useRef(0);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < plot.top || y > plot.bottom) return null;
    if (x > bars.left) return "spread";
    if (!inPlot(plot, x, y)) return null;
    const n = Math.round(((x - plot.left) / (plot.right - plot.left)) * STEPS);
    if (n <= now.current && Math.abs(toY(plot, walks[followed - 1][n]) - y) < u(8)) return "place";
    return Math.abs(Math.abs(y - toY(plot, 0)) - (toY(plot, 0) - toY(plot, Math.sqrt(n)))) < u(8) ? "law" : "spread";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const n = Math.min(STEPS, Math.round((time / DURATION) * STEPS));
      now.current = n;
      drawAxes(ctx, tokens, plot, { bounds, xTicks: X_TICKS, yTicks: Y_TICKS, title: t("placeAxis"), xTitle: t("stepAxis") });

      // ---- The walkers ----
      const trace = (w: Int16Array) => {
        ctx.beginPath();
        for (let i = 0; i <= n; i++) ctx.lineTo(toX(plot, i), toY(plot, w[i]));
        ctx.stroke();
      };
      ctx.lineJoin = "round";
      ctx.lineWidth = 1;
      ctx.strokeStyle = hexToRgba(tokens.cyan, activeKey === "spread" ? 0.5 : 0.24);
      for (let i = 0; i < Math.min(TRACES, walkers); i++) if (i !== followed - 1) trace(walks[i]);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(activeKey === "place" ? 3 : 1.8);
      trace(walks[followed - 1]);
      hollowDot(ctx, toX(plot, n), toY(plot, walks[followed - 1][n]), u(4), tokens.magenta, tokens.bg1, u(2));

      // ---- √N on both sides of the start ----
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "law" ? 3 : 1.8);
      ctx.setLineDash([u(6), u(4)]);
      for (const sign of [-1, 1]) {
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) ctx.lineTo(toX(plot, STEPS * (i / 80) ** 2), toY(plot, (sign * Math.sqrt(STEPS) * i) / 80));
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // ---- Where they all are ----
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      strokeLine(ctx, bars.left, plot.top, bars.left, plot.bottom);
      const spread = Math.sqrt(Math.max(1, n));
      const longest = Math.max(0.16, Math.min(1, BIN * bell(0, spread) * 1.25));
      const reach = (share: number) => bars.left + Math.min(1, share / longest) * (bars.right - bars.left);
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "spread" ? 0.75 : 0.5);
      for (const [i, share] of walkShares(walks, n)) {
        const y0 = toY(plot, (i + 0.5) * BIN);
        ctx.fillRect(bars.left, y0 + 0.5, reach(share) - bars.left, toY(plot, (i - 0.5) * BIN) - y0 - 1);
      }
      if (n >= 9) {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(1.8);
        ctx.beginPath();
        for (let y = -HIGH; y <= HIGH; y++) ctx.lineTo(reach(BIN * bell(y, spread)), toY(plot, y));
        ctx.stroke();
      }
      drawLabel(ctx, "√N", toX(plot, 330), toY(plot, Math.sqrt(330)) - u(13), {
        bounds, font: tokens.fontHudSmall, color: tokens.amber, plate: tokens.bg, scale: tokens.scale, align: "center",
      });
      if (pointer && inPlot(plot, pointer.x, pointer.y)) {
        const at = Math.round(((pointer.x - plot.left) / (plot.right - plot.left)) * STEPS);
        const place = at <= n ? `, ${String(walks[followed - 1][at]).replace("-", "−")}` : "";
        drawLabel(ctx, `N = ${at}, √N = ${Math.sqrt(at).toFixed(1)}${place}`, pointer.x, plot.bottom - u(10), {
          bounds, font: tokens.fontHudSmall, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, align: "center",
        });
      }
    },
  });
  const n = Math.min(STEPS, Math.round((playback.time / DURATION) * STEPS));
  const { mean, rms } = walkStatistics(walks, n);

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { n: walkers })}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="steps" />
        <SceneReadout
          items={[
            { label: t("steps"), value: String(n), guideKey: "steps" },
            { label: t("law"), value: Math.sqrt(n).toFixed(1), color: "var(--color-amber)", guideKey: "law" },
            { label: t("spread"), value: rms.toFixed(1), color: "var(--color-cyan)", guideKey: "spread" },
            { label: t("mean"), value: signed(mean, 1), guideKey: "mean" },
            { label: t("place"), value: signed(walks[followed - 1][n], 0), color: "var(--color-magenta)", guideKey: "place" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("walkers")} guideKey="walkers" value={size} min={0} max={COUNTS.length - 1} step={1} onChange={setSize}
          display={String(walkers)} />
        <SceneSlider label={t("followed")} guideKey="followed" value={followed} min={1} max={20} step={1} onChange={setFollowed}
          display={String(followed)} />
        <LinkedRow guideKey="fresh">
          <Button onClick={() => setRun((r) => r + 1)}>{t("fresh")}</Button>
        </LinkedRow>
      </SceneControlGroup>
    </SceneShell>
  );
}
