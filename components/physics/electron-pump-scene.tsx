"use client";

import { useRef, useState } from "react";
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
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useScenePlayback,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  PUMP_EXIT_PHASE,
  PUMP_SEA,
  PUMP_X,
  electronsDelivered,
  powerText,
  pumpCurrent,
  pumpElectron,
  pumpLandscape,
  siPrefix,
  siText,
} from "@/lib/physics/ampere-unit";
import { LinkedRow, drawingAndGraph, inPanel } from "./ampere-figure-kit";

/** Cycles in one run, and the seconds each takes on the screen. */
const CYCLES = 8;
const SECONDS = 1.6;
const PER_CYCLE = [1, 2, 3] as const;
/** Top of the graph, electrons. */
const TOP = CYCLES * 3;
/** Frequency slider, as powers of ten of a hertz. */
const LOG_F = { min: 6, max: 9 };
/** The pump measured at PTB in 2015. */
const PTB = 545e6;
/** Points on the drawn landscape. */
const STEPS = 160;

/**
 * An ampere made by counting. A single-electron pump moves a fixed number of
 * electrons per cycle, so its current is n·e·f. Charge against time is a
 * staircase, and the current is its average slope.
 */
export function ElectronPumpScene() {
  const t = useTranslations("scenes.electronPump");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 420,
    minHeight: 380,
    initialWidth: 640,
    fullView: "fill",
  });
  const [logF, setLogF] = useState(Math.log10(PTB));
  const [n, setN] = useState<number>(1);

  const f = 10 ** logF;
  const current = pumpCurrent(f, n);
  const time = siPrefix(CYCLES / f);
  /** Length of the time axis in its unit. */
  const span = CYCLES / f / time.size;

  // ---- Layout ----
  const u = (v: number) => v * tokens.scale;
  const { drawing, graph } = drawingAndGraph(width, height, tokens.scale, { down: 0.48 });
  const land = {
    left: drawing.x + u(8),
    right: drawing.x + drawing.w - u(8),
    top: drawing.y + u(30),
    bottom: drawing.y + drawing.h - u(26),
  };
  const landX = (x: number) => land.left + x * (land.right - land.left);
  const landY = (e: number) => land.bottom - (e / 1.12) * (land.bottom - land.top);
  const plot = {
    left: graph.x + u(36),
    right: graph.x + graph.w - u(16),
    top: graph.y + u(26),
    bottom: graph.y + graph.h - u(40),
  };
  const toX = (cycles: number) => plot.left + (cycles / CYCLES) * (plot.right - plot.left);
  const toY = (count: number) => plot.bottom - (count / TOP) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) {
      const cycles = ((x - plot.left) / (plot.right - plot.left)) * CYCLES;
      return Math.abs(y - toY(cycles * n)) <= u(5) ? "current" : "counted";
    }
    return inPanel(drawing, x, y) ? "perCycle" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: CYCLES * SECONDS,
    draw: (seconds) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (key: string) => activeKey === key;
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };
      const cycles = seconds / SECONDS;
      const phase = cycles >= CYCLES ? 1 : cycles % 1;

      // ---- The electrons on both sides ----
      const sea = landY(PUMP_SEA);
      for (const [from, to] of [
        [0, PUMP_X.entrance],
        [PUMP_X.exit, 1],
      ] as const) {
        // Between their level and the ground, where the ground lies lower
        const edge = (i: number) => {
          const x = from + ((to - from) * i) / 40;
          return { x: landX(x), ground: landY(pumpLandscape(x, phase)) };
        };
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) ctx.lineTo(edge(i).x, Math.min(sea, edge(i).ground));
        for (let i = 40; i >= 0; i--) ctx.lineTo(edge(i).x, edge(i).ground);
        ctx.closePath();
        ctx.fillStyle = hexToRgba(tokens.cyan, 0.28);
        ctx.fill();
      }

      // ---- The energy landscape ----
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) ctx.lineTo(landX(i / STEPS), landY(pumpLandscape(i / STEPS, phase)));
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(2);
      ctx.stroke();

      // ---- The electrons of this cycle ----
      const e = pumpElectron(phase);
      const r = u(on("perCycle") ? 5.5 : 4.5);
      // They leave the crowd on one side and join it on the other
      const alpha = Math.min(1, phase / 0.06, (1 - phase) / 0.08);
      for (let i = 0; i < n; i++) {
        const x = landX(e.x) + (i - (n - 1) / 2) * r * 2.3;
        ctx.fillStyle = hexToRgba(tokens.cyan, alpha);
        ctx.beginPath();
        ctx.arc(x, landY(e.energy) - r - u(1), r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Names under the parts of the channel, and the gates above
      const under = land.bottom + u(12);
      drawLabel(ctx, t("source"), landX(0.02), under, { ...prose });
      drawLabel(ctx, t("dot"), landX(PUMP_X.dot), under, { ...prose, align: "center" });
      drawLabel(ctx, t("drain"), landX(0.98), under, { ...prose, align: "right" });
      drawLabel(ctx, t("energy"), drawing.x + u(6), drawing.y + u(12), prose);

      // ---- Graph: electrons delivered against time ----
      ctx.lineWidth = 1;
      for (const v of [0, 8, 16, 24]) {
        ctx.strokeStyle = v === 0 ? tokens.axes : tokens.grid;
        line(plot.left, toY(v), plot.right, toY(v));
        drawLabel(ctx, String(v), plot.left - u(6), toY(v), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      line(plot.left, plot.top, plot.left, plot.bottom);
      const { ticks, step } = niceTicks(0, span, 4);
      for (const v of ticks) {
        const x = toX((v / span) * CYCLES);
        line(x, plot.bottom, x, plot.bottom + u(4));
        drawLabel(ctx, formatTick(v, step), x, plot.bottom + u(12), { ...small, align: "center" });
      }
      drawLabel(ctx, t("countAxis"), graph.x + u(6), plot.top - u(14), prose);
      drawLabel(ctx, t("timeAxis", { unit: `${time.prefix}s` }), (plot.left + plot.right) / 2, plot.bottom + u(29), {
        ...prose,
        align: "center",
      });

      // The steady current with the same average
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("current") ? 2.75 : 1.5);
      ctx.setLineDash([u(5), u(4)]);
      line(toX(0), toY(0), toX(CYCLES), toY(CYCLES * n));
      ctx.setLineDash([]);

      // The staircase, faint ahead of the present
      const stairs = (until: number) => {
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(0));
        for (let k = 0; k < CYCLES && k + PUMP_EXIT_PHASE <= until; k++) {
          ctx.lineTo(toX(k + PUMP_EXIT_PHASE), toY(k * n));
          ctx.lineTo(toX(k + PUMP_EXIT_PHASE), toY((k + 1) * n));
        }
        ctx.lineTo(toX(until), toY(electronsDelivered(until, n)));
        ctx.stroke();
      };
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.3);
      ctx.lineWidth = u(1.5);
      stairs(CYCLES);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(on("counted") ? 3 : 2);
      stairs(cycles);
      const nowX = toX(cycles);
      const nowY = toY(electronsDelivered(cycles, n));
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(nowX, nowY, u(4), 0, Math.PI * 2);
      ctx.fill();
      if (on("counted")) drawFocusRing(ctx, nowX, nowY, u(9), tokens.cyan, tokens.scale);

      // ---- Measurement at the pointer ----
      if (pointer && inPlot(pointer.x, pointer.y)) {
        const at = ((pointer.x - plot.left) / (plot.right - plot.left)) * CYCLES;
        const count = electronsDelivered(at, n);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(plot.left, toY(count), pointer.x, toY(count));
        line(pointer.x, toY(count), pointer.x, plot.bottom);
        ctx.setLineDash([]);
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, String(count), plot.left - u(2), toY(count), { ...plate, color: tokens.cyan, align: "right" });
        drawLabel(ctx, ((at / CYCLES) * span).toFixed(1), pointer.x, plot.bottom + u(12), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    },
  });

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("slow")} noteKey="slow" />
          <SceneReadout
            items={[
              {
                label: t("counted"),
                value: String(electronsDelivered(playback.time / SECONDS, n)),
                color: "var(--color-cyan)",
                guideKey: "counted",
              },
              { label: t("current"), value: siText(current, "A"), color: "var(--color-amber)", guideKey: "current" },
              { label: t("rate"), value: powerText(n * f), guideKey: "rate" },
              { label: t("pumps"), value: powerText(1 / current), guideKey: "pumps" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("frequency")}
            guideKey="frequency"
            value={logF}
            min={LOG_F.min}
            max={LOG_F.max}
            step={0.01}
            onChange={setLogF}
            display={siText(f, "Hz")}
          />
          <LinkedRow guideKey="perCycle">
            <span className="text-sm text-[var(--color-fg-2)]">{t("perCycle")}</span>
            {PER_CYCLE.map((v) => (
              <Button key={v} active={n === v} aria-pressed={n === v} onClick={() => setN(v)}>
                {v}
              </Button>
            ))}
          </LinkedRow>
          <LinkedRow guideKey="ptb">
            <Button
              active={n === 1 && logF === Math.log10(PTB)}
              aria-pressed={n === 1 && logF === Math.log10(PTB)}
              onClick={() => {
                setN(1);
                setLogF(Math.log10(PTB));
              }}
            >
              {t("ptb")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
