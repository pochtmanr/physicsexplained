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
import { rimAcceleration, timeToTurn } from "@/lib/physics/spin-up";

/** Radius of the wheel, metres. */
const RADIUS = 0.5;
/** The run ends after this turn, rad; the inward part is then 3 times the other. */
const THETA_MAX = 1.5;
const ALPHA_MAX = 3;
/** Largest inward acceleration the sliders allow, m/s²; it is drawn 0.95 R long. */
const INWARD_MAX = 2 * ALPHA_MAX * THETA_MAX * RADIUS;
/** Canvas angle (y down) at which the marked point starts; it moves anticlockwise. */
const START_ANGLE = 0.5;
/** Half speed: the whole run takes about a second. */
const RATE = 0.5;
const A_MAX = 5;
const A_TICKS = [0, 1, 2, 3, 4, 5];
const THETA_TICKS = [0, 0.5, 1, 1.5];

const CURVES = ["tangential", "centripetal", "total"] as const;
type Curve = (typeof CURVES)[number];
const LABELS: Record<Curve, string> = { tangential: "αr", centripetal: "ω²r", total: "a" };

/** Distance from (px, py) to the segment (x0, y0)–(x1, y1). */
function segmentDistance(px: number, py: number, x0: number, y0: number, x1: number, y1: number) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len2 = dx * dx + dy * dy;
  const s = len2 > 0 ? Math.min(1, Math.max(0, ((px - x0) * dx + (py - y0) * dy) / len2)) : 0;
  return Math.hypot(px - (x0 + s * dx), py - (y0 + s * dy));
}

/**
 * The acceleration of one rim point of a wheel that spins up from rest: αr
 * along the path, ω²r toward the axis, and their sum. Against the angle
 * turned, the first is flat and the second a straight line that crosses it at
 * half a radian, whatever α is.
 */
export function RimAccelerationScene() {
  const t = useTranslations("scenes.rimAcceleration");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.3,
    maxHeight: 400,
    minHeight: 400,
    initialWidth: 640,
    fullView: "fill",
  });
  const [alpha, setAlpha] = useState(2);
  const duration = timeToTurn(THETA_MAX, alpha);
  const thetaAt = (time: number) => Math.min(THETA_MAX, 0.5 * alpha * time * time);

  // ---- Layout: wheel beside the graph, or above it when narrow ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(500);
  const wheelW = wide ? width * 0.45 : width;
  const wheelH = wide ? height : height * 0.48;
  const cx = wheelW / 2;
  const cy = wheelH / 2;
  const wheelR = Math.max(u(40), Math.min(wheelW / 2 - u(18), wheelH / 2 - u(26)));
  const pxPerAccel = (0.95 * wheelR) / INWARD_MAX;

  const plot = {
    left: (wide ? wheelW : 0) + u(34),
    right: width - u(18),
    top: (wide ? 0 : wheelH) + u(26),
    bottom: height - u(38),
  };
  const toX = (theta: number) => plot.left + (theta / THETA_MAX) * (plot.right - plot.left);
  const toTheta = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * THETA_MAX;
  const toY = (a: number) => plot.bottom - (a / A_MAX) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const nearest = (x: number, y: number): Curve => {
    const at = rimAcceleration(toTheta(x), alpha, RADIUS);
    return CURVES.reduce((best, c) => (Math.abs(y - toY(at[c])) < Math.abs(y - toY(at[best])) ? c : best));
  };

  /** The marked point and the tips of its three arrows. */
  const pointAt = (theta: number) => {
    const angle = START_ANGLE - theta;
    const outX = Math.cos(angle);
    const outY = Math.sin(angle);
    const x = cx + wheelR * outX;
    const y = cy + wheelR * outY;
    const a = rimAcceleration(theta, alpha, RADIUS);
    const along = a.tangential * pxPerAccel;
    const inward = a.centripetal * pxPerAccel;
    // Anticlockwise on screen: the tangent is (sin, −cos) of the canvas angle.
    const tips = {
      tangential: { x: x + outY * along, y: y - outX * along },
      centripetal: { x: x - outX * inward, y: y - outY * inward },
      total: { x: x + outY * along - outX * inward, y: y - outX * along - outY * inward },
    };
    return { x, y, outX, outY, angle, a, tips };
  };

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) return nearest(x, y);
    const p = pointAt(thetaAt(playback.getTime()));
    for (const c of ["total", "tangential", "centripetal"] as const) {
      if (Math.hypot(x - p.tips[c].x, y - p.tips[c].y) <= u(9)) return c;
    }
    for (const c of ["total", "tangential", "centripetal"] as const) {
      if (segmentDistance(x, y, p.x, p.y, p.tips[c].x, p.tips[c].y) <= u(6)) return c;
    }
    const dist = Math.hypot(x - cx, y - cy);
    if (dist <= wheelR * 0.4) return "angle";
    return dist <= wheelR + u(6) ? "omega" : null;
  });
  const { activeKey, pointer } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration,
    rate: RATE,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (key: string) => activeKey === key;
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const colors: Record<Curve, string> = {
        tangential: tokens.purple,
        centripetal: tokens.magenta,
        total: tokens.cyan,
      };
      const focus = CURVES.some((c) => c === activeKey);
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };
      const theta = thetaAt(time);
      const p = pointAt(theta);

      // ---- Wheel ----
      ctx.strokeStyle = on("omega") ? tokens.amber : tokens.textMute;
      ctx.lineWidth = u(on("omega") ? 3 : 2);
      ctx.beginPath();
      ctx.arc(cx, cy, wheelR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = tokens.textFaint;
      ctx.lineWidth = u(1.5);
      for (let k = 1; k < 4; k++) {
        const angle = p.angle + (k * Math.PI) / 2;
        line(cx, cy, cx + wheelR * Math.cos(angle), cy + wheelR * Math.sin(angle));
      }
      // Where the point started, and the angle turned since.
      ctx.strokeStyle = tokens.textMute;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(3), u(3)]);
      line(cx, cy, cx + wheelR * Math.cos(START_ANGLE), cy + wheelR * Math.sin(START_ANGLE));
      ctx.setLineDash([]);
      ctx.fillStyle = hexToRgba(tokens.amber, on("angle") ? 0.45 : 0.22);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, wheelR * 0.3, START_ANGLE, p.angle, true);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      line(cx, cy, p.x, p.y);
      ctx.fillStyle = tokens.textDim;
      ctx.beginPath();
      ctx.arc(cx, cy, u(4), 0, Math.PI * 2);
      ctx.fill();

      // ---- The parts, the rectangle they make, and the sum ----
      ctx.strokeStyle = tokens.textMute;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(2), u(3)]);
      line(p.tips.tangential.x, p.tips.tangential.y, p.tips.total.x, p.tips.total.y);
      line(p.tips.centripetal.x, p.tips.centripetal.y, p.tips.total.x, p.tips.total.y);
      ctx.setLineDash([]);
      for (const c of CURVES) {
        const tip = p.tips[c];
        const length = Math.hypot(tip.x - p.x, tip.y - p.y);
        if (length < 1) continue;
        const color = focus && !on(c) ? hexToRgba(colors[c], 0.35) : colors[c];
        drawArrow(ctx, p.x, p.y, tip.x, tip.y, color, u(on(c) ? 3.5 : 2.5), Math.min(u(9), length * 0.6));
      }
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(p.x, p.y, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (focus) drawFocusRing(ctx, p.x, p.y, u(10), colors[activeKey as Curve], tokens.scale);

      // Names, each on the side of its arrow away from the other two.
      const name = (c: Curve, x: number, y: number) =>
        drawLabel(ctx, LABELS[c], x, y, {
          bounds,
          color: colors[c],
          font: tokens.fontLabel,
          align: "center",
          plate: tokens.bg,
          scale: tokens.scale,
        });
      const beyond = u(12);
      name(
        "tangential",
        p.tips.tangential.x + p.outY * beyond + p.outX * u(6),
        p.tips.tangential.y - p.outX * beyond + p.outY * u(6),
      );
      if (theta > 0.35) {
        // Behind the inward arrow, on the side the point came from.
        name(
          "centripetal",
          (p.x + p.tips.centripetal.x) / 2 - p.outY * u(17),
          (p.y + p.tips.centripetal.y) / 2 + p.outX * u(17),
        );
        // Until the inward arrow is this long, the tip of the sum is too close to αr.
        if (p.a.centripetal * pxPerAccel >= u(9)) {
          name("total", p.tips.total.x + p.outY * u(13), p.tips.total.y - p.outX * u(13));
        }
      }

      // ---- Graph ----
      ctx.lineWidth = 1;
      for (const value of A_TICKS) {
        ctx.strokeStyle = value === 0 ? tokens.axes : tokens.grid;
        line(plot.left, toY(value), plot.right, toY(value));
        drawLabel(ctx, String(value), plot.left - u(6), toY(value), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      line(plot.left, plot.top, plot.left, plot.bottom);
      for (const value of THETA_TICKS) {
        line(toX(value), plot.bottom, toX(value), plot.bottom + u(4));
        drawLabel(ctx, value.toFixed(1), toX(value), plot.bottom + u(13), { ...small, align: "center" });
      }
      drawLabel(ctx, "a (m/s²)", plot.left, plot.top - u(13), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
      });
      drawLabel(ctx, "θ (rad)", (plot.left + plot.right) / 2, plot.bottom + u(28), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        align: "center",
      });
      for (const c of CURVES) {
        ctx.strokeStyle = focus && !on(c) ? hexToRgba(colors[c], 0.35) : colors[c];
        ctx.lineWidth = u(on(c) ? 3 : 2);
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const at = (i / 60) * THETA_MAX;
          const y = toY(rimAcceleration(at, alpha, RADIUS)[c]);
          if (i === 0) ctx.moveTo(toX(at), y);
          else ctx.lineTo(toX(at), y);
        }
        ctx.stroke();
      }
      // The parts are equal at half a radian.
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(toX(0.5), toY(alpha * RADIUS), u(6), 0, Math.PI * 2);
      ctx.stroke();
      // Curve names, each where its curve is clear of the others.
      name("tangential", toX(0.15), toY(alpha * RADIUS) - u(14));
      name("centripetal", toX(1.36), toY(rimAcceleration(1.36, alpha, RADIUS).centripetal) + u(14));
      name("total", toX(1.12), toY(rimAcceleration(1.12, alpha, RADIUS).total) - u(14));

      ctx.strokeStyle = on("scrub") || on("angle") ? tokens.amber : tokens.axes;
      ctx.lineWidth = u(on("scrub") || on("angle") ? 1.75 : 1);
      ctx.setLineDash([u(3), u(3)]);
      line(toX(theta), plot.top, toX(theta), plot.bottom);
      ctx.setLineDash([]);
      for (const c of CURVES) {
        ctx.fillStyle = colors[c];
        ctx.beginPath();
        ctx.arc(toX(theta), toY(p.a[c]), u(4), 0, Math.PI * 2);
        ctx.fill();
      }

      // Measurement at the pointer.
      if (pointer && inPlot(pointer.x, pointer.y)) {
        const c = nearest(pointer.x, pointer.y);
        const at = toTheta(pointer.x);
        const value = rimAcceleration(at, alpha, RADIUS)[c];
        const y = toY(value);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(plot.left, y, pointer.x, y);
        line(pointer.x, y, pointer.x, plot.bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = colors[c];
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4.5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, value.toFixed(2), plot.left - u(2), y, { ...plate, color: colors[c], align: "right" });
        drawLabel(ctx, at.toFixed(2), pointer.x, plot.bottom + u(13), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    },
  });

  const theta = thetaAt(playback.time);
  const a = rimAcceleration(theta, alpha, RADIUS);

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("slow")} />
          <SceneReadout
            items={[
              { label: "θ", value: `${theta.toFixed(2)} rad`, guideKey: "angle" },
              { label: "ω", value: `${Math.sqrt(2 * alpha * theta).toFixed(2)} rad/s`, guideKey: "omega" },
              {
                label: "αr",
                value: `${a.tangential.toFixed(2)} m/s²`,
                color: "var(--color-purple)",
                guideKey: "tangential",
              },
              {
                label: "ω²r",
                value: `${a.centripetal.toFixed(2)} m/s²`,
                color: "var(--color-magenta)",
                guideKey: "centripetal",
              },
              { label: "a", value: `${a.total.toFixed(2)} m/s²`, color: "var(--color-cyan)", guideKey: "total" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("alpha")}
            guideKey="alpha"
            value={alpha}
            min={1}
            max={ALPHA_MAX}
            step={0.1}
            onChange={setAlpha}
            display={`${alpha.toFixed(1)} rad/s²`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
