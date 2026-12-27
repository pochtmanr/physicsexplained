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
import { TOUR, sharings, tour, tourAt, tourShares, type HopRule } from "@/lib/physics/thermodynamics/dictionary-m4-1";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";

const NAMES = ["A", "B", "C"] as const;
const RULES: readonly HopRule[] = ["fair", "cut", "loaded"];
const share = (s: number) => `${(s * 100).toFixed(s >= 0.0995 ? 1 : 2)} %`;

/**
 * Fundamental postulate, dictionary figure: quanta hop at random among three
 * oscillators, and one bar for each microstate counts the time spent there.
 * Fair hops level the bars; a cut-off oscillator or a loaded rule does not.
 */
export function EqualVisitsScene() {
  const t = useTranslations("scenes.equalVisits");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56, maxHeight: 420, minHeight: 350, initialWidth: 640, fullView: "fill",
  });
  const [q, setQ] = useState<number>(TOUR.maxQuanta);
  const [rule, setRule] = useState<HopRule>("fair");
  const states = useMemo(() => sharings(q), [q]);
  const expected = useMemo(() => tourShares(q, rule), [q, rule]);
  const run = useMemo(() => tour(q, rule), [q, rule]);

  // ---- Layout: the oscillators, then one bar for each microstate ----
  const u = (v: number) => v * tokens.scale;
  const stack = { top: u(8), height: Math.max(u(60), height * 0.2) };
  const plotOf = (max: number): Plot => ({
    left: u(38), right: width - u(8), top: stack.top + stack.height + u(44), bottom: height - u(68), x: [0, states.length], y: [0, max],
  });
  const frame = plotOf(1);
  const pitch = (frame.right - frame.left) / states.length;
  const barAt = (x: number) => Math.min(states.length - 1, Math.max(0, Math.floor((x - frame.left) / pitch)));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < stack.top + stack.height + u(18)) return "now";
    if (x < frame.left) return null;
    if (y > frame.bottom) return "visited";
    return inPlot(frame, x, y) ? "expected" : null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, align: "center" } as const;
    const { steps, at, visits } = tourAt(run, time);

    // ---- The three oscillators, with their quanta stacked ----
    const step = stack.height / TOUR.maxQuanta;
    const gap = Math.min(u(110), width / 3.4);
    const floor = stack.top + stack.height;
    NAMES.forEach((name, i) => {
      const x = width / 2 + (i - 1) * gap;
      const half = Math.min(gap * 0.32, u(30));
      ctx.strokeStyle = activeKey === "now" ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(1.5);
      strokeLine(ctx, x - half, floor, x + half, floor);
      ctx.fillStyle = tokens.amber;
      for (let k = 0; k < states[at][i]; k++) ctx.fillRect(x - half * 0.8, floor - (k + 1) * step + u(1.5), half * 1.6, step - u(2.5));
      drawLabel(ctx, name, x, floor + u(11), { ...small, color: tokens.textDim });
    });
    if (rule === "cut") {
      ctx.strokeStyle = tokens.red;
      ctx.lineWidth = u(3);
      strokeLine(ctx, width / 2 + gap / 2, stack.top, width / 2 + gap / 2, floor + u(4));
    }

    // ---- Time spent in each microstate ----
    const peak = visits.reduce((m, v) => Math.max(m, v), 0) / steps;
    const plot = plotOf(Math.max(1.2 * Math.max(...expected), 1.05 * peak));
    const ys = niceTicks(0, plot.y[1] * 100, Math.max(2, Math.min(5, (plot.bottom - plot.top) / u(30))));
    drawGraphFrame(ctx, tokens, plot, {
      bounds, xTicks: [], yTicks: ys.ticks.map((v) => ({ at: v / 100, text: formatTick(v, ys.step) })), yName: t("shareAxis"),
    });
    states.forEach((s, i) => {
      const x = plot.left + i * pitch;
      const y = toY(plot, visits[i] / steps);
      ctx.fillStyle = hexToRgba(i === at ? tokens.amber : tokens.cyan, i === at ? 0.95 : activeKey === "visited" ? 0.8 : 0.55);
      ctx.fillRect(x + pitch * 0.12, y, pitch * 0.76, plot.bottom - y);
      s.forEach((k, row) => drawLabel(ctx, String(k), x + pitch / 2, plot.bottom + u(13 + 13 * row), {
        ...small, color: i === at ? tokens.amber : visits[i] > 0 ? tokens.textDim : tokens.textLabel, margin: 0,
      }));
    });
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "expected" ? 3 : 1.6);
    expected.forEach((e, i) => strokeLine(ctx, plot.left + i * pitch, toY(plot, e), plot.left + (i + 1) * pitch, toY(plot, e)));
    NAMES.forEach((name, row) => drawLabel(ctx, name, plot.left - u(6), plot.bottom + u(13 + 13 * row), { ...small, align: "right" }));
    drawLabel(ctx, t("stateAxis"), (plot.left + plot.right) / 2, plot.bottom + u(56), { ...small, direction: "inherit" });
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const i = barAt(pointer.x);
      const read = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      const x = plot.left + (i + 0.5) * pitch;
      drawLabel(ctx, share(visits[i] / steps), x, plot.top + u(9), { ...read, color: tokens.cyan });
      drawLabel(ctx, share(expected[i]), x, plot.top + u(27), { ...read, color: tokens.mint });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: TOUR.duration });
  const now = tourAt(run, playback.time);
  const seen = now.visits.filter((v) => v > 0);
  const open = expected.filter((e) => e > 0);
  const [low, high] = [Math.min(...open), Math.max(...open)];

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { n: states.length })}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" />
        <SceneReadout
          items={[
            { label: t("now"), value: states[now.at].join(" + "), color: "var(--color-amber)", guideKey: "now" },
            { label: t("steps"), value: now.steps.toLocaleString("en-US"), guideKey: "steps" },
            { label: t("visited"), value: `${seen.length} / ${states.length}`, color: "var(--color-cyan)", guideKey: "visited" },
            { label: t("expected"), value: high - low < 1e-9 ? share(low) : `${share(low)} – ${share(high)}`, color: "var(--color-mint)", guideKey: "expected" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow
          guideKey="rule"
          label={t("rule")}
          value={rule}
          onChange={setRule}
          options={RULES.map((key) => ({ key, label: t(key) }))}
        />
        <SceneSlider label={t("quanta")} guideKey="quanta" value={q} min={1} max={TOUR.maxQuanta} step={1} onChange={setQ} />
      </SceneControlGroup>
    </SceneShell>
  );
}
