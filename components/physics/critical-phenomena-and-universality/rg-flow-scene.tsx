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
import { plotX, plotY, type Plot } from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { rgStep, rgTrajectory } from "@/lib/physics/thermodynamics/critical";

/** Seven starting models: the same distance from T_c, different irrelevant detail. */
const START_U = [-2.1, -1.2, -0.5, 0.4, 1.1, 1.9, 2.4] as const;
const STEPS = 14;
/** Seconds of the reader for one step. */
const STEP_TIME = 0.6;
const T_EDGE = 1.15;
const U_EDGE = 2.6;

/**
 * FIG.26d — a toy map with the structure of a renormalisation group: one
 * direction that grows at each step, one that shrinks, and a fixed point.
 */
export function RgFlowScene() {
  const t = useTranslations("scenes.rgFlow");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 420,
    minHeight: 320,
    fullView: "fill",
  });
  const [offset, setOffset] = useState(0);
  const paths = START_U.map((v) => rgTrajectory({ t: offset, u: v }, STEPS));

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot: Plot = {
    left: u(28),
    top: u(32),
    width: width - u(44),
    height: height - u(62),
    xMin: -T_EDGE,
    xMax: T_EDGE,
    yMin: -U_EDGE,
    yMax: U_EDGE,
  };
  const place = (p: { t: number; u: number }) => ({ x: plotX(plot, p.t), y: plotY(plot, p.u) });
  const fixed = place({ t: 0, u: 0 });
  /** A model's place after a number of steps that need not be whole. */
  const at = (path: (typeof paths)[number], steps: number) => {
    const i = Math.min(Math.floor(steps), STEPS - 1);
    const f = steps - i;
    return { t: path[i].t + f * (path[i + 1].t - path[i].t), u: path[i].u + f * (path[i + 1].u - path[i].u) };
  };
  const clock = useRef(0);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - fixed.x, y - fixed.y) < u(12)) return "fixed";
    if (paths.some((path) => {
      const p = place(at(path, clock.current));
      return Math.hypot(x - p.x, y - p.y) < u(10);
    })) return "models";
    return null;
  });

  const draw = (seconds: number) => {
    const steps = Math.min(STEPS, seconds / STEP_TIME);
    clock.current = steps;
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const right = plot.left + plot.width;
    const bottom = plot.top + plot.height;
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;

    // ---- Axes through the fixed point; the upright one is T = T_c ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plot.left, fixed.y);
    ctx.lineTo(right, fixed.y);
    ctx.stroke();
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(1.5);
    ctx.setLineDash([u(5), u(4)]);
    ctx.beginPath();
    ctx.moveTo(fixed.x, plot.top);
    ctx.lineTo(fixed.x, bottom);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.width, plot.height);
    ctx.clip();
    // ---- One step from each point of a grid, shortened ----
    const columns = Math.max(6, Math.round(plot.width / u(60)));
    const rows = 7;
    for (let i = 0; i <= columns; i++) {
      for (let j = 0; j <= rows; j++) {
        const from = { t: T_EDGE * ((2 * i) / columns - 1) * 0.94, u: U_EDGE * ((2 * j) / rows - 1) * 0.94 };
        const a = place(from);
        const b = place(rgStep(from));
        const length = Math.hypot(b.x - a.x, b.y - a.y);
        if (length < 2) continue;
        const k = Math.min(u(15), length) / length;
        drawArrow(ctx, a.x, a.y, a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, hexToRgba(tokens.textLabel, 0.4), 1, u(4));
      }
    }
    // ---- The seven models ----
    const color = offset === 0 ? tokens.cyan : tokens.magenta;
    paths.forEach((path) => {
      const now = place(at(path, steps));
      ctx.strokeStyle = hexToRgba(color, 0.75);
      ctx.lineWidth = u(activeKey === "models" ? 2.5 : 1.75);
      ctx.beginPath();
      path.slice(0, Math.floor(steps) + 1).forEach((p, i) => {
        const q = place(p);
        if (i === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
      });
      ctx.lineTo(now.x, now.y);
      ctx.stroke();
      const start = place(path[0]);
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = u(1.25);
      ctx.beginPath();
      ctx.arc(start.x, start.y, u(4), 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(now.x, now.y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // ---- The fixed point and the names ----
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.arc(fixed.x, fixed.y, u(8), 0, Math.PI * 2);
    ctx.stroke();
    if (activeKey === "fixed") drawFocusRing(ctx, fixed.x, fixed.y, u(13), tokens.textBright, tokens.scale);
    const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
    drawLabel(ctx, t("fixed"), fixed.x + u(12), fixed.y + u(15), { ...plate, color: tokens.mint });
    drawLabel(ctx, "T = T_c", fixed.x, plot.top - u(13), { ...small, color: tokens.mint, align: "center", direction: "ltr" });
    drawLabel(ctx, `u: ${t("detail")}`, plot.left, plot.top - u(13), small);
    drawLabel(ctx, `t: ${t("distance")}`, right, bottom + u(15), { ...small, align: "right" });
    drawLabel(ctx, "T < T_c", plot.left + u(4), fixed.y - u(13), { ...plate, color: tokens.blue, direction: "ltr" });
    drawLabel(ctx, "T > T_c", right - u(4), fixed.y - u(13), { ...plate, color: tokens.amber, align: "right", direction: "ltr" });
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: STEPS * STEP_TIME });
  const done = Math.min(STEPS, Math.floor(playback.time / STEP_TIME + 1e-6));
  const reach = Math.max(...paths.map((p) => Math.abs(p[done].t)));
  const values = paths.map((p) => p[done].u);
  const spread = Math.max(...values) - Math.min(...values);
  const signed = `${offset < 0 ? "−" : offset > 0 ? "+" : ""}${Math.abs(offset).toFixed(3)}`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t(offset === 0 ? "ariaAt" : "ariaOff")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="step" />
          <SceneReadout
            items={[
              { label: t("step"), value: `${done} / ${STEPS}`, guideKey: "step" },
              { label: t("spread"), value: reach > T_EDGE ? "—" : spread.toFixed(spread < 0.01 ? 4 : 2), guideKey: "spread" },
              { label: t("reach"), value: reach > T_EDGE ? t("offMap") : reach.toFixed(3), guideKey: "reach" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("offset")}
            guideKey="offset"
            value={offset}
            min={-0.02}
            max={0.02}
            step={0.002}
            onChange={(v) => setOffset(Math.abs(v) < 1e-9 ? 0 : v)}
            onCommit={() => playback.status === "ended" && playback.replay()}
            display={`t = ${signed}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
