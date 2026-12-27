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
  TRACK,
  TRACK_D,
  TRACK_REACH,
  grainTrack,
  markedLength,
  rmsInPlane,
  trackAt,
} from "@/lib/physics/thermodynamics/brownian-figures";
import { drawScaleBar } from "./brownian-kit";

const MICRON = 1e-6;
/** Grain seconds per second of the reader. */
const RATE = 60;
/** Distance from the start to the nearer edge: every one of the eight tracks fits. */
const HALF_WINDOW = TRACK_REACH * 1.07;
const GRID = 10 * MICRON;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.20a — the track of one grain in water, marked at equal intervals as
 * Perrin did. The path is fixed; the reader chooses how often it is marked.
 * Nothing here is an average: the ring shows where many such grains would be.
 */
export function BrownianWalkScene() {
  const t = useTranslations("scenes.brownianWalk");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 420,
    minHeight: 300,
    fullView: "fill",
  });
  const [grain, setGrain] = useState(1);
  const [every, setEvery] = useState<number>(TRACK.marks[0]);
  const track = useMemo(() => grainTrack(grain), [grain]);

  const u = (n: number) => n * tokens.scale;
  const perMetre = Math.min(width, height) / 2 / HALF_WINDOW;
  const X = (x: number) => width / 2 + x * perMetre;
  const Y = (y: number) => height / 2 - y * perMetre;
  const clock = useRef(0);

  /** The mark nearest to a point of the canvas, within reach. */
  const markNear = (x: number, y: number): number | null => {
    let best = u(9);
    let found: number | null = null;
    for (let i = 0; i <= clock.current + 1e-9; i += every) {
      const d = Math.hypot(X(track.xs[i]) - x, Y(track.ys[i]) - y);
      if (d < best) {
        best = d;
        found = i;
      }
    }
    return found;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const now = trackAt(track, clock.current);
    if (Math.hypot(X(now.x) - x, Y(now.y) - y) < u(11)) return "distance";
    if (markNear(x, y) !== null) return "length";
    const ring = rmsInPlane(TRACK_D, clock.current) * perMetre;
    return Math.abs(Math.hypot(x - width / 2, y - height / 2) - ring) < u(8) ? "typical" : null;
  });

  const draw = (time: number) => {
    clock.current = time;
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // ---- Squared paper, 10 µm a square ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.colors.fg3, 0.28);
    const across = Math.floor(width / 2 / perMetre / GRID);
    for (let i = -across; i <= across; i++) line(X(i * GRID), 0, X(i * GRID), height);
    const up = Math.floor(height / 2 / perMetre / GRID);
    for (let i = -up; i <= up; i++) line(0, Y(i * GRID), width, Y(i * GRID));

    // ---- Where many grains would be by now ----
    const ring = rmsInPlane(TRACK_D, time) * perMetre;
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "typical" ? 2.5 : 1.5);
    ctx.setLineDash([u(6), u(5)]);
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, ring, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // ---- The marks, joined by straight lines ----
    const strong = activeKey === "length";
    const now = trackAt(track, time);
    const lastMark = Math.floor(time / every + 1e-9) * every;
    ctx.strokeStyle = tokens.cyan;
    ctx.lineJoin = "round";
    ctx.lineWidth = u((every >= 10 ? 1.5 : 1) + (strong ? 0.8 : 0));
    ctx.beginPath();
    ctx.moveTo(X(0), Y(0));
    for (let i = every; i <= lastMark; i += every) ctx.lineTo(X(track.xs[i]), Y(track.ys[i]));
    ctx.stroke();
    ctx.strokeStyle = hexToRgba(tokens.cyan, 0.4);
    line(X(track.xs[lastMark]), Y(track.ys[lastMark]), X(now.x), Y(now.y));
    if (every >= 10) {
      ctx.fillStyle = tokens.cyan;
      for (let i = every; i <= lastMark; i += every) {
        ctx.beginPath();
        ctx.arc(X(track.xs[i]), Y(track.ys[i]), u(every === 30 ? 2.6 : 1.8), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // ---- From the start to the grain ----
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "distance" ? 2.5 : 1.5);
    ctx.setLineDash([u(4), u(3)]);
    line(X(0), Y(0), X(now.x), Y(now.y));
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.bg;
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(1.8);
    ctx.beginPath();
    ctx.rect(X(0) - u(4), Y(0) - u(4), u(8), u(8));
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(X(now.x), Y(now.y), u(5), 0, Math.PI * 2);
    ctx.fill();
    if (activeKey === "distance") drawFocusRing(ctx, X(now.x), Y(now.y), u(10), tokens.magenta, tokens.scale);

    // ---- Labels ----
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale } as const;
    if (ring > u(30)) {
      drawLabel(ctx, "√(4Dt)", width / 2, height / 2 - ring, { ...plate, color: tokens.amber, align: "center" });
    }
    drawScaleBar(ctx, tokens, bounds, 20 * MICRON * perMetre, "20 µm");
    if (pointer) {
      const mark = markNear(pointer.x, pointer.y);
      if (mark !== null) {
        const x = X(track.xs[mark]);
        const y = Y(track.ys[mark]);
        drawFocusRing(ctx, x, y, u(7), tokens.cyan, tokens.scale);
        drawLabel(ctx, `t = ${mark} s`, x, y - u(12), { ...plate, color: tokens.cyan, align: "center", baseline: "bottom" });
      }
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: TRACK.duration, rate: RATE });
  const now = trackAt(track, playback.time);
  const length = markedLength(track, every, playback.time);
  const marked = Math.floor(playback.time / every + 1e-9) * every;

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
          <SceneControls playback={playback} scrub scrubKey="run" note={t("speed", { rate: RATE })} noteKey="run" />
          <SceneReadout
            items={[
              {
                label: t("distance"),
                value: `${(Math.hypot(now.x, now.y) / MICRON).toFixed(1)} µm`,
                color: "var(--color-magenta)",
                guideKey: "distance",
              },
              {
                label: t("typical"),
                value: `${(rmsInPlane(TRACK_D, playback.time) / MICRON).toFixed(1)} µm`,
                color: "var(--color-amber)",
                guideKey: "typical",
              },
              {
                label: t("length"),
                value: `${(length / MICRON).toFixed(0)} µm`,
                color: "var(--color-cyan)",
                guideKey: "length",
              },
              {
                label: t("apparent"),
                value: marked > 0 ? `${(length / marked / MICRON).toFixed(2)} µm/s` : "—",
                guideKey: "apparent",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="every">
            <span className="font-mono text-xs text-[var(--color-fg-2)]">{t("every")}</span>
            {TRACK.marks.map((s) => (
              <Button key={s} active={every === s} aria-pressed={every === s} onClick={() => setEvery(s)}>
                {`${s} s`}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("grain")}
            guideKey="grain"
            value={grain}
            min={1}
            max={TRACK.grains}
            step={1}
            onChange={setGrain}
            display={`${grain} / ${TRACK.grains}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
