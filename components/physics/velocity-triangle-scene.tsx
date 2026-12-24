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
  type ScenePlayback,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { velocityTurn } from "@/lib/physics/circular-dynamics";
import { centripetalAccel } from "@/lib/physics/circular-motion";

/** Drawing size at which the figure has its reference proportions. */
const REF_SIZE = 320;
const RADIUS = 110;
const PARTICLE_R = 7;
/** Drawn length of the |v| arrow at the reference size. */
const V_LEN = 80;
/** Physical speed used in the readout (m/s, illustrative). */
const V_PHYS = 1.5;
/** Physical radius (m). */
const R_PHYS = 1.0;
/** Seconds for one full lap at that speed. */
const PERIOD = (2 * Math.PI * R_PHYS) / V_PHYS;
/** Angle the velocity turns through, degrees: slider range and start. */
const ANGLE_MIN = 5;
const ANGLE_MAX = 60;
const ANGLE_START = 25;

/** Distance from point (px, py) to the segment (x0, y0)–(x1, y1). */
function segmentDistance(px: number, py: number, x0: number, y0: number, x1: number, y1: number) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len2 = dx * dx + dy * dy;
  const s = len2 > 0 ? Math.min(1, Math.max(0, ((px - x0) * dx + (py - y0) * dy) / len2)) : 0;
  return Math.hypot(px - (x0 + s * dx), py - (y0 + s * dy));
}

/**
 * FIG.04a — the velocity triangle. A particle goes round at constant speed;
 * its velocity v and its velocity after a turn through Δθ, drawn from the same
 * tail, close a triangle whose third side Δv leans inward. The smaller Δθ, the
 * closer Δv points to the centre and the closer Δv/Δt comes to v²/r.
 */
export function VelocityTriangleScene() {
  const t = useTranslations("scenes.velocityTriangle");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1,
    maxHeight: REF_SIZE,
    minHeight: 220,
    initialWidth: REF_SIZE,
    // The circle stays centred and is sized from the shorter side, so the
    // full view can use any shape.
    fullView: "fill",
  });
  const playbackRef = useRef<ScenePlayback | null>(null);
  const [degrees, setDegrees] = useState(ANGLE_START);
  const turn = (degrees * Math.PI) / 180;
  const change = velocityTurn(V_PHYS, R_PHYS, turn);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  // The circle and arrows keep their 320 × 320 proportions and grow with the
  // canvas in full view. Inline this is at most 1.
  const objectScale = Math.min(2.6, Math.min(width, height) / REF_SIZE);
  const o = (n: number) => n * objectScale;

  const cx = width / 2;
  const cy = height / 2;
  const radius = o(RADIUS);
  const vLen = o(V_LEN);
  const particleR = o(PARTICLE_R);

  /** Unit vectors at angle `at` on the circle: outward, and the way it moves. */
  const frame = (at: number) => ({
    out: { x: Math.cos(at), y: -Math.sin(at) },
    way: { x: -Math.sin(at), y: -Math.cos(at) },
  });

  /** Positions of everything drawn, at scene time `time` (counter-clockwise). */
  const geometry = (time: number) => {
    const theta = ((time % PERIOD) / PERIOD) * 2 * Math.PI;
    const now = frame(theta);
    const later = frame(theta + turn);
    const px = cx + radius * now.out.x;
    const py = cy + radius * now.out.y;
    return {
      theta,
      now,
      later,
      px,
      py,
      // Where the particle will be after the turn
      qx: cx + radius * later.out.x,
      qy: cy + radius * later.out.y,
      tipVx: px + vLen * now.way.x,
      tipVy: py + vLen * now.way.y,
      tipV2x: px + vLen * later.way.x,
      tipV2y: py + vLen * later.way.y,
    };
  };

  // The Δv side first (it is the point of the figure), then the two velocity
  // arrows, then the particle or the radius to it (the inward acceleration).
  const hover = useSceneHover(canvasRef, (x, y) => {
    const g = geometry(playbackRef.current?.getTime() ?? 0);
    const reach = u(9);
    if (segmentDistance(x, y, g.tipVx, g.tipVy, g.tipV2x, g.tipV2y) <= reach) return "dv";
    if (
      segmentDistance(x, y, g.px, g.py, g.tipVx, g.tipVy) <= reach ||
      segmentDistance(x, y, g.px, g.py, g.tipV2x, g.tipV2y) <= reach
    ) {
      return "speed";
    }
    if (Math.hypot(x - g.px, y - g.py) <= particleR + reach) return "speed";
    if (segmentDistance(x, y, cx, cy, g.px, g.py) <= reach) return "accel";
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const g = geometry(time);
      const { px, py, qx, qy, tipVx, tipVy, tipV2x, tipV2y, now, later } = g;
      const speedFocused = activeKey === "speed";
      const dvFocused = activeKey === "dv";
      const accelFocused = activeKey === "accel";
      const angleFocused = activeKey === "angle" || dvFocused;

      // Circle (path)
      ctx.strokeStyle = tokens.textFaint;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Centre dot
      ctx.fillStyle = tokens.textMute;
      ctx.beginPath();
      ctx.arc(cx, cy, o(2), 0, Math.PI * 2);
      ctx.fill();

      // Radius from the centre to the particle
      ctx.strokeStyle = accelFocused ? tokens.magenta : tokens.textFaint;
      ctx.lineWidth = accelFocused ? u(1.5) : 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineWidth = 1;

      // The inward acceleration, shown while it is pointed at: along the
      // radius, toward the centre, the direction Δv tends to as Δθ → 0.
      if (accelFocused) {
        const ax = px + (cx - px) * 0.55;
        const ay = py + (cy - py) * 0.55;
        drawArrow(ctx, px, py, ax, ay, tokens.magenta, u(2), o(8));
        drawLabel(ctx, "a = v²/r", cx, cy + u(16), {
          bounds,
          color: tokens.magenta,
          align: "center",
          font: tokens.fontLabel,
          plate: tokens.bg1,
          scale,
        });
      }

      // The particle a moment later, with the velocity it has there
      ctx.strokeStyle = hexToRgba(tokens.cyan, angleFocused ? 0.9 : 0.5);
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(qx, qy, particleR * 0.75, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1;
      drawArrow(
        ctx,
        qx + particleR * 0.75 * later.way.x,
        qy + particleR * 0.75 * later.way.y,
        qx + vLen * later.way.x,
        qy + vLen * later.way.y,
        hexToRgba(tokens.cyan, angleFocused ? 0.8 : 0.35),
        u(1),
        o(6),
      );

      // v (tangent at the particle)
      drawArrow(ctx, px, py, tipVx, tipVy, tokens.cyan, speedFocused ? u(3) : u(2), o(8));

      // The later velocity again, dashed, carried back to the same tail
      ctx.save();
      ctx.setLineDash([u(4), u(3)]);
      drawArrow(ctx, px, py, tipV2x, tipV2y, tokens.cyan, speedFocused ? u(2.5) : u(1.5), o(8));
      ctx.restore();

      // The angle Δθ between them: the angle the particle goes round.
      if (angleFocused) {
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        const a0 = Math.atan2(now.way.y, now.way.x);
        ctx.arc(px, py, vLen * 0.45, a0, a0 - turn, true);
        ctx.stroke();
        ctx.beginPath();
        const c0 = Math.atan2(now.out.y, now.out.x);
        ctx.arc(cx, cy, radius * 0.3, c0, c0 - turn, true);
        ctx.stroke();
        ctx.setLineDash([u(3), u(3)]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(qx, qy);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineWidth = 1;
        // Named on the far side of the centre, where nothing else is drawn
        drawLabel(ctx, `Δθ = ${degrees}°`, cx - now.out.x * radius * 0.4, cy - now.out.y * radius * 0.4, {
          bounds,
          color: tokens.magenta,
          align: "center",
          font: tokens.fontLabel,
          plate: tokens.bg1,
          scale,
        });
      }

      // Δv closes the triangle, from the tip of v to the tip of v + Δv
      drawArrow(ctx, tipVx, tipVy, tipV2x, tipV2y, tokens.magenta, dvFocused ? u(3) : u(2), o(7));

      // Particle dot, on top of the arrow tails
      ctx.shadowColor = hexToRgba(tokens.cyan, 0.55);
      ctx.shadowBlur = u(10);
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(px, py, particleR, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      if (speedFocused) drawFocusRing(ctx, px, py, particleR + u(6), tokens.cyan, scale);

      // Labels last, each on its own side of the triangle so that they stay
      // apart at every angle: v outside, v + Δv inside, Δv beyond the tips.
      const symbol = { bounds, align: "center" } as const;
      drawLabel(ctx, "v", tipVx + now.out.x * u(13), tipVy + now.out.y * u(13), {
        ...symbol,
        color: tokens.cyan,
        font: tokens.fontHud,
      });
      const back = u(6);
      drawLabel(
        ctx,
        "v+Δv",
        tipV2x - later.out.x * u(20) - later.way.x * back,
        tipV2y - later.out.y * u(20) - later.way.y * back,
        { ...symbol, color: tokens.cyan, font: tokens.fontHud },
      );
      const mid = { x: (tipVx + tipV2x) / 2, y: (tipVy + tipV2y) / 2 };
      const ahead = Math.hypot(mid.x - px, mid.y - py) || 1;
      drawLabel(
        ctx,
        "Δv",
        mid.x + ((mid.x - px) / ahead) * u(16),
        mid.y + ((mid.y - py) / ahead) * u(16),
        { ...symbol, color: tokens.magenta, font: dvFocused ? tokens.fontHudLarge : tokens.fontHud },
      );
    },
  });
  // The hit test runs between renders and needs the live clock.
  playbackRef.current = playback;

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
              {
                label: "|v|",
                value: `${V_PHYS.toFixed(2)} m/s`,
                color: "var(--color-cyan)",
                guideKey: "speed",
              },
              {
                label: "|Δv|",
                value: `${change.change.toFixed(3)} m/s`,
                color: "var(--color-magenta)",
                guideKey: "dv",
              },
              { label: "Δt", value: `${change.time.toFixed(3)} s`, guideKey: "time" },
              {
                label: "|Δv|/Δt",
                value: `${change.meanAccel.toFixed(3)} m/s²`,
                color: "var(--color-magenta)",
                guideKey: "mean",
              },
              {
                label: "v²/r",
                value: `${centripetalAccel(V_PHYS, R_PHYS).toFixed(3)} m/s²`,
                guideKey: "accel",
              },
            ]}
          />
          <p className="mt-1 px-2 text-xs text-[var(--color-fg-2)]">{t("constantSpeed")}</p>
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="Δθ"
            ariaLabel={t("angle")}
            guideKey="angle"
            value={degrees}
            min={ANGLE_MIN}
            max={ANGLE_MAX}
            step={1}
            onChange={setDegrees}
            display={`${degrees}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
