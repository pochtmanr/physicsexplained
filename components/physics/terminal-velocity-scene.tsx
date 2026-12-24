"use client";

import { useRef, useState, type ReactNode } from "react";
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
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { useFigureLinkTarget } from "@/components/physics/_shared/figure-link";
import {
  G,
  positionLinearDrag,
  terminalVelocityLinear,
  velocityLinearDrag,
} from "@/lib/physics/friction";
import { terminalSpeedQuadratic } from "@/lib/physics/static-kinetic";
import { fallDistanceSquareLaw, fallSpeedSquareLaw } from "@/lib/physics/terminal-fall";

/** Inline height cap; the sphere and arrows grow past it in full view. */
const MAX_HEIGHT = 380;
/** Fixed sphere mass; the slider sets the coefficient of the chosen drag law. */
const SPHERE_MASS = 0.02; // kg
type DragLaw = "linear" | "quadratic";
/** Share of the terminal speed reached after one time constant: 1 − 1/e and tanh 1. */
const AFTER_ONE_TAU: Record<DragLaw, string> = { linear: "0.63", quadratic: "0.76" };

/** Terminal speed for a law and its coefficient (b in N·s/m, k in kg/m). */
const terminalFor = (law: DragLaw, coefficient: number): number =>
  law === "linear"
    ? terminalVelocityLinear(SPHERE_MASS, coefficient, G)
    : terminalSpeedQuadratic(SPHERE_MASS, coefficient);
/** Speed and distance after `time` from rest, by law, for one terminal speed. */
const speedAt = (law: DragLaw, time: number, vt: number): number =>
  law === "linear"
    ? velocityLinearDrag(time, SPHERE_MASS, (SPHERE_MASS * G) / vt, G)
    : fallSpeedSquareLaw(time, vt);
const distanceAt = (law: DragLaw, time: number, vt: number): number =>
  law === "linear"
    ? positionLinearDrag(time, SPHERE_MASS, (SPHERE_MASS * G) / vt, G)
    : fallDistanceSquareLaw(time, vt);

/** Keys whose guide entry is about the falling sphere. */
const SPHERE_KEYS = ["speed"];

/** Length of the run: four time constants v_t/g, or 1.5 s if that is longer. */
function runTime(vt: number): number {
  return Math.max((4 * vt) / G, 1.5);
}

function LawRow({ children }: { children: ReactNode }) {
  const { props } = useFigureLinkTarget("law", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.05d — a sphere sinking from rest, beside its v(t) trace, with drag
 * either proportional to the speed (v_t(1 − e^(−t/τ))) or to its square
 * (v_t·tanh(t/τ)). Both have τ = v_t/g, so the other law's curve for the same
 * terminal speed can be drawn beside the trace for comparison.
 * The motion is a function of time, so it can be scrubbed.
 */
export function TerminalVelocityScene() {
  const t = useTranslations("scenes.terminalVelocity");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: MAX_HEIGHT,
    initialWidth: 640,
    // The column and the trace stretch to any shape.
    fullView: "fill",
  });
  const [dragB, setDragB] = useState(0.08);

  const [dragK, setDragK] = useState(0.002);
  const [law, setLaw] = useState<DragLaw>("linear");
  const other: DragLaw = law === "linear" ? "quadratic" : "linear";

  const vt = terminalFor(law, law === "linear" ? dragB : dragK);
  const tau = vt / G;
  const tMax = runTime(vt);
  const vAt = (time: number) => speedAt(law, time, vt);
  const fallAt = (time: number) => distanceAt(law, time, vt) / distanceAt(law, tMax, vt);
  /** Drag as a share of the weight. */
  const dragShareAt = (time: number) => (vAt(time) / vt) ** (law === "linear" ? 1 : 2);

  // Every pixel size goes through `u`, so text and objects grow together in
  // full view on a large screen (docs/figure-full-view.md).
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  // The column, sphere and arrows also grow with a tall canvas. Inline this is 1.
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // Left: the fluid column.
  const colPad = u(24);
  const colW = Math.min(width * 0.32, o(200));
  const columnTop = u(36);
  const columnBottom = height - u(36);
  const columnH = columnBottom - columnTop;
  const sphereX = colPad + colW / 2;
  const sphereR = o(10);
  const maxArrow = o(44);
  /** The sphere's centre at scene time `time`: distance fallen, to scale. */
  const sphereYAt = (time: number) => columnTop + o(20) + fallAt(time) * (columnH - o(40));
  const dragLenAt = (time: number) => Math.min(maxArrow, dragShareAt(time) * maxArrow);

  // Right: the v(t) trace.
  const plotL = colPad + colW + u(48);
  const plotR = width - u(20);
  const plotT = columnTop;
  const plotB = columnBottom;
  const plotW = plotR - plotL;
  const vtY = plotT + u(16);
  const toPx = (time: number, v: number) => ({
    px: plotL + (time / tMax) * plotW,
    py: plotB - (v / vt) * (plotB - vtY),
  });

  const timeRef = useRef(0);
  const hover = useSceneHover(canvasRef, (px, py) => {
    const time = timeRef.current;
    const sy = sphereYAt(time);
    if (Math.hypot(px - sphereX, py - sy) <= sphereR + u(8)) return "speed";
    if (
      Math.abs(px - sphereX) <= u(12) &&
      py >= sy - dragLenAt(time) - u(6) &&
      py <= sy + maxArrow + u(6)
    ) {
      return "forces";
    }
    if (px >= colPad && px <= colPad + colW && py >= columnTop && py <= columnBottom) return "drag";
    if (px >= plotL && px <= plotR) {
      const at = ((px - plotL) / plotW) * tMax;
      const gap = Math.abs(py - toPx(at, speedAt(other, at, vt)).py);
      if (gap <= u(6) && gap < Math.abs(py - toPx(at, vAt(at)).py) && Math.abs(py - vtY) > u(9)) return "other";
      if (Math.abs(py - vtY) <= u(9)) return "terminal";
      if (py >= plotT && py <= plotB) return "speed";
    }
    return null;
  });
  const { activeKey, pointer } = hover;
  const sphereFocused = activeKey !== null && SPHERE_KEYS.includes(activeKey);

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: tMax,
    draw: (time) => {
      timeRef.current = time;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const v = vAt(time);

      // ---- Fluid column ----
      ctx.fillStyle = hexToRgba(tokens.gridHeavy, 0.13);
      ctx.fillRect(colPad, columnTop, colW, columnH);
      const fluidFocused = activeKey === "drag";
      ctx.strokeStyle = fluidFocused ? tokens.blue : tokens.gridHeavy;
      ctx.lineWidth = fluidFocused ? u(1.5) : 1;
      if (fluidFocused) ctx.setLineDash([u(4), u(3)]);
      ctx.strokeRect(colPad, columnTop, colW, columnH);
      ctx.setLineDash([]);

      // Sphere
      const sphereY = sphereYAt(time);
      ctx.fillStyle = tokens.cyan;
      ctx.shadowColor = hexToRgba(tokens.cyan, 0.5);
      ctx.shadowBlur = u(10);
      ctx.beginPath();
      ctx.arc(sphereX, sphereY, sphereR, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      if (sphereFocused) drawFocusRing(ctx, sphereX, sphereY, sphereR + u(6), tokens.cyan, scale);

      // Drag (up, grows with speed) and weight (down, fixed), to one scale.
      const forcesFocused = activeKey === "forces";
      const arrow = (toY: number, color: string) => {
        const dir = toY < sphereY ? -1 : 1;
        ctx.strokeStyle = color;
        ctx.lineWidth = o(forcesFocused ? 2.5 : 1.5);
        ctx.beginPath();
        ctx.moveTo(sphereX, sphereY);
        ctx.lineTo(sphereX, toY);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(sphereX - o(3), toY - dir * o(4));
        ctx.lineTo(sphereX, toY);
        ctx.lineTo(sphereX + o(3), toY - dir * o(4));
        ctx.stroke();
      };
      const dragLen = dragLenAt(time);
      if (dragLen > o(4)) arrow(sphereY - dragLen, tokens.amber);
      arrow(sphereY + maxArrow, tokens.axes);
      const arrowText = forcesFocused ? tokens.textBright : tokens.textLabel;
      if (dragLen > o(4)) {
        drawLabel(ctx, t("dragArrow"), sphereX + sphereR + u(4), sphereY - dragLen + u(4), {
          bounds,
          color: forcesFocused ? tokens.amber : arrowText,
          direction: "inherit",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, "mg", sphereX + u(8), sphereY + maxArrow - u(4), {
        bounds,
        color: arrowText,
        font: tokens.fontHudSmall,
      });

      // ---- v(t) trace ----
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(plotL, plotT);
      ctx.lineTo(plotL, plotB);
      ctx.lineTo(plotR, plotB);
      ctx.stroke();

      // Numbers on both axes. They are rescaled with b, so without them every
      // value of b would seem to give the same terminal velocity.
      const tick = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const vTicks = niceTicks(0, vt, 4);
      for (const value of vTicks.ticks) {
        const { py } = toPx(0, value);
        ctx.beginPath();
        ctx.moveTo(plotL - u(4), py);
        ctx.lineTo(plotL, py);
        ctx.stroke();
        drawLabel(ctx, formatTick(value, vTicks.step), plotL - u(7), py, { ...tick, align: "right" });
      }
      const tTicks = niceTicks(0, tMax, 4);
      tTicks.ticks.forEach((value, i) => {
        const { px } = toPx(value, 0);
        ctx.beginPath();
        ctx.moveTo(px, plotB);
        ctx.lineTo(px, plotB + u(4));
        ctx.stroke();
        const text = formatTick(value, tTicks.step);
        const last = i === tTicks.ticks.length - 1;
        drawLabel(ctx, last ? `${text} s` : text, px, plotB + u(15), { ...tick, align: "center" });
      });

      // Terminal-velocity asymptote
      const terminalFocused = activeKey === "terminal";
      ctx.strokeStyle = terminalFocused ? tokens.textBright : tokens.gridHeavy;
      ctx.lineWidth = terminalFocused ? u(1.5) : 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plotL, vtY);
      ctx.lineTo(plotR, vtY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Time constant: shown while its readout or guide entry is pointed at.
      if (activeKey === "tau" && tau <= tMax) {
        const at = toPx(tau, vAt(tau));
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(at.px, plotB);
        ctx.lineTo(at.px, at.py);
        ctx.lineTo(plotL, at.py);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // The other law with the same terminal speed, for comparison.
      const samples = 200;
      const otherFocused = activeKey === "other";
      ctx.strokeStyle = tokens.magenta;
      ctx.globalAlpha = otherFocused ? 1 : 0.5;
      ctx.lineWidth = u(otherFocused ? 2.5 : 1.25);
      ctx.setLineDash([u(6), u(4)]);
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const tt = (i / samples) * tMax;
        const { px, py } = toPx(tt, speedAt(other, tt, vt));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      // The trace so far
      const speedFocused = activeKey === "speed";
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(speedFocused ? 3 : 2);
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const tt = (i / samples) * tMax;
        if (tt > time) break;
        const { px, py } = toPx(tt, vAt(tt));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      const head = toPx(time, v);
      ctx.lineTo(head.px, head.py);
      ctx.stroke();

      // Its names go over the curves, so that no line runs through them.
      if (activeKey === "tau" && tau <= tMax) {
        const at = toPx(tau, vAt(tau));
        drawLabel(ctx, "τ", at.px, plotB - u(10), {
          bounds,
          color: tokens.cyan,
          align: "center",
          font: tokens.fontLabel,
          plate: tokens.bg1,
          scale,
        });
        drawLabel(ctx, `${AFTER_ONE_TAU[law]} vₜ`, plotL + u(6), at.py - u(10), {
          bounds,
          color: tokens.cyan,
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale,
        });
      }

      // Cursor: picked out while the scrubber's guide entry is pointed at.
      if (activeKey === "scrub") {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(2), u(3)]);
        ctx.beginPath();
        ctx.moveTo(head.px, plotT);
        ctx.lineTo(head.px, plotB);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Moving dot on the trace
      if (time > 0 && time < tMax) {
        ctx.fillStyle = tokens.cyan;
        ctx.beginPath();
        ctx.arc(head.px, head.py, u(4), 0, Math.PI * 2);
        ctx.fill();
      }

      // Labels after the curves.
      drawLabel(ctx, "vₜ", plotL + u(6), vtY - u(9), {
        bounds,
        color: terminalFocused ? tokens.textBright : tokens.textLabel,
        font: tokens.fontHudSmall,
      });
      drawLabel(ctx, "v (m/s)", plotL - u(30), plotT - u(16), {
        bounds,
        color: speedFocused ? tokens.textBright : tokens.textLabel,
        font: tokens.fontHudSmall,
      });

      // Measurement guidelines: read the trace at the pointer's time off both
      // axes (only where it has been drawn).
      const p = pointer;
      if (p && p.x >= plotL && p.x <= plotR && p.y >= plotT - u(9) && p.y <= plotB) {
        const tt = Math.min(((p.x - plotL) / plotW) * tMax, time);
        if (tt > 0) {
          const value = vAt(tt);
          const at = toPx(tt, value);
          ctx.strokeStyle = tokens.cyan;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          ctx.beginPath();
          ctx.moveTo(plotL, at.py);
          ctx.lineTo(at.px, at.py);
          ctx.lineTo(at.px, plotB);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = tokens.bg1;
          ctx.beginPath();
          ctx.arc(at.px, at.py, u(5), 0, Math.PI * 2);
          ctx.fill();
          ctx.lineWidth = u(2);
          ctx.stroke();
          drawLabel(ctx, `${value.toFixed(2)} m/s`, plotL - u(4), at.py, {
            bounds,
            color: tokens.cyan,
            align: "right",
            font: tokens.fontHudSmall,
            plate: tokens.bg1,
            scale,
          });
          drawLabel(ctx, `${tt.toFixed(2)} s`, at.px, plotB - u(3), {
            bounds,
            color: tokens.textBright,
            align: "center",
            baseline: "bottom",
            font: tokens.fontHudSmall,
            plate: tokens.bg1,
            scale,
          });
        }
      }
    },
  });

  // Keep the sphere at the same fraction of its run when the law or its
  // coefficient changes; the run length changes with them.
  const keepPlace = (nextVt: number) => playback.seek((playback.getTime() / tMax) * runTime(nextVt));
  const changeDrag = (next: number) => {
    keepPlace(terminalFor(law, next));
    if (law === "linear") setDragB(next);
    else setDragK(next);
  };
  const changeLaw = (next: DragLaw) => {
    if (next === law) return;
    keepPlace(terminalFor(next, next === "linear" ? dragB : dragK));
    setLaw(next);
  };

  const now = playback.time;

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
                label: "v",
                value: `${vAt(now).toFixed(3)} m/s`,
                color: "var(--color-cyan)",
                guideKey: "speed",
              },
              {
                label: (
                  <>
                    v<sub>t</sub>
                  </>
                ),
                value: `${vt.toFixed(2)} m/s`,
                guideKey: "terminal",
              },
              { label: "τ", value: `${tau.toFixed(2)} s`, guideKey: "tau" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LawRow>
            {(["linear", "quadratic"] as const).map((id) => (
              <Button key={id} active={law === id} aria-pressed={law === id} onClick={() => changeLaw(id)}>
                {t(id)}
              </Button>
            ))}
          </LawRow>
          {law === "linear" ? (
            <SceneSlider
              key="b"
              label={t("drag")}
              guideKey="drag"
              value={dragB}
              min={0.01}
              max={0.5}
              step={0.005}
              onChange={changeDrag}
              display={`${dragB.toFixed(3)} N·s/m`}
            />
          ) : (
            <SceneSlider
              key="k"
              label={t("dragQuadratic")}
              guideKey="drag"
              value={dragK}
              min={0.0005}
              max={0.05}
              step={0.0005}
              onChange={changeDrag}
              display={`${dragK.toFixed(4)} kg/m`}
            />
          )}
          <p className="text-xs text-[var(--color-fg-2)]">{t("note")}</p>
        </SceneControlGroup>
      </div>
    </div>
  );
}
