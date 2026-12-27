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
  L_FUSION,
  L_VAPORISATION,
  heatingCurve,
  temperatureAtHeat,
  totalHeat,
  type HeatingSegment,
} from "@/lib/physics/thermodynamics/phase-change";
import { heatingSeconds } from "@/lib/physics/thermodynamics/latent-heat";

const START_C = -20;
const END_C = 130;
/** The heat axis is fixed at the whole curve of 1 kg, so a smaller mass draws a shorter curve. */
const Q_AXIS_J = 3.2e6;
const T_LO = -30;
const T_HI = 140;
/** Real seconds one run takes on screen. */
const RUN_SECONDS = 18;

function legAt(segs: readonly HeatingSegment[], q: number): number {
  for (let i = 0; i < segs.length; i++) if (q <= segs[i].qEnd) return i;
  return segs.length - 1;
}

function clock(seconds: number): string {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, "0")} s`;
}

/**
 * FIG.05b — the heating curve of water. A heater of constant power warms a
 * mass of ice from −20 °C to steam at 130 °C at 1 atm. The temperature is
 * plotted against the heat delivered; the clock is the real heating time,
 * sped up. The two flat legs are the latent heats.
 */
export function HeatingCurveScene() {
  const t = useTranslations("scenes.heatingCurve");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 420,
    minHeight: 280,
    initialWidth: 600,
    fullView: "fill",
  });
  const [massKg, setMassKg] = useState(0.5);
  const [powerW, setPowerW] = useState(2000);

  const segs = heatingCurve(massKg, START_C, END_C);
  const qTotal = totalHeat(segs);
  const duration = heatingSeconds(qTotal, powerW);

  const u = (n: number) => n * tokens.scale;
  const gx = u(44);
  const gy = u(22);
  const gw = width - gx - u(14);
  const gh = height - gy - u(44);
  const xOf = (q: number) => gx + (q / Q_AXIS_J) * gw;
  const yOf = (T: number) => gy + gh - ((T - T_LO) / (T_HI - T_LO)) * gh;
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (!inPlot(px, py)) return null;
    const q = ((px - gx) / gw) * Q_AXIS_J;
    if (q > qTotal) return null;
    const leg = legAt(segs, q);
    const onCurve = Math.abs(py - yOf(temperatureAtHeat(segs, q))) < u(14);
    if (onCurve && leg === 1) return "fusion";
    if (onCurve && leg === 3) return "vaporisation";
    return onCurve ? "temperature" : null;
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const q = Math.min(qTotal, powerW * time);
    const T = temperatureAtHeat(segs, q);

    // Plateau bands: where heat arrives and the temperature stands still.
    for (const i of [1, 3]) {
      const active = (i === 1 && key === "fusion") || (i === 3 && key === "vaporisation");
      ctx.fillStyle = hexToRgba(tokens.cyan, active ? 0.2 : 0.08);
      ctx.fillRect(xOf(segs[i].qStart), gy, xOf(segs[i].qEnd) - xOf(segs[i].qStart), gh);
    }

    // Grid at 0 °C and 100 °C, and every 1000 kJ.
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const qk of [1000, 2000, 3000]) {
      ctx.moveTo(xOf(qk * 1000), gy);
      ctx.lineTo(xOf(qk * 1000), gy + gh);
    }
    ctx.stroke();
    ctx.setLineDash([u(4), u(4)]);
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
    ctx.beginPath();
    for (const Tc of [0, 100]) {
      ctx.moveTo(gx, yOf(Tc));
      ctx.lineTo(gx + gw, yOf(Tc));
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // The whole curve, faint, then the part already travelled.
    const path = (upTo: number) => {
      ctx.beginPath();
      ctx.moveTo(xOf(0), yOf(START_C));
      for (const s of segs) {
        if (upTo <= s.qStart) break;
        const qe = Math.min(upTo, s.qEnd);
        ctx.lineTo(xOf(qe), yOf(temperatureAtHeat(segs, qe)));
      }
    };
    const focusCurve = key === "temperature";
    ctx.lineJoin = "round";
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.35);
    ctx.lineWidth = u(2);
    path(qTotal);
    ctx.stroke();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(focusCurve ? 3.5 : 2.5);
    path(q);
    ctx.stroke();

    // Cursor and dot.
    const dx = xOf(q);
    const dy = yOf(T);
    const focusHeat = key === "heat" || key === "scrub" || key === "time";
    ctx.strokeStyle = focusHeat ? tokens.textBright : tokens.axes;
    ctx.lineWidth = focusHeat ? u(1.5) : 1;
    ctx.setLineDash([u(2), u(3)]);
    ctx.beginPath();
    ctx.moveTo(dx, gy + gh);
    ctx.lineTo(dx, dy);
    ctx.lineTo(gx, dy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(dx, dy, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (focusCurve || key === "state") drawFocusRing(ctx, dx, dy, u(10), tokens.amber, tokens.scale);

    // Labels after the curve.
    for (const Tc of [0, 100]) {
      drawLabel(ctx, String(Tc), gx - u(6), yOf(Tc), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    for (const qk of [0, 1000, 2000, 3000]) {
      drawLabel(ctx, String(qk), xOf(qk * 1000), gy + gh + u(12), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }
    drawLabel(ctx, "T (°C)", gx, gy - u(11), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall });
    drawLabel(ctx, "Q (kJ)", gx + gw, gy + gh + u(30), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    drawLabel(ctx, t("melting"), xOf(segs[1].qStart) + u(4), yOf(0) + u(13), {
      bounds,
      color: key === "fusion" ? tokens.textBright : tokens.textDim,
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
      direction: "inherit",
    });
    drawLabel(ctx, t("boiling"), xOf(segs[3].qStart) + u(4), yOf(100) + u(13), {
      bounds,
      color: key === "vaporisation" ? tokens.textBright : tokens.textDim,
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
      direction: "inherit",
    });

    // Measurement guidelines under the pointer.
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const qp = ((pointer.x - gx) / gw) * Q_AXIS_J;
      if (qp <= qTotal) {
        const Tp = temperatureAtHeat(segs, qp);
        const at = { x: xOf(qp), y: yOf(Tp) };
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx, at.y);
        ctx.lineTo(at.x, at.y);
        ctx.lineTo(at.x, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(at.x, at.y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        drawLabel(ctx, `${Tp.toFixed(0)} °C`, gx + u(4), at.y - u(10), {
          bounds,
          color: tokens.amber,
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
        drawLabel(ctx, `${(qp / 1000).toFixed(0)} kJ`, at.x, gy + gh - u(10), {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
      }
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration, rate: duration / RUN_SECONDS });
  const now = Math.min(playback.time, duration);
  const q = Math.min(qTotal, powerW * now);
  const T = temperatureAtHeat(segs, q);
  const leg = legAt(segs, q);
  const part = (q - segs[leg].qStart) / (segs[leg].qEnd - segs[leg].qStart);
  const percent = Math.round(100 * Math.min(1, Math.max(0, part)));
  const state =
    leg === 0
      ? t("stateIce")
      : leg === 1
        ? t("stateMelting", { percent })
        : leg === 2
          ? t("stateWater")
          : leg === 3
            ? t("stateBoiling", { percent })
            : t("stateSteam");

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("speedNote")} noteKey="time" />
          <SceneReadout
            items={[
              { label: "Q", value: `${(q / 1000).toFixed(0)} kJ`, guideKey: "heat" },
              { label: "T", value: `${T.toFixed(0)} °C`, color: "var(--color-amber)", guideKey: "temperature" },
              { label: t("state"), value: <span dir="auto">{state}</span>, guideKey: "state" },
              { label: t("time"), value: clock(now), guideKey: "time" },
              { label: "m·L_f", value: `${((massKg * L_FUSION) / 1000).toFixed(0)} kJ`, color: "var(--color-cyan)", guideKey: "fusion" },
              { label: "m·L_v", value: `${((massKg * L_VAPORISATION) / 1000).toFixed(0)} kJ`, color: "var(--color-cyan)", guideKey: "vaporisation" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="m"
            ariaLabel={t("mass")}
            guideKey="mass"
            value={massKg}
            min={0.1}
            max={1}
            step={0.05}
            onChange={setMassKg}
            display={`${massKg.toFixed(2)} kg`}
          />
          <SceneSlider
            label="P"
            ariaLabel={t("power")}
            guideKey="power"
            value={powerW}
            min={500}
            max={3000}
            step={100}
            onChange={setPowerW}
            display={`${powerW} W`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
