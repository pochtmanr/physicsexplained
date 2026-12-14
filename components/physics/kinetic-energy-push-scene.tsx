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
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  drawCurve,
  drawDot,
  drawMeasurement,
  drawPlotFrame,
  type PlotRect,
  type PlotView,
} from "@/components/physics/kinetic-energy-plot";
import { pushState } from "@/lib/physics/kinetic-energy";

/** Length of the run, s. The figure compares its seconds one by one. */
const T_MAX = 4;
const SECONDS = [1, 2, 3, 4] as const;
/** Top of the speed axis, m/s: above 3 N on 1 kg for 4 s. */
const SPEED_AXIS = 13;
/** Below this width the two graphs are stacked instead of side by side. */
const STACK_BELOW = 520;

/** Three significant figures or so, without needless digits. */
const short = (n: number) => n.toFixed(n < 9.995 ? 2 : 1);

/**
 * A cart pulled from rest by a steady force. The speed grows by the same
 * amount every second, but each second covers more ground than the one
 * before, so the force does more work: 1, 3, 5, 7 parts.
 */
export function KineticEnergyPushScene() {
  const t = useTranslations("scenes.kineticEnergyPush");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 430,
    // Room for both graphs when they are stacked on a phone.
    minHeight: 430,
    initialWidth: 640,
    fullView: "fill",
  });
  const [force, setForce] = useState(2);
  const [mass, setMass] = useState(1);
  const at = (time: number) => pushState(time, force, mass);
  const end = at(T_MAX);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ---- the track on top, then the two graphs.
  const stacked = width < STACK_BELOW * scale;
  const track = { left: u(26), right: width - u(68), y: u(46), bottom: u(92) };
  const trackX = (d: number) => track.left + (d / end.distance) * (track.right - track.left);
  const titleRow = u(26);
  const tickRow = u(24);
  const bandH = (height - track.bottom) / (stacked ? 2 : 1);
  const gap = u(60);
  const colW = stacked ? width - u(64) : (width - u(64) - gap) / 2;
  const view = (index: 0 | 1, max: number): PlotView => {
    const left = u(44) + (stacked ? 0 : index * (colW + gap));
    const top = track.bottom + (stacked ? index * bandH : 0);
    const r: PlotRect = { left, right: left + colW, top: top + titleRow, bottom: top + bandH - tickRow };
    return {
      rect: r,
      bounds: { width, height },
      toX: (time) => r.left + (time / T_MAX) * (r.right - r.left),
      toY: (y) => r.bottom - (y / max) * (r.bottom - r.top),
    };
  };
  const energyAxis = end.energy * 1.18;
  const speedView = view(0, SPEED_AXIS);
  const energyView = view(1, energyAxis);
  const inside = ({ rect: r }: PlotView, x: number, y: number) =>
    x >= r.left && x <= r.right && y >= r.top - u(9) && y <= r.bottom;
  const timeAt = ({ rect: r }: PlotView, x: number) => ((x - r.left) / (r.right - r.left)) * T_MAX;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(speedView, x, y)) return "speed";
    if (inside(energyView, x, y)) return "energy";
    return y <= track.bottom && x >= track.left - u(16) && x <= track.right + u(8) ? "distance" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const state = at(now);
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

      // ---- The track, one segment for every second ----
      for (const n of SECONDS) {
        const x0 = trackX(at(n - 1).distance);
        const x1 = trackX(at(n).distance);
        const done = trackX(state.distance);
        const bar = (from: number, to: number, alpha: number) => {
          if (to <= from) return;
          ctx.fillStyle = hexToRgba(tokens.cyan, alpha * (n % 2 ? 1 : 0.6));
          ctx.fillRect(from, track.y, to - from, u(6));
        };
        bar(x0, Math.min(x1, done), 0.95);
        bar(Math.max(x0, done), x1, 0.3);
        ctx.fillStyle = tokens.textBright;
        ctx.fillRect(x1 - u(0.5), track.y - u(3), u(1.5), u(14));
        drawLabel(ctx, `${n} s`, x1, track.y + u(36), { ...small, align: "center" });
        const text = `${short(at(n).distance - at(n - 1).distance)} m`;
        ctx.font = tokens.fontHudSmall;
        if (ctx.measureText(text).width + u(8) <= x1 - x0) {
          drawLabel(ctx, text, (x0 + x1) / 2, track.y + u(20), {
            ...small,
            color: activeKey === "distance" ? tokens.cyan : tokens.textBright,
            align: "center",
          });
        }
      }
      const cartX = trackX(state.distance);
      const cartY = track.y - u(13);
      ctx.fillStyle = tokens.textDim;
      ctx.fillRect(cartX - u(13), cartY - u(7), u(26), u(13));
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(cartX + side * u(7), track.y - u(4), u(4), 0, Math.PI * 2);
        ctx.fill();
      }
      const pull = activeKey === "force";
      drawArrow(
        ctx,
        cartX + u(13),
        cartY,
        cartX + u(21 + 9 * force),
        cartY,
        tokens.magenta,
        u(pull ? 3 : 2),
        u(8),
      );
      if (activeKey === "mass") drawFocusRing(ctx, cartX, cartY, u(19), tokens.cyan, scale);

      // ---- Speed and energy against time ----
      const xTicks = [0, 1, 2, 3, 4];
      const energyTicks = niceTicks(0, energyAxis, 4);
      drawPlotFrame(ctx, tokens, speedView, {
        title: t("speedAxis"),
        titleY: speedView.rect.top - titleRow / 2 - u(1),
        xTicks,
        xUnit: "s",
        yTicks: [0, 4, 8, 12],
        yFormat: String,
      });
      drawPlotFrame(ctx, tokens, energyView, {
        title: t("energyAxis"),
        titleY: energyView.rect.top - titleRow / 2 - u(1),
        xTicks,
        xUnit: "s",
        yTicks: energyTicks.ticks,
        yFormat: (y) => formatTick(y, energyTicks.step),
      });

      for (const [v, key, color] of [
        [speedView, "speed", tokens.amber],
        [energyView, "energy", tokens.cyan],
      ] as const) {
        const f = (time: number) => at(time)[key];
        const on = activeKey === key;
        const faded = (activeKey === "speed" || activeKey === "energy") && !on ? 0.35 : 1;
        // One stair per second: how much was added in it.
        for (const n of SECONDS) {
          const passed = now >= n - 1e-6;
          const x0 = v.toX(n - 1);
          const x1 = v.toX(n);
          const y0 = v.toY(f(n - 1));
          const y1 = v.toY(f(n));
          ctx.strokeStyle = hexToRgba(tokens.textBright, (passed ? 0.9 : 0.3) * faded);
          ctx.lineWidth = 1;
          ctx.setLineDash([u(3), u(3)]);
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y0);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.lineWidth = u(1.5);
          ctx.beginPath();
          ctx.moveTo(x1, y0);
          ctx.lineTo(x1, y1);
          ctx.stroke();
          // Left of the stair and above the curve, where nothing else is drawn.
          drawLabel(ctx, `+${short(f(n) - f(n - 1))}`, x1 - u(5), y1 - u(3), {
            bounds,
            color: hexToRgba(tokens.textBright, (passed ? 1 : 0.45) * faded),
            font: tokens.fontHudSmall,
            align: "right",
            baseline: "bottom",
          });
        }
        drawCurve(ctx, v, f, 0, T_MAX, hexToRgba(color, 0.35 * faded), u(2));
        if (now > 0) drawCurve(ctx, v, f, 0, now, hexToRgba(color, faded), u(on ? 3 : 2));
        drawDot(ctx, v.toX(now), v.toY(f(now)), u(4), color);
        if (activeKey === "scrub") {
          drawFocusRing(ctx, v.toX(now), v.toY(f(now)), u(9), tokens.cyan, scale);
        }
        if (pointer && inside(v, pointer.x, pointer.y)) {
          const time = timeAt(v, pointer.x);
          drawMeasurement(ctx, tokens, v, {
            x: time,
            y: f(time),
            xText: `${time.toFixed(2)} s`,
            yText: short(f(time)),
            color,
          });
        }
      }
    },
  });

  const now = at(playback.getTime());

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
                label: t("speed"),
                value: `${now.speed.toFixed(2)} m/s`,
                color: "var(--color-amber)",
                guideKey: "speed",
              },
              { label: t("distance"), value: `${now.distance.toFixed(2)} m`, guideKey: "distance" },
              {
                label: t("energy"),
                value: `${now.energy.toFixed(2)} J`,
                color: "var(--color-cyan)",
                guideKey: "energy",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("force")}
            guideKey="force"
            value={force}
            min={1}
            max={3}
            step={0.5}
            onChange={setForce}
            display={`${force.toFixed(1)} N`}
          />
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={mass}
            min={1}
            max={3}
            step={0.5}
            onChange={setMass}
            display={`${mass.toFixed(1)} kg`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
