"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  FONT_HUD_SMALL,
  SCENE_CANVAS_CLASS,
  SCENE_HEIGHT_TALL,
  applyDpr,
  drawSectionTitle,
  hexToRgba,
  useSceneSize,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import {
  CMB_TEMPERATURE,
  COLD_MILESTONES,
  recordEnvelope,
  type ColdMilestone,
} from "@/lib/physics/thermodynamics/cooling";

/** Which milestones actually set a record, and the envelope at each one. */
const ENVELOPE = recordEnvelope();

/**
 * FIG.26a — the coldest achieved temperature, 1877 → 2015.
 *
 * A logarithmic descent across eleven orders of magnitude: 90 K (liquid
 * oxygen) down to ~5 × 10⁻¹⁰ K (optical lattices). The vertical axis is
 * log₁₀(T/K), which is the only way to show the span — and the reason the
 * curve visibly flattens toward, but never touches, the bottom.
 *
 * Reference lines mark the cosmic microwave background at 2.725 K (the
 * ambient temperature of empty space, beaten in 1908) and the T = 0 asymptote
 * the whole enterprise is aimed at and never reaches.
 *
 * Click or arrow-key through the milestones to read technique and story.
 * This scene is static — no animation — so it re-renders only on selection.
 */

const PAD = 16;
/** Log-axis floor: one decade below the coldest milestone, for headroom. */
const LOG_T_MIN = -10.6;
const LOG_T_MAX = 2.2;

export function CoolingTimelineScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const [selected, setSelected] = useState(3); // liquid helium, 1908

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: SCENE_HEIGHT_TALL,
    minHeight: 340,
  });

  // Pixel positions of each milestone, recomputed with the layout so the
  // click handler and the renderer cannot disagree.
  const layout = useMemo(
    () => computeLayout(width, height),
    [width, height],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;
    draw(ctx, tokens, width, height, layout, selected);
  }, [tokens, width, height, layout, selected]);

  const milestone = COLD_MILESTONES[selected];

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height }}
        className={SCENE_CANVAS_CLASS}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const hit = nearestMilestone(layout, x, y);
          if (hit !== null) setSelected(hit);
        }}
        aria-label={`Logarithmic timeline of the coldest temperature achieved, from 90 kelvin (liquid oxygen, 1877) to about 5 × 10⁻¹⁰ kelvin (optical lattices, 2015). Currently showing ${milestone.label}, ${milestone.year}, at ${formatK(milestone.tK)}, achieved by ${milestone.technique}.`}
      />

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
        {COLD_MILESTONES.map((m, i) => (
          <button
            key={`${m.year}-${m.label}`}
            type="button"
            onClick={() => setSelected(i)}
            className={`cursor-pointer border-b ${
              i === selected
                ? "border-[var(--color-cyan)] text-[var(--color-cyan)]"
                : "border-transparent text-[var(--color-fg-3)] hover:text-[var(--color-fg-1)]"
            }`}
          >
            {m.year}
          </button>
        ))}
      </div>

      <div className="mt-3 border border-[var(--color-fg-4)] p-3 font-mono text-xs">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="text-[var(--color-fg-0)]">{milestone.label}</span>
          <span className="text-[var(--color-cyan)]">{formatK(milestone.tK)}</span>
          <span className="text-[var(--color-fg-3)]">{milestone.year}</span>
          <span className="text-[var(--color-amber)]">{milestone.technique}</span>
          {!ENVELOPE[selected].isRecord && (
            <span className="text-[var(--color-fg-3)]">
              — not a record; the coldest then stood at{" "}
              {formatK(ENVELOPE[selected].envelopeK)}
            </span>
          )}
        </div>
        <p className="mt-2 leading-relaxed text-[var(--color-fg-2)]">
          {milestone.note}
        </p>
      </div>
    </div>
  );
}

/** Human-readable temperature across eleven decades. */
function formatK(tK: number): string {
  if (tK >= 1) return `${tK} K`;
  if (tK >= 1e-3) return `${(tK * 1e3).toPrecision(3)} mK`;
  if (tK >= 1e-6) return `${(tK * 1e6).toPrecision(3)} µK`;
  if (tK >= 1e-9) return `${(tK * 1e9).toPrecision(3)} nK`;
  return `${(tK * 1e12).toPrecision(3)} pK`;
}

interface Layout {
  plotX0: number;
  plotX1: number;
  plotY0: number;
  plotY1: number;
  /** Each milestone at its own temperature. */
  points: { x: number; y: number }[];
  /** The running-minimum record line — monotonically descending. */
  envelope: { x: number; y: number }[];
  ok: boolean;
}

function computeLayout(W: number, H: number): Layout {
  const plotX0 = PAD + 44;
  const plotX1 = W - PAD - 10;
  const plotY0 = PAD + 24;
  const plotY1 = H - PAD - 24;
  const ok = plotX1 - plotX0 > 60 && plotY1 - plotY0 > 60;

  const years = COLD_MILESTONES.map((m) => m.year);
  const yearMin = Math.min(...years) - 6;
  const yearMax = Math.max(...years) + 6;

  const sx = (year: number) =>
    plotX0 + ((year - yearMin) / (yearMax - yearMin)) * (plotX1 - plotX0);
  const sy = (tK: number) =>
    plotY1 -
    ((Math.log10(tK) - LOG_T_MIN) / (LOG_T_MAX - LOG_T_MIN)) * (plotY1 - plotY0);

  return {
    plotX0,
    plotX1,
    plotY0,
    plotY1,
    ok,
    points: COLD_MILESTONES.map((m) => ({ x: sx(m.year), y: sy(m.tK) })),
    envelope: ENVELOPE.map((e) => ({
      x: sx(e.milestone.year),
      y: sy(e.envelopeK),
    })),
  };
}

function nearestMilestone(layout: Layout, x: number, y: number): number | null {
  let best: number | null = null;
  let bestD = 22; // px hit radius
  layout.points.forEach((p, i) => {
    const d = Math.hypot(p.x - x, p.y - y);
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  });
  return best;
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  W: number,
  H: number,
  layout: Layout,
  selected: number,
): void {
  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);
  if (!layout.ok) return;

  const { plotX0, plotX1, plotY0, plotY1, points } = layout;

  const syLog = (logT: number) =>
    plotY1 - ((logT - LOG_T_MIN) / (LOG_T_MAX - LOG_T_MIN)) * (plotY1 - plotY0);

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  drawSectionTitle(ctx, plotX0, PAD, "COLDEST ACHIEVED", tokens.textMute);

  // ── Decade gridlines ────────────────────────────────────────────────────
  ctx.font = FONT_HUD_SMALL;
  for (let d = 2; d >= -10; d -= 2) {
    const gy = syLog(d);
    if (gy < plotY0 - 2 || gy > plotY1 + 2) continue;
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(plotX0, gy);
    ctx.lineTo(plotX1, gy);
    ctx.stroke();

    ctx.fillStyle = tokens.textFaint;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(decadeLabel(d), plotX0 - 6, gy);
  }

  // ── The CMB reference line: the temperature of empty space ──────────────
  const cmbY = syLog(Math.log10(CMB_TEMPERATURE));
  ctx.strokeStyle = hexToRgba(tokens.amber, 0.75);
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(plotX0, cmbY);
  ctx.lineTo(plotX1, cmbY);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = tokens.amber;
  ctx.textAlign = "right";
  ctx.textBaseline = "bottom";
  ctx.fillText("2.725 K — deep space (CMB)", plotX1, cmbY - 3);

  // ── Axes ────────────────────────────────────────────────────────────────
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(plotX0, plotY0);
  ctx.lineTo(plotX0, plotY1);
  ctx.lineTo(plotX1, plotY1);
  ctx.stroke();

  ctx.fillStyle = tokens.textMute;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("year →", (plotX0 + plotX1) / 2, plotY1 + 7);

  // ── T = 0: the asymptote the curve never reaches ────────────────────────
  ctx.strokeStyle = hexToRgba(tokens.red, 0.85);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(plotX0, plotY1);
  ctx.lineTo(plotX1, plotY1);
  ctx.stroke();
  ctx.fillStyle = tokens.red;
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText("T = 0 — never reached", plotX0 + 4, plotY1 - 3);

  // ── The descent ─────────────────────────────────────────────────────────
  // The line is the record envelope, not a join-the-dots through every
  // milestone: dilution refrigeration (1965) and laser cooling (1997) both run
  // warmer than what came before, and connecting them directly would draw an
  // upward tick that never happened. The record only ever went down.
  ctx.strokeStyle = hexToRgba(tokens.cyan, 0.55);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  layout.envelope.forEach((p, i) =>
    i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y),
  );
  ctx.stroke();

  // Non-record milestones: a faint stem down to the envelope, so the point
  // reads as "this happened here, but the record was already lower".
  ctx.strokeStyle = hexToRgba(tokens.textFaint, 0.6);
  ctx.setLineDash([2, 3]);
  ctx.lineWidth = 1;
  ENVELOPE.forEach((e, i) => {
    if (e.isRecord) return;
    ctx.beginPath();
    ctx.moveTo(points[i].x, points[i].y);
    ctx.lineTo(layout.envelope[i].x, layout.envelope[i].y);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // ── Milestone markers ───────────────────────────────────────────────────
  points.forEach((p, i) => {
    const m = COLD_MILESTONES[i];
    const active = i === selected;
    const isRecord = ENVELOPE[i].isRecord;

    if (active) {
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 16);
      g.addColorStop(0, hexToRgba(tokens.cyan, 0.4));
      g.addColorStop(1, hexToRgba(tokens.cyan, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 16, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = active ? tokens.cyan : tokens.bg;
    ctx.strokeStyle = active
      ? tokens.cyan
      : isRecord
        ? tokens.textDim
        : hexToRgba(tokens.textFaint, 0.9);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(p.x, p.y, active ? 5 : isRecord ? 3.2 : 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Label the selected point, plus the final one for orientation. The first
    // point needs no label — it sits on the axis, which is already labelled.
    if (active || i === COLD_MILESTONES.length - 1) {
      ctx.font = FONT_HUD_SMALL;
      ctx.fillStyle = active ? tokens.cyan : tokens.textFaint;
      const label = `${m.year}  ${formatK(m.tK)}`;
      const nearRight = p.x > plotX1 - 90;
      ctx.textAlign = nearRight ? "right" : "left";
      // Flip the label below the marker when it would collide with the frame.
      const nearTop = p.y - 6 < plotY0 + 10;
      ctx.textBaseline = nearTop ? "top" : "bottom";
      ctx.fillText(
        label,
        p.x + (nearRight ? -8 : 8),
        p.y + (nearTop ? 6 : -6),
      );
    }
  });

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

/** Axis label for a decade exponent: 10² K … 10⁻¹⁰ K, in readable units. */
function decadeLabel(d: number): string {
  if (d === 0) return "1 K";
  if (d === 2) return "100 K";
  if (d === -2) return "10 mK";
  if (d === -4) return "100 µK";
  if (d === -6) return "1 µK";
  if (d === -8) return "10 nK";
  if (d === -10) return "100 pK";
  return `1e${d} K`;
}
