"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ChoiceRow } from "@/components/physics/dictionary-thermodynamics/m14-choice-row";
import { hollowDot, strokeLine } from "@/components/physics/dictionary-thermodynamics/heat-kit";
import { schottkyPeak, thermoFromZ } from "@/lib/physics/thermodynamics/partition-figures";

const TAU_MIN = 0.05;
const TAU_MAX = 3;
/** Top of the graph, for ⟨E⟩/ε and C/k_B alike. */
const Y_TOP = 0.56;
const STEPS = 180;
const PRESETS = [
  { key: "0.1", name: "cold" },
  { key: "0.42", name: "peak" },
  { key: "3", name: "hot" },
] as const;
const PEAK = schottkyPeak();
const at = (tau: number) => thermoFromZ("twoLevel", tau);

/** A share as a percentage, honest about very small ones. */
const percent = (p: number) => {
  const v = 100 * p;
  return v < 0.001 ? "< 0.001 %" : v < 1 ? `${v.toPrecision(1)} %` : `${v.toFixed(1)} %`;
};

/**
 * FIG.21b: two states, 0 and ε. The bars are the shares of the two states; the
 * graph shows the mean energy and its slope, the heat capacity, with the hump
 * named after Schottky.
 */
export function TwoLevelSystemScene() {
  const t = useTranslations("scenes.twoLevelSystem");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.5, maxHeight: 380, minHeight: 360, fullView: "fill" });
  const [tau, setTau] = useState(0.42);
  const now = at(tau);
  const upper = now.E;
  const lower = 1 - upper;

  // ---- Layout: the levels beside the graph, or above it on a phone ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(520);
  const levels = {
    left: u(48),
    right: wide ? width * 0.4 : width - u(14),
    upperY: u(62),
    lowerY: wide ? height - u(40) : u(118),
  };
  const barHeight = u(12);
  const plot = {
    left: wide ? width * 0.4 + u(54) : u(36),
    right: width - u(14),
    top: wide ? u(34) : u(168),
    bottom: height - u(40),
  };
  const toX = (x: number) => plot.left + (x / TAU_MAX) * (plot.right - plot.left);
  const toY = (y: number) => plot.bottom - (y / Y_TOP) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const tauAt = (x: number) => Math.max(TAU_MIN, ((x - plot.left) / (plot.right - plot.left)) * TAU_MAX);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) {
      const v = at(tauAt(x));
      const toEnergy = Math.abs(y - toY(v.E));
      const toHeat = Math.abs(y - toY(v.C));
      return Math.min(toEnergy, toHeat) > u(14) ? null : toEnergy < toHeat ? "energy" : "capacity";
    }
    if (x < levels.left - u(44) || x > levels.right) return null;
    if (Math.abs(y - levels.upperY + u(8)) < u(20)) return "upper";
    if (Math.abs(y - levels.lowerY + u(8)) < u(20)) return "ground";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const small = { bounds: { width, height }, color: tokens.textLabel, font: tokens.fontHudSmall, scale: tokens.scale } as const;
    const prose = { ...small, direction: "inherit" } as const;

    // ---- The two states and their shares ----
    const full = levels.right - levels.left;
    drawLabel(ctx, t("shares"), levels.left, u(14), prose);
    for (const s of [
      { key: "upper", y: levels.upperY, share: upper, name: "E = ε", color: tokens.amber },
      { key: "ground", y: levels.lowerY, share: lower, name: "E = 0", color: tokens.cyan },
    ]) {
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(on(s.key) ? 2.5 : 1.5);
      strokeLine(ctx, levels.left, s.y, levels.right, s.y);
      ctx.fillStyle = hexToRgba(s.color, 0.1);
      ctx.fillRect(levels.left, s.y - barHeight, full, barHeight);
      ctx.fillStyle = hexToRgba(s.color, on(s.key) ? 1 : 0.8);
      ctx.fillRect(levels.left, s.y - barHeight, full * s.share, barHeight);
      drawLabel(ctx, s.name, levels.left - u(6), s.y - barHeight / 2, { ...small, align: "right", margin: 1 });
      drawLabel(ctx, percent(s.share), levels.left, s.y - barHeight - u(9), { ...small, color: s.color });
    }

    // ---- Axes of the graph ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const y of [0.25, 0.5]) strokeLine(ctx, plot.left, toY(y), plot.right, toY(y));
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, plot.left, plot.top, plot.left, plot.bottom);
    strokeLine(ctx, plot.left, plot.bottom, plot.right, plot.bottom);
    for (const [y, name] of [[0, "0"], [0.25, "0.25"], [0.5, "0.5"]] as const) {
      drawLabel(ctx, name, plot.left - u(5), toY(y), { ...small, align: "right", margin: 1 });
    }
    for (const x of [0, 1, 2, 3]) {
      strokeLine(ctx, toX(x), plot.bottom, toX(x), plot.bottom + u(4));
      drawLabel(ctx, String(x), toX(x), plot.bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, "k_BT/ε", plot.right, plot.bottom + u(29), { ...small, align: "right" });

    // ---- The peak ----
    ctx.strokeStyle = tokens.textDim;
    ctx.setLineDash([u(2), u(4)]);
    strokeLine(ctx, toX(PEAK.tau), toY(PEAK.height), toX(PEAK.tau), plot.bottom);
    ctx.setLineDash([]);
    drawLabel(ctx, PEAK.tau.toFixed(2), toX(PEAK.tau), plot.bottom + u(13), { ...small, align: "center" });

    // ---- Mean energy, and its slope ----
    const samples = Array.from({ length: STEPS + 1 }, (_, i) => {
      const x = TAU_MIN + (i / STEPS) * (TAU_MAX - TAU_MIN);
      return { x, v: at(x) };
    });
    for (const [key, color] of [["energy", tokens.amber], ["capacity", tokens.mint]] as const) {
      const other = on(key === "energy" ? "capacity" : "energy");
      ctx.strokeStyle = hexToRgba(color, other ? 0.35 : 1);
      ctx.lineWidth = u(on(key) ? 3.25 : 2.25);
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(0));
      for (const { x, v } of samples) ctx.lineTo(toX(x), toY(key === "energy" ? v.E : v.C));
      ctx.stroke();
    }
    drawLabel(ctx, "⟨E⟩/ε", toX(2.45), toY(at(2.45).E) + u(14), { ...small, color: tokens.amber, align: "center", plate: tokens.bg });
    drawLabel(ctx, "C/k_B", toX(1.5), toY(at(1.5).C) - u(13), { ...small, color: tokens.mint, align: "center", plate: tokens.bg });

    // ---- The chosen temperature ----
    const marked = on("temperature") || on("presets");
    ctx.strokeStyle = marked ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(marked ? 1.75 : 1);
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, toX(tau), plot.top, toX(tau), plot.bottom);
    ctx.setLineDash([]);
    if (on("capacity")) {
      // The heat capacity is the slope of the energy curve.
      const reach = 0.3;
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.75);
      strokeLine(ctx, toX(tau - reach), toY(now.E - reach * now.C), toX(tau + reach), toY(now.E + reach * now.C));
    }
    hollowDot(ctx, toX(tau), toY(now.E), u(4.5), tokens.amber, tokens.amber, u(1));
    hollowDot(ctx, toX(tau), toY(now.C), u(4.5), tokens.mint, tokens.mint, u(1));

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const x = tauAt(pointer.x);
      const v = at(x);
      const value = Math.abs(pointer.y - toY(v.E)) < Math.abs(pointer.y - toY(v.C)) ? v.E : v.C;
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, plot.left, toY(value), pointer.x, toY(value));
      strokeLine(ctx, pointer.x, toY(value), pointer.x, plot.bottom);
      ctx.setLineDash([]);
      hollowDot(ctx, pointer.x, toY(value), u(4), tokens.textBright, tokens.bg1, u(2));
      const box = { ...small, color: tokens.textBright, plate: tokens.bg1 } as const;
      drawLabel(ctx, value.toFixed(2), plot.left - u(2), toY(value), { ...box, align: "right", margin: 1 });
      drawLabel(ctx, x.toFixed(2), pointer.x, plot.bottom + u(13), { ...box, align: "center" });
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "Z", value: now.Z.toFixed(2), guideKey: "total" },
              { label: t("ground"), value: percent(lower), color: "var(--color-cyan)", guideKey: "ground" },
              { label: t("upper"), value: percent(upper), color: "var(--color-amber)", guideKey: "upper" },
              { label: "⟨E⟩", value: `${now.E.toFixed(2)} ε`, color: "var(--color-amber)", guideKey: "energy" },
              { label: "C", value: `${Math.abs(now.C).toFixed(2)} k_B`, color: "var(--color-mint)", guideKey: "capacity" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={tau}
            min={TAU_MIN}
            max={TAU_MAX}
            step={0.01}
            onChange={setTau}
            display={`k_BT = ${tau.toFixed(2)} ε`}
          />
          <ChoiceRow
            guideKey="presets"
            label={t("goTo")}
            value={String(tau) as (typeof PRESETS)[number]["key"]}
            onChange={(key) => setTau(Number(key))}
            options={PRESETS.map((p) => ({ key: p.key, label: t(`presets.${p.name}`) }))}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
