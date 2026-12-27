"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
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
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { warmWater } from "@/lib/physics/thermodynamics/heat-units";
import { BOIL_C, C_WATER } from "@/lib/physics/thermodynamics/phase-change";
import { LinkedRow, hollowDot, strokeLine } from "./heat-kit";

/** A cup of water, kg, and its starting temperature, °C. */
const MASS_KG = 0.25;
const START_C = 20;
/** Largest power of the heater and of the stirrer, W. */
const POWER_MAX = 100;
/** Length of the time axis, s. */
const TIME_MAX = 600;
/** Top of the energy axis, kJ. */
const ENERGY_TOP_KJ = 130;
/** Energy that brings the water to the boil, kJ. */
const BOIL_KJ = (MASS_KG * C_WATER * (BOIL_C - START_C)) / 1000;
const ENERGY_TICKS = [0, 40, 80, 120] as const;
const TEMPERATURE_TICKS = [20, 40, 60, 80, 100] as const;
const energyAtTemperature = (celsius: number) => (MASS_KG * C_WATER * (celsius - START_C)) / 1000;

const minutes = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`;

/**
 * A cup of water that takes in energy two ways at once: as heat from a heater
 * under it and as work from a stirrer in it. The graph stacks the two; the
 * thermometer follows their sum and cannot tell which is which.
 */
export function HeatOrWorkScene() {
  const t = useTranslations("scenes.heatOrWork");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 380,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [heatW, setHeatW] = useState(60);
  const [workW, setWorkW] = useState(0);
  const [seconds, setSeconds] = useState(300);

  const state = warmWater(seconds, heatW, workW, MASS_KG, START_C);

  // ---- Layout: the cup on one side, the graph on the other ----
  const u = (n: number) => n * tokens.scale;
  const cupWidth = Math.max(u(104), Math.min(width * 0.27, u(190)));
  const cup = {
    cx: cupWidth / 2 + u(4),
    top: height * 0.3,
    bottom: height * 0.68,
    half: Math.min(cupWidth * 0.3, u(46)),
  };
  const left = cupWidth + u(46);
  const right = width - u(40);
  const top = u(30);
  const bottom = height - u(34);
  const toX = (s: number) => left + (s / TIME_MAX) * (right - left);
  const toS = (x: number) => ((x - left) / (right - left)) * TIME_MAX;
  const toY = (kj: number) => bottom - (kj / ENERGY_TOP_KJ) * (bottom - top);
  const flameY = cup.bottom + u(26);
  const stirTop = cup.top - u(34);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < cupWidth + u(8)) {
      if (y > cup.bottom + u(4)) return "heat";
      if (y < cup.top - u(2)) return "work";
      if (Math.abs(x - cup.cx) <= cup.half + u(6)) return "temperature";
      return null;
    }
    if (x < left - u(4) || x > right + u(4) || y < top - u(6) || y > bottom + u(6)) return null;
    if (Math.abs(x - toX(seconds)) <= u(6)) return "time";
    const s = Math.min(TIME_MAX, Math.max(0, toS(x)));
    const heatY = toY((heatW * s) / 1000);
    const totalY = toY(((heatW + workW) * s) / 1000);
    if (Math.abs(y - totalY) <= u(7)) return "internal";
    if (y <= bottom && y >= heatY && heatW > 0) return "heat";
    if (y < heatY && y >= totalY && workW > 0) return "work";
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const heatOn = activeKey === "heat" || activeKey === "heatPower";
    const workOn = activeKey === "work" || activeKey === "workPower";
    const sumOn = activeKey === "internal" || activeKey === "temperature";
    const dim = (on: boolean) => (activeKey && !on && (heatOn || workOn || sumOn) ? 0.35 : 1);

    // ---- The cup ----
    const level = cup.top + u(10);
    ctx.fillStyle = hexToRgba(tokens.blue, 0.18);
    ctx.fillRect(cup.cx - cup.half, level, cup.half * 2, cup.bottom - level);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(2);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(cup.cx - cup.half, cup.top);
    ctx.lineTo(cup.cx - cup.half, cup.bottom);
    ctx.lineTo(cup.cx + cup.half, cup.bottom);
    ctx.lineTo(cup.cx + cup.half, cup.top);
    ctx.stroke();
    if (state.boiling) {
      ctx.fillStyle = hexToRgba(tokens.textBright, 0.55);
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(cup.cx - cup.half * 0.7 + i * cup.half * 0.35, level + u(8) + ((i * 7) % 3) * u(9), u(2.5), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // The stirrer: work comes in down its shaft
    ctx.globalAlpha = dim(workOn);
    ctx.strokeStyle = workW > 0 ? tokens.cyan : tokens.axes;
    ctx.lineWidth = u(workOn ? 3 : 2);
    strokeLine(ctx, cup.cx, stirTop, cup.cx, cup.bottom - u(18));
    strokeLine(ctx, cup.cx - cup.half * 0.55, cup.bottom - u(18), cup.cx + cup.half * 0.55, cup.bottom - u(18));
    strokeLine(ctx, cup.cx - cup.half * 0.55, cup.bottom - u(26), cup.cx - cup.half * 0.55, cup.bottom - u(10));
    strokeLine(ctx, cup.cx + cup.half * 0.55, cup.bottom - u(26), cup.cx + cup.half * 0.55, cup.bottom - u(10));
    if (workW > 0) {
      const size = u(8 + (workW / POWER_MAX) * 14);
      drawArrow(ctx, cup.cx + u(12), stirTop, cup.cx + u(12), stirTop + size + u(8), tokens.cyan, u(2 + (workW / POWER_MAX) * 2), u(8));
    }
    drawLabel(ctx, t("workLabel"), cup.cx, stirTop - u(10), {
      ...small,
      color: workW > 0 ? tokens.cyan : tokens.textLabel,
      align: "center",
      direction: "inherit",
    });
    ctx.globalAlpha = 1;

    // The heater: heat comes in through the bottom
    ctx.globalAlpha = dim(heatOn);
    ctx.strokeStyle = heatW > 0 ? tokens.amber : tokens.axes;
    ctx.lineWidth = u(heatOn ? 4 : 3);
    strokeLine(ctx, cup.cx - cup.half, flameY, cup.cx + cup.half, flameY);
    if (heatW > 0) {
      const size = u(6 + (heatW / POWER_MAX) * 12);
      for (const dx of [-0.5, 0, 0.5]) {
        drawArrow(ctx, cup.cx + dx * cup.half, flameY - u(4), cup.cx + dx * cup.half, flameY - u(4) - size, tokens.amber, u(1.5 + (heatW / POWER_MAX) * 1.5), u(6));
      }
    }
    drawLabel(ctx, t("heatLabel"), cup.cx, flameY + u(14), {
      ...small,
      color: heatW > 0 ? tokens.amber : tokens.textLabel,
      align: "center",
      direction: "inherit",
    });
    ctx.globalAlpha = 1;

    // The thermometer reading, on the water
    drawLabel(ctx, `${state.temperatureC.toFixed(1)} °C`, cup.cx, (level + cup.bottom) / 2 - u(10), {
      bounds,
      color: tokens.textBright,
      font: tokens.fontHudLarge,
      align: "center",
      plate: tokens.bg1,
      scale: tokens.scale,
    });
    if (activeKey === "temperature") {
      drawFocusRing(ctx, cup.cx, (level + cup.bottom) / 2 - u(10), u(30), tokens.mint, tokens.scale);
    }

    // ---- The graph ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    for (const kj of ENERGY_TICKS.slice(1)) strokeLine(ctx, left, toY(kj), right, toY(kj));
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, left, top, left, bottom);
    strokeLine(ctx, left, bottom, right, bottom);
    strokeLine(ctx, right, top, right, bottom);
    for (const kj of ENERGY_TICKS) {
      drawLabel(ctx, String(kj), left - u(6), toY(kj), { ...small, align: "right" });
    }
    for (const c of TEMPERATURE_TICKS) {
      const y = toY(energyAtTemperature(c));
      strokeLine(ctx, right, y, right + u(4), y);
      drawLabel(ctx, String(c), right + u(7), y, small);
    }
    for (let m = 0; m <= 10; m += 2) {
      const x = toX(m * 60);
      strokeLine(ctx, x, bottom, x, bottom + u(4));
      drawLabel(ctx, String(m), x, bottom + u(14), { ...small, align: "center" });
    }
    // On a phone the name of the axis starts over the cup, clear of the second scale.
    drawLabel(ctx, t("energyAxis"), width < u(420) ? u(8) : left - u(30), u(13), { ...small, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" });
    drawLabel(ctx, "°C", right + u(7), u(13), { ...small, color: tokens.textDim, font: tokens.fontLabel });
    drawLabel(ctx, t("timeAxis"), right, bottom + u(27), { ...small, color: tokens.textDim, align: "right", direction: "inherit" });

    // Heat at the bottom, work stacked on it, up to the chosen time
    const xNow = toX(seconds);
    const heatNow = toY(state.heatJ / 1000);
    const totalNow = toY(state.internalJ / 1000);
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, top, right - left, bottom - top);
    ctx.clip();
    ctx.fillStyle = hexToRgba(tokens.amber, 0.3 * dim(heatOn) + (heatOn ? 0.15 : 0));
    ctx.beginPath();
    ctx.moveTo(left, bottom);
    ctx.lineTo(xNow, heatNow);
    ctx.lineTo(xNow, bottom);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.3 * dim(workOn) + (workOn ? 0.15 : 0));
    ctx.beginPath();
    ctx.moveTo(left, bottom);
    ctx.lineTo(xNow, totalNow);
    ctx.lineTo(xNow, heatNow);
    ctx.closePath();
    ctx.fill();
    // The lines carried on to the end of the axis
    ctx.setLineDash([u(4), u(3)]);
    ctx.lineWidth = u(1.25);
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.8 * dim(heatOn));
    strokeLine(ctx, left, bottom, toX(TIME_MAX), toY((heatW * TIME_MAX) / 1000));
    ctx.setLineDash([]);
    ctx.strokeStyle = hexToRgba(tokens.mint, dim(sumOn));
    ctx.lineWidth = u(sumOn ? 3 : 2);
    strokeLine(ctx, left, bottom, toX(TIME_MAX), toY(((heatW + workW) * TIME_MAX) / 1000));
    ctx.restore();

    // Where the water boils
    const boilY = toY(BOIL_KJ);
    ctx.strokeStyle = hexToRgba(tokens.textBright, 0.55);
    ctx.lineWidth = u(1.25);
    ctx.setLineDash([u(2), u(3)]);
    strokeLine(ctx, left, boilY, right, boilY);
    ctx.setLineDash([]);
    drawLabel(ctx, t("boils"), left + u(6), boilY - u(9), { ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, direction: "inherit" });

    // The chosen moment
    const timeOn = activeKey === "time";
    ctx.strokeStyle = timeOn ? tokens.textBright : hexToRgba(tokens.textBright, 0.5);
    ctx.lineWidth = u(timeOn ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    strokeLine(ctx, xNow, top, xNow, bottom);
    ctx.setLineDash([]);
    if (heatW > 0 && workW > 0) hollowDot(ctx, xNow, heatNow, u(3.5), tokens.amber, tokens.bg1, u(1.75));
    ctx.fillStyle = tokens.mint;
    ctx.beginPath();
    ctx.arc(xNow, Math.max(top, totalNow), u(5), 0, Math.PI * 2);
    ctx.fill();

    // Measurement at the pointer, on the line of the sum
    if (pointer && pointer.x >= left && pointer.x <= right && pointer.y >= top && pointer.y <= bottom) {
      const s = toS(pointer.x);
      const kj = ((heatW + workW) * s) / 1000;
      const y = Math.max(top, toY(kj));
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, left, y, pointer.x, y);
      strokeLine(ctx, pointer.x, y, pointer.x, bottom);
      ctx.setLineDash([]);
      hollowDot(ctx, pointer.x, y, u(4), tokens.mint, tokens.bg1, u(2));
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, kj.toFixed(1), left - u(2), y, { ...plate, color: tokens.mint, align: "right" });
      drawLabel(ctx, minutes(s), pointer.x, bottom + u(14), { ...plate, color: tokens.textBright, align: "center" });
    }
  });

  const kj = (joules: number) => `${(joules / 1000).toFixed(1)} kJ`;
  const preset = (heat: number, work: number) => {
    setHeatW(heat);
    setWorkW(work);
  };

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("heat"), value: kj(state.heatJ), color: "var(--color-amber)", guideKey: "heat" },
              { label: t("work"), value: kj(state.workJ), color: "var(--color-cyan)", guideKey: "work" },
              { label: t("internal"), value: kj(state.internalJ), color: "var(--color-mint)", guideKey: "internal" },
              {
                label: t("temperature"),
                value: state.boiling ? t("boiling", { value: state.temperatureC.toFixed(1) }) : `${state.temperatureC.toFixed(1)} °C`,
                guideKey: "temperature",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("heatPower")} guideKey="heatPower" value={heatW} min={0} max={POWER_MAX} step={5} onChange={setHeatW} display={`${heatW} W`} />
          <SceneSlider label={t("workPower")} guideKey="workPower" value={workW} min={0} max={POWER_MAX} step={5} onChange={setWorkW} display={`${workW} W`} />
          <SceneSlider label={t("time")} guideKey="time" value={seconds} min={0} max={TIME_MAX} step={10} onChange={setSeconds} display={`${minutes(seconds)} min`} />
          <LinkedRow guideKey="preset">
            <Button active={heatW === 100 && workW === 0} onClick={() => preset(100, 0)}>
              {t("onlyHeat")}
            </Button>
            <Button active={heatW === 0 && workW === 100} onClick={() => preset(0, 100)}>
              {t("onlyWork")}
            </Button>
            <Button active={heatW === 50 && workW === 50} onClick={() => preset(50, 50)}>
              {t("half")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
