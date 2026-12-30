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
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { K_B } from "@/lib/physics/thermodynamics/distributions";
import { energyStdDev, relativeEnergyFluctuation } from "@/lib/physics/thermodynamics/fluctuations";
import { ENERGY_TRACE, rmsUpTo, unitEnergyTrace } from "@/lib/physics/thermodynamics/noise-figures";
import { LinkedRow, powerOf10, scientific } from "./noise-kit";

/** Relaxation times per second of the reader. */
const PACE = 3;
/** Half the height of the fixed scale: 35 % of the mean energy. */
const FIXED = 0.35;
/** Half the height of the scale that follows the spread, in spreads. */
const FOLLOW = 4.2;
const { duration: DURATION, perTime: PER_TIME, temperature: T, logN: LOG_N } = ENERGY_TRACE;
/** The graph of spread against number, both as powers of ten. */
const GRAPH = { x: [0, 24], y: [-13, 0] } as const;

/** Three figures as a percentage where that is readable, else as a power of ten. */
const share = (v: number) => (v >= 1e-4 ? `${Number((v * 100).toPrecision(2))}%` : scientific(v));

/**
 * FIG.23a — the energy of N atoms of a gas in a heat bath. One seeded trace,
 * scaled by √(2/3N), on a fixed scale or on one that follows the spread, beside
 * the spread against N on powers of ten.
 */
export function FluctuationScalingScene() {
  const t = useTranslations("scenes.fluctuationScaling");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: 420,
    minHeight: 400,
    fullView: "fill",
  });
  const [logN, setLogN] = useState<number>(LOG_N.start);
  const [follow, setFollow] = useState(false);
  const [run, setRun] = useState(0);

  const atoms = 10 ** logN;
  const spread = relativeEnergyFluctuation(atoms);
  const trace = useMemo(() => unitEnergyTrace(run), [run]);

  // ---- Layout: trace and graph side by side, or one above the other ----
  const u = (n: number) => n * tokens.scale;
  const beside = width > u(560);
  const trim = { left: u(44), right: u(14), top: u(28), foot: u(38) };
  const tracePlot = beside
    ? { left: trim.left, right: width * 0.6, top: trim.top, bottom: height - trim.foot }
    : { left: trim.left, right: width - trim.right, top: trim.top, bottom: height * 0.53 - trim.foot };
  const graph = {
    left: (beside ? tracePlot.right : 0) + u(52),
    right: width - trim.right,
    top: beside ? trim.top : height * 0.53 + trim.top,
    bottom: height - trim.foot,
  };
  const half = follow ? FOLLOW * spread : FIXED;
  const middle = (tracePlot.top + tracePlot.bottom) / 2;
  const toX = (time: number) => tracePlot.left + (time / DURATION) * (tracePlot.right - tracePlot.left);
  const toY = (deviation: number) => middle - (deviation / half) * ((tracePlot.bottom - tracePlot.top) / 2);
  const graphX = (log: number) =>
    graph.left + ((log - GRAPH.x[0]) / (GRAPH.x[1] - GRAPH.x[0])) * (graph.right - graph.left);
  const graphY = (log: number) =>
    graph.bottom - ((log - GRAPH.y[0]) / (GRAPH.y[1] - GRAPH.y[0])) * (graph.bottom - graph.top);
  const lawAt = (log: number) => Math.log10(relativeEnergyFluctuation(10 ** log));
  /** Deviation at a time, as a share of the mean, on the line between two samples. */
  const deviationAt = (time: number) => {
    const f = Math.min(time * PER_TIME, trace.length - 1);
    const i = Math.min(Math.floor(f), trace.length - 2);
    return (trace[i] + (f - i) * (trace[i + 1] - trace[i])) * spread;
  };
  const clock = useRef(0);

  const inside = (p: typeof graph, x: number, y: number) => x >= p.left && x <= p.right && y >= p.top && y <= p.bottom;
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(graph, x, y)) return "atoms";
    if (!inside(tracePlot, x, y)) return null;
    const time = ((x - tracePlot.left) / (tracePlot.right - tracePlot.left)) * DURATION;
    if (time <= clock.current && Math.abs(toY(deviationAt(time)) - y) < u(9)) return "measured";
    return Math.abs(y - middle) <= Math.abs(toY(spread) - middle) + u(4) ? "spread" : "measured";
  });

  const draw = (seconds: number) => {
    const now = Math.min(DURATION, seconds * PACE);
    clock.current = now;
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
    const title = { bounds, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit" } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const dot = (x: number, y: number, r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    // ---- The trace: grid, band of one spread, energy ----
    drawLabel(ctx, t(follow ? "followTitle" : "fixedTitle"), (tracePlot.left + tracePlot.right) / 2, u(14), {
      ...title,
      align: "center",
    });
    const ticks = follow
      ? ([[3, "+3σ"], [0, "0"], [-3, "−3σ"]] as const).map(([n, text]) => [n * spread, text] as const)
      : ([[0.2, "+20%"], [0, "0"], [-0.2, "−20%"]] as const);
    ctx.lineWidth = 1;
    for (const [value, text] of ticks) {
      ctx.strokeStyle = tokens.grid;
      line(tracePlot.left, toY(value), tracePlot.right, toY(value));
      drawLabel(ctx, text, tracePlot.left - u(6), toY(value), { ...small, align: "right" });
    }
    const band = Math.abs(toY(spread) - middle);
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "spread" ? 0.32 : 0.17);
    ctx.fillRect(tracePlot.left, middle - band, tracePlot.right - tracePlot.left, 2 * band);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "spread" ? 2 : 1);
    ctx.setLineDash([u(5), u(4)]);
    line(tracePlot.left, middle - band, tracePlot.right, middle - band);
    line(tracePlot.left, middle + band, tracePlot.right, middle + band);
    ctx.setLineDash([]);
    ctx.save();
    ctx.beginPath();
    ctx.rect(tracePlot.left, tracePlot.top, tracePlot.right - tracePlot.left, tracePlot.bottom - tracePlot.top);
    ctx.clip();
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "measured" ? 2.4 : 1.6);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(trace[0] * spread));
    for (let i = 1; i <= Math.floor(now * PER_TIME); i++) ctx.lineTo(toX(i / PER_TIME), toY(trace[i] * spread));
    ctx.lineTo(toX(now), toY(deviationAt(now)));
    ctx.stroke();
    ctx.restore();
    dot(toX(now), toY(deviationAt(now)), u(3.5), tokens.cyan);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    line(tracePlot.left, tracePlot.top, tracePlot.left, tracePlot.bottom);
    line(tracePlot.left, tracePlot.bottom, tracePlot.right, tracePlot.bottom);
    for (let s = 0; s <= DURATION; s += 20) {
      line(toX(s), tracePlot.bottom, toX(s), tracePlot.bottom + u(4));
      drawLabel(ctx, String(s), toX(s), tracePlot.bottom + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, t("timeAxis"), (tracePlot.left + tracePlot.right) / 2, tracePlot.bottom + u(27), {
      ...small,
      align: "center",
      direction: "inherit",
    });

    // ---- Spread against number, powers of ten on both axes ----
    drawLabel(ctx, t("graphTitle"), (graph.left + graph.right) / 2, graph.top - u(14), { ...title, align: "center" });
    for (const y of [0, -4, -8, -12]) {
      ctx.strokeStyle = tokens.grid;
      line(graph.left, graphY(y), graph.right, graphY(y));
      drawLabel(ctx, powerOf10(y), graph.left - u(6), graphY(y), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(graph.left, graph.top, graph.left, graph.bottom);
    line(graph.left, graph.bottom, graph.right, graph.bottom);
    for (const x of [5, 10, 15, 20]) {
      line(graphX(x), graph.bottom, graphX(x), graph.bottom + u(4));
      drawLabel(ctx, powerOf10(x), graphX(x), graph.bottom + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, t("atomsAxis"), (graph.left + graph.right) / 2, graph.bottom + u(27), {
      ...small,
      align: "center",
      direction: "inherit",
    });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "atoms" || activeKey === "spread" ? 3 : 2);
    line(graphX(0), graphY(lawAt(0)), graphX(24), graphY(lawAt(24)));
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(3)]);
    line(graphX(logN), graphY(lawAt(logN)), graphX(logN), graph.bottom);
    line(graphX(logN), graphY(lawAt(logN)), graph.left, graphY(lawAt(logN)));
    ctx.setLineDash([]);
    dot(graphX(logN), graphY(lawAt(logN)), u(activeKey === "atoms" ? 6 : 4.5), tokens.amber);

    // ---- Measurement at the pointer ----
    if (pointer && inside(tracePlot, pointer.x, pointer.y)) {
      const time = ((pointer.x - tracePlot.left) / (tracePlot.right - tracePlot.left)) * DURATION;
      if (time <= now) {
        const v = deviationAt(time);
        const y = Math.min(Math.max(toY(v), tracePlot.top), tracePlot.bottom);
        ctx.strokeStyle = tokens.cyan;
        ctx.setLineDash([u(4), u(3)]);
        line(toX(time), y, toX(time), tracePlot.bottom);
        line(toX(time), y, tracePlot.left, y);
        ctx.setLineDash([]);
        dot(toX(time), y, u(4), tokens.cyan);
        const sign = v < 0 ? "−" : "+";
        drawLabel(
          ctx,
          follow ? `${sign}${Math.abs(v / spread).toFixed(1)}σ` : `${sign}${share(Math.abs(v))}`,
          toX(time),
          y - u(14),
          { ...plate, color: tokens.cyan, align: "center" },
        );
        drawLabel(ctx, time.toFixed(0), toX(time), tracePlot.bottom + u(12), { ...plate, color: tokens.cyan, align: "center" });
      }
    } else if (pointer && inside(graph, pointer.x, pointer.y)) {
      const log = GRAPH.x[0] + ((pointer.x - graph.left) / (graph.right - graph.left)) * (GRAPH.x[1] - GRAPH.x[0]);
      const y = graphY(lawAt(log));
      dot(graphX(log), y, u(3.5), tokens.textBright);
      drawLabel(ctx, `N = ${powerOf10(Math.round(log))}: ${scientific(relativeEnergyFluctuation(10 ** Math.round(log)))}`, graph.right, graph.top + u(12), {
        ...plate,
        color: tokens.textBright,
        align: "right",
      });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION / PACE });
  const seen = playback.time * PACE * PER_TIME;
  const measured = rmsUpTo(trace, seen) * spread;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { n: powerOf10(logN) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="run" />
          <SceneReadout
            items={[
              { label: t("spread"), value: share(spread), color: "var(--color-amber)", guideKey: "spread" },
              {
                label: t("measured"),
                value: seen >= 1 ? share(measured) : "—",
                color: "var(--color-cyan)",
                guideKey: "measured",
              },
              { label: t("joules"), value: `${scientific(energyStdDev(T, 1.5 * atoms * K_B))} J`, guideKey: "joules" },
              { label: t("mean"), value: `${scientific(1.5 * atoms * K_B * T)} J`, guideKey: "mean" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("atoms")}
            guideKey="atoms"
            value={logN}
            min={LOG_N.min}
            max={LOG_N.max}
            step={1}
            onChange={setLogN}
            display={powerOf10(logN)}
          />
          <LinkedRow guideKey="scale">
            <Button active={!follow} aria-pressed={!follow} onClick={() => setFollow(false)}>
              {t("fixed")}
            </Button>
            <Button active={follow} aria-pressed={follow} onClick={() => setFollow(true)}>
              {t("follow")}
            </Button>
          </LinkedRow>
          <LinkedRow guideKey="fresh">
            <Button onClick={() => setRun((n) => n + 1)}>{t("fresh")}</Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
