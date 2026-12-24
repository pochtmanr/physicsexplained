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
import { angularFromPeriod, linearFromAngular } from "@/lib/physics/circular-motion";

/** Wheel radius in metres: what v = ωR refers to in the readout. */
const WHEEL_R_PHYS = 1.0;
/** The second marked point sits at this fraction of the radius. */
const INNER = 0.5;
/** Drawing size at which the wheel has its reference proportions. */
const REF_W = 360;
const REF_H = 280;
const WHEEL_R = 84;
const DOT_R = 6;
/** Both velocity arrows share one scale: pixels per m/s at the reference size. */
const ARROW_PX_PER_MS = 13;
/** Shortest and longest period, seconds. */
const PERIOD_MIN = 1;
const PERIOD_MAX = 6;

/**
 * FIG.04c — a wheel turning at ω = 2π/T, with the velocities of a point on the
 * rim and of one halfway out, drawn to one scale: same ω, half the speed.
 *
 * The period can be changed while the wheel turns, so the angle is stepped
 * from where it is (`simulation`) instead of being read off ω·t, which would
 * jump the wheel to a new angle on every change.
 */
export function AngularVelocityScene() {
  const t = useTranslations("scenes.angularVelocity");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: REF_H / REF_W,
    maxHeight: REF_H,
    minHeight: 220,
    initialWidth: REF_W,
    // The wheel is sized from both directions and stays centred, so the full
    // view can use any shape.
    fullView: "fill",
  });
  const [period, setPeriod] = useState(2.0);
  /** Angle of the tracked rim point, in radians. */
  const phaseRef = useRef(0);

  const omega = angularFromPeriod(period);
  const v = linearFromAngular(omega, WHEEL_R_PHYS);
  const vInner = linearFromAngular(omega, WHEEL_R_PHYS * INNER);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  // The wheel fills the canvas the way it did at 360 × 280, and grows with a
  // taller canvas in full view. Inline it is at most 1.
  const objectScale = Math.min(2.6, Math.max(scale, height / REF_H), width / REF_W);
  const o = (n: number) => n * objectScale;

  const cx = width / 2;
  const cy = height / 2;
  const wheelR = o(WHEEL_R);
  const dotR = o(DOT_R);
  const arrowLen = o(ARROW_PX_PER_MS * v);
  /** Point at a fraction of the radius, turning counter-clockwise. */
  const pointAt = (phase: number, fraction: number) => ({
    x: cx + wheelR * fraction * Math.cos(phase),
    y: cy - wheelR * fraction * Math.sin(phase),
  });

  // A marked point or its arrow (its speed), the radius line, the rim (one lap:
  // the period) or the inside of the wheel (how fast it turns).
  const hover = useSceneHover(canvasRef, (px, py) => {
    const phase = phaseRef.current;
    const way = { x: -Math.sin(phase), y: -Math.cos(phase) };
    for (const [key, fraction] of [["speed", 1], ["inner", INNER]] as const) {
      const dot = pointAt(phase, fraction);
      if (Math.hypot(px - dot.x, py - dot.y) <= dotR + u(9)) return key;
      const along = (px - dot.x) * way.x + (py - dot.y) * way.y;
      const across = Math.abs((px - dot.x) * -way.y + (py - dot.y) * way.x);
      if (along >= 0 && along <= arrowLen * fraction + u(6) && across <= u(9)) return key;
    }
    const r = Math.hypot(px - cx, py - cy);
    if (Math.abs(r - wheelR) <= u(9)) return "period";
    if (r < wheelR) {
      const s = (px - cx) * Math.cos(phase) - (py - cy) * Math.sin(phase);
      const d = Math.abs((px - cx) * Math.sin(phase) + (py - cy) * Math.cos(phase));
      return s >= 0 && d <= u(9) ? "radius" : "omega";
    }
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    simulation: {
      step: (dt) => {
        phaseRef.current += omega * dt;
      },
      reset: () => {
        phaseRef.current = 0;
      },
      isDone: () => false,
    },
    draw: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const phase = phaseRef.current;

      // Wheel rim
      const periodFocused = activeKey === "period";
      ctx.strokeStyle = periodFocused ? tokens.cyan : tokens.textMute;
      ctx.lineWidth = periodFocused ? u(3) : u(2);
      ctx.beginPath();
      ctx.arc(cx, cy, wheelR, 0, Math.PI * 2);
      ctx.stroke();

      // Spokes (4), to show the rotation
      const omegaFocused = activeKey === "omega";
      ctx.strokeStyle = omegaFocused ? tokens.cyan : tokens.textFaint;
      ctx.lineWidth = omegaFocused ? u(1.5) : 1;
      for (let k = 0; k < 4; k++) {
        const ang = phase + (k * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + wheelR * Math.cos(ang), cy - wheelR * Math.sin(ang));
        ctx.stroke();
      }
      ctx.lineWidth = 1;

      // Hub
      ctx.fillStyle = tokens.textDim;
      ctx.beginPath();
      ctx.arc(cx, cy, o(4), 0, Math.PI * 2);
      ctx.fill();

      const dot = pointAt(phase, 1);

      // Radius to the tracked point, named while it is pointed at.
      if (activeKey === "radius") {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(dot.x, dot.y);
        ctx.stroke();
        ctx.lineWidth = 1;
      }

      // The circle of the inner point
      ctx.strokeStyle = activeKey === "inner" ? tokens.amber : tokens.textFaint;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.arc(cx, cy, wheelR * INNER, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // The two marked points with their velocities, to one scale. A label
      // sits past the tip, and past the dot when the arrow is short.
      const way = { x: -Math.sin(phase), y: -Math.cos(phase) };
      const points = [
        { key: "speed", fraction: 1, name: "v", color: tokens.cyan },
        { key: "inner", fraction: INNER, name: "v/2", color: tokens.amber },
      ] as const;
      for (const { key, fraction, name, color } of points) {
        const on = activeKey === key;
        const at = pointAt(phase, fraction);
        const len = arrowLen * fraction;
        drawArrow(ctx, at.x, at.y, at.x + len * way.x, at.y + len * way.y, color, u(on ? 3 : 2), Math.min(o(7), len));
        ctx.shadowColor = hexToRgba(color, 0.55);
        ctx.shadowBlur = u(8);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(at.x, at.y, dotR, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        if (on) drawFocusRing(ctx, at.x, at.y, dotR + u(6), color, scale);
        const gap = Math.max(len, dotR) + u(15);
        drawLabel(ctx, name, at.x + gap * way.x, at.y + gap * way.y, {
          bounds,
          color,
          align: "center",
          font: tokens.fontHudSmall,
          plate: on ? tokens.bg1 : undefined,
          scale,
        });
      }

      // Names of the emphasised quantity, on plates.
      if (activeKey === "radius") {
        drawLabel(ctx, `R = ${WHEEL_R_PHYS.toFixed(1)} m`, cx - (dot.x - cx) * 0.4, cy - (dot.y - cy) * 0.4, {
          bounds,
          color: tokens.cyan,
          align: "center",
          font: tokens.fontLabel,
          plate: tokens.bg1,
          scale,
        });
      }
      if (omegaFocused) {
        drawLabel(ctx, `ω = ${omega.toFixed(2)} rad/s`, cx, cy - u(16), {
          bounds,
          color: tokens.cyan,
          align: "center",
          font: tokens.fontLabel,
          plate: tokens.bg1,
          scale,
        });
      }
      if (periodFocused) {
        drawLabel(ctx, `T = ${period.toFixed(2)} s`, cx, cy - wheelR - u(14), {
          bounds,
          color: tokens.cyan,
          align: "center",
          font: tokens.fontLabel,
          plate: tokens.bg1,
          scale,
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
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              { label: "T", value: `${period.toFixed(2)} s`, guideKey: "period" },
              { label: "ω = 2π/T", value: `${omega.toFixed(2)} rad/s`, guideKey: "omega" },
              {
                label: "v = ωR",
                value: `${v.toFixed(2)} m/s`,
                color: "var(--color-cyan)",
                guideKey: "speed",
              },
              {
                label: "v (R/2)",
                value: `${vInner.toFixed(2)} m/s`,
                color: "var(--color-amber)",
                guideKey: "inner",
              },
              { label: "R", value: `${WHEEL_R_PHYS.toFixed(1)} m`, guideKey: "radius" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("period")}
            guideKey="period"
            value={period}
            min={PERIOD_MIN}
            max={PERIOD_MAX}
            step={0.05}
            onChange={setPeriod}
            display={`${period.toFixed(2)} s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
