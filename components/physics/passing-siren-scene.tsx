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
import {
  drawCurve,
  drawDot,
  drawMeasurement,
  drawPlotFrame,
  type PlotRect,
  type PlotView,
} from "@/components/physics/kinetic-energy-plot";
import { C_SOUND_SI } from "@/lib/physics/doppler";
import { heardSound, sourceMovesRatio } from "@/lib/physics/doppler-pass";

/** The siren's own pitch, Hz. */
const F0 = 700;
/** Length of the run, s. The car is beside the listener halfway through. */
const T_MAX = 6;
const T_PASS = T_MAX / 2;
const SPEED_MAX = 120; // km/h
const MISS_MAX = 40; // m
/** Half the length of road shown: where the fastest car starts, m. */
const ROAD_HALF = 100;
const F_LOW = 600;
const F_HIGH = 800;
/** Time between the wavefronts drawn, s. The real ones are far too dense. */
const FRONT_EVERY = 0.2;

/**
 * A car with a siren drives past a listener, seen from above, over the pitch
 * the listener hears against time. The sound's travel time is included: the
 * hollow car shows where the sound heard now was sent.
 */
export function PassingSirenScene() {
  const t = useTranslations("scenes.passingSiren");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64,
    maxHeight: 440,
    minHeight: 380,
    initialWidth: 640,
    fullView: "fill",
  });
  const [speed, setSpeed] = useState(100);
  const [miss, setMiss] = useState(10);

  const v = speed / 3.6;
  const heardAt = (time: number) => heardSound(time - T_PASS, v, miss);
  const pitchAt = (time: number) => F0 * heardAt(time).ratio;
  const high = F0 * sourceMovesRatio(v / C_SOUND_SI);
  const low = F0 * sourceMovesRatio(-v / C_SOUND_SI);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ---- the road from above, then the graph.
  const roadY = u(32);
  const px = Math.max(0.5, Math.min(width / (2 * ROAD_HALF), (height / 2 - u(60)) / MISS_MAX));
  const planH = roadY + MISS_MAX * px + u(28);
  const listener = { x: width / 2, y: roadY + miss * px };
  const carX = (time: number) => width / 2 + v * (time - T_PASS) * px;

  const rect: PlotRect = {
    left: u(44),
    right: width - u(20),
    top: planH + u(32),
    bottom: height - u(26),
  };
  const view: PlotView = {
    rect,
    bounds: { width, height },
    toX: (time) => rect.left + (time / T_MAX) * (rect.right - rect.left),
    toY: (f) => rect.bottom - ((f - F_LOW) / (F_HIGH - F_LOW)) * (rect.bottom - rect.top),
  };
  const timeAtX = (x: number) => ((x - rect.left) / (rect.right - rect.left)) * T_MAX;
  const inPlot = (x: number, y: number) =>
    x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;

  const getTimeRef = useRef<() => number>(() => 0);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const near = (f: number) => Math.abs(y - view.toY(f)) <= u(6);
    if (inPlot(x, y)) {
      if (near(pitchAt(timeAtX(x)))) return "heard";
      if (near(F0)) return "trueNote";
      return near(high) || near(low) ? "limits" : "heard";
    }
    if (y > planH) return null;
    const now = getTimeRef.current();
    if (Math.hypot(x - carX(now), y - roadY) <= u(13)) return "speed";
    const ghost = width / 2 + heardAt(now).sentFrom * px;
    if (Math.hypot(x - ghost, y - roadY) <= u(13)) return "delay";
    if (Math.abs(x - listener.x) <= u(9) && y > roadY && y < listener.y + u(9)) return "miss";
    return "fronts";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    rate: 0.5,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      const heard = heardAt(now);

      // ---- The road from above ----
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, planH);
      ctx.clip();

      // Wavefronts, each centred where the car was when it sent them.
      ctx.strokeStyle = hexToRgba(tokens.cyan, activeKey === "fronts" ? 0.75 : 0.3);
      ctx.lineWidth = u(1);
      const reach = Math.hypot(width, planH) / px;
      const oldest = now - (reach + v * T_MAX) / C_SOUND_SI;
      for (let k = Math.floor(now / FRONT_EVERY); k * FRONT_EVERY > oldest; k--) {
        const sent = k * FRONT_EVERY;
        ctx.beginPath();
        ctx.arc(carX(sent), roadY, C_SOUND_SI * (now - sent) * px, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.strokeStyle = hexToRgba(tokens.axes, 0.28);
      ctx.lineWidth = u(13);
      line(0, roadY, width, roadY);

      const missOn = activeKey === "miss";
      ctx.strokeStyle = missOn ? tokens.textBright : hexToRgba(tokens.textDim, 0.6);
      ctx.lineWidth = u(missOn ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      line(listener.x, roadY, listener.x, listener.y);
      ctx.setLineDash([]);

      // The sound that arrives now, from the place it was sent
      const delayOn = activeKey === "delay";
      const ghostX = width / 2 + heard.sentFrom * px;
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(delayOn ? 2.5 : 1.5);
      line(ghostX, roadY, listener.x, listener.y);
      ctx.strokeRect(ghostX - u(9), roadY - u(3.5), u(18), u(7));
      if (delayOn) drawFocusRing(ctx, ghostX, roadY, u(14), tokens.amber, scale);

      ctx.fillStyle = tokens.magenta;
      ctx.fillRect(carX(now) - u(9), roadY - u(3.5), u(18), u(7));
      if (activeKey === "speed") drawFocusRing(ctx, carX(now), roadY, u(14), tokens.magenta, scale);
      drawDot(ctx, listener.x, listener.y, u(3.5), tokens.textBright);

      // Scale bar
      const barY = planH - u(10);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      line(u(10), barY, u(10) + 20 * px, barY);
      ctx.restore();
      drawLabel(ctx, "20 m", u(16) + 20 * px, barY, small);
      drawLabel(ctx, t("plan"), u(10), u(12), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });
      drawLabel(ctx, t("listener"), listener.x, listener.y + u(14), {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHudSmall,
        align: "center",
        direction: "inherit",
        plate: hexToRgba(tokens.bg1, 0.8),
        scale,
      });

      // ---- Pitch against time ----
      drawPlotFrame(ctx, tokens, view, {
        title: t("pitchAxis"),
        titleY: rect.top - u(17),
        xTicks: [0, 1, 2, 3, 4, 5, 6],
        xUnit: "s",
        yTicks: [600, 650, 700, 750, 800],
        yFormat: String,
      });

      // The car is beside the listener
      ctx.strokeStyle = hexToRgba(tokens.textDim, 0.6);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      line(view.toX(T_PASS), rect.top, view.toX(T_PASS), rect.bottom);
      const limitsOn = activeKey === "limits";
      ctx.strokeStyle = hexToRgba(tokens.cyan, limitsOn ? 1 : 0.45);
      ctx.lineWidth = u(limitsOn ? 2 : 1);
      ctx.setLineDash([u(2), u(4)]);
      for (const f of [high, low]) line(rect.left, view.toY(f), rect.right, view.toY(f));
      const trueOn = activeKey === "trueNote";
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(trueOn ? 2.5 : 1.5);
      ctx.setLineDash([u(7), u(4)]);
      line(rect.left, view.toY(F0), rect.right, view.toY(F0));
      ctx.setLineDash([]);

      const wide = u(activeKey === "heard" ? 3.5 : 2.5);
      drawCurve(ctx, view, pitchAt, 0, T_PASS, hexToRgba(tokens.amber, 0.35), wide);
      drawCurve(ctx, view, pitchAt, T_PASS, T_MAX, hexToRgba(tokens.amber, 0.35), wide);
      // In two parts, so the steep slide gets enough points
      if (now > 0) drawCurve(ctx, view, pitchAt, 0, Math.min(now, T_PASS), tokens.amber, wide);
      if (now > T_PASS) drawCurve(ctx, view, pitchAt, T_PASS, now, tokens.amber, wide);
      const dot = { x: view.toX(now), y: view.toY(pitchAt(now)) };
      drawDot(ctx, dot.x, dot.y, u(4.5), tokens.amber);
      if (activeKey === "scrub") drawFocusRing(ctx, dot.x, dot.y, u(10), tokens.amber, scale);

      // Both names sit where the curve never goes: it is below the siren's
      // own pitch after the pass and well above the bottom before it.
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
      drawLabel(ctx, t("trueNote"), rect.right, view.toY(F0) - u(10), {
        ...plate,
        color: tokens.magenta,
        align: "right",
        direction: "inherit",
      });
      drawLabel(ctx, t("beside"), view.toX(T_PASS) - u(5), rect.bottom - u(11), {
        ...plate,
        color: tokens.textLabel,
        align: "right",
        direction: "inherit",
      });

      if (pointer && inPlot(pointer.x, pointer.y)) {
        const time = timeAtX(pointer.x);
        drawMeasurement(ctx, tokens, view, {
          x: time,
          y: pitchAt(time),
          xText: `${time.toFixed(1)} s`,
          yText: pitchAt(time).toFixed(0),
          color: tokens.amber,
        });
      }
    },
  });
  getTimeRef.current = playback.getTime;

  const heardNow = heardAt(playback.getTime());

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
              {
                label: t("heard"),
                value: `${(F0 * heardNow.ratio).toFixed(0)} Hz`,
                color: "var(--color-amber)",
                guideKey: "heard",
              },
              {
                label: t("limits"),
                value: `${high.toFixed(0)} → ${low.toFixed(0)} Hz`,
                color: "var(--color-cyan)",
                guideKey: "limits",
              },
              { label: t("delay"), value: `${heardNow.delay.toFixed(2)} s`, guideKey: "delay" },
            ]}
          />
          <p className="mt-1 px-2 text-xs text-[var(--color-fg-1)]">{t("legend")}</p>
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={30}
            max={SPEED_MAX}
            step={5}
            onChange={setSpeed}
            display={`${speed} km/h`}
          />
          <SceneSlider
            label={t("miss")}
            guideKey="miss"
            value={miss}
            min={5}
            max={MISS_MAX}
            step={1}
            onChange={setMiss}
            display={`${miss} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
