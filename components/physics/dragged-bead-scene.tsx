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
  drawArrow,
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
  BEAD,
  backwardShare,
  beadRun,
  forwardChance,
  meanEntropy,
} from "@/lib/physics/thermodynamics/dragged-bead";

const MICRON = 1e-6;
const RADIUS = BEAD.radius / MICRON;
/** Part of the water shown, µm: from behind the trap's start to past its end. */
const VIEW = { min: -5, max: 11.5 };
const RULER = [0, 5, 10];
const T_TICKS = [0, 1, 2, 3];
/** An ordinary first run, and one in which the water does the work for 2.5 s. */
const FIRST_RUN = 16;
const RARE_RUN = 7;

/** Rounded, with a true minus sign and no "−0". */
const signed = (v: number, digits: number) => (Number(v.toFixed(digits)) || 0).toFixed(digits).replace("-", "−");
const percent = (p: number) =>
  p < 0.001 ? "< 0.1%" : p > 0.999 ? "> 99.9%" : `${(100 * p).toFixed(p < 0.1 || p > 0.9 ? 1 : 0)}%`;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A bead in water pulled by a moving light trap, after Wang et al. (2002).
 * The graph counts the entropy made. Over a second or so it can fall, and then
 * the film looks as if it were running backwards.
 */
export function DraggedBeadScene() {
  const t = useTranslations("scenes.draggedBead");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66,
    maxHeight: 440,
    minHeight: 370,
    initialWidth: 640,
    fullView: "fill",
  });
  const [seed, setSeed] = useState(FIRST_RUN);
  const [speed, setSpeed] = useState(BEAD.speed / MICRON);
  const v = speed * MICRON;
  const run = useMemo(() => beadRun(seed, v), [seed, v]);
  const sampleAt = (time: number) => Math.min(run.entropy.length - 1, Math.max(0, time / BEAD.step));
  const read = (values: number[], time: number) => {
    const f = sampleAt(time);
    const i = Math.floor(f);
    return values[i] + (values[Math.ceil(f)] - values[i]) * (f - i);
  };

  // ---- Layout: the strip of water above, the graph below ----
  const u = (n: number) => n * tokens.scale;
  const px = Math.min((width - u(16)) / (VIEW.max - VIEW.min), (height * 0.36) / (2 * RADIUS + 0.6));
  const middle = (VIEW.min + VIEW.max) / 2;
  const strip = { top: u(4), bottom: u(4) + (2 * RADIUS + 0.6) * px };
  const beadY = (strip.top + strip.bottom) / 2;
  const waterX = (micron: number) => width / 2 + (micron - middle) * px;
  const plot = { left: u(44), right: width - u(14), top: strip.bottom + u(58), bottom: height - u(42) };
  const mean = meanEntropy(BEAD.duration, v);
  const yMax = Math.max(8, mean + 2 * Math.sqrt(2 * mean), ...run.entropy);
  const yMin = Math.min(-0.3 * yMax, 1.1 * Math.min(...run.entropy));
  const step = [2, 5, 10, 20, 50].find((s) => (yMax - yMin) / s <= 5) ?? 50;
  const ticks = Array.from({ length: 12 }, (_, i) => (i - 5) * step).filter((s) => s >= yMin && s <= yMax);
  const toX = (time: number) => plot.left + (time / BEAD.duration) * (plot.right - plot.left);
  const toY = (s: number) => plot.bottom - ((s - yMin) / (yMax - yMin)) * (plot.bottom - plot.top);
  const inGraph = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inGraph(x, y)) {
      const time = ((x - plot.left) / (plot.right - plot.left)) * BEAD.duration;
      return Math.abs(y - toY(read(run.entropy, time))) < u(14) ? "entropy" : "share";
    }
    return y >= strip.top && y <= strip.bottom ? "speed" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: BEAD.duration,
    rate: 0.5,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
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

      // ---- Water, ruler, bead and trap ----
      const left = waterX(VIEW.min);
      const right = waterX(VIEW.max);
      ctx.fillStyle = hexToRgba(tokens.blue, 0.1);
      ctx.fillRect(left, strip.top, right - left, strip.bottom - strip.top);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      line(left, strip.bottom, right, strip.bottom);
      for (const tick of RULER) {
        line(waterX(tick), strip.bottom, waterX(tick), strip.bottom + u(4));
        drawLabel(ctx, tick === 0 ? "0" : `${tick} µm`, waterX(tick), strip.bottom + u(13), {
          ...small,
          align: "center",
        });
      }
      const trap = speed * time;
      const offset = read(run.offset, time) / MICRON;
      const beadX = waterX(trap + offset);
      ctx.fillStyle = hexToRgba(tokens.cyan, 0.22);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(1.75);
      ctx.beginPath();
      ctx.arc(beadX, beadY, RADIUS * px, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(beadX, beadY, u(3), 0, Math.PI * 2);
      ctx.fill();
      const trapX = waterX(trap);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("speed") ? 3 : 2);
      line(trapX, strip.top, trapX, beadY - u(9));
      line(trapX, beadY + u(9), trapX, strip.bottom);
      // The pull of the light, from the middle of the bead to the middle of the trap.
      if (Math.abs(trapX - beadX) > u(7)) {
        drawArrow(ctx, beadX, beadY, trapX, beadY, offset < 0 ? tokens.amber : tokens.magenta, u(2.25), u(7));
      }

      // ---- Graph ----
      ctx.lineWidth = 1;
      for (const s of ticks) {
        ctx.strokeStyle = s === 0 ? tokens.axes : tokens.grid;
        line(plot.left, toY(s), plot.right, toY(s));
        drawLabel(ctx, signed(s, 0), plot.left - u(6), toY(s), { ...small, align: "right" });
      }
      ctx.fillStyle = hexToRgba(tokens.magenta, on("share") ? 0.2 : 0.1);
      ctx.fillRect(plot.left, toY(0), plot.right - plot.left, plot.bottom - toY(0));
      ctx.strokeStyle = tokens.axes;
      line(plot.left, plot.top, plot.left, plot.bottom);
      for (const tick of T_TICKS) {
        line(toX(tick), plot.bottom, toX(tick), plot.bottom + u(4));
        drawLabel(ctx, String(tick), toX(tick), plot.bottom + u(13), { ...small, align: "center" });
      }
      drawLabel(ctx, t("entropyAxis"), (plot.left + plot.right) / 2, plot.top - u(16), { ...prose, align: "center" });
      drawLabel(ctx, t("timeAxis"), (plot.left + plot.right) / 2, plot.bottom + u(30), { ...prose, align: "center" });

      // The average of many runs, with the band that holds two thirds of them.
      const samples = Array.from({ length: 61 }, (_, i) => (i / 60) * BEAD.duration);
      const level = (when: number, side: number) => {
        const m = meanEntropy(when, v);
        return toY(m + side * Math.sqrt(2 * m));
      };
      ctx.save();
      ctx.beginPath();
      ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
      ctx.clip();
      ctx.fillStyle = hexToRgba(tokens.mint, 0.14);
      ctx.beginPath();
      for (const when of samples) ctx.lineTo(toX(when), level(when, 1));
      for (const when of [...samples].reverse()) ctx.lineTo(toX(when), level(when, -1));
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(on("share") ? 2.25 : 1.5);
      ctx.setLineDash([u(5), u(4)]);
      ctx.beginPath();
      for (const when of samples) ctx.lineTo(toX(when), level(when, 0));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // This run: all of it faintly, then the part played.
      const curve = (end: number) => {
        ctx.beginPath();
        run.entropy.forEach((s, i) => {
          if (i <= end) ctx.lineTo(toX(i * BEAD.step), toY(s));
        });
        ctx.stroke();
      };
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.35);
      ctx.lineWidth = u(1.5);
      curve(Infinity);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(on("entropy") ? 3 : 2.25);
      curve(sampleAt(time));
      const dot = (when: number, color: string) => {
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(toX(when), toY(read(run.entropy, when)), u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      };
      dot(time, tokens.cyan);

      // ---- Measurement at the pointer ----
      if (pointer && inGraph(pointer.x, pointer.y)) {
        const when = ((pointer.x - plot.left) / (plot.right - plot.left)) * BEAD.duration;
        const s = read(run.entropy, when);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(plot.left, toY(s), pointer.x, toY(s));
        line(pointer.x, toY(s), pointer.x, plot.bottom);
        ctx.setLineDash([]);
        dot(when, tokens.textBright);
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, signed(s, 1), plot.left - u(2), toY(s), { ...plate, color: tokens.cyan, align: "right" });
        drawLabel(ctx, `${when.toFixed(2)} s`, pointer.x, plot.bottom + u(13), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    },
  });

  const start = (next: number) => {
    setSeed(next);
    playback.replay();
  };
  const made = read(run.entropy, playback.time);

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
              { label: t("entropy"), value: `${signed(made, 1)} k`, color: "var(--color-cyan)", guideKey: "entropy" },
              { label: t("chance"), value: percent(forwardChance(made)), guideKey: "chance" },
              {
                label: t("share"),
                value: percent(backwardShare(playback.time, v)),
                color: "var(--color-magenta)",
                guideKey: "share",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={0.25}
            max={2.5}
            step={0.25}
            onChange={setSpeed}
            display={`${speed.toFixed(2)} µm/s`}
          />
          <LinkedRow guideKey="runs">
            <Button onClick={() => start(seed + 1)}>{t("another")}</Button>
            <Button active={seed === RARE_RUN} aria-pressed={seed === RARE_RUN} onClick={() => start(RARE_RUN)}>
              {t("rare")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
