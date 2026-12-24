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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { lightClockAt } from "@/lib/physics/relativity/lorentz-factor";
import { gamma } from "@/lib/physics/relativity/types";
import { ChoiceRow } from "./choice-row";

type Frame = "platform" | "train";
/** Distance between the mirrors, m. */
const GAP_M = 0.3;
/** One tick of the clock in its own frame, 2L/c, in ns. One second of the figure is one nanosecond. */
const TICK = ((2 * GAP_M) / SPEED_OF_LIGHT) * 1e9;
const BETA_MAX = 0.9;
/** Longest run of the moving clock in mirror distances: 2βγ at the greatest speed. */
const LONGEST = 2 * BETA_MAX * gamma(BETA_MAX);
/** Half the width of a mirror at rest, in mirror distances. A moving mirror is drawn shorter by γ. */
const HALF = 0.28;

/**
 * FIG.04c — two equal light clocks, one on the platform and one on the train, drawn in the frame of one of them. The clock at rest
 * sends its light straight up and down; the other one's light runs along a longer slant at the same speed, so it completes its
 * tick later. A switch redraws the same scene in the other frame, where the two clocks change parts.
 * The run ends when the moving clock completes its first tick.
 */
export function LightClockScene() {
  const t = useTranslations("scenes.lightClock");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 420,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [beta, setBeta] = useState(0.6);
  /** While the speed is being changed: whether the run was over when that began. A longer run is no longer at its end. */
  const wasOver = useRef<boolean | null>(null);
  const [frame, setFrame] = useState<Frame>("platform");

  const g = gamma(beta);
  const u = (n: number) => n * tokens.scale;
  const pad = u(14);
  const rowH = height / 2;
  const L = Math.min(rowH - u(56), (width - 2 * pad) / (LONGEST + 2 * HALF));
  /** Seen from the platform the train goes one way; seen from the train the platform goes the other way. */
  const dir = frame === "platform" ? 1 : -1;
  const x0 = dir > 0 ? pad + HALF * L : width - pad - HALF * L;
  const rows = (["platform", "train"] as const).map((id, i) => {
    const top = i * rowH + u(26) + (rowH - u(56) - L) / 2;
    return { id, title: i * rowH + u(13), top, bottom: top + L, moving: id !== frame };
  });
  const reach = 2 * beta * g * L;

  const hover = useSceneHover(canvasRef, (px, py) => {
    const row = rows[py < rowH ? 0 : 1];
    const time = playback.getTime() / TICK;
    const s = lightClockAt(time, row.moving ? beta : 0);
    const cx = x0 + dir * s.x * L;
    const half = (HALF * L) / (row.moving ? g : 1);
    if (Math.hypot(px - cx, py - (row.bottom - s.y * L)) < u(12)) return "path";
    if (py > row.top - u(8) && py < row.bottom + u(8)) {
      if (Math.abs(px - cx) < half + u(6)) return row.id;
      if (row.moving && (px - x0) * dir > -u(6) && (px - x0) * dir < reach + u(6)) return "path";
    }
    return null;
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: TICK * g,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };

      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad, rowH);
      ctx.lineTo(width - pad, rowH);
      ctx.stroke();

      for (const row of rows) {
        const b = row.moving ? beta : 0;
        const rate = row.moving ? g : 1;
        const s = lightClockAt(time / TICK, b);
        const cx = x0 + dir * s.x * L;
        const color = row.id === "platform" ? tokens.cyan : tokens.magenta;
        const at = (r: number) => {
          const q = lightClockAt(r * rate, b);
          return { x: x0 + dir * q.x * L, y: row.bottom - q.y * L };
        };

        // Path the moving clock's light will take in one tick, and the triangle of its first half.
        if (row.moving && beta > 0) {
          ctx.strokeStyle = hexToRgba(tokens.amber, 0.45);
          ctx.lineWidth = u(1);
          ctx.setLineDash([u(3), u(4)]);
          ctx.beginPath();
          ctx.moveTo(x0, row.bottom);
          ctx.lineTo(x0 + (dir * reach) / 2, row.top);
          ctx.lineTo(x0 + dir * reach, row.bottom);
          ctx.stroke();
          ctx.strokeStyle = key === "path" ? tokens.textBright : tokens.axes;
          ctx.beginPath();
          ctx.moveTo(x0, row.bottom);
          ctx.lineTo(x0 + (dir * reach) / 2, row.bottom);
          ctx.lineTo(x0 + (dir * reach) / 2, row.top);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Path covered so far.
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(key === "path" ? 3 : 2);
        ctx.beginPath();
        ctx.moveTo(x0, row.bottom);
        for (let half = 0.5; half < s.reading; half += 0.5) {
          const q = at(half);
          ctx.lineTo(q.x, q.y);
        }
        const light = { x: cx, y: row.bottom - s.y * L };
        ctx.lineTo(light.x, light.y);
        ctx.stroke();

        // Mirrors: their length along the motion is contracted, the distance between them is not.
        const halfMirror = (HALF * L) / rate;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(key === row.id ? 5 : 3.5);
        ctx.beginPath();
        for (const y of [row.top - u(2), row.bottom + u(2)]) {
          ctx.moveTo(cx - halfMirror, y);
          ctx.lineTo(cx + halfMirror, y);
        }
        ctx.stroke();

        ctx.fillStyle = tokens.amber;
        ctx.beginPath();
        ctx.arc(light.x, light.y, u(5), 0, Math.PI * 2);
        ctx.fill();

        if (row.moving && beta > 0) {
          const y = row.bottom + u(14);
          const len = u(14) + u(30) * beta;
          // Kept inside the drawing at the end of a long run.
          const from = Math.max(pad, Math.min(width - pad, cx));
          const tip = Math.max(pad, Math.min(width - pad, from + dir * len));
          drawArrow(ctx, tip - dir * len, y, tip, y, color, u(1.5), u(7));
          drawLabel(ctx, "v", tip - dir * (len + u(8)), y, { bounds, color, align: "center", font: tokens.fontHudSmall });
        }

        // Sides of the triangle, where there is room for them.
        const label = (text: string, x: number, y: number, align: "left" | "right" | "center", c: string) =>
          drawLabel(ctx, text, x, y, { bounds, color: c, align, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale });
        if (row.moving && reach / 2 >= u(72) && L >= u(70)) {
          const c = key === "path" ? tokens.textBright : tokens.textDim;
          label("L", x0 + (dir * reach) / 2 + dir * u(8), row.bottom - L * 0.4, dir > 0 ? "left" : "right", c);
          label("c Δt/2", x0 + dir * (reach / 4 - u(12)), row.bottom - L / 2 - u(6), dir > 0 ? "right" : "left", tokens.amber);
          label("v Δt/2", x0 + dir * (reach / 2 - u(30)), row.bottom - u(11), "center", c);
        }

        drawLabel(ctx, `${t(row.id)}, ${t(row.moving ? "moves" : "rests")}`, frame === "platform" ? pad : width - pad, row.title, {
          bounds,
          color,
          align: frame === "platform" ? "left" : "right",
          font: tokens.fontLabel,
          direction: "inherit",
        });
      }
    },
  });

  const now = Math.min(playback.time, TICK * g);
  const ns = (value: number) => `${value.toFixed(2)} ns`;
  const reads = (id: Frame) => ns(id === frame ? now : now / g);
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("note")} noteKey="slow" />
          <SceneReadout
            items={[
              { label: t("platform"), value: reads("platform"), color: "var(--color-cyan)", guideKey: "platform" },
              { label: t("train"), value: reads("train"), color: "var(--color-magenta)", guideKey: "train" },
              { label: t("path"), value: `${(2 * GAP_M * g).toFixed(2)} m`, color: "var(--color-amber)", guideKey: "path" },
              { label: "γ", value: g.toFixed(3), guideKey: "gamma" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="frame"
            label={t("frame")}
            value={frame}
            onChange={setFrame}
            options={[
              { id: "platform", label: t("framePlatform") },
              { id: "train", label: t("frameTrain") },
            ]}
          />
          <SceneSlider
            label="v/c"
            ariaLabel={t("speed")}
            guideKey="speed"
            value={beta}
            min={0}
            max={BETA_MAX}
            step={0.01}
            onChange={(value) => {
              wasOver.current ??= playback.status === "ended";
              setBeta(value);
            }}
            onCommit={() => {
              // A new speed changes the length of the run: show it from the start if the last run is over.
              if (wasOver.current) playback.replay();
              wasOver.current = null;
            }}
            display={beta.toFixed(2)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
