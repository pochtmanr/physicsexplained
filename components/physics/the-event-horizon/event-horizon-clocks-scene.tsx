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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { Button } from "@/components/ui/button";
import { redshiftFactor, staticTimeDilation } from "@/lib/physics/relativity/the-event-horizon";

const TAU = Math.PI * 2;
/** Inline height cap; objects grow past it in full view. */
const MAX_HEIGHT = 380;
/** Seconds for one turn of a second hand. */
const TURN = 4;
/** Radii on the slider, in r_s. */
const X_MIN = 1.001;
const X_MAX = 3;
/** The radial strip runs from the centre to this radius. */
const STRIP_MAX = 3;

function drawClock(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  R: number,
  angle: number,
  color: string,
  alpha: number,
  u: (n: number) => number,
  emphasis: boolean,
) {
  ctx.save();
  ctx.strokeStyle = hexToRgba(color, alpha);
  ctx.lineWidth = emphasis ? u(3) : u(1.5);
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, TAU);
  ctx.stroke();
  ctx.strokeStyle = hexToRgba(color, alpha * 0.5);
  ctx.lineWidth = 1;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * R * 0.86, cy + Math.sin(a) * R * 0.86);
    ctx.lineTo(cx + Math.cos(a) * R * 0.96, cy + Math.sin(a) * R * 0.96);
    ctx.stroke();
  }
  const ha = angle - Math.PI / 2;
  ctx.strokeStyle = hexToRgba(color, alpha);
  ctx.lineWidth = u(2.4);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(ha) * R * 0.72, cy + Math.sin(ha) * R * 0.72);
  ctx.stroke();
  ctx.fillStyle = hexToRgba(color, alpha);
  ctx.beginPath();
  ctx.arc(cx, cy, u(3), 0, TAU);
  ctx.fill();
  ctx.restore();
}

/**
 * FIG.44a — a clock lowered toward the horizon on a long rope.
 *
 * The clock hovers at x = r/r_s. One dial is the clock itself, as anyone
 * beside it would read it: one turn every four seconds at every radius. The
 * other is the same clock as a far-away observer reckons it, running at
 * dτ/dt = √(1 − 1/x) and dimmed by the redshift of its light, 1 + z = 1/√(1 − 1/x).
 * Hovering is used, not falling, because for a hovering clock these two
 * formulas are exact; a falling clock is slower still (the article says so).
 *
 * The hands accumulate their own angles (a simulation, not a function of
 * time), so moving the slider bends the distant dial's rate from where it is.
 */
export function EventHorizonClocksScene() {
  const t = useTranslations("scenes.eventHorizonClocks");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: MAX_HEIGHT,
    minHeight: 280,
    initialWidth: 640,
    fullView: "fill",
  });
  const [x, setX] = useState(2.5);
  const rate = staticTimeDilation(x);
  const z1 = redshiftFactor(x);

  // Elapsed seconds on each dial. The readout re-renders with the
  // playback clock (about ten times a second).
  const clocks = useRef({ own: 0, distant: 0 });
  const rateRef = useRef(rate);
  rateRef.current = rate;

  // ---- Layout (shared by the drawing and the hit test) ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;
  const padX = u(28);
  const stripY = u(46);
  const stripX0 = padX;
  const stripX1 = width - padX;
  const px = (rr: number) => stripX0 + (rr / STRIP_MAX) * (stripX1 - stripX0);
  const hx = px(1);
  const dotX = px(x);
  const titleGap = u(30);
  const clockTop = stripY + u(36) + titleGap;
  const R = Math.max(
    u(24),
    Math.min(o(70), (width - 4 * padX) / 5, (height - clockTop - u(16)) / 2),
  );
  const clockY = clockTop + R;
  const ownX = width * 0.28;
  const distantX = width * 0.72;

  const { activeKey } = useSceneHover(canvasRef, (pxl, pyl) => {
    const reach = u(9);
    if (Math.hypot(pxl - dotX, pyl - stripY) <= o(6) + reach) return "radius";
    if (Math.abs(pxl - hx) <= reach && Math.abs(pyl - stripY) <= u(18)) return "horizon";
    if (Math.hypot(pxl - ownX, pyl - clockY) <= R + reach) return "own";
    if (Math.hypot(pxl - distantX, pyl - clockY) <= R + reach) return "rate";
    return null;
  });

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // Radial strip: the hole from 0 to r_s, the horizon, the clock.
    ctx.fillStyle = hexToRgba(tokens.textBright, 0.07);
    ctx.fillRect(stripX0, stripY - u(8), hx - stripX0, u(16));
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(stripX0, stripY);
    ctx.lineTo(stripX1, stripY);
    ctx.stroke();
    for (let i = 0; i <= STRIP_MAX; i++) {
      const gx = px(i);
      ctx.beginPath();
      ctx.moveTo(gx, stripY + u(8));
      ctx.lineTo(gx, stripY + u(13));
      ctx.stroke();
      drawLabel(ctx, `${i}`, gx, stripY + u(14), {
        bounds,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
        align: "center",
        baseline: "top",
        scale,
      });
    }
    drawLabel(ctx, "r / r_s", stripX1, stripY + u(14), {
      bounds,
      color: tokens.textLabel,
      font: tokens.fontHudSmall,
      align: "right",
      baseline: "top",
      scale,
    });

    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = on("horizon") ? u(2.5) : u(1.4);
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    ctx.moveTo(hx, stripY - u(16));
    ctx.lineTo(hx, stripY + u(8));
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, t("horizon"), hx, stripY - u(18), {
      bounds,
      color: tokens.amber,
      font: tokens.fontHudSmall,
      align: "center",
      baseline: "bottom",
      plate: on("horizon") ? tokens.bg1 : undefined,
      scale,
    });

    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(dotX, stripY, o(5), 0, TAU);
    ctx.fill();
    if (on("radius")) drawFocusRing(ctx, dotX, stripY, o(5) + u(5), tokens.cyan, scale);

    // Two dials.
    const ownAngle = (clocks.current.own / TURN) * TAU;
    const distantAngle = (clocks.current.distant / TURN) * TAU;
    drawClock(ctx, ownX, clockY, R, ownAngle, tokens.cyan, 1, u, on("own"));
    const alpha = Math.max(0.18, rate);
    drawClock(ctx, distantX, clockY, R, distantAngle, tokens.magenta, alpha, u, on("rate") || on("redshift"));
    if (on("redshift")) drawFocusRing(ctx, distantX, clockY, R + u(6), tokens.magenta, scale);

    drawLabel(ctx, t("ownTitle"), ownX, clockY - R - u(10), {
      bounds,
      color: tokens.cyan,
      font: tokens.fontHudLarge,
      align: "center",
      baseline: "bottom",
      scale,
    });
    drawLabel(ctx, t("distantTitle"), distantX, clockY - R - u(10), {
      bounds,
      color: tokens.magenta,
      font: tokens.fontHudLarge,
      align: "center",
      baseline: "bottom",
      scale,
    });
  };

  const playback = useScenePlayback({
    elementRef: containerRef,
    draw,
    simulation: {
      step: (dt) => {
        clocks.current.own += dt;
        clocks.current.distant += dt * rateRef.current;
      },
      reset: () => {
        clocks.current = { own: 0, distant: 0 };
      },
      isDone: () => false,
    },
    loop: false,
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
              { label: "r / r_s", value: x.toFixed(3), color: "var(--color-cyan)", guideKey: "radius" },
              { label: "dτ/dt", value: rate.toFixed(3), color: "var(--color-magenta)", guideKey: "rate" },
              {
                label: "1 + z",
                value: Number.isFinite(z1) ? z1.toFixed(2) : "∞",
                guideKey: "redshift",
              },
              {
                label: t("elapsed"),
                value: `${clocks.current.own.toFixed(1)} s · ${clocks.current.distant.toFixed(1)} s`,
                guideKey: "own",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="r / r_s"
            ariaLabel={t("radius")}
            guideKey="radius"
            value={x}
            min={X_MIN}
            max={X_MAX}
            step={0.001}
            onChange={setX}
            display={x.toFixed(3)}
          />
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setX(2.5)}>
              {t("far")}
            </Button>
            <Button size="sm" onClick={() => setX(X_MIN)}>
              {t("atHorizon")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}

