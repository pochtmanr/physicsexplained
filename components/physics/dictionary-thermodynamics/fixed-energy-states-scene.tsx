"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { shareHolding, shareInHugeSolid, statesOfSolid } from "@/lib/physics/thermodynamics/dictionary-m4-2";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";

const percent = (share: number) => `${(share * 100).toFixed(1)}%`;

/**
 * Microcanonical ensemble, dictionary figure: every state of a small solid
 * whose energy is fixed, drawn out in full. Each picture counts the same. The
 * share of them that leaves one oscillator with n quanta falls with n.
 */
export function FixedEnergyStatesScene() {
  const t = useTranslations("scenes.fixedEnergyStates");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.78, maxHeight: 480, minHeight: 420, initialWidth: 640, fullView: "fill",
  });
  const [oscillators, setOscillators] = useState(4);
  const [quanta, setQuanta] = useState(6);
  const [choice, setChoice] = useState(0);
  const n = Math.min(choice, quanta);
  const states = useMemo(() => statesOfSolid(oscillators, quanta), [oscillators, quanta]);
  const counts = useMemo(
    () => Array.from({ length: quanta + 1 }, (_, k) => states.filter((s) => s[0] === k).length),
    [states, quanta],
  );
  const mean = quanta / oscillators;
  const top = Math.max(shareHolding(oscillators, quanta, 0), shareInHugeSolid(mean, 0)) * 115;

  // ---- Layout: all the states above, their shares below ----
  const u = (v: number) => v * tokens.scale;
  const grid = { left: u(8), top: u(24), width: width - u(16), height: height * 0.56 - u(30) };
  const [tileW, tileH] = [oscillators + 1.4, quanta + 1.6];
  let columns = 1;
  let unit = 0;
  for (let c = 1; c <= states.length; c++) {
    const size = Math.min(grid.width / c / tileW, grid.height / Math.ceil(states.length / c) / tileH, u(11));
    if (size > unit + 1e-9) {
      unit = size;
      columns = c;
    }
  }
  const inset = (grid.width - columns * tileW * unit) / 2;
  const tileAt = (i: number) => ({
    x: grid.left + inset + (i % columns) * tileW * unit,
    y: grid.top + Math.floor(i / columns) * tileH * unit,
  });
  const plot: Plot = {
    left: u(34), right: width - u(14), top: height * 0.56 + u(30), bottom: height - u(40),
    x: [-0.5, quanta + 0.5], y: [0, top],
  };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < plot.top - u(24)) {
      const c = Math.floor((x - grid.left - inset) / (tileW * unit));
      const i = Math.floor((y - grid.top) / (tileH * unit)) * columns + c;
      if (y < grid.top || c < 0 || c >= columns || !states[i]) return null;
      return states[i][0] === n ? "holding" : "states";
    }
    if (!inPlot(plot, x, y)) return null;
    const k = Math.round(((x - plot.left) / (plot.right - plot.left)) * (quanta + 1) - 0.5);
    if (Math.abs(toY(plot, shareInHugeSolid(mean, k) * 100) - y) < u(8)) return "huge";
    return k === n ? "share" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale } as const;

    // ---- Every state, one small picture each ----
    drawLabel(ctx, t("all", { count: states.length }), u(6), u(11), { ...small, color: tokens.textDim, direction: "inherit" });
    const strong = activeKey === "holding" || activeKey === "share" || activeKey === "chosen";
    states.forEach((state, i) => {
      const { x, y } = tileAt(i);
      const mine = state[0] === n;
      const floor = y + (quanta + 1) * unit;
      const from = x + 0.7 * unit;
      if (mine) {
        ctx.fillStyle = hexToRgba(tokens.cyan, strong ? 0.34 : 0.2);
        ctx.fillRect(x + 0.2 * unit, y + 0.4 * unit, (tileW - 0.4) * unit, (tileH - 0.7) * unit);
      }
      ctx.strokeStyle = activeKey === "states" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = 1;
      strokeLine(ctx, from, floor + 0.5, from + oscillators * unit, floor + 0.5);
      state.forEach((held, o) => {
        ctx.fillStyle = o === 0 ? tokens.cyan : mine ? tokens.textDim : tokens.textMute;
        const gap = Math.min(1.5, unit * 0.16);
        for (let k = 0; k < held; k++) ctx.fillRect(from + o * unit + gap / 2, floor - (k + 1) * unit + gap / 2, unit - gap, unit - gap);
      });
    });

    // ---- The share of the states with n quanta on the first oscillator ----
    const ys = niceTicks(0, top, Math.max(2, Math.min(5, (plot.bottom - plot.top) / u(28))));
    drawPlotFrame(ctx, tokens, plot, {
      bounds, xTicks: counts.map((_, k) => k), yTicks: ys.ticks, formatY: (v) => formatTick(v, ys.step),
      title: t("shareAxis"), xTitle: t("quantaAxis"),
    });
    const bar = Math.min(u(46), ((plot.right - plot.left) / (quanta + 1)) * 0.7);
    counts.forEach((_, k) => {
      const y = toY(plot, shareHolding(oscillators, quanta, k) * 100);
      ctx.fillStyle = hexToRgba(tokens.cyan, k === n ? (activeKey === "share" ? 1 : 0.8) : 0.32);
      ctx.fillRect(toX(plot, k) - bar / 2, y, bar, plot.bottom - y);
    });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "huge" ? 3 : 1.6);
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    counts.forEach((_, k) => {
      const [x, y] = [toX(plot, k), toY(plot, shareInHugeSolid(mean, k) * 100)];
      if (k === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
    counts.forEach((_, k) => hollowDot(ctx, toX(plot, k), toY(plot, shareInHugeSolid(mean, k) * 100), u(3.5), tokens.amber, tokens.bg1, u(1.6)));
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { oscillators, quanta, count: states.length })}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("states"), value: String(states.length), guideKey: "states" },
            { label: t("holding", { n }), value: String(counts[n]), color: "var(--color-cyan)", guideKey: "holding" },
            { label: t("share"), value: percent(counts[n] / states.length), color: "var(--color-cyan)", guideKey: "share" },
            { label: t("huge"), value: percent(shareInHugeSolid(mean, n)), color: "var(--color-amber)", guideKey: "huge" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("chosen")} guideKey="chosen" value={n} min={0} max={quanta} step={1} onChange={setChoice} />
        <SceneSlider label={t("oscillators")} guideKey="oscillators" value={oscillators} min={2} max={4} step={1} onChange={setOscillators} />
        <SceneSlider label={t("quanta")} guideKey="quanta" value={quanta} min={1} max={6} step={1} onChange={setQuanta} />
      </SceneControlGroup>
    </SceneShell>
  );
}
