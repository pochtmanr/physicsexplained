"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  drawArrow,
  drawFocusRing,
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
  limitCycle,
  oscillatorAcceleration,
  oscillatorPath,
  oscillatorPattern,
  springEnergyRatio,
  stateOnPath,
  type Oscillator,
  type OscillatorKind,
  type PhasePath,
  type PhasePoint,
} from "@/lib/physics/phase-portrait";

/** One swing of the bare spring takes 2 s. */
const OMEGA_0 = Math.PI;
/** Length of a run and of the time axis, s. */
const DURATION = 12;
/** Half-ranges of the portrait, cm and cm/s. */
const X_RANGE = 5;
const V_RANGE = 5 * OMEGA_0;
const MAX_STRENGTH = 2.5;
/** Canvas width (at scale 1) from which the time graph goes beside the portrait. */
const SIDE_BY_SIDE_WIDTH = 560;
/** Every n-th sample of a path is drawn. */
const STRIDE = 4;

/** The two masses: one let go far from rest, one near it. */
const STARTS: readonly PhasePoint[] = [
  { x: 4, v: 0 },
  { x: 1, v: 0 },
];

const SYSTEM_IDS = ["none", "light", "heavy", "driven"] as const;
type SystemId = (typeof SYSTEM_IDS)[number];
const SYSTEMS: Record<SystemId, { kind: OscillatorKind; strength: number }> = {
  none: { kind: "friction", strength: 0 },
  light: { kind: "friction", strength: 0.2 },
  heavy: { kind: "friction", strength: 2.5 },
  driven: { kind: "selfDriven", strength: 0.5 },
};

/** Fixed decimals without a "-0.00". */
const fixed = (n: number, digits: number) =>
  (Math.abs(n) < 0.5 * 10 ** -digits ? 0 : n).toFixed(digits);

/**
 * Two masses on equal springs, started at different distances, in one phase
 * portrait and against time. Friction turns the closed loops into spirals to
 * a point; a drive of its own sends both to one and the same loop.
 */
export function PhasePortraitDampingScene() {
  const t = useTranslations("scenes.phasePortraitDamping");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.3 : 0.56,
    maxHeight: tall ? 500 : 380,
    minHeight: tall ? 430 : 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = width < u(SIDE_BY_SIDE_WIDTH);
  useEffect(() => setTall(stacked), [stacked]);

  const [system, setSystem] = useState(SYSTEMS.light);
  const oscillator: Oscillator = useMemo(() => ({ ...system, omega0: OMEGA_0 }), [system]);
  const paths = useMemo(
    () => STARTS.map((start) => oscillatorPath(start, oscillator, DURATION)),
    [oscillator],
  );
  const cycle = useMemo(() => limitCycle(oscillator), [oscillator]);
  const { props: systemLink } = useFigureLinkTarget("system", "scene");

  // ---- Layout: portrait beside or above the time graph ----
  const gutter = u(42);
  const right = u(16);
  const titleRow = u(28);
  const tickRow = u(24);
  const phaseH = stacked ? height * 0.6 : height;
  const phase = {
    x: gutter,
    y: titleRow,
    w: (stacked ? width : width * 0.5) - gutter - right,
    h: phaseH - titleRow - tickRow,
  };
  const graphLeft = stacked ? 0 : width * 0.5;
  const graphTop = stacked ? phaseH : 0;
  const graph = {
    x: graphLeft + gutter,
    y: graphTop + titleRow,
    w: width - graphLeft - gutter - right,
    h: height - graphTop - titleRow - tickRow,
  };
  type Box = typeof phase;
  const inBox = (b: Box, px: number, py: number) =>
    px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h;
  const toPx = (p: PhasePoint) => ({
    x: phase.x + phase.w / 2 + (p.x / X_RANGE) * (phase.w / 2),
    y: phase.y + phase.h / 2 - (p.v / V_RANGE) * (phase.h / 2),
  });
  const timeX = (time: number) => graph.x + (time / DURATION) * graph.w;
  const graphY = (x: number) => graph.y + graph.h / 2 - (x / X_RANGE) * (graph.h / 2);
  const toTime = (px: number) => ((px - graph.x) / graph.w) * DURATION;

  const getTimeRef = useRef<() => number>(() => 0);

  const hover = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (inBox(phase, px, py)) {
      const now = getTimeRef.current();
      for (const [i, path] of paths.entries()) {
        const p = toPx(stateOnPath(path, now));
        if (Math.hypot(px - p.x, py - p.y) <= reach) return i === 0 ? "outer" : "inner";
      }
      const onCycle = cycle.some((p, i) => {
        if (i % STRIDE) return false;
        const at = toPx(p);
        return Math.hypot(px - at.x, py - at.y) <= reach;
      });
      return onCycle ? "limitCycle" : "pattern";
    }
    if (inBox(graph, px, py)) {
      const gaps = paths.map((path) => Math.abs(py - graphY(stateOnPath(path, toTime(px)).x)));
      if (Math.min(...gaps) > reach) return null;
      return gaps[0]! <= gaps[1]! ? "outer" : "inner";
    }
    return null;
  });
  const { activeKey, pointer } = hover;
  const focused = activeKey === "outer" ? 0 : activeKey === "inner" ? 1 : null;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
      const colors = [tokens.cyan, tokens.amber];
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };

      // ---- Grids ----
      const xTicks = [-4, -2, 0, 2, 4];
      const vTicks = [-10, 0, 10];
      const graphTicks = graph.h > u(90) ? xTicks : [-4, 0, 4];
      const timeStep = graph.w < u(200) ? 4 : 2;
      const times = Array.from({ length: DURATION / timeStep + 1 }, (_, i) => i * timeStep);
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      for (const x of xTicks) {
        const at = toPx({ x, v: 0 }).x;
        line(at, phase.y, at, phase.y + phase.h);
      }
      for (const v of vTicks) {
        const at = toPx({ x: 0, v }).y;
        line(phase.x, at, phase.x + phase.w, at);
      }
      for (const x of graphTicks) line(graph.x, graphY(x), graph.x + graph.w, graphY(x));
      for (const at of times) line(timeX(at), graph.y, timeX(at), graph.y + graph.h);
      const centre = toPx({ x: 0, v: 0 });
      ctx.strokeStyle = tokens.gridHeavy;
      line(phase.x, centre.y, phase.x + phase.w, centre.y);
      line(centre.x, phase.y, centre.x, phase.y + phase.h);
      line(graph.x, graphY(0), graph.x + graph.w, graphY(0));
      line(graph.x, graph.y, graph.x, graph.y + graph.h);

      // ---- Flow: which way any state moves next ----
      const flowFocused =
        activeKey === "pattern" || activeKey === "strength" || activeKey === "system";
      const arrow = hexToRgba(tokens.axes, flowFocused ? 0.9 : 0.5);
      const columns = Math.max(6, 2 * Math.round(phase.w / u(64)));
      const rows = Math.max(6, 2 * Math.round(phase.h / u(64)));
      // Even counts keep the grid off both axes.
      for (let i = 0; i < columns; i++) {
        for (let j = 0; j < rows; j++) {
          const p = {
            x: X_RANGE * ((2 * i + 1) / columns - 1),
            v: V_RANGE * ((2 * j + 1) / rows - 1),
          };
          const dx = (p.v / X_RANGE) * (phase.w / 2);
          const dy = (-oscillatorAcceleration(p, oscillator) / V_RANGE) * (phase.h / 2);
          const k = u(6) / (Math.hypot(dx, dy) || 1);
          const at = toPx(p);
          drawArrow(
            ctx,
            at.x - dx * k,
            at.y - dy * k,
            at.x + dx * k,
            at.y + dy * k,
            arrow,
            u(1),
            u(5),
          );
        }
      }

      // ---- The loop both paths end on ----
      if (cycle.length > 0) {
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = u(activeKey === "limitCycle" ? 4 : 2);
        ctx.setLineDash([u(5), u(4)]);
        ctx.beginPath();
        for (let i = 0; i < cycle.length; i += STRIDE) {
          const p = toPx(cycle[i]!);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // ---- Paths, in the portrait and against time ----
      const trace = (
        path: PhasePath,
        until: number,
        place: (p: PhasePoint, at: number) => { x: number; y: number },
      ) => {
        ctx.beginPath();
        const end = Math.min(Math.floor(until / path.dt), path.points.length - 1);
        for (let i = 0; i <= end; i += STRIDE) {
          const { x, y } = place(path.points[i]!, i * path.dt);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const last = place(stateOnPath(path, until), until);
        ctx.lineTo(last.x, last.y);
        ctx.stroke();
      };
      const onGraph = (p: PhasePoint, at: number) => ({ x: timeX(at), y: graphY(p.x) });
      paths.forEach((path, i) => {
        const color = colors[i]!;
        const dim = focused !== null && focused !== i ? 0.35 : 1;
        ctx.strokeStyle = hexToRgba(color, 0.3 * dim);
        ctx.lineWidth = u(1);
        trace(path, DURATION, toPx);
        trace(path, DURATION, onGraph);
        ctx.strokeStyle = hexToRgba(color, dim);
        ctx.lineWidth = u(focused === i ? 3 : 2);
        trace(path, time, toPx);
        trace(path, time, onGraph);
      });

      // Cursor and points
      const scrubbing = activeKey === "scrub";
      ctx.strokeStyle = scrubbing ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(scrubbing ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      line(timeX(time), graph.y, timeX(time), graph.y + graph.h);
      ctx.setLineDash([]);
      paths.forEach((path, i) => {
        const s = stateOnPath(path, time);
        for (const p of [toPx(s), onGraph(s, time)]) {
          ctx.fillStyle = colors[i]!;
          ctx.beginPath();
          ctx.arc(p.x, p.y, u(5), 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = tokens.bg;
          ctx.lineWidth = u(1);
          ctx.stroke();
          if (focused === i) drawFocusRing(ctx, p.x, p.y, u(9), colors[i]!, scale);
        }
      });

      // ---- Labels ----
      const title = { bounds, color: tokens.textDim, font: tokens.fontLabel } as const;
      drawLabel(ctx, t("phaseTitle"), phase.x, phase.y - u(14), { ...title, direction: "inherit" });
      drawLabel(ctx, t("graphTitle"), graph.x, graph.y - u(14), { ...title, direction: "inherit" });
      for (const v of vTicks) {
        drawLabel(ctx, String(v), phase.x - u(6), toPx({ x: 0, v }).y, { ...small, align: "right" });
      }
      const unit = (value: number, last: number, name: string) =>
        value === last ? `${value} ${name}` : String(value);
      for (const x of xTicks) {
        drawLabel(ctx, unit(x, 4, "cm"), toPx({ x, v: 0 }).x, phase.y + phase.h + u(12), {
          ...small,
          align: "center",
        });
      }
      for (const x of graphTicks) {
        drawLabel(ctx, String(x), graph.x - u(6), graphY(x), { ...small, align: "right" });
      }
      for (const at of times) {
        drawLabel(ctx, unit(at, DURATION, "s"), timeX(at), graph.y + graph.h + u(12), {
          ...small,
          align: "center",
        });
      }

      // ---- Measurement ----
      if (pointer && inBox(graph, pointer.x, pointer.y) && focused !== null) {
        const at = toTime(pointer.x);
        const { x } = stateOnPath(paths[focused]!, at);
        const y = graphY(x);
        const color = colors[focused]!;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(graph.x, y, pointer.x, y);
        line(pointer.x, y, pointer.x, graph.y + graph.h);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawLabel(ctx, fixed(x, 1), graph.x - u(3), y, { ...plate, color, align: "right" });
        drawLabel(ctx, `${at.toFixed(1)} s`, pointer.x, graph.y + graph.h - u(3), {
          ...plate,
          color: tokens.textBright,
          align: "center",
          baseline: "bottom",
        });
      }
    },
  });
  getTimeRef.current = playback.getTime;

  const energies = paths.map((path) =>
    springEnergyRatio(stateOnPath(path, playback.time), STARTS[0]!, OMEGA_0),
  );
  const driven = system.kind === "selfDriven";

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              {
                label: t("outer"),
                value: `${fixed(energies[0]! * 100, 1)} %`,
                color: "var(--color-cyan)",
                guideKey: "outer",
              },
              {
                label: t("inner"),
                value: `${fixed(energies[1]! * 100, 1)} %`,
                color: "var(--color-amber)",
                guideKey: "inner",
              },
              {
                label: t("pattern"),
                value: <span dir="auto">{t(`patterns.${oscillatorPattern(oscillator)}`)}</span>,
                color: cycle.length > 0 ? "var(--color-magenta)" : undefined,
                guideKey: "pattern",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...systemLink}>
            {SYSTEM_IDS.map((id) => {
              const { kind, strength } = SYSTEMS[id];
              const set = kind === system.kind && strength === system.strength;
              return (
                <Button
                  key={id}
                  active={set}
                  aria-pressed={set}
                  onClick={() => setSystem(SYSTEMS[id])}
                >
                  {t(`systems.${id}`)}
                </Button>
              );
            })}
          </div>
          <SceneSlider
            label={t(driven ? "drive" : "friction")}
            guideKey="strength"
            value={system.strength}
            min={0}
            max={MAX_STRENGTH}
            step={0.05}
            onChange={(v) => setSystem({ ...system, strength: Number(v.toFixed(2)) })}
            display={`${driven ? "μ" : "c"} = ${system.strength.toFixed(2)}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
