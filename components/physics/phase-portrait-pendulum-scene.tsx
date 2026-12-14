"use client";

import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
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
import { smallAngleOmega } from "@/lib/physics/pendulum";
import {
  energyShare,
  pendulumMotion,
  pendulumPath,
  speedOnCurve,
  stateOnPath,
  wrapAngle,
} from "@/lib/physics/phase-portrait";

/** Rod length, m. */
const LENGTH = 1;
/** Length of a run, s. */
const DURATION = 10;
/** Half-height of the portrait, rad/s: holds the fastest start at every angle. */
const OMEGA_RANGE = 10.5;
/** Start angles on offer, degrees. Straight up is +180 only. */
const ANGLE_MIN = -179;
const ANGLE_MAX = 180;
/** Fastest start on offer, rad/s. */
const OMEGA_MAX = 8;
const OMEGA_STEP = 0.05;
/** Canvas width (at scale 1) from which the portrait goes beside the pendulum. */
const SIDE_BY_SIDE_WIDTH = 560;
/** Every n-th sample of the path is drawn. */
const STRIDE = 4;

const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (angle: number) => (angle * 180) / Math.PI;
const OMEGA_0 = smallAngleOmega(LENGTH);
/** Energies of the curves drawn for comparison, as a share of the energy to stand upright. */
const SWINGS = [40, 80, 120].map((a) => Math.sin(rad(a) / 2) ** 2);
const TURNS = [7.4, 9].map((w) => (w / (2 * OMEGA_0)) ** 2);

const START_IDS = ["small", "wide", "nearly", "over"] as const;
type StartId = (typeof START_IDS)[number];
const STARTS: Record<StartId, { angle: number; speed: number }> = {
  small: { angle: 30, speed: 0 },
  wide: { angle: 150, speed: 0 },
  nearly: { angle: 0, speed: 6.25 },
  over: { angle: 0, speed: 7.5 },
};

/** Fixed decimals without a "-0.00". */
const fixed = (n: number, digits: number) =>
  (Math.abs(n) < 0.5 * 10 ** -digits ? 0 : n).toFixed(digits);
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/**
 * The phase portrait of a frictionless pendulum on a rigid rod, with the
 * pendulum beside it. The reader picks a start, with the sliders or by
 * clicking the portrait, and watches the swing and the point move together.
 */
export function PhasePortraitPendulumScene() {
  const t = useTranslations("scenes.phasePortraitPendulum");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.3 : 0.56,
    maxHeight: tall ? 520 : 400,
    minHeight: tall ? 450 : 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = width < u(SIDE_BY_SIDE_WIDTH);
  useEffect(() => setTall(stacked), [stacked]);

  const [start, setStart] = useState(STARTS.small);
  const startPoint = useMemo(() => ({ x: rad(start.angle), v: start.speed }), [start]);
  const path = useMemo(() => pendulumPath(startPoint, LENGTH, DURATION), [startPoint]);
  const share = energyShare(startPoint, LENGTH);
  const motion = pendulumMotion(startPoint, LENGTH);
  /** True from the first move of a slider until the reader lets go. */
  const draggedRef = useRef(false);
  const { props: presetLink } = useFigureLinkTarget("preset", "scene");

  // ---- Layout: pendulum above or beside the portrait ----
  const leftW = stacked ? width : width * 0.36;
  const swingH = stacked ? height * 0.37 : height;
  const objectScale = clamp(Math.min(swingH / 200, leftW / 220), scale, 2.6);
  const bobR = 8 * objectScale;
  const pivotX = leftW / 2;
  const pivotY = swingH / 2;
  // A full turn has to fit, with room for the velocity arrow at the bottom.
  const rodPx = Math.min(leftW, swingH) / 2 - bobR - u(8);
  const bobAt = (theta: number) => ({
    x: pivotX + rodPx * Math.sin(theta),
    y: pivotY + rodPx * Math.cos(theta),
  });

  const plotX = (stacked ? 0 : leftW) + u(42);
  const plotW = width - plotX - u(18);
  const plotY = (stacked ? swingH : 0) + u(28);
  const plotH = height - plotY - u(24);
  const midX = plotX + plotW / 2;
  const midY = plotY + plotH / 2;
  const toX = (theta: number) => midX + (theta / Math.PI) * (plotW / 2);
  const toY = (omega: number) => midY - (omega / OMEGA_RANGE) * (plotH / 2);
  const toTheta = (px: number) => ((px - midX) / (plotW / 2)) * Math.PI;
  const toOmega = (py: number) => ((midY - py) / (plotH / 2)) * OMEGA_RANGE;
  const inPlot = (px: number, py: number) =>
    px >= plotX && px <= plotX + plotW && py >= plotY && py <= plotY + plotH;

  const getTimeRef = useRef<() => number>(() => 0);

  const hover = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    const s = stateOnPath(path, getTimeRef.current());
    const theta = wrapAngle(s.x);
    if (inPlot(px, py)) {
      if (Math.hypot(px - toX(theta), py - toY(s.v)) <= reach) return "omega";
      const at = toTheta(px);
      const side = py <= midY ? 1 : -1;
      const gap = (w: number | null) => (w === null ? Infinity : Math.abs(py - toY(side * w)));
      if (gap(speedOnCurve(at, share, LENGTH)) <= reach) return "energy";
      if (gap(speedOnCurve(at, 1, LENGTH)) <= reach) return "separatrix";
      return "motion";
    }
    const bob = bobAt(s.x);
    if (Math.hypot(px - bob.x, py - bob.y) <= bobR + reach) return "omega";
    const ux = Math.sin(s.x);
    const uy = Math.cos(s.x);
    const along = clamp((px - pivotX) * ux + (py - pivotY) * uy, 0, rodPx);
    if (Math.hypot(px - pivotX - along * ux, py - pivotY - along * uy) <= u(12)) return "theta";
    return null;
  });
  const { activeKey, pointer } = hover;
  const startFocused =
    activeKey === "startAngle" || activeKey === "startSpeed" || activeKey === "preset";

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
      const s = stateOnPath(path, time);
      const theta = wrapAngle(s.x);
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };

      // ---- Pendulum ----
      const bob = bobAt(theta);
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.45);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, rodPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([u(2), u(4)]);
      line(pivotX, pivotY, pivotX, pivotY + rodPx);
      ctx.setLineDash([]);

      // The angle: the point's distance across the portrait.
      const thetaFocused = activeKey === "theta" || activeKey === "startAngle";
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(thetaFocused ? 3 : 2);
      ctx.beginPath();
      ctx.arc(
        pivotX,
        pivotY,
        rodPx * 0.4,
        Math.PI / 2 - Math.max(0, theta),
        Math.PI / 2 - Math.min(0, theta),
      );
      ctx.stroke();

      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(3);
      line(pivotX, pivotY, bob.x, bob.y);
      ctx.fillStyle = tokens.textDim;
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(bob.x, bob.y, bobR, 0, Math.PI * 2);
      ctx.fill();

      // The velocity, along the path: the point's height in the portrait.
      const omegaFocused = activeKey === "omega" || activeKey === "startSpeed";
      const reach = rodPx * 0.6 * (s.v / OMEGA_RANGE);
      if (Math.abs(reach) > u(3)) {
        drawArrow(
          ctx,
          bob.x,
          bob.y,
          bob.x + reach * Math.cos(theta),
          bob.y - reach * Math.sin(theta),
          tokens.amber,
          u(omegaFocused ? 3.5 : 2.5),
          Math.min(u(8), Math.abs(reach)),
        );
      }
      if (omegaFocused) drawFocusRing(ctx, bob.x, bob.y, bobR + u(5), tokens.amber, scale);

      // ---- Portrait: grid and axes ----
      const thetaTicks = [-180, -90, 0, 90, 180];
      const omegaTicks = [-10, -5, 0, 5, 10];
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      for (const tick of thetaTicks) line(toX(rad(tick)), plotY, toX(rad(tick)), plotY + plotH);
      for (const tick of omegaTicks) line(plotX, toY(tick), plotX + plotW, toY(tick));
      ctx.strokeStyle = tokens.gridHeavy;
      line(plotX, midY, plotX + plotW, midY);
      line(midX, plotY, midX, plotY + plotH);

      /** Trace the whole curve of one energy: a closed loop, or one line above or below. */
      const traceCurve = (e: number, side: 1 | -1) => {
        ctx.beginPath();
        const n = 160;
        for (let i = 0; i <= n; i++) {
          let x: number;
          let y: number;
          if (e <= 1) {
            const phi = (i / n) * Math.PI * 2;
            const k = Math.sqrt(e);
            x = toX(2 * Math.asin(clamp(k * Math.sin(phi), -1, 1)));
            y = toY(2 * OMEGA_0 * k * Math.cos(phi));
          } else {
            const at = -Math.PI + (i / n) * Math.PI * 2;
            x = toX(at);
            y = toY(side * speedOnCurve(at, e, LENGTH)!);
          }
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      };
      /** An arrowhead on the axis θ = 0, where every curve runs level. */
      const head = (omega: number, color: string) => {
        const dir = Math.sign(omega);
        const y = toY(omega);
        drawArrow(ctx, midX - dir * u(4), y, midX + dir * u(5), y, color, u(1), u(8));
      };

      // The region of swings, shaded.
      traceCurve(1, 1);
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "motion" && share < 1 ? 0.16 : 0.07);
      ctx.fill();

      const faint = hexToRgba(tokens.axes, 0.6);
      ctx.strokeStyle = faint;
      ctx.lineWidth = 1;
      for (const e of SWINGS) {
        traceCurve(e, 1);
        ctx.stroke();
      }
      for (const e of TURNS) {
        for (const side of [1, -1] as const) {
          traceCurve(e, side);
          ctx.stroke();
        }
      }
      const sepFocused = activeKey === "separatrix";
      traceCurve(1, 1);
      ctx.strokeStyle = tokens.red;
      ctx.lineWidth = u(sepFocused ? 3 : 1.5);
      ctx.setLineDash([u(5), u(3)]);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const e of [...SWINGS, ...TURNS]) {
        const top = 2 * OMEGA_0 * Math.sqrt(e);
        head(top, faint);
        head(-top, faint);
      }

      // ---- The chosen motion ----
      const side = start.speed < 0 ? -1 : 1;
      const curveFocused = activeKey === "energy" || activeKey === "motion";
      const dim = sepFocused ? 0.35 : 1;
      traceCurve(share, side);
      ctx.strokeStyle = hexToRgba(tokens.magenta, 0.4 * dim);
      ctx.lineWidth = u(curveFocused ? 3 : 1.5);
      ctx.stroke();
      ctx.strokeStyle = hexToRgba(tokens.magenta, dim);
      ctx.lineWidth = u(curveFocused ? 3.5 : 2.5);
      ctx.beginPath();
      let last = Infinity;
      const travel = (x: number, v: number) => {
        const at = wrapAngle(x);
        // Past the top the point leaves on one side and comes back on the other.
        if (Math.abs(at - last) > Math.PI) ctx.moveTo(toX(at), toY(v));
        else ctx.lineTo(toX(at), toY(v));
        last = at;
      };
      const done = Math.floor(time / path.dt);
      for (let i = 0; i <= done && i < path.points.length; i += STRIDE) {
        travel(path.points[i]!.x, path.points[i]!.v);
      }
      travel(s.x, s.v);
      ctx.stroke();

      // Where it started
      const from = { x: toX(startPoint.x), y: toY(startPoint.v) };
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(1.5);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(from.x, from.y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (startFocused) drawFocusRing(ctx, from.x, from.y, u(9), tokens.magenta, scale);

      // The moving point and its two coordinates.
      const dot = { x: toX(theta), y: toY(s.v) };
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(thetaFocused ? 3 : 1.5);
      line(midX, midY, dot.x, midY);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(omegaFocused ? 3 : 1.5);
      line(dot.x, midY, dot.x, dot.y);
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, u(5.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = tokens.bg;
      ctx.lineWidth = u(1);
      ctx.stroke();
      if (activeKey === "scrub") drawFocusRing(ctx, dot.x, dot.y, u(10), tokens.cyan, scale);

      // ---- Labels ----
      const title = drawLabel(ctx, t("phaseTitle"), plotX, plotY - u(14), {
        bounds,
        color: tokens.textDim,
        direction: "inherit",
        font: tokens.fontLabel,
      });
      // The key to the dashed line, when the title leaves room for it.
      ctx.font = tokens.fontHudSmall;
      const keyW = ctx.measureText(t("separatrix")).width;
      const keyX = plotX + plotW - keyW;
      if (keyX - u(24) > title.x + title.width + u(8)) {
        drawLabel(ctx, t("separatrix"), keyX, plotY - u(14), {
          bounds,
          color: sepFocused ? tokens.textBright : tokens.textLabel,
          direction: "inherit",
          font: tokens.fontHudSmall,
        });
        ctx.strokeStyle = tokens.red;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(5), u(3)]);
        line(keyX - u(22), plotY - u(14), keyX - u(5), plotY - u(14));
        ctx.setLineDash([]);
      }
      for (const tick of omegaTicks) {
        drawLabel(ctx, String(tick), plotX - u(6), toY(tick), { ...small, align: "right" });
      }
      const tickY = plotY + plotH + u(12);
      for (const tick of thetaTicks) {
        drawLabel(ctx, `${tick}°`, toX(rad(tick)), tickY, { ...small, align: "center" });
      }
      drawLabel(ctx, "θ", (toX(rad(90)) + toX(rad(180))) / 2, tickY, {
        ...small,
        color: tokens.textDim,
        align: "center",
      });

      // Measurement: read the chosen curve off both axes.
      if (pointer && inPlot(pointer.x, pointer.y)) {
        const at = toTheta(pointer.x);
        const speed = speedOnCurve(at, share, LENGTH);
        const half = share > 1 ? side : pointer.y <= midY ? 1 : -1;
        if (speed !== null) {
          const y = toY(half * speed);
          ctx.strokeStyle = tokens.magenta;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          line(plotX, y, pointer.x, y);
          line(pointer.x, y, pointer.x, plotY + plotH);
          ctx.setLineDash([]);
          ctx.fillStyle = tokens.bg1;
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(pointer.x, y, u(5), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          drawLabel(ctx, fixed(half * speed, 2), plotX - u(3), y, {
            ...plate,
            color: tokens.magenta,
            align: "right",
          });
          drawLabel(ctx, `${fixed(deg(at), 0)}°`, pointer.x, plotY + plotH - u(3), {
            ...plate,
            color: tokens.textBright,
            align: "center",
            baseline: "bottom",
          });
        }
      }
    },
  });
  getTimeRef.current = playback.getTime;

  // A new start is a new motion, so the run goes back to its beginning. While
  // a slider moves, the pendulum waits there; letting go sets it off.
  const drag = (next: { angle: number; speed: number }) => {
    draggedRef.current = true;
    setStart(next);
    playback.pause();
    playback.seek(0);
  };
  const letGo = () => {
    if (!draggedRef.current) return;
    draggedRef.current = false;
    playback.replay();
  };
  const launch = (next: { angle: number; speed: number }) => {
    setStart(next);
    playback.replay();
  };
  const onPick = (e: MouseEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - box.left;
    const py = e.clientY - box.top;
    if (!inPlot(px, py)) return;
    launch({
      angle: clamp(Math.round(deg(toTheta(px))), ANGLE_MIN, ANGLE_MAX),
      speed: Number(
        clamp(
          Math.round(toOmega(py) / OMEGA_STEP) * OMEGA_STEP,
          -OMEGA_MAX,
          OMEGA_MAX,
        ).toFixed(2),
      ),
    });
  };

  const now = stateOnPath(path, playback.time);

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
            onClick={onPick}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              {
                label: t("angle"),
                value: `${fixed(deg(wrapAngle(now.x)), 0)}°`,
                color: "var(--color-cyan)",
                guideKey: "theta",
              },
              {
                label: t("velocity"),
                value: `${fixed(now.v, 2)} rad/s`,
                color: "var(--color-amber)",
                guideKey: "omega",
              },
              {
                label: t("energy"),
                value: `${(share * 100).toFixed(1)} %`,
                color: "var(--color-magenta)",
                guideKey: "energy",
              },
              {
                label: t("motion"),
                value: <span dir="auto">{t(`motions.${motion}`)}</span>,
                guideKey: "motion",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...presetLink}>
            {START_IDS.map((id) => {
              const set = STARTS[id].angle === start.angle && STARTS[id].speed === start.speed;
              return (
                <Button key={id} active={set} aria-pressed={set} onClick={() => launch(STARTS[id])}>
                  {t(`starts.${id}`)}
                </Button>
              );
            })}
          </div>
          <SceneSlider
            label={t("startAngle")}
            guideKey="startAngle"
            value={start.angle}
            min={ANGLE_MIN}
            max={ANGLE_MAX}
            step={1}
            onChange={(angle) => drag({ ...start, angle })}
            onCommit={letGo}
            display={`${start.angle}°`}
          />
          <SceneSlider
            label={t("startSpeed")}
            guideKey="startSpeed"
            value={start.speed}
            min={-OMEGA_MAX}
            max={OMEGA_MAX}
            step={OMEGA_STEP}
            onChange={(v) => drag({ ...start, speed: Number(v.toFixed(2)) })}
            onCommit={letGo}
            display={`${fixed(start.speed, 2)} rad/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
