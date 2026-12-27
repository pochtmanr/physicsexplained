"use client";

import { useMemo, useRef, useState } from "react";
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
  CUP_HEAT_CAPACITY,
  cupCoolingRun,
  cupLosses,
  newtonCooling,
  sampleRun,
} from "@/lib/physics/thermodynamics/heat-transfer";

const MINUTES = 90;
const DURATION = 12; // real seconds for the whole run
const ROUTES = ["conduction", "convection", "radiation"] as const;
type Route = (typeof ROUTES)[number];

const celsius = (v: number, digits = 1) => `${v.toFixed(digits).replace("-", "−")} °C`;

/**
 * FIG.04d — a cup of tea with a lid, cooling. The solid curve is the cup of
 * `cupCoolingRun`: conduction through a cork mat, convection to the air and
 * radiation to the room, each computed at the tea's present temperature. The
 * dashed curve is Newton's exponential with the same first slope. The bars
 * are the energy that has left by each route.
 */
export function CoolingCupScene() {
  const t = useTranslations("scenes.coolingCup");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.7,
    maxHeight: 440,
    minHeight: 320,
    initialWidth: 600,
    fullView: "fill",
  });
  const [startC, setStartC] = useState(80);
  const [roomC, setRoomC] = useState(20);
  const [emissivity, setEmissivity] = useState(0.92);
  const [airSpeed, setAirSpeed] = useState(0);

  const cond = useMemo(() => ({ roomC, emissivity, airSpeed }), [roomC, emissivity, airSpeed]);
  const run = useMemo(() => cupCoolingRun(startC, cond, MINUTES * 60), [startC, cond]);
  const tau = 1 / run.newtonRate;
  const teaAt = (min: number) => sampleRun(run.tea, run.dt, min * 60);
  const newtonAt = (min: number) => newtonCooling(startC, roomC, tau, min * 60);

  const u = (n: number) => n * tokens.scale;
  const rowH = u(18);
  const gx = u(40);
  const gy = u(26);
  const gw = width - gx - u(12);
  const barsTop = height - u(8) - 3 * rowH;
  const gh = barsTop - u(30) - gy;
  const span = startC - roomC;
  const yLo = roomC - Math.max(5, 0.12 * span);
  const yHi = startC + 5;
  const xOf = (min: number) => gx + (min / MINUTES) * gw;
  const yOf = (c: number) => gy + gh - ((c - yLo) / (yHi - yLo)) * gh;
  const barX = u(96);
  const barMax = Math.max(u(20), width - barX - u(64));
  /** A bar is full at all the heat the tea can give up on its way to room temperature. */
  const barFull = CUP_HEAT_CAPACITY * span;
  const rowY = (i: number) => barsTop + i * rowH + rowH / 2;

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (py >= barsTop && py <= barsTop + 3 * rowH) return ROUTES[Math.min(2, Math.floor((py - barsTop) / rowH))];
    if (px < gx || px > gx + gw || py < gy || py > gy + gh) return null;
    const min = ((px - gx) / gw) * MINUTES;
    const dTea = Math.abs(py - yOf(teaAt(min)));
    const dNewton = Math.abs(py - yOf(newtonAt(min)));
    if (Math.abs(py - yOf(roomC)) <= u(8)) return "room";
    if (dNewton < dTea && dNewton <= u(12)) return "newton";
    return "tea";
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = (time / DURATION) * MINUTES;

      // Grid and axes.
      const { ticks, step } = niceTicks(yLo, yHi, gh > u(220) ? 6 : 4);
      const xTicks = [0, 15, 30, 45, 60, 75, 90];
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const tick of ticks) {
        ctx.moveTo(gx, yOf(tick));
        ctx.lineTo(gx + gw, yOf(tick));
      }
      for (const xt of xTicks) {
        ctx.moveTo(xOf(xt), gy);
        ctx.lineTo(xOf(xt), gy + gh);
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      // Room temperature.
      const roomFocus = key === "room";
      ctx.strokeStyle = roomFocus ? tokens.textBright : tokens.axes;
      ctx.lineWidth = roomFocus ? u(1.5) : 1;
      ctx.setLineDash([u(2), u(4)]);
      ctx.beginPath();
      ctx.moveTo(gx, yOf(roomC));
      ctx.lineTo(gx + gw, yOf(roomC));
      ctx.stroke();

      // Newton's exponential, dashed.
      const dim = (focused: boolean) => (key === "tea" || key === "newton" ? (focused ? 1 : 0.35) : 1);
      const curve = (fn: (min: number) => number) => {
        ctx.beginPath();
        for (let i = 0; i <= 180; i++) {
          const min = (MINUTES * i) / 180;
          if (i === 0) ctx.moveTo(xOf(min), yOf(fn(min)));
          else ctx.lineTo(xOf(min), yOf(fn(min)));
        }
        ctx.stroke();
      };
      ctx.strokeStyle = hexToRgba(tokens.cyan, dim(key === "newton"));
      ctx.lineWidth = u(key === "newton" ? 3 : 2);
      ctx.setLineDash([u(6), u(4)]);
      curve(newtonAt);
      ctx.setLineDash([]);
      // The cup.
      ctx.strokeStyle = hexToRgba(tokens.amber, dim(key === "tea"));
      ctx.lineWidth = u(key === "tea" ? 3 : 2);
      curve(teaAt);

      // Now.
      const teaNow = teaAt(now);
      ctx.strokeStyle = key === "scrub" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = key === "scrub" ? u(1.5) : 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(xOf(now), gy + gh);
      ctx.lineTo(xOf(now), yOf(teaNow));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(xOf(now), yOf(teaNow), u(5), 0, Math.PI * 2);
      ctx.fill();

      // Axis labels.
      for (const tick of ticks) {
        drawLabel(ctx, formatTick(tick, step).replace("-", "−"), gx - u(6), yOf(tick), {
          bounds,
          color: tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, "°C", gx - u(6), gy - u(13), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
      for (const xt of xTicks) {
        if (xt === 90) continue;
        drawLabel(ctx, String(xt), xOf(xt), gy + gh + u(12), {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, "min", gx + gw, gy + gh + u(12), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
      drawLabel(ctx, t("room"), gx + gw - u(4), yOf(roomC) + u(9), {
        bounds,
        color: roomFocus ? tokens.textBright : tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
        direction: "inherit",
      });

      // Legend, in the corner the falling curves leave empty.
      const legend = (text: string, row: number, color: string, dashed: boolean) => {
        const y = gy + u(11) + row * u(16);
        const box = drawLabel(ctx, text, gx + gw - u(6), y, {
          bounds,
          color: tokens.textBright,
          align: "right",
          font: tokens.fontHudSmall,
          plate: tokens.bg,
          scale: tokens.scale,
          direction: "inherit",
        });
        ctx.strokeStyle = color;
        ctx.lineWidth = u(2);
        if (dashed) ctx.setLineDash([u(6), u(4)]);
        ctx.beginPath();
        ctx.moveTo(box.x - u(30), y);
        ctx.lineTo(box.x - u(8), y);
        ctx.stroke();
        ctx.setLineDash([]);
      };
      legend(t("legendCup"), 0, tokens.amber, false);
      legend(t("legendNewton"), 1, tokens.cyan, true);

      // Energy that has left by each route.
      const colors: Record<Route, string> = {
        conduction: tokens.mint,
        convection: tokens.blue,
        radiation: tokens.magenta,
      };
      ROUTES.forEach((route, i) => {
        const energy = sampleRun(run[route], run.dt, now * 60);
        const y = rowY(i);
        const focused = key === route;
        drawLabel(ctx, t(route), u(8), y, {
          bounds,
          color: focused ? tokens.textBright : tokens.textLabel,
          font: tokens.fontHudSmall,
          direction: "inherit",
        });
        ctx.fillStyle = hexToRgba(tokens.axes, 0.18);
        ctx.fillRect(barX, y - u(5), barMax, u(10));
        const w = Math.min(1, Math.max(0, energy / barFull)) * barMax;
        ctx.fillStyle = hexToRgba(colors[route], focused || !ROUTES.includes(key as Route) ? 1 : 0.45);
        ctx.fillRect(barX, y - u(5), w, u(10));
        drawLabel(ctx, `${(energy / 1000).toFixed(1)} kJ`, barX + barMax + u(8), y, {
          bounds,
          color: focused ? tokens.textBright : tokens.textLabel,
          font: tokens.fontHudSmall,
        });
      });

      // Measurement guideline on the cup's curve.
      if (pointer && pointer.x >= gx && pointer.x <= gx + gw && pointer.y >= gy && pointer.y <= gy + gh) {
        const min = ((pointer.x - gx) / gw) * MINUTES;
        const c = teaAt(min);
        const y = yOf(c);
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx, y);
        ctx.lineTo(pointer.x, y);
        ctx.lineTo(pointer.x, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        drawLabel(ctx, celsius(c), gx + u(4), y - u(10), {
          bounds,
          color: tokens.amber,
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
        drawLabel(ctx, `${min.toFixed(0)} min`, pointer.x, gy + gh - u(10), {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
      }
    },
  });

  const nowMin = (playback.time / DURATION) * MINUTES;
  const teaNow = teaAt(nowMin);
  const losses = cupLosses(teaNow, cond);
  const watts = (p: number) => `${p.toFixed(p < 10 ? 2 : 1)} W`;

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("speed")} noteKey="speed" />
          <SceneReadout
            items={[
              { label: t("time"), value: `${nowMin.toFixed(0)} min` },
              { label: t("tea"), value: celsius(teaNow), color: "var(--color-amber)", guideKey: "tea" },
              { label: t("newton"), value: celsius(newtonAt(nowMin)), color: "var(--color-cyan)", guideKey: "newton" },
              { label: t("conduction"), value: watts(losses.conduction), color: "var(--color-mint)", guideKey: "conduction" },
              { label: t("convection"), value: watts(losses.convection), color: "var(--color-blue)", guideKey: "convection" },
              { label: t("radiation"), value: watts(losses.radiation), color: "var(--color-magenta)", guideKey: "radiation" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("startShort")}
            ariaLabel={t("start")}
            guideKey="start"
            value={startC}
            min={50}
            max={95}
            step={1}
            onChange={setStartC}
            display={celsius(startC, 0)}
          />
          <SceneSlider
            label={t("roomShort")}
            ariaLabel={t("roomTemp")}
            guideKey="room"
            value={roomC}
            min={5}
            max={30}
            step={1}
            onChange={setRoomC}
            display={celsius(roomC, 0)}
          />
          <SceneSlider
            label="ε"
            ariaLabel={t("emissivity")}
            guideKey="emissivity"
            value={emissivity}
            min={0.03}
            max={0.97}
            step={0.01}
            onChange={setEmissivity}
            display={emissivity.toFixed(2)}
          />
          <SceneSlider
            label={t("airShort")}
            ariaLabel={t("airSpeed")}
            guideKey="airSpeed"
            value={airSpeed}
            min={0}
            max={3}
            step={0.1}
            onChange={setAirSpeed}
            display={`${airSpeed.toFixed(1)} m/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
