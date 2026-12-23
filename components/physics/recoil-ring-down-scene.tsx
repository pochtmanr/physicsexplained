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
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { chargeRingDown, radiativeLifetime } from "@/lib/physics/electromagnetism/radiation-recoil";

/** One swing takes one second of the film. */
const OMEGA = 2 * Math.PI;
const DURATION = 10;
const STRENGTH_MAX = 0.05;
const T_TICKS = [0, 2, 4, 6, 8, 10];

/**
 * A charge on a spring sends out light, and the recoil of that light brings
 * it to rest. Below: the swing inside its envelope, and the energy left.
 */
export function RecoilRingDownScene() {
  const t = useTranslations("scenes.recoilRingDown");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.2,
    maxHeight: 460,
    minHeight: 460,
    initialWidth: 640,
    fullView: "fill",
  });
  /** ω₀τ₀, the recoil as a share of the spring's pull. */
  const [strength, setStrength] = useState(0.02);
  const tau = strength / OMEGA;
  const stateAt = (time: number) => chargeRingDown(time, OMEGA, tau);

  // ---- Layout: the charge above, two graphs with one time axis below ----
  const u = (n: number) => n * tokens.scale;
  const stripH = height * 0.33;
  const cy = stripH / 2;
  const cx = width / 2;
  const swing = Math.min(width * 0.14, stripH * 0.6);
  const arrowMax = Math.min(width * 0.18, stripH * 0.6);
  const left = u(36);
  const right = width - u(14);
  const graphs = height - stripH - u(22 + 26 + 38);
  const xPlot = makePlot(
    { left, right, top: stripH + u(22), bottom: stripH + u(22) + graphs / 2 },
    [0, DURATION],
    [-1.1, 1.1],
  );
  const ePlot = makePlot(
    { left, right, top: xPlot.bottom + u(26), bottom: xPlot.bottom + u(26) + graphs / 2 },
    [0, DURATION],
    [0, 1.05],
  );

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (xPlot.inside(x, y)) return "x";
    if (ePlot.inside(x, y)) return "energy";
    if (y > stripH) return null;
    const px = cx + swing * stateAt(playback.getTime()).x;
    if (Math.hypot(x - px, y - cy) < u(14)) return "x";
    if (Math.abs(y - cy - u(26)) < u(12) && Math.abs(x - px) < arrowMax) return "recoil";
    return Math.abs(y - cy) > u(38) ? "energy" : null;
  });
  const { activeKey, pointer } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      const on = (key: string) => activeKey === key;
      const now = stateAt(time);
      const px = cx + swing * now.x;

      // ---- Light: a crest leaves at each end of the swing, none along the line of motion ----
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, stripH);
      ctx.clip();
      ctx.lineWidth = u(on("energy") ? 2.5 : 1.5);
      const reach = Math.hypot(cx, cy);
      const wave = u(70);
      const SEGMENTS = 16;
      for (let k = 0; k * 0.5 <= time; k++) {
        const radius = wave * (time - k * 0.5);
        if (radius > reach || radius < u(4)) continue;
        const bright = 0.8 * stateAt(k * 0.5).envelope * Math.sqrt(strength / STRENGTH_MAX);
        for (let i = 0; i < 2 * SEGMENTS; i++) {
          const from = (i / SEGMENTS) * Math.PI;
          const mid = from + Math.PI / (2 * SEGMENTS);
          ctx.strokeStyle = hexToRgba(tokens.amber, bright * Math.sin(mid) ** 2);
          ctx.beginPath();
          ctx.arc(cx, cy, radius, from, from + Math.PI / SEGMENTS);
          ctx.stroke();
        }
      }
      ctx.restore();

      // ---- Wall, spring, charge ----
      const wall = Math.max(u(10), cx - swing - u(90));
      ctx.strokeStyle = tokens.textMute;
      ctx.lineWidth = u(3);
      line(ctx, wall, cy - u(16), wall, cy + u(16));
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(wall, cy);
      const coils = 9;
      const end = px - u(10);
      for (let i = 1; i < 2 * coils; i++) {
        ctx.lineTo(wall + ((end - wall) * i) / (2 * coils), cy + (i % 2 ? -1 : 1) * u(6));
      }
      ctx.lineTo(end, cy);
      ctx.stroke();
      dot(ctx, px, cy, u(10), tokens.cyan);
      ctx.strokeStyle = tokens.bg;
      ctx.lineWidth = u(2);
      line(ctx, px - u(4.5), cy, px + u(4.5), cy);
      if (on("x")) drawFocusRing(ctx, px, cy, u(15), tokens.cyan, tokens.scale);

      // Velocity above, recoil below; the recoil is drawn enlarged.
      const arrow = (dx: number, y: number, color: string, w: number) => {
        if (Math.abs(dx) < 1) return;
        drawArrow(ctx, px, y, px + dx, y, color, w, Math.min(u(8), Math.abs(dx) * 0.6));
      };
      const name = { bounds, font: tokens.fontLabel, align: "center", plate: tokens.bg, scale: tokens.scale } as const;
      arrow((now.v / OMEGA) * arrowMax, cy - u(22), tokens.textDim, u(2));
      drawLabel(ctx, t("velocity"), px, cy - u(38), { ...name, color: tokens.textDim, direction: "inherit" });
      if (strength > 0) {
        arrow(
          (now.recoil / (OMEGA * OMEGA * STRENGTH_MAX)) * arrowMax,
          cy + u(22),
          tokens.magenta,
          u(on("recoil") ? 4 : 2.5),
        );
        drawLabel(ctx, t("recoil"), px, cy + u(38), { ...name, color: tokens.magenta, direction: "inherit" });
      }

      // ---- Graphs ----
      drawFrame(pen, xPlot, {
        xTicks: T_TICKS,
        yTicks: [-1, 0, 1],
        yTitle: "x / x₀",
        yColor: tokens.cyan,
        xNumbers: false,
      });
      const envelope = { color: hexToRgba(tokens.textMute, 0.9), width: u(1), dash: [u(4), u(3)] };
      drawCurve(pen, xPlot, (at) => stateAt(at).envelope, envelope);
      drawCurve(pen, xPlot, (at) => -stateAt(at).envelope, envelope);
      drawCurve(pen, xPlot, (at) => stateAt(at).x, {
        color: on("energy") ? hexToRgba(tokens.cyan, 0.35) : tokens.cyan,
        width: u(on("x") ? 3 : 2),
        samples: 600,
      });

      drawFrame(pen, ePlot, {
        xTicks: T_TICKS,
        yTicks: [0, 0.5, 1],
        yTitle: "E / E₀",
        yColor: tokens.amber,
        xTitle: t("time"),
        direction: "inherit",
      });
      drawCurve(pen, ePlot, (at) => stateAt(at).energy, {
        color: on("x") ? hexToRgba(tokens.amber, 0.35) : tokens.amber,
        width: u(on("energy") ? 3 : 2),
        samples: 600,
      });
      const life = strength > 0 ? radiativeLifetime(OMEGA, tau) : Infinity;
      if (life <= DURATION) {
        ctx.strokeStyle = on("lifetime") ? tokens.textBright : tokens.textMute;
        ctx.lineWidth = u(on("lifetime") ? 2 : 1);
        ctx.setLineDash([u(2), u(3)]);
        line(ctx, ePlot.x(life), ePlot.y(Math.exp(-1)), ePlot.x(life), ePlot.bottom);
        line(ctx, ePlot.left, ePlot.y(Math.exp(-1)), ePlot.x(life), ePlot.y(Math.exp(-1)));
        ctx.setLineDash([]);
      }

      ctx.strokeStyle = on("scrub") ? tokens.cyan : tokens.axes;
      ctx.lineWidth = u(on("scrub") ? 1.75 : 1);
      ctx.setLineDash([u(3), u(3)]);
      line(ctx, xPlot.x(time), xPlot.top, xPlot.x(time), xPlot.bottom);
      line(ctx, ePlot.x(time), ePlot.top, ePlot.x(time), ePlot.bottom);
      ctx.setLineDash([]);
      dot(ctx, xPlot.x(time), xPlot.y(now.x), u(4), tokens.cyan);
      dot(ctx, ePlot.x(time), ePlot.y(now.energy), u(4), tokens.amber);

      if (pointer) {
        const at = xPlot.xAt(pointer.x);
        const there = stateAt(at);
        if (xPlot.inside(pointer.x, pointer.y)) {
          drawProbe(pen, xPlot, at, there.x, tokens.cyan, at.toFixed(1), fixed(there.x, 2));
        } else if (ePlot.inside(pointer.x, pointer.y)) {
          drawProbe(pen, ePlot, at, there.energy, tokens.amber, at.toFixed(1), there.energy.toFixed(2));
        }
      }
    },
  });

  const now = stateAt(playback.time);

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
              { label: "x / x₀", value: fixed(now.x, 2), color: "var(--color-cyan)", guideKey: "x" },
              {
                label: t("recoil"),
                // As a share of the spring's greatest pull, mω₀²x₀.
                value: `${fixed((100 * now.recoil) / (OMEGA * OMEGA), 1)}%`,
                color: "var(--color-magenta)",
                guideKey: "recoil",
              },
              {
                label: t("energy"),
                value: `${(100 * now.energy).toFixed(0)}%`,
                color: "var(--color-amber)",
                guideKey: "energy",
              },
              {
                label: t("lifetime"),
                value: strength > 0 ? radiativeLifetime(OMEGA, tau).toFixed(1) : "∞",
                guideKey: "lifetime",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("strength")}
            guideKey="strength"
            value={strength}
            min={0}
            max={STRENGTH_MAX}
            step={0.005}
            onChange={setStrength}
            display={strength.toFixed(3)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
