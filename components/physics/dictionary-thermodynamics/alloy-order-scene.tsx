"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { LinkedRow } from "@/components/physics/fluctuations-and-dissipation/noise-kit";
import { TRACE, drawTrace, inside, signed } from "@/components/physics/the-ising-model/ising-kit";
import { copperShare, isCopper } from "@/lib/physics/thermodynamics/dictionary-m7-3";
import { TC_2D, createIsingState, onsagerMagnetization, type IsingState } from "@/lib/physics/thermodynamics/ising";
import { sweepAt } from "@/lib/physics/thermodynamics/ising-figures";
import { createLattice2D } from "@/lib/physics/thermodynamics/lattice";
import { createRng, type Rng } from "@/lib/physics/thermodynamics/random";
import { hollowDot } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell } from "./m33-kit";
import { fillDot } from "./m62-kit";

const SIDE = 32;
const PACE = 60;
const RATIO = { min: 0.5, max: 1.8, step: 0.01, start: 0.8 } as const;
const VIEWS = ["atoms", "places"] as const;

interface Run {
  state: IsingState;
  rng: Rng;
  trace: number[];
  owed: number;
  sinceSample: number;
}
const newRun = (): Run => {
  const rng = createRng(1934);
  const state = createIsingState(createLattice2D(SIDE, SIDE), { j: 1, h: 0, temperature: 1 }, rng, "up");
  return { state, rng, trace: [1], owed: 0, sinceSample: 0 };
};

/**
 * Order parameter, dictionary figure: a flat model alloy of copper and zinc. The
 * share of copper says nothing about its order; the share of atoms in their own
 * places does. The atoms are drawn as they are, or by whether the place is right.
 */
export function AlloyOrderScene() {
  const t = useTranslations("scenes.alloyOrder");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 440, minHeight: 440, initialWidth: 640, fullView: "fill" });
  const [ratio, setRatio] = useState<number>(RATIO.start);
  const [view, setView] = useState<(typeof VIEWS)[number]>("atoms");
  const runRef = useRef<Run | null>(null);
  runRef.current ??= newRun();
  const temperature = ratio * TC_2D;
  const exact = onsagerMagnetization(temperature);

  const u = (n: number) => n * tokens.scale;
  const beside = width > u(560);
  const side = beside ? Math.min(height - u(16), width * 0.54) : Math.min(width - u(16), height - u(180));
  const left = beside ? u(8) : (width - side) / 2;
  const lattice = { left, right: left + side, top: u(8), bottom: u(8) + side };
  const plot = beside
    ? { left: lattice.right + u(40), right: width - u(12), top: u(32), bottom: height - u(28) }
    : { left: u(34), right: width - u(12), top: lattice.bottom + u(28), bottom: height - u(26) };
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (inside(lattice, x, y)) return "view";
    if (!inside(plot, x, y)) return null;
    const m = ((plot.top + plot.bottom) / 2 - y) / (((plot.bottom - plot.top) / 2) * 0.94);
    return exact > 0 && Math.abs(Math.abs(m) - exact) < 0.08 ? "exact" : "order";
  });

  const draw = () => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const { state, trace } = runRef.current!;
    const bounds = { width, height };
    const cell = side / SIDE;
    const r = cell * 0.36;
    for (let i = 0; i < state.size; i++) {
      const column = i % SIDE;
      const row = Math.floor(i / SIDE);
      const x = lattice.left + (column + 0.5) * cell;
      const y = lattice.top + (row + 0.5) * cell;
      const full = view === "atoms" ? isCopper(state.spins[i], column, row) : state.spins[i] === 1;
      if (full) fillDot(ctx, x, y, r, view === "atoms" ? tokens.amber : tokens.cyan);
      else hollowDot(ctx, x, y, r * 0.8, view === "atoms" ? tokens.textDim : tokens.magenta, tokens.bg1, Math.max(1, r * 0.35));
    }
    ctx.strokeStyle = activeKey === "view" ? tokens.textBright : tokens.axes;
    ctx.lineWidth = activeKey === "view" ? u(2) : 1;
    ctx.strokeRect(lattice.left, lattice.top, side, side);
    drawTrace(ctx, {
      plot, trace, title: t("traceTitle"), timeAxis: t("timeAxis"),
      level: exact > 0 ? { value: exact, name: t("exactLabel"), active: activeKey === "exact" } : undefined,
      active: activeKey === "order", tokens, bounds,
    });
    if (exact === 0) {
      drawLabel(ctx, t("noOrder"), plot.right - u(4), plot.top + u(8), { bounds, font: tokens.fontHudSmall, color: tokens.mint, align: "right", direction: "inherit" });
    }
  };

  const playback = useScenePlayback({
    elementRef: containerRef,
    draw,
    simulation: {
      step: (dt) => {
        const run = runRef.current!;
        run.owed += Math.min(dt, 0.05) * PACE;
        for (; run.owed >= 1; run.owed--) sweepAt(run.state, temperature, run.rng);
        run.sinceSample += dt;
        if (run.sinceSample < 1 / TRACE.perSecond) return;
        run.sinceSample = 0;
        run.trace.push(run.state.magnetization / run.state.size);
        if (run.trace.length > TRACE.samples) run.trace.shift();
      },
      reset: () => {
        runRef.current = newRun();
      },
      isDone: () => false,
    },
  });
  const { state } = runRef.current;
  const order = state.magnetization / state.size;

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { ratio: ratio.toFixed(2) })}>
      <ScenePanel>
        <SceneControls playback={playback} />
        <SceneReadout
          items={[
            { label: t("copper"), value: `${(100 * copperShare(state.spins, SIDE)).toFixed(0)}%`, color: "var(--color-amber)", guideKey: "copper" },
            { label: t("right"), value: `${(50 * (1 + order)).toFixed(0)}%`, guideKey: "right" },
            { label: t("order"), value: signed(order, 2), color: "var(--color-cyan)", guideKey: "order" },
            { label: t("exact"), value: exact > 0 ? `±${exact.toFixed(2)}` : "0", color: "var(--color-mint)", guideKey: "exact" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={ratio} min={RATIO.min} max={RATIO.max} step={RATIO.step} onChange={setRatio} display={`${ratio.toFixed(2)} T_c`} />
        <ChoiceRow guideKey="view" label={t("view")} options={VIEWS.map((key) => ({ key, label: t(key) }))} value={view} onChange={setView} />
        <LinkedRow guideKey="again">
          <Button onClick={playback.replay}>{t("again")}</Button>
        </LinkedRow>
      </SceneControlGroup>
    </SceneShell>
  );
}
