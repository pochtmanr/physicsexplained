"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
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
import { GAUGE, gaugeGas, gaugeReading, readingAt, readingSwing, wallBlows } from "@/lib/physics/thermodynamics/dictionary-m4-1";
import { bounced } from "@/lib/physics/thermodynamics/state-counting";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";

/**
 * Macrostate, dictionary figure: molecules strike a wall, and a gauge averages
 * the blows. With few molecules the reading jumps about; with many it hardly
 * moves, although the microstate underneath never stops changing.
 */
export function GaugeReadingScene() {
  const t = useTranslations("scenes.gaugeReading");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5, maxHeight: 400, minHeight: 360, initialWidth: 640, fullView: "fill",
  });
  const [size, setSize] = useState(2);
  const [slot, setSlot] = useState(2);
  const n = GAUGE.sizes[size];
  const window = GAUGE.windows[slot];
  const gas = useMemo(() => gaugeGas(n), [n]);
  const wall = useMemo(() => wallBlows(gas), [gas]);
  const reading = useMemo(() => gaugeReading(wall.share, window), [wall, window]);
  const swing = useMemo(() => readingSwing(reading), [reading]);
  const blows = useMemo(() => (wall.blows.reduce((s, b) => s + b, 0) / wall.blows.length) * window, [wall, window]);
  const top = Math.max(1.5, reading.reduce((m, r) => Math.max(m, r), 0) * 1.04);

  // ---- Layout: the box and the graph, side by side or one above the other ----
  const u = (v: number) => v * tokens.scale;
  const beside = width > u(560);
  const box = beside
    ? { left: u(8), right: width * 0.36, top: u(26), bottom: height - u(38) }
    : { left: u(8), right: width - u(14), top: u(26), bottom: u(26) + (height - u(26)) * 0.34 };
  const plot: Plot = {
    left: (beside ? box.right + u(22) : 0) + u(34),
    right: width - u(12),
    top: beside ? u(26) : box.bottom + u(30),
    bottom: height - u(38),
    x: [0, GAUGE.duration],
    y: [0, top],
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y > box.top && y < box.bottom && x < box.right + u(8)) return x > box.right - u(8) ? "blows" : "numbers";
    if (!inPlot(plot, x, y)) return null;
    return Math.abs(y - toY(plot, 1)) < toY(plot, 1) - toY(plot, 1 + swing) && Math.abs(y - toY(plot, readingAt(reading, toTime(x)))) > u(8)
      ? "swing"
      : "reading";
  });
  function toTime(x: number) {
    return Math.min(GAUGE.duration, Math.max(0, ((x - plot.left) / (plot.right - plot.left)) * GAUGE.duration));
  }

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;

    // ---- The box, with the gauge wall drawn thick ----
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "numbers" ? 2.5 : 1.5);
    ctx.strokeRect(box.left, box.top, box.right - box.left, box.bottom - box.top);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "blows" ? 7 : 4.5);
    strokeLine(ctx, box.right, box.top, box.right, box.bottom);
    drawLabel(ctx, t("gauge"), box.right, u(12), { ...small, color: tokens.amber, align: "right", direction: "inherit" });
    const r = u(Math.max(1.8, Math.min(4, 22 / Math.sqrt(Math.min(n, GAUGE.drawn)))));
    ctx.fillStyle = tokens.cyan;
    for (const m of gas.slice(0, GAUGE.drawn)) {
      ctx.beginPath();
      ctx.arc(
        box.left + r + u(1) + bounced(m.x, m.vx, time) * (box.right - box.left - 2 * r - u(4)),
        box.top + r + u(1) + bounced(m.y, m.vy, time) * (box.bottom - box.top - 2 * r - u(2)),
        r, 0, Math.PI * 2,
      );
      ctx.fill();
    }

    // ---- What the gauge has shown ----
    const ys = niceTicks(0, top, Math.max(2, Math.min(5, (plot.bottom - plot.top) / u(32))));
    drawGraphFrame(ctx, tokens, plot, {
      bounds,
      xTicks: [0, 4, 8, 12, 16].map((v) => ({ at: v, text: String(v) })),
      yTicks: ys.ticks.map((v) => ({ at: v, text: formatTick(v, ys.step) })),
      yName: t("readingAxis"),
      xName: t("timeAxis"),
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    ctx.fillStyle = hexToRgba(tokens.mint, activeKey === "swing" ? 0.3 : 0.12);
    ctx.fillRect(plot.left, toY(plot, 1 + swing), plot.right - plot.left, toY(plot, 1 - swing) - toY(plot, 1 + swing));
    ctx.restore();
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(1.2);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, plot.left, toY(plot, 1), plot.right, toY(plot, 1));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "reading" ? 3 : 1.8);
    ctx.lineJoin = "round";
    ctx.beginPath();
    const last = Math.min(reading.length - 1, Math.floor(time / GAUGE.bin + 1e-9));
    for (let i = 0; i <= last; i++) {
      const [x, y] = [toX(plot, i * GAUGE.bin), toY(plot, reading[i])];
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    hollowDot(ctx, toX(plot, last * GAUGE.bin), toY(plot, reading[last]), u(4.5), tokens.amber, tokens.bg1, u(2.2));
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const at = Math.min(toTime(pointer.x), last * GAUGE.bin);
      const value = readingAt(reading, at);
      drawGuides(ctx, tokens, plot, { x: at, y: value, xText: at.toFixed(1), yText: value.toFixed(2) }, tokens.amber, bounds);
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: GAUGE.duration });
  const swingText = swing >= 0.0995 ? (swing * 100).toFixed(0) : (swing * 100).toFixed(1);

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { n })}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" />
        <SceneReadout
          items={[
            { label: t("reading"), value: readingAt(reading, playback.time).toFixed(2), color: "var(--color-amber)", guideKey: "reading" },
            { label: t("swing"), value: `± ${swingText} %`, color: "var(--color-mint)", guideKey: "swing" },
            { label: t("blows"), value: blows < 10 ? blows.toFixed(1) : Math.round(blows).toLocaleString("en-US"), guideKey: "blows" },
            { label: t("numbers"), value: (4 * n).toLocaleString("en-US"), color: "var(--color-cyan)", guideKey: "numbers" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("molecules")} guideKey="molecules" value={size} min={0} max={GAUGE.sizes.length - 1} step={1}
          onChange={setSize} display={n.toLocaleString("en-US")}
        />
        <SceneSlider
          label={t("window")} guideKey="window" value={slot} min={0} max={GAUGE.windows.length - 1} step={1}
          onChange={setSlot} display={(window * GAUGE.bin).toFixed(1)}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
