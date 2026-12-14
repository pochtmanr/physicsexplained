"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { PUSHED_SWING, pushedSwing, type SwingSample } from "@/lib/physics/driven-oscillator";

/** Length of the run and of the time axis, s. */
const T_MAX = 60;
const STEPS = 2400;
/** Scene seconds per real second: one swing takes a second on screen. */
const RATE = 3;
/** Pushes per minute that match the free swing. */
const NATURAL = 60 / PUSHED_SWING.period;
/** Half the angle axis, degrees. */
const ANGLE_TOP = 40;
/** Ends of the energy axis, J. */
const ENERGY_LOW = -4;
const ENERGY_TOP = 42;
/** Canvas width (at scale 1) below which the swing sits above the graphs. */
const STACK_BELOW = 520;

const degrees = (rad: number) => (rad * 180) / Math.PI;
const radians = (deg: number) => (deg * Math.PI) / 180;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A child on a swing, started from rest by a gentle, regular push whose
 * rhythm the reader sets. In step, the swing grows until friction takes as
 * much energy per push as the push gives; out of step it swells, fades and
 * settles small.
 */
export function PushedSwingScene() {
  const t = useTranslations("scenes.pushedSwing");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.4 : 0.6,
    maxHeight: tall ? 540 : 400,
    minHeight: tall ? 490 : 380,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;
  const stacked = width < u(STACK_BELOW);
  useEffect(() => setTall(stacked), [stacked]);

  const [pushes, setPushes] = useState<number>(NATURAL);
  const [q, setQ] = useState(20);
  const run = useMemo(() => pushedSwing(pushes, q, T_MAX, STEPS), [pushes, q]);
  const sampleAt = (time: number): SwingSample =>
    run.samples[Math.min(STEPS, Math.max(0, Math.round((time / T_MAX) * STEPS)))]!;
  const settled = degrees(run.settled);

  // ---- Layout ----
  const panelW = stacked ? width : width * 0.34;
  const panelH = stacked ? height * 0.32 : height;
  const rope = Math.min(
    panelH - u(40),
    (panelW / 2 - u(16)) / Math.sin(radians(ANGLE_TOP)),
  );
  const pivot = { x: panelW / 2, y: Math.max(u(14), (panelH - rope) / 2 - u(10)) };
  // The rider grows with the ropes.
  const o = (n: number) => (n * rope) / 115;

  const titleRow = u(24);
  const tickRow = u(24);
  const left = (stacked ? 0 : panelW) + u(40);
  const right = width - u(18);
  const graphsTop = stacked ? panelH : 0;
  const room = height - graphsTop - 2 * titleRow - tickRow;
  const swing = { top: graphsTop + titleRow, bottom: graphsTop + titleRow + room * 0.58 };
  const energy = { top: swing.bottom + titleRow, bottom: height - tickRow };
  const toX = (time: number) => left + (time / T_MAX) * (right - left);
  const toTime = (x: number) => ((x - left) / (right - left)) * T_MAX;
  const angleY = (deg: number) =>
    (swing.top + swing.bottom) / 2 - (deg / ANGLE_TOP) * ((swing.bottom - swing.top) / 2);
  const energyY = (j: number) =>
    energy.bottom - ((j - ENERGY_LOW) / (ENERGY_TOP - ENERGY_LOW)) * (energy.bottom - energy.top);
  const seatAt = (angle: number) => ({
    x: pivot.x + rope * Math.sin(angle),
    y: pivot.y + rope * Math.cos(angle),
  });

  const getTimeRef = useRef<() => number>(() => 0);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= left && x <= right && y >= swing.top - u(4) && y <= swing.bottom) {
      const near = [settled, -settled].some((a) => Math.abs(y - angleY(a)) <= u(5));
      return near ? "settled" : "angle";
    }
    if (x >= left && x <= right && y >= energy.top - u(4) && y <= energy.bottom) {
      const s = sampleAt(toTime(x));
      return Math.abs(y - energyY(s.given)) <= Math.abs(y - energyY(s.lost)) ? "given" : "lost";
    }
    if (x > panelW || y > panelH) return null;
    const now = getTimeRef.current();
    const seat = seatAt(sampleAt(now).angle);
    if (Math.hypot(x - seat.x, y - seat.y + o(12)) <= o(22)) return "angle";
    if (Math.abs(y - seat.y) <= u(9) && Math.abs(x - seat.x) <= o(22) + u(40)) return "pushes";
    return null;
  });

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
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      const s = sampleAt(now);

      // ---- The swing ----
      // Angles between which it ends up swinging
      const settledOn = activeKey === "settled";
      ctx.strokeStyle = settledOn ? tokens.mint : hexToRgba(tokens.mint, 0.7);
      ctx.lineWidth = u(settledOn ? 2.5 : 1.5);
      ctx.setLineDash([u(4), u(3)]);
      for (const a of [run.settled, -run.settled]) {
        const end = seatAt(a);
        line(pivot.x + (end.x - pivot.x) * 0.72, pivot.y + (end.y - pivot.y) * 0.72, end.x, end.y);
      }
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(3);
      line(pivot.x - rope * 0.4, pivot.y, pivot.x + rope * 0.4, pivot.y);

      const seat = seatAt(s.angle);
      ctx.save();
      ctx.translate(pivot.x, pivot.y);
      ctx.rotate(-s.angle);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      line(0, 0, 0, rope);
      // Rider: seat, back, arm, legs and head
      ctx.lineCap = "round";
      ctx.lineWidth = o(4);
      line(-o(10), rope, o(10), rope);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = o(5);
      line(-o(5), rope - o(5), -o(7), rope - o(24));
      ctx.lineWidth = o(3);
      line(-o(7), rope - o(21), 0, rope - o(26));
      line(-o(5), rope - o(5), o(11), rope - o(5));
      line(o(11), rope - o(5), o(14), rope + o(8));
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(-o(8), rope - o(32), o(6), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      if (activeKey === "angle") {
        drawFocusRing(ctx, seat.x, seat.y - o(14), o(27), tokens.cyan, tokens.scale);
      }

      // The push at this moment
      const push = run.pushAt(now);
      const reach = Math.abs(push) * u(36);
      if (reach > u(5)) {
        const way = Math.sign(push);
        const from = seat.x + way * o(18);
        drawArrow(
          ctx,
          from,
          seat.y,
          from + way * reach,
          seat.y,
          tokens.amber,
          u(activeKey === "pushes" ? 4 : 2.5),
          Math.min(u(8), reach),
        );
      }

      // ---- Graphs ----
      ctx.lineWidth = 1;
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      for (const a of [-30, 0, 30]) line(left, angleY(a), right, angleY(a));
      for (const e of [0, 20, 40]) line(left, energyY(e), right, energyY(e));
      ctx.strokeStyle = tokens.axes;
      for (const plot of [swing, energy]) {
        line(left, plot.top, left, plot.bottom);
        line(left, plot.bottom, right, plot.bottom);
      }
      for (const a of [-30, 0, 30]) {
        drawLabel(ctx, String(a).replace("-", "−"), left - u(6), angleY(a), {
          ...small,
          align: "right",
        });
      }
      for (const e of [0, 20, 40]) {
        drawLabel(ctx, String(e), left - u(6), energyY(e), { ...small, align: "right" });
      }
      for (let time = 0; time <= T_MAX; time += 15) {
        line(toX(time), energy.bottom, toX(time), energy.bottom + u(4));
        drawLabel(ctx, time === T_MAX ? `${time} s` : String(time), toX(time), energy.bottom + u(14), {
          ...small,
          align: "center",
        });
      }

      ctx.strokeStyle = settledOn ? tokens.mint : hexToRgba(tokens.mint, 0.7);
      ctx.lineWidth = u(settledOn ? 2.5 : 1.25);
      ctx.setLineDash([u(6), u(4)]);
      for (const a of [settled, -settled]) line(left, angleY(a), right, angleY(a));
      ctx.setLineDash([]);

      // The whole run faintly, the part already played in full colour
      const curve = (y: (p: SwingSample) => number) => {
        ctx.beginPath();
        run.samples.forEach((p, i) => {
          if (i === 0) ctx.moveTo(toX(p.t), y(p));
          else ctx.lineTo(toX(p.t), y(p));
        });
        ctx.stroke();
      };
      const on = (key: string) => activeKey === key;
      const focused = on("given") || on("lost");
      for (const played of [false, true]) {
        ctx.save();
        ctx.beginPath();
        if (played) ctx.rect(left, 0, toX(now) - left, height);
        else ctx.rect(toX(now), 0, right - toX(now), height);
        ctx.clip();
        const shade = (color: string, key: string) =>
          hexToRgba(color, (played ? 1 : 0.3) * (focused && key !== "angle" && !on(key) ? 0.4 : 1));
        ctx.strokeStyle = shade(tokens.cyan, "angle");
        ctx.lineWidth = u(on("angle") ? 2.5 : 1.75);
        curve((p) => angleY(degrees(p.angle)));
        ctx.strokeStyle = shade(tokens.amber, "given");
        ctx.lineWidth = u(on("given") ? 3 : 2);
        curve((p) => energyY(p.given));
        ctx.strokeStyle = shade(tokens.red, "lost");
        ctx.lineWidth = u(on("lost") ? 3 : 2);
        curve((p) => energyY(p.lost));
        ctx.restore();
      }

      const scrubOn = on("scrub");
      ctx.strokeStyle = scrubOn ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(scrubOn ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      for (const plot of [swing, energy]) line(toX(now), plot.top, toX(now), plot.bottom);
      ctx.setLineDash([]);

      for (const [title, plot] of [
        [t("angleAxis"), swing],
        [t("energyAxis"), energy],
      ] as const) {
        drawLabel(ctx, title, left - u(32), plot.top - titleRow / 2, {
          bounds,
          color: tokens.textDim,
          font: tokens.fontLabel,
          direction: "inherit",
        });
      }

      // Measurement at the pointer
      if (pointer && pointer.x >= left && pointer.x <= right) {
        const inSwing = pointer.y >= swing.top && pointer.y <= swing.bottom;
        const inEnergy = pointer.y >= energy.top && pointer.y <= energy.bottom;
        if (inSwing || inEnergy) {
          const p = sampleAt(toTime(pointer.x));
          const x = toX(p.t);
          const value = inSwing ? degrees(p.angle) : on("lost") ? p.lost : p.given;
          const color = inSwing ? tokens.cyan : on("lost") ? tokens.red : tokens.amber;
          const y = inSwing ? angleY(value) : energyY(value);
          const plot = inSwing ? swing : energy;
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          line(left, y, x, y);
          line(x, y, x, plot.bottom);
          ctx.setLineDash([]);
          ctx.fillStyle = tokens.bg1;
          ctx.strokeStyle = color;
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(x, y, u(4), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          const plate = {
            bounds,
            font: tokens.fontHudSmall,
            plate: tokens.bg1,
            scale: tokens.scale,
          } as const;
          drawLabel(ctx, value.toFixed(1).replace("-", "−"), left - u(2), y, {
            ...plate,
            color,
            align: "right",
          });
          drawLabel(ctx, p.t.toFixed(0), x, energy.bottom + u(14), {
            ...plate,
            color: tokens.textBright,
            align: "center",
          });
        }
      }
    },
  });
  getTimeRef.current = playback.getTime;

  const shown = sampleAt(playback.time);
  const joules = (v: number) => `${v.toFixed(1).replace("-", "−")} J`;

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
          <SceneControls
            playback={playback}
            scrub
            scrubKey="scrub"
            note={t("speed")}
            noteKey="speed"
          />
          <SceneReadout
            items={[
              {
                label: t("angle"),
                value: `${degrees(shown.angle).toFixed(1).replace("-", "−")}°`,
                color: "var(--color-cyan)",
                guideKey: "angle",
              },
              {
                label: t("settled"),
                value: `${settled.toFixed(1)}°`,
                color: "var(--color-mint)",
                guideKey: "settled",
              },
              {
                label: t("given"),
                value: joules(shown.given),
                color: "var(--color-amber)",
                guideKey: "given",
              },
              {
                label: t("lost"),
                value: joules(shown.lost),
                color: "var(--color-red)",
                guideKey: "lost",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="pushes">
            {(
              [
                ["inStep", NATURAL],
                ["outOfStep", 18],
              ] as const
            ).map(([key, value]) => (
              <Button
                key={key}
                active={pushes === value}
                aria-pressed={pushes === value}
                onClick={() => setPushes(value)}
              >
                {t(key)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("pushes")}
            guideKey="pushes"
            value={pushes}
            min={10}
            max={30}
            step={0.5}
            onChange={setPushes}
            display={pushes.toFixed(1)}
          />
          <SceneSlider
            label={t("q")}
            guideKey="q"
            value={q}
            min={5}
            max={20}
            step={1}
            onChange={setQ}
            display={`Q = ${q}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
