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
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { strokeLine } from "@/components/physics/dictionary-thermodynamics/heat-kit";
import { stairTerms, stairTotal, thermalEnergyMeV } from "@/lib/physics/thermodynamics/partition-figures";

/** Top of the energy axis, meV. */
const E_TOP = 500;
/** The sum axis takes the first of these ends that leaves room beyond Z. */
const SUM_ENDS = [2.5, 5, 12] as const;

/** A share or a weight, with the figures that matter: 0.38, 0.0021, "< 0.0001". */
const small = (v: number) => (v >= 0.01 ? v.toFixed(2) : v >= 0.0001 ? v.toFixed(4) : "< 0.0001");

/**
 * FIG.21a: the partition function of evenly spaced levels as a staircase. Each
 * state is a bar at its energy, as long as its Boltzmann factor, and begins
 * where the bar below it ended. The last end is Z.
 */
export function SumOverStatesScene() {
  const t = useTranslations("scenes.sumOverStates");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.56, maxHeight: 400, minHeight: 310, fullView: "fill" });
  const [spacing, setSpacing] = useState(25);
  const [temperature, setTemperature] = useState(300);

  const kT = thermalEnergyMeV(temperature);
  const total = stairTotal(spacing, temperature);
  const terms = stairTerms(spacing, temperature, E_TOP);
  const sumEnd = SUM_ENDS.find((end) => total <= end * 0.92) ?? SUM_ENDS[2];

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(36), right: width - u(14), top: u(30), bottom: height - u(46) };
  /** Height of E = 0, a little above the axis, where the terms lie end to end. */
  const ground = plot.bottom - u(14);
  const toX = (sum: number) => plot.left + (sum / sumEnd) * (plot.right - plot.left);
  const toY = (energy: number) => ground - (energy / E_TOP) * (ground - plot.top);

  /** Number of the state whose level is nearest to a height, or −1. */
  const stateAt = (y: number) => {
    const n = Math.round(((ground - y) / (ground - plot.top)) * (E_TOP / spacing));
    return n >= 0 && n < terms.length ? n : -1;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < plot.left || x > plot.right || y < plot.top || y > plot.bottom) return null;
    if (y > ground + u(4)) return "total";
    const n = stateAt(y);
    const term = terms[n];
    if (term && Math.abs(y - toY(term.energy)) < u(6) && x >= toX(term.from) - u(4) && x <= toX(term.to) + u(4)) {
      return n === 0 ? "lowest" : n === 1 ? "next" : "states";
    }
    if (Math.abs(x - toX(total)) < u(7)) return "total";
    if (Math.abs(y - toY(kT)) < u(6)) return "thermal";
    return "states";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const note = { bounds: { width, height }, color: tokens.textLabel, font: tokens.fontHudSmall, scale: tokens.scale } as const;
    const prose = { ...note, direction: "inherit" } as const;

    // ---- Every level, across the whole graph ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = on("spacing") ? hexToRgba(tokens.cyan, 0.45) : tokens.grid;
    for (const { energy } of terms) strokeLine(ctx, plot.left, toY(energy), plot.right, toY(energy));

    // ---- Axes ----
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, plot.left, plot.top, plot.left, plot.bottom);
    strokeLine(ctx, plot.left, plot.bottom, plot.right, plot.bottom);
    for (const energy of [0, 100, 200, 300, 400, 500]) {
      strokeLine(ctx, plot.left - u(3), toY(energy), plot.left, toY(energy));
      drawLabel(ctx, String(energy), plot.left - u(5), toY(energy), { ...note, align: "right", margin: 1 });
    }
    const sums = niceTicks(0, sumEnd, 5);
    for (const s of sums.ticks) {
      strokeLine(ctx, toX(s), plot.bottom, toX(s), plot.bottom + u(4));
      drawLabel(ctx, formatTick(s, sums.step), toX(s), plot.bottom + u(13), { ...note, align: "center" });
    }
    drawLabel(ctx, "E (meV)", u(4), u(12), note);
    drawLabel(ctx, t("sumAxis"), (plot.left + plot.right) / 2, plot.bottom + u(32), { ...prose, align: "center" });

    // ---- k_BT on the energy axis ----
    const thermalOn = on("thermal") || on("temperature");
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(thermalOn ? 2.25 : 1.25);
    ctx.setLineDash([u(6), u(4)]);
    strokeLine(ctx, plot.left, toY(kT), plot.right, toY(kT));

    // ---- Z, where the staircase ends ----
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("total") ? 2.25 : 1.25);
    strokeLine(ctx, toX(total), plot.top, toX(total), plot.bottom);
    ctx.setLineDash([]);

    // ---- The staircase, and its shadow on the axis: the terms end to end ----
    const bar = Math.min(u(5), Math.max(u(2), (toY(0) - toY(spacing)) * 0.55));
    const focus = on("lowest") ? 0 : on("next") ? 1 : -1;
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    for (let n = 1; n < terms.length; n++) strokeLine(ctx, toX(terms[n].from), toY(terms[n - 1].energy), toX(terms[n].from), toY(terms[n].energy));
    terms.forEach((term, n) => {
      ctx.fillStyle = hexToRgba(n === 0 ? tokens.mint : tokens.cyan, focus >= 0 && focus !== n ? 0.35 : 1);
      ctx.fillRect(toX(term.from), toY(term.energy) - bar / 2, Math.max(toX(term.to) - toX(term.from), 1), bar);
      ctx.fillStyle = hexToRgba(n === 0 ? tokens.mint : tokens.cyan, focus === n ? 1 : n % 2 === 0 ? 0.75 : 0.35);
      ctx.fillRect(toX(term.from), plot.bottom - u(8), toX(term.to) - toX(term.from), u(8));
    });

    // ---- Names ----
    drawLabel(ctx, `Z = ${total.toFixed(2)}`, toX(total), u(12), { ...note, color: tokens.mint, align: "center" });
    drawLabel(ctx, "k_BT", plot.right, toY(kT) - u(9), { ...note, color: tokens.amber, align: "right", plate: tokens.bg });

    // ---- The state at the pointer ----
    if (pointer && pointer.x >= plot.left && pointer.x <= plot.right && pointer.y >= plot.top && pointer.y <= ground + u(4)) {
      const term = terms[stateAt(pointer.y)];
      if (term) {
        const y = toY(term.energy);
        ctx.strokeStyle = tokens.textBright;
        ctx.setLineDash([u(4), u(3)]);
        strokeLine(ctx, toX(term.from), y, toX(term.from), plot.bottom);
        strokeLine(ctx, toX(term.to), y, toX(term.to), plot.bottom);
        ctx.setLineDash([]);
        const text = `E = ${term.energy} meV · e^(−E/kT) = ${small(term.weight)}`;
        drawLabel(ctx, text, pointer.x, y - u(14), { ...note, color: tokens.textBright, plate: tokens.bg1, align: "center" });
      }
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
              { label: "Z", value: total.toFixed(2), color: "var(--color-mint)", guideKey: "total" },
              { label: "k_BT", value: `${kT.toFixed(1)} meV`, color: "var(--color-amber)", guideKey: "thermal" },
              { label: t("next"), value: small(terms[1].weight), color: "var(--color-cyan)", guideKey: "next" },
              { label: t("lowest"), value: `${(100 / total).toFixed(total < 1.01 ? 2 : 0)} %`, color: "var(--color-mint)", guideKey: "lowest" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("spacing")}
            guideKey="spacing"
            value={spacing}
            min={10}
            max={200}
            step={5}
            onChange={setSpacing}
            display={`${spacing} meV`}
          />
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={temperature}
            min={100}
            max={1200}
            step={10}
            onChange={setTemperature}
            display={`${temperature} K`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
