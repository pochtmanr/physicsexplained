"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  RUN_DROP_TIME,
  RUN_DURATION,
  RUN_FIT_TIMES,
  calorimeterRun,
} from "@/lib/physics/thermodynamics/calorimeter-run";

const T_MIN = 19.5;
const T_MAX = 26;
const T_TICKS = [20, 21, 22, 23, 24, 25, 26];
const TIME_TICKS = [0, 120, 240, 360, 480, 600];
/** Seconds between the readings drawn as dots. */
const READING_STEP = 30;
const SAMPLES = 240;

/**
 * A calorimetry run in a cup that leaks heat: the water's temperature against
 * time, the value it would have reached in a perfect cup, and the cooling
 * correction that follows the late readings back to the moment of the drop.
 */
export function CoolingCorrectionScene() {
  const t = useTranslations("scenes.coolingCorrection");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 360,
    minHeight: 300,
    fullView: "fill",
  });
  const [leak, setLeak] = useState(3);
  const [mixing, setMixing] = useState(25);

  const run = calorimeterRun({ mixingTime: mixing, leakPercentPerMinute: leak });

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(40), right: width - u(18), top: u(30), bottom: height - u(44) };
  const toX = (time: number) => plot.left + (time / RUN_DURATION) * (plot.right - plot.left);
  const toY = (temp: number) => plot.bottom - ((temp - T_MIN) / (T_MAX - T_MIN)) * (plot.bottom - plot.top);
  const fromX = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * RUN_DURATION;
  const inPlot = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const peakAt = { x: toX(run.peak.time), y: toY(run.peak.temperature) };
  const correctedAt = { x: toX(RUN_DROP_TIME), y: toY(run.corrected) };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    if (Math.hypot(x - correctedAt.x, y - correctedAt.y) <= u(10)) return "corrected";
    if (Math.hypot(x - peakAt.x, y - peakAt.y) <= u(10)) return "peak";
    if (Math.abs(y - toY(run.ideal)) <= u(6)) return "ideal";
    const time = fromX(x);
    if (time > RUN_DROP_TIME && Math.abs(y - toY(run.correctionAt(time))) <= u(7)) return "corrected";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const dim = (key: string) => activeKey !== null && activeKey !== key && ["peak", "corrected", "ideal"].includes(activeKey);
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const tick of T_TICKS) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(tick), plot.right, toY(tick));
      drawLabel(ctx, String(tick), plot.left - u(6), toY(tick), { ...small, align: "right" });
    }
    for (const tick of TIME_TICKS) {
      ctx.strokeStyle = tick === 0 ? tokens.axes : tokens.grid;
      line(toX(tick), plot.top, toX(tick), plot.bottom);
      drawLabel(ctx, String(tick), toX(tick), plot.bottom + u(12), { ...small, align: "center" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    drawLabel(ctx, t("temperatureAxis"), u(6), u(11), prose);
    drawLabel(ctx, t("timeAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), { ...prose, align: "center" });

    // ---- The moment of the drop ----
    ctx.strokeStyle = tokens.textLabel;
    ctx.setLineDash([u(2), u(4)]);
    line(toX(RUN_DROP_TIME), plot.top, toX(RUN_DROP_TIME), plot.bottom);
    ctx.setLineDash([]);
    drawLabel(ctx, t("drop"), toX(RUN_DROP_TIME) + u(5), plot.bottom - u(10), {
      ...prose,
      font: tokens.fontHudSmall,
      color: tokens.textLabel,
      plate: tokens.bg,
      scale: tokens.scale,
    });

    // ---- The value a perfect cup would reach ----
    ctx.strokeStyle = hexToRgba(tokens.mint, dim("ideal") ? 0.35 : 1);
    ctx.lineWidth = u(on("ideal") ? 2.5 : 1.5);
    ctx.setLineDash([u(6), u(4)]);
    line(toX(RUN_DROP_TIME), toY(run.ideal), plot.right, toY(run.ideal));
    ctx.setLineDash([]);
    drawLabel(ctx, t("idealLine"), plot.right - u(4), toY(run.ideal) - u(10), {
      ...prose,
      font: tokens.fontHudSmall,
      color: tokens.mint,
      align: "right",
    });

    // ---- The cooling curve followed back ----
    ctx.strokeStyle = hexToRgba(tokens.magenta, dim("corrected") ? 0.35 : 1);
    ctx.lineWidth = u(on("corrected") ? 2.5 : 1.5);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const time = RUN_DROP_TIME + (i / 60) * (RUN_DURATION - RUN_DROP_TIME);
      const x = toX(time);
      const y = toY(run.correctionAt(time));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // ---- The readings ----
    ctx.strokeStyle = hexToRgba(tokens.cyan, dim("peak") ? 0.35 : 1);
    ctx.lineWidth = u(2);
    ctx.beginPath();
    for (let i = 0; i <= SAMPLES; i++) {
      const time = (i / SAMPLES) * RUN_DURATION;
      const x = toX(time);
      const y = toY(run.at(time).water);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = tokens.cyan;
    for (let time = 0; time <= RUN_DURATION; time += READING_STEP) {
      const late = RUN_FIT_TIMES.includes(time);
      ctx.beginPath();
      ctx.arc(toX(time), toY(run.at(time).water), u(late ? 4 : 2.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.lineWidth = 1;

    // ---- Peak and corrected value ----
    const ring = (at: { x: number; y: number }, color: string, key: string, label: string, above: boolean) => {
      ctx.fillStyle = tokens.bg;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(at.x, at.y, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = 1;
      if (on(key)) drawFocusRing(ctx, at.x, at.y, u(10), color, tokens.scale);
      drawLabel(ctx, label, at.x + u(9), at.y + (above ? -u(12) : u(14)), {
        ...prose,
        font: tokens.fontHudSmall,
        color,
        plate: tokens.bg,
        scale: tokens.scale,
      });
    };
    // With no leak the three values coincide; one label is enough then.
    const apart = Math.abs(peakAt.y - correctedAt.y) > u(3) || Math.abs(peakAt.x - correctedAt.x) > u(40);
    if (apart) ring(peakAt, tokens.amber, "peak", t("peakPoint"), false);
    ring(correctedAt, tokens.magenta, "corrected", t("correctedPoint"), true);

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const time = fromX(pointer.x);
      const water = run.at(time).water;
      const y = toY(water);
      ctx.strokeStyle = tokens.cyan;
      ctx.setLineDash([u(4), u(3)]);
      line(pointer.x, y, pointer.x, plot.bottom);
      line(plot.left, y, pointer.x, y);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = 1;
      const plate = { ...small, color: tokens.cyan, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, time.toFixed(0), pointer.x, plot.bottom + u(12), { ...plate, align: "center" });
      drawLabel(ctx, water.toFixed(2), plot.left - u(4), y, { ...plate, align: "right" });
    }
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
          <SceneReadout
            items={[
              { label: t("peak"), value: `${run.peak.temperature.toFixed(2)} °C`, color: "var(--color-amber)", guideKey: "peak" },
              { label: t("corrected"), value: `${run.corrected.toFixed(2)} °C`, color: "var(--color-magenta)", guideKey: "corrected" },
              { label: t("ideal"), value: `${run.ideal.toFixed(2)} °C`, color: "var(--color-mint)", guideKey: "ideal" },
              { label: t("cPeak"), value: `${run.specificHeatFromPeak.toFixed(3)} J/(g·K)`, guideKey: "cPeak" },
              { label: t("cCorrected"), value: `${run.specificHeatCorrected.toFixed(3)} J/(g·K)`, guideKey: "cCorrected" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("leak")}
            value={leak}
            min={0}
            max={5}
            step={0.5}
            onChange={setLeak}
            display={t("leakValue", { percent: leak.toFixed(1) })}
            guideKey="leak"
          />
          <SceneSlider
            label={t("mixing")}
            value={mixing}
            min={5}
            max={40}
            step={5}
            onChange={setMixing}
            display={`${mixing} s`}
            guideKey="mixing"
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
