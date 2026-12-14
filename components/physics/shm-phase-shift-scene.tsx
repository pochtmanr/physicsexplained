"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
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
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { shmState, type ShmState } from "@/lib/physics/shm-motion";

/** Length of the run and of the time axis, s. */
const T_MAX = 3;
const MAX_HEIGHT = 480;
const COILS = 10;

/** The three graphs, from the top down. `range` is half the height of the axis. */
const GRAPHS = [
  { key: "position", of: "x", range: 0.11, tick: 0.1, show: 100, digits: 1, unit: "cm" },
  { key: "velocity", of: "v", range: 0.7, tick: 0.5, show: 1, digits: 2, unit: "m/s" },
  { key: "acceleration", of: "a", range: 4.4, tick: 4, show: 1, digits: 2, unit: "m/s²" },
] as const satisfies readonly {
  key: string;
  of: keyof ShmState;
  range: number;
  tick: number;
  /** Factor from SI to the unit on the axis. */
  show: number;
  digits: number;
  unit: string;
}[];
type Graph = (typeof GRAPHS)[number];

const fixed = (v: number, digits: number) => {
  const text = Math.abs(v).toFixed(digits);
  return v < 0 && Number(text) !== 0 ? `−${text}` : text;
};

/**
 * A mass sliding on a spring, above graphs of its position, velocity and
 * acceleration on one time axis. Upright lines every quarter period show how
 * far the three are shifted against each other.
 */
export function ShmPhaseShiftScene() {
  const t = useTranslations("scenes.shmPhaseShift");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: MAX_HEIGHT,
    minHeight: 430,
    initialWidth: 640,
    fullView: "fill",
  });
  /** m */
  const [amplitude, setAmplitude] = useState(0.08);
  /** s */
  const [period, setPeriod] = useState(1.2);
  const omega = (2 * Math.PI) / period;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout ----
  const left = u(46);
  const right = width - u(18);
  const plotW = right - left;
  const titleRow = u(22);
  const trackY = o(38);
  const firstRow = trackY + o(32);
  const rowH = (height - u(24) - firstRow) / GRAPHS.length;
  const plots = GRAPHS.map((graph, i) => ({
    graph,
    top: firstRow + i * rowH + titleRow,
    bottom: firstRow + (i + 1) * rowH - u(2),
  }));
  const bottom = plots[plots.length - 1]!.bottom;
  const toX = (time: number) => left + (time / T_MAX) * plotW;
  const toTime = (px: number) => ((px - left) / plotW) * T_MAX;
  const toY = (p: (typeof plots)[number], value: number) =>
    (p.top + p.bottom) / 2 - (value / p.graph.range) * ((p.bottom - p.top) / 2);
  const wallX = u(14);
  const middleX = width * 0.54;
  const pxPerMetre = (width * 0.3) / 0.1;
  const half = o(11);

  const getTimeRef = useRef<() => number>(() => 0);

  const hover = useSceneHover(canvasRef, (px, py) => {
    const plot = plots.find((p) => py >= p.top - titleRow && py <= p.bottom);
    if (plot) {
      if (px < left || px > right) return null;
      const value = shmState(toTime(px), amplitude, omega)[plot.graph.of];
      if (Math.abs(py - toY(plot, value)) <= u(9)) return plot.graph.key;
      const quarter = toTime(px) / (period / 4);
      const gap = Math.abs(quarter - Math.round(quarter)) * (toX(period / 4) - left);
      return gap <= u(4) && Math.round(quarter) > 0 ? "quarter" : plot.graph.key;
    }
    if (py > trackY + half + u(16)) return null;
    const x = middleX + shmState(getTimeRef.current(), amplitude, omega).x * pxPerMetre;
    if (Math.abs(px - x) <= half + u(4) && Math.abs(py - trackY) <= half + u(4)) return "position";
    return null;
  });
  const { activeKey, pointer } = hover;
  const focus = GRAPHS.find((g) => g.key === activeKey)?.key ?? null;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    rate: 0.5,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const colors: Record<Graph["key"], string> = {
        position: tokens.cyan,
        velocity: tokens.amber,
        acceleration: tokens.magenta,
      };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const plated = {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale,
      } as const;
      const s = shmState(now, amplitude, omega);

      // ---- The sliding mass ----
      const floorY = trackY + half;
      const bobX = middleX + s.x * pxPerMetre;
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(wallX, trackY - o(16));
      ctx.lineTo(wallX, floorY + u(1));
      ctx.lineTo(width - u(10), floorY + u(1));
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(middleX, trackY - o(30));
      ctx.lineTo(middleX, floorY + u(6));
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = o(1.3);
      ctx.lineJoin = "round";
      const from = wallX + o(6);
      const to = bobX - half - o(5);
      ctx.beginPath();
      ctx.moveTo(wallX, trackY);
      ctx.lineTo(from, trackY);
      for (let i = 0; i < COILS * 2; i++) {
        const f = (i + 0.5) / (COILS * 2);
        ctx.lineTo(from + f * (to - from), trackY + (i % 2 === 0 ? -o(6) : o(6)));
      }
      ctx.lineTo(to, trackY);
      ctx.lineTo(bobX - half, trackY);
      ctx.stroke();

      ctx.fillStyle = tokens.cyan;
      ctx.fillRect(bobX - half, trackY - half, half * 2, half * 2);
      if (focus === "position") {
        drawFocusRing(ctx, bobX, trackY, half * 1.42 + u(3), tokens.cyan, scale);
      }
      // Two arrows above the mass: acceleration on top, velocity under it,
      // each with its own fixed scale.
      const arrow = (key: "velocity" | "acceleration", value: number, range: number, y: number) => {
        const length = (value / range) * width * 0.24;
        if (Math.abs(length) < u(3)) return;
        const head = Math.min(u(8), Math.abs(length));
        drawArrow(ctx, bobX, y, bobX + length, y, colors[key], u(focus === key ? 3 : 2), head);
      };
      arrow("velocity", s.v, 0.7, trackY - half - o(7));
      arrow("acceleration", s.a, 4.4, trackY - half - o(17));

      // ---- Lines every quarter period, through all three graphs ----
      const quarterFocused = activeKey === "quarter" || activeKey === "period";
      ctx.strokeStyle = quarterFocused ? tokens.mint : hexToRgba(tokens.axes, 0.4);
      ctx.lineWidth = quarterFocused ? u(1.5) : 1;
      ctx.beginPath();
      for (let i = 1; (i * period) / 4 <= T_MAX + 1e-9; i++) {
        for (const p of plots) {
          ctx.moveTo(toX((i * period) / 4), p.top);
          ctx.lineTo(toX((i * period) / 4), p.bottom);
        }
      }
      ctx.stroke();

      // ---- The graphs ----
      const cursorX = toX(now);
      for (const p of plots) {
        const { graph } = p;
        const color = colors[graph.key];
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(left, p.top);
        ctx.lineTo(left, p.bottom);
        ctx.moveTo(left, toY(p, 0));
        ctx.lineTo(right, toY(p, 0));
        for (const sign of [-1, 1]) {
          ctx.moveTo(left - u(4), toY(p, sign * graph.tick));
          ctx.lineTo(left, toY(p, sign * graph.tick));
        }
        ctx.stroke();
        for (const sign of [-1, 0, 1]) {
          const value = sign * graph.tick * graph.show;
          drawLabel(
            ctx,
            String(Math.round(value * 10) / 10).replace("-", "−"),
            left - u(7),
            toY(p, sign * graph.tick),
            { ...small, align: "right" },
          );
        }
        drawLabel(ctx, t(`${graph.key}Axis`), left, p.top - titleRow / 2, {
          bounds,
          color,
          font: tokens.fontLabel,
          direction: "inherit",
        });

        const dim = focus !== null && focus !== graph.key ? 0.35 : 1;
        const trace = (until: number) => {
          ctx.beginPath();
          const n = Math.max(2, Math.ceil(until - left));
          for (let i = 0; i <= n; i++) {
            const px = left + ((until - left) * i) / n;
            const y = toY(p, shmState(toTime(px), amplitude, omega)[graph.of]);
            if (i === 0) ctx.moveTo(px, y);
            else ctx.lineTo(px, y);
          }
          ctx.stroke();
        };
        ctx.lineWidth = u(1.5);
        ctx.strokeStyle = hexToRgba(color, 0.35 * dim);
        trace(right);
        ctx.lineWidth = u(focus === graph.key ? 3 : 2);
        ctx.strokeStyle = hexToRgba(color, dim);
        if (now > 0) trace(cursorX);
      }
      for (let i = 0; i <= T_MAX; i++) {
        drawLabel(ctx, i === T_MAX ? `${i} s` : String(i), toX(i), bottom + u(13), {
          ...small,
          align: "center",
        });
      }

      // ---- Cursor and the three points at this moment ----
      const scrubFocused = activeKey === "scrub";
      ctx.strokeStyle = scrubFocused ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(scrubFocused ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      for (const p of plots) {
        ctx.moveTo(cursorX, p.top);
        ctx.lineTo(cursorX, p.bottom);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      for (const p of plots) {
        ctx.fillStyle = colors[p.graph.key];
        ctx.beginPath();
        ctx.arc(cursorX, toY(p, s[p.graph.of]), u(4), 0, Math.PI * 2);
        ctx.fill();
      }

      // ---- Measurement under the pointer, read on all three graphs ----
      if (pointer && focus && pointer.x >= left && pointer.x <= right && pointer.y >= firstRow) {
        const time = toTime(pointer.x);
        const at = shmState(time, amplitude, omega);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        for (const p of plots) {
          ctx.moveTo(pointer.x, p.top);
          ctx.lineTo(pointer.x, p.bottom);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        const toRight = pointer.x < (left + right) / 2;
        for (const p of plots) {
          const value = at[p.graph.of];
          const y = toY(p, value);
          ctx.fillStyle = tokens.bg1;
          ctx.strokeStyle = colors[p.graph.key];
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          drawLabel(
            ctx,
            `${fixed(value * p.graph.show, p.graph.digits)} ${p.graph.unit}`,
            pointer.x + (toRight ? u(9) : -u(9)),
            y,
            { ...plated, color: colors[p.graph.key], align: toRight ? "left" : "right" },
          );
        }
        drawLabel(ctx, `${time.toFixed(2)} s`, pointer.x, bottom + u(13), {
          ...plated,
          align: "center",
        });
      }
    },
  });
  getTimeRef.current = playback.getTime;

  const now = shmState(playback.getTime(), amplitude, omega);
  const cssColors = {
    position: "var(--color-cyan)",
    velocity: "var(--color-amber)",
    acceleration: "var(--color-magenta)",
  };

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("halfSpeed")} />
          <SceneReadout
            items={[
              ...GRAPHS.map((g) => ({
                label: t(g.key),
                value: `${fixed(now[g.of] * g.show, g.digits)} ${g.unit}`,
                color: cssColors[g.key],
                guideKey: g.key,
              })),
              {
                label: t("quarter"),
                value: `${(period / 4).toFixed(2)} s`,
                color: "var(--color-mint)",
                guideKey: "quarter",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("amplitude")}
            guideKey="amplitude"
            value={amplitude}
            min={0.04}
            max={0.1}
            step={0.01}
            onChange={setAmplitude}
            display={`${(amplitude * 100).toFixed(0)} cm`}
          />
          <SceneSlider
            label={t("period")}
            guideKey="period"
            value={period}
            min={1}
            max={2}
            step={0.1}
            onChange={setPeriod}
            display={`${period.toFixed(1)} s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
