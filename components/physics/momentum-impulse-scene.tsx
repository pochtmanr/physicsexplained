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
  forceAt,
  momentumLeft,
  peakForce,
  stopDistance,
  stopImpulse,
  type Stop,
} from "@/lib/physics/momentum-impulse";

/** The person who is stopped, kg. */
const MASS = 70;
/** The hard stop, s. The slider changes only the soft one. */
const HARD_TIME = 0.02;
/** Length of the run and of the time axis, s. */
const T_MAX = 0.22;
const TIME_TICKS = [0, 0.05, 0.1, 0.15, 0.2] as const;
/** Scene seconds per real second. */
const RATE = 0.05;

type StopKey = "hard" | "soft";
const KEYS = ["hard", "soft"] as const;

/**
 * One person stopped twice from the same speed, in a short time and in a long
 * one. Above, the force against time: two pulses of equal area. Below, the
 * momentum they take away.
 */
export function MomentumImpulseScene() {
  const t = useTranslations("scenes.momentumImpulse");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 380,
    initialWidth: 640,
    fullView: "fill",
  });
  const [speed, setSpeed] = useState(5);
  const [softMs, setSoftMs] = useState(120);
  const stops: Record<StopKey, Stop> = {
    hard: { mass: MASS, speed, duration: HARD_TIME },
    soft: { mass: MASS, speed, duration: softMs / 1000 },
  };
  const impulse = stopImpulse(stops.hard);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ---- key, force graph, momentum graph; one time axis below.
  const keyRow = u(26);
  const titleRow = u(24);
  const tickRow = u(24);
  const left = u(50);
  const right = width - u(20);
  const plotW = right - left;
  const graphs = height - keyRow - 2 * titleRow - tickRow - u(10);
  const force = { top: keyRow + titleRow, bottom: keyRow + titleRow + graphs * 0.58 };
  const leftover = { top: force.bottom + u(10) + titleRow, bottom: height - tickRow };
  const fMax = (peakForce(stops.hard) / 1000) * 1.08; // kN
  const pMax = impulse * 1.1;
  const toX = (time: number) => left + (time / T_MAX) * plotW;
  const toTime = (px: number) => ((px - left) / plotW) * T_MAX;
  const toFy = (kN: number) => force.bottom - (kN / fMax) * (force.bottom - force.top);
  const toPy = (p: number) => leftover.bottom - (p / pMax) * (leftover.bottom - leftover.top);
  const kN = (time: number, key: StopKey) => forceAt(time, stops[key]) / 1000;
  const inX = (px: number) => px >= left && px <= right;
  const inForce = (px: number, py: number) =>
    inX(px) && py >= force.top && py <= force.bottom;
  const inMomentum = (px: number, py: number) =>
    inX(px) && py >= leftover.top && py <= leftover.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const time = toTime(px);
    const reach = u(9);
    if (inForce(px, py)) {
      const gap = (key: StopKey) => Math.abs(py - toFy(kN(time, key)));
      // Past the end of a pulse its curve is the axis itself.
      const near = KEYS.filter((k) => time < stops[k].duration && gap(k) <= reach);
      if (near.length > 0) return near.sort((a, b) => gap(a) - gap(b))[0]!;
      if (time < HARD_TIME && py > toFy(kN(time, "hard"))) return "impulse";
      if (time < stops.soft.duration && py > toFy(kN(time, "soft"))) return "impulse";
      return null;
    }
    if (inMomentum(px, py)) {
      const gap = (key: StopKey) => Math.abs(py - toPy(momentumLeft(time, stops[key])));
      const near = KEYS.filter((k) => time < stops[k].duration && gap(k) <= reach);
      return near.sort((a, b) => gap(a) - gap(b))[0] ?? "impulse";
    }
    return null;
  });
  const focus: StopKey | null =
    activeKey === "hard" ? "hard" : activeKey === "soft" || activeKey === "softTime" ? "soft" : null;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    rate: RATE,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const colors: Record<StopKey, string> = { hard: tokens.amber, soft: tokens.cyan };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const alphaOf = (key: StopKey) => (focus !== null && focus !== key ? 0.35 : 1);

      // Grid, axes, ticks
      const panels = [
        { box: force, toY: toFy, max: fMax, title: t("forceAxis") },
        { box: leftover, toY: toPy, max: pMax, title: t("momentumAxis") },
      ];
      for (const { box, toY, max, title } of panels) {
        const { ticks, step } = niceTicks(0, max, box.bottom - box.top > u(130) ? 4 : 2);
        ctx.lineWidth = 1;
        ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
        ctx.beginPath();
        for (const tick of ticks) {
          if (tick === 0) continue;
          ctx.moveTo(left, toY(tick));
          ctx.lineTo(right, toY(tick));
        }
        ctx.stroke();
        ctx.strokeStyle = tokens.axes;
        ctx.beginPath();
        ctx.moveTo(left, box.top);
        ctx.lineTo(left, box.bottom);
        ctx.lineTo(right, box.bottom);
        for (const tick of TIME_TICKS) {
          ctx.moveTo(toX(tick), box.bottom);
          ctx.lineTo(toX(tick), box.bottom + u(4));
        }
        ctx.stroke();
        for (const tick of ticks) {
          drawLabel(ctx, formatTick(tick, step), left - u(6), toY(tick), {
            ...small,
            align: "right",
          });
        }
        drawLabel(ctx, title, u(8), box.top - titleRow / 2, {
          bounds,
          color: tokens.textDim,
          font: tokens.fontLabel,
          direction: "inherit",
        });
      }
      for (const tick of TIME_TICKS) {
        const ms = (tick * 1000).toFixed(0);
        drawLabel(ctx, tick === 0.2 ? `${ms} ms` : ms, toX(tick), leftover.bottom + tickRow * 0.6, {
          ...small,
          align: "center",
        });
      }

      // The pulses: the filled part is the momentum already taken away.
      const outline = (key: StopKey, until: number) => {
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const time = (i / 80) * until;
          if (i === 0) ctx.moveTo(toX(0), toFy(0));
          else ctx.lineTo(toX(time), toFy(kN(time, key)));
        }
      };
      const areaFocus = activeKey === "impulse" || activeKey === "speed";
      for (const key of ["soft", "hard"] as const) {
        const until = Math.min(now, stops[key].duration);
        for (const [end, alpha] of [
          [stops[key].duration, 0.08],
          [until, areaFocus ? 0.5 : 0.3],
        ] as const) {
          if (end <= 0) continue;
          outline(key, end);
          ctx.lineTo(toX(end), toFy(0));
          ctx.closePath();
          ctx.fillStyle = hexToRgba(colors[key], alpha * alphaOf(key));
          ctx.fill();
        }
        ctx.strokeStyle = hexToRgba(colors[key], alphaOf(key));
        ctx.lineWidth = u(focus === key ? 3 : 2);
        outline(key, stops[key].duration);
        ctx.stroke();

        // Momentum left; after the stop the line runs on along zero.
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const time = (i / 80) * stops[key].duration;
          const y = toPy(momentumLeft(time, stops[key]));
          if (i === 0) ctx.moveTo(toX(time), y);
          else ctx.lineTo(toX(time), y);
        }
        ctx.stroke();
      }

      if (activeKey === "softTime") {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(4), u(4)]);
        ctx.beginPath();
        ctx.moveTo(toX(stops.soft.duration), force.top);
        ctx.lineTo(toX(stops.soft.duration), leftover.bottom);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Cursor
      const scrubFocused = activeKey === "scrub";
      ctx.strokeStyle = scrubFocused ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(scrubFocused ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(toX(now), force.top);
      ctx.lineTo(toX(now), force.bottom);
      ctx.moveTo(toX(now), leftover.top);
      ctx.lineTo(toX(now), leftover.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const key of KEYS) {
        ctx.fillStyle = hexToRgba(colors[key], alphaOf(key));
        ctx.beginPath();
        ctx.arc(toX(now), toPy(momentumLeft(now, stops[key])), u(4), 0, Math.PI * 2);
        ctx.fill();
      }

      // Measurement at the pointer
      if (pointer && (activeKey === "hard" || activeKey === "soft")) {
        const onForce = inForce(pointer.x, pointer.y);
        if (onForce || inMomentum(pointer.x, pointer.y)) {
          const time = toTime(pointer.x);
          const value = onForce ? kN(time, activeKey) : momentumLeft(time, stops[activeKey]);
          const y = onForce ? toFy(value) : toPy(value);
          const box = onForce ? force : leftover;
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          ctx.beginPath();
          ctx.moveTo(left, y);
          ctx.lineTo(pointer.x, y);
          ctx.lineTo(pointer.x, box.bottom);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = tokens.bg1;
          ctx.strokeStyle = colors[activeKey];
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
          drawLabel(
            ctx,
            onForce ? `${value.toFixed(1)} kN` : `${value.toFixed(0)} kg·m/s`,
            pointer.x + u(10),
            Math.max(y - u(12), box.top + u(8)),
            { ...plate, color: colors[activeKey] },
          );
          drawLabel(ctx, `${(time * 1000).toFixed(0)} ms`, pointer.x, leftover.bottom + tickRow * 0.6, {
            ...plate,
            color: tokens.textBright,
            align: "center",
          });
        }
      }

      // Key
      let x = u(8);
      for (const key of KEYS) {
        ctx.strokeStyle = colors[key];
        ctx.lineWidth = u(2.5);
        ctx.beginPath();
        ctx.moveTo(x, keyRow / 2 + u(2));
        ctx.lineTo(x + u(16), keyRow / 2 + u(2));
        ctx.stroke();
        const box = drawLabel(ctx, t(key), x + u(22), keyRow / 2 + u(2), {
          bounds,
          color: colors[key],
          font: tokens.fontHud,
          direction: "inherit",
        });
        x = box.x + box.width + u(18);
      }
    },
  });

  const peak = (key: StopKey) => `${(peakForce(stops[key]) / 1000).toFixed(1)} kN`;
  const cm = (key: StopKey) => (stopDistance(stops[key]) * 100).toFixed(0);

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
              { label: t("impulse"), value: `${impulse.toFixed(0)} N·s`, guideKey: "impulse" },
              {
                label: t("hardPeak"),
                value: peak("hard"),
                color: "var(--color-amber)",
                guideKey: "hard",
              },
              {
                label: t("softPeak"),
                value: peak("soft"),
                color: "var(--color-cyan)",
                guideKey: "soft",
              },
              {
                label: t("distance"),
                value: `${cm("hard")} cm | ${cm("soft")} cm`,
                guideKey: "distance",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("softTime")}
            guideKey="softTime"
            value={softMs}
            min={20}
            max={200}
            step={10}
            onChange={setSoftMs}
            display={`${softMs} ms`}
          />
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={1}
            max={10}
            step={0.5}
            onChange={setSpeed}
            display={`${speed.toFixed(1)} m/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
