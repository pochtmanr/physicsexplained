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
import { middleCrossings, shmPeriod, shmState, springOmega } from "@/lib/physics/shm-motion";

/** Length of the run and of the time axis, s. */
const T_MAX = 6;
/** Amplitude of the second mass, cm. */
const SMALL = 2;
/** Half the height of the position axis, cm. Leaves room above the widest swing. */
const X_RANGE = 9;
const X_TICKS = [-8, -4, 0, 4, 8];
const MAX_HEIGHT = 380;
const COILS = 9;

const signed = (v: number) => String(v).replace("-", "−");
const fixed = (v: number, digits: number) => {
  const text = Math.abs(v).toFixed(digits);
  return v < 0 && Number(text) !== 0 ? `−${text}` : text;
};

/**
 * Two equal masses on equal springs, let go from different heights, beside a
 * graph of both positions. The graph shares its vertical scale with the
 * masses. They cross the middle together at every setting.
 */
export function ShmOscillatorScene() {
  const t = useTranslations("scenes.shmOscillator");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: MAX_HEIGHT,
    minHeight: 340,
    initialWidth: 640,
    fullView: "fill",
  });
  const [amplitude, setAmplitude] = useState(6);
  const [mass, setMass] = useState(0.5);
  const [stiffness, setStiffness] = useState(10);
  const omega = springOmega(mass, stiffness);
  const period = shmPeriod(omega);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout ----
  const column = Math.max(o(96), width * 0.24);
  const ceiling = u(10);
  const plot = {
    left: column + u(40),
    right: width - u(18),
    top: u(22) + o(44),
    bottom: height - u(24),
  };
  const plotW = plot.right - plot.left;
  const restY = (plot.top + plot.bottom) / 2;
  const pxPerCm = (plot.bottom - plot.top) / (2 * X_RANGE);
  const toX = (time: number) => plot.left + (time / T_MAX) * plotW;
  const toY = (cm: number) => restY - cm * pxPerCm;
  const toTime = (px: number) => ((px - plot.left) / plotW) * T_MAX;
  const bobR = o(9) * Math.cbrt(mass / 0.5);
  const masses = [
    { key: "wide", amplitude, x: column * 0.28 },
    { key: "small", amplitude: SMALL, x: column * 0.74 },
  ] as const;
  const colors = { wide: tokens.cyan, small: tokens.amber };
  const inPlot = (p: { x: number; y: number }) =>
    p.x >= plot.left && p.x <= plot.right && p.y >= plot.top && p.y <= plot.bottom;

  const getTimeRef = useRef<() => number>(() => 0);

  const hover = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (inPlot({ x: px, y: py })) {
      const time = toTime(px);
      if (middleCrossings(period, T_MAX).some((c) => Math.hypot(px - toX(c), py - restY) <= u(7))) {
        return "period";
      }
      const near = masses
        .map((m) => ({
          key: m.key,
          gap: Math.abs(py - toY(shmState(time, m.amplitude, omega).x)),
        }))
        .sort((a, b) => a.gap - b.gap)[0]!;
      return near.gap <= reach ? near.key : null;
    }
    for (const m of masses) {
      const y = toY(shmState(getTimeRef.current(), m.amplitude, omega).x);
      if (Math.hypot(px - m.x, py - y) <= bobR + reach) return m.key;
      if (Math.abs(px - m.x) <= o(12) && py >= ceiling && py < y) return "stiffness";
    }
    return null;
  });
  const { activeKey, pointer } = hover;
  const focus =
    activeKey === "wide" || activeKey === "wideSpeed" || activeKey === "amplitude"
      ? "wide"
      : activeKey === "small" || activeKey === "smallSpeed"
        ? "small"
        : null;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const plated = {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale,
      } as const;

      // ---- Grid and axes ----
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const cm of X_TICKS) {
        if (cm === 0) continue;
        ctx.moveTo(plot.left, toY(cm));
        ctx.lineTo(plot.right, toY(cm));
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.moveTo(plot.left, plot.top);
      ctx.lineTo(plot.left, plot.bottom);
      ctx.moveTo(plot.left, restY);
      ctx.lineTo(plot.right, restY);
      ctx.stroke();
      for (const cm of X_TICKS) {
        drawLabel(ctx, signed(cm), plot.left - u(6), toY(cm), { ...small, align: "right" });
      }
      for (let s = 0; s <= T_MAX; s += plotW < u(220) ? 2 : 1) {
        drawLabel(ctx, s === T_MAX ? `${s} s` : String(s), toX(s), plot.bottom + u(13), {
          ...small,
          align: "center",
        });
      }
      drawLabel(ctx, t("positionAxis"), plot.left, plot.top - u(14), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });

      // ---- Curves: faint for the whole run, strong up to now ----
      const cursorX = toX(now);
      for (const m of masses) {
        const trace = (until: number) => {
          ctx.beginPath();
          const n = Math.max(2, Math.ceil(until - plot.left));
          for (let i = 0; i <= n; i++) {
            const px = plot.left + ((until - plot.left) * i) / n;
            const y = toY(shmState(toTime(px), m.amplitude, omega).x);
            if (i === 0) ctx.moveTo(px, y);
            else ctx.lineTo(px, y);
          }
          ctx.stroke();
        };
        const dim = focus !== null && focus !== m.key ? 0.35 : 1;
        ctx.lineWidth = u(1.5);
        ctx.strokeStyle = hexToRgba(colors[m.key], 0.35 * dim);
        trace(plot.right);
        ctx.lineWidth = u(focus === m.key ? 3 : 2);
        ctx.strokeStyle = hexToRgba(colors[m.key], dim);
        if (now > 0) trace(cursorX);
      }

      // Where both pass the middle: at the same instants, whatever the swing.
      const periodFocused =
        activeKey === "period" || activeKey === "mass" || activeKey === "stiffness";
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(periodFocused ? 2.5 : 1.5);
      for (const c of middleCrossings(period, T_MAX)) {
        ctx.beginPath();
        ctx.arc(toX(c), restY, u(periodFocused ? 4.5 : 3.5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Cursor
      const scrubFocused = activeKey === "scrub";
      ctx.strokeStyle = scrubFocused ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(scrubFocused ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(cursorX, plot.top);
      ctx.lineTo(cursorX, plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      // ---- The two masses ----
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(column * 0.08, ceiling);
      ctx.lineTo(column * 0.94, ceiling);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(column * 0.08, restY);
      ctx.lineTo(column, restY);
      ctx.stroke();
      ctx.setLineDash([]);

      for (const m of masses) {
        const y = toY(shmState(now, m.amplitude, omega).x);
        const dim = focus !== null && focus !== m.key ? 0.35 : 1;

        // Level with its own point on the graph
        ctx.strokeStyle = hexToRgba(colors[m.key], 0.5 * dim);
        ctx.lineWidth = 1;
        ctx.setLineDash([u(2), u(3)]);
        ctx.beginPath();
        ctx.moveTo(m.x + bobR, y);
        ctx.lineTo(column, y); // a gap here, for the numbers on the axis
        ctx.moveTo(plot.left, y);
        ctx.lineTo(cursorX, y);
        ctx.stroke();
        ctx.setLineDash([]);

        const top = ceiling + o(6);
        const bottom = y - bobR - o(4);
        ctx.strokeStyle = activeKey === "stiffness" ? tokens.mint : tokens.textDim;
        // A stiffer spring is drawn with thicker wire.
        ctx.lineWidth = o(0.9 + stiffness / 16);
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, ceiling);
        ctx.lineTo(m.x, top);
        for (let i = 0; i < COILS * 2; i++) {
          const f = (i + 0.5) / (COILS * 2);
          ctx.lineTo(m.x + (i % 2 === 0 ? o(8) : -o(8)), top + f * (bottom - top));
        }
        ctx.lineTo(m.x, bottom);
        ctx.lineTo(m.x, y - bobR);
        ctx.stroke();

        ctx.fillStyle = colors[m.key];
        ctx.beginPath();
        ctx.arc(m.x, y, bobR, 0, Math.PI * 2);
        ctx.fill();
        if (focus === m.key || activeKey === "mass") {
          drawFocusRing(ctx, m.x, y, bobR + u(4), colors[m.key], scale);
        }
        ctx.beginPath();
        ctx.arc(cursorX, y, u(4), 0, Math.PI * 2);
        ctx.fill();
      }

      // ---- One period, from release to the next top of the swing ----
      if (periodFocused) {
        const y = plot.top + u(6);
        ctx.strokeStyle = tokens.mint;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.moveTo(toX(0), y - u(4));
        ctx.lineTo(toX(0), y + u(4));
        ctx.moveTo(toX(0), y);
        ctx.lineTo(toX(period), y);
        ctx.moveTo(toX(period), y - u(4));
        ctx.lineTo(toX(period), y + u(4));
        ctx.stroke();
        drawLabel(ctx, `T = ${period.toFixed(2)} s`, toX(period) + u(8), y, {
          ...plated,
          color: tokens.mint,
        });
      }

      // ---- Measurement under the pointer ----
      if (pointer && inPlot(pointer) && (activeKey === "wide" || activeKey === "small")) {
        const m = masses.find((each) => each.key === activeKey)!;
        const time = toTime(pointer.x);
        const { x } = shmState(time, m.amplitude, omega);
        const y = toY(x);
        ctx.strokeStyle = colors[m.key];
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(plot.left, y);
        ctx.lineTo(pointer.x, y);
        ctx.lineTo(pointer.x, plot.bottom);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawLabel(ctx, `${fixed(x, 1)} cm`, plot.left + u(3), y, plated);
        drawLabel(ctx, `${time.toFixed(2)} s`, pointer.x, plot.bottom + u(13), {
          ...plated,
          align: "center",
        });
      }
    },
  });
  getTimeRef.current = playback.getTime;

  const time = playback.getTime();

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
                label: t("period"),
                value: `${period.toFixed(2)} s`,
                color: "var(--color-mint)",
                guideKey: "period",
              },
              {
                label: t("wide"),
                value: `${fixed(shmState(time, amplitude, omega).x, 1)} cm`,
                color: "var(--color-cyan)",
                guideKey: "wide",
              },
              {
                label: t("small"),
                value: `${fixed(shmState(time, SMALL, omega).x, 1)} cm`,
                color: "var(--color-amber)",
                guideKey: "small",
              },
              {
                label: t("wideSpeed"),
                value: `${(amplitude * omega).toFixed(1)} cm/s`,
                color: "var(--color-cyan)",
                guideKey: "wideSpeed",
              },
              {
                label: t("smallSpeed"),
                value: `${(SMALL * omega).toFixed(1)} cm/s`,
                color: "var(--color-amber)",
                guideKey: "smallSpeed",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("amplitude")}
            guideKey="amplitude"
            value={amplitude}
            min={SMALL}
            max={8}
            step={0.5}
            onChange={setAmplitude}
            display={`${amplitude.toFixed(1)} cm`}
          />
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={mass}
            min={0.2}
            max={1}
            step={0.05}
            onChange={setMass}
            display={`${mass.toFixed(2)} kg`}
          />
          <SceneSlider
            label={t("stiffness")}
            guideKey="stiffness"
            value={stiffness}
            min={5}
            max={20}
            step={1}
            onChange={setStiffness}
            display={`${stiffness} N/m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
