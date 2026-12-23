"use client";

import { useMemo, useRef, useState } from "react";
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
import {
  PUMP,
  pumpCompression,
  pumpStateAt,
  pumpStroke,
  sealedTemperature,
} from "@/lib/physics/thermodynamics/pump-stroke";

/** Ends of the temperature axis, °C. */
const T_MAX = 215;
const T_TICKS = [0, 50, 100, 150, 200];
const R_TICKS = [1, 1.5, 2, 2.5, 3];
/** Every stroke is shown in this many real seconds. */
const SHOWN_SECONDS = 3;
/** Stroke times, s: the ends of the slider (it is logarithmic) and the buttons. */
const T_FAST = 0.1;
const T_SLOW = 30;
const PRESETS = [
  ["fast", 0.1],
  ["steady", 1],
  ["slow", 30],
] as const;

const celsius = (kelvin: number) => kelvin - 273.15;
const seconds = (d: number) => (d < 1 ? d.toFixed(2) : d < 10 ? d.toFixed(1) : d.toFixed(0));

/**
 * FIG.07b — the bicycle pump. One stroke with the outlet shut. The time the
 * stroke takes decides how much of the heat escapes, and so where the
 * temperature runs between the adiabatic and the isothermal limit.
 */
export function BicyclePumpScene() {
  const t = useTranslations("scenes.bicyclePump");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 380,
    minHeight: 300,
    fullView: "fill",
  });
  const [duration, setDuration] = useState(0.3);
  const path = useMemo(() => pumpStroke(duration), [duration]);

  // ---- Layout: pump, thermometer on the temperature axis, graph ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: 0, right: width - u(14), top: u(30), bottom: height - u(44) };
  const barrelW = Math.min(Math.max(u(30), width * 0.09), u(90));
  const pumpX = Math.max(u(12) + Math.max(barrelW / 2, u(20)), width * 0.09);
  const thermX = pumpX + barrelW / 2 + u(56);
  plot.left = thermX + u(16);
  const top = u(12);
  const barrelH = (plot.bottom - top - u(12)) / (2 - 1 / PUMP.ratio);
  const barrelTop = plot.bottom - barrelH;
  const toY = (c: number) => plot.bottom - (c / T_MAX) * (plot.bottom - plot.top);
  const toX = (r: number) => plot.left + ((r - 1) / (PUMP.ratio - 1)) * (plot.right - plot.left);
  const toRatio = (x: number) => 1 + ((x - plot.left) / (plot.right - plot.left)) * (PUMP.ratio - 1);
  /** Fraction of the stroke at which the compression is r. */
  const toStroke = (r: number) => (1 - 1 / r) / (1 - 1 / PUMP.ratio);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const curves = {
    temperature: (r: number) => celsius(pumpStateAt(path, toStroke(r)).temperature),
    sealed: (r: number) => celsius(sealedTemperature(r)),
    room: () => celsius(PUMP.room),
  };
  type Curve = keyof typeof curves;
  const nearest = (x: number, y: number): Curve => {
    const r = toRatio(x);
    const gap = (c: Curve) => Math.abs(y - toY(curves[c](r)));
    return (["sealed", "room"] as const).reduce<Curve>((best, c) => (gap(c) < gap(best) ? c : best), "temperature");
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) return nearest(x, y);
    if (Math.abs(x - thermX) < u(12)) return "temperature";
    if (Math.abs(x - pumpX) < barrelW / 2 + u(6)) return y > barrelTop ? "pressure" : "stroke";
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const s = time / duration;
    const now = pumpStateAt(path, s);
    const nowC = celsius(now.temperature);
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Pump ----
    const warm = Math.min(1, Math.max(0, (now.temperature - PUMP.room) / (sealedTemperature(PUMP.ratio) - PUMP.room)));
    const pistonY = plot.bottom - barrelH / now.ratio;
    const left = pumpX - barrelW / 2;
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.1 + 0.12 * now.ratio * (1 - warm));
    ctx.fillRect(left, pistonY, barrelW, plot.bottom - pistonY);
    ctx.fillStyle = hexToRgba(tokens.red, 0.65 * warm);
    ctx.fillRect(left, pistonY, barrelW, plot.bottom - pistonY);
    ctx.strokeStyle = on("pressure") ? tokens.cyan : tokens.textDim;
    ctx.lineWidth = u(on("pressure") ? 3 : 2);
    ctx.beginPath();
    ctx.moveTo(left, barrelTop);
    ctx.lineTo(left, plot.bottom);
    ctx.lineTo(left + barrelW, plot.bottom);
    ctx.lineTo(left + barrelW, barrelTop);
    ctx.stroke();
    const metal = on("stroke") || on("presets") ? tokens.cyan : tokens.textDim;
    ctx.strokeStyle = metal;
    ctx.fillStyle = metal;
    ctx.lineWidth = u(3);
    const rod = barrelH * (1 - 1 / PUMP.ratio) + u(8);
    line(pumpX, pistonY, pumpX, pistonY - rod);
    ctx.fillRect(left + u(1), pistonY - u(6), barrelW - u(2), u(6));
    ctx.fillRect(pumpX - u(18), pistonY - rod - u(3), u(36), u(6));

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const c of T_TICKS) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(c), plot.right, toY(c));
      drawLabel(ctx, String(c), thermX - u(11), toY(c), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    for (const r of R_TICKS) {
      line(toX(r), plot.bottom, toX(r), plot.bottom + u(4));
      drawLabel(ctx, String(r), toX(r), plot.bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, t("temperatureAxis"), (thermX - u(24) + plot.right) / 2, plot.top - u(15), { ...prose, align: "center" });
    drawLabel(ctx, t("ratioAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), { ...prose, align: "center" });

    // ---- Thermometer, on the same temperature axis ----
    const mercury = tokens.red;
    ctx.strokeStyle = on("temperature") ? tokens.red : tokens.axes;
    ctx.lineWidth = u(on("temperature") ? 2 : 1);
    ctx.beginPath();
    ctx.arc(thermX, plot.top, u(4), Math.PI, 0);
    ctx.lineTo(thermX + u(4), plot.bottom + u(6));
    ctx.arc(thermX, plot.bottom + u(11), u(7), -0.9, Math.PI + 0.9);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = mercury;
    ctx.beginPath();
    ctx.arc(thermX, plot.bottom + u(11), u(5), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(thermX - u(2), toY(nowC), u(4), plot.bottom + u(8) - toY(nowC));

    // ---- Curves ----
    const focused = on("temperature") || on("sealed") || on("room");
    const stroke = (c: Curve, color: string, upTo: number, alpha = 1) => {
      ctx.strokeStyle = hexToRgba(color, focused && !on(c) ? 0.35 * alpha : alpha);
      ctx.lineWidth = u(on(c) ? 3 : 2);
      ctx.beginPath();
      const n = 80;
      for (let i = 0; i <= n; i++) {
        const r = 1 + (i / n) * (upTo - 1);
        if (i === 0) ctx.moveTo(toX(r), toY(curves[c](r)));
        else ctx.lineTo(toX(r), toY(curves[c](r)));
      }
      ctx.stroke();
    };
    ctx.setLineDash([u(6), u(4)]);
    stroke("sealed", tokens.amber, PUMP.ratio);
    stroke("room", tokens.cyan, PUMP.ratio);
    ctx.setLineDash([]);
    stroke("temperature", tokens.red, PUMP.ratio, 0.3);
    stroke("temperature", tokens.red, now.ratio);
    const plate = { plate: tokens.bg, scale: tokens.scale } as const;
    drawLabel(ctx, t("noEscape"), plot.left + u(6), toY(188), { ...prose, ...plate, color: tokens.amber });
    drawLabel(ctx, t("allEscapes"), plot.right, toY(celsius(PUMP.room)) + u(12), {
      ...prose,
      color: tokens.cyan,
      align: "right",
    });

    // ---- Now ----
    const x = toX(now.ratio);
    const y = toY(nowC);
    ctx.fillStyle = tokens.red;
    ctx.beginPath();
    ctx.arc(x, y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (on("temperature") || on("pressure")) drawFocusRing(ctx, x, y, u(10), tokens.red, tokens.scale);
    if (on("escaped")) {
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(3);
      line(x, y, x, toY(celsius(sealedTemperature(now.ratio))));
    }

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const c = nearest(pointer.x, pointer.y);
      const r = toRatio(pointer.x);
      const value = curves[c](r);
      const my = toY(value);
      const color = { temperature: tokens.red, sealed: tokens.amber, room: tokens.cyan }[c];
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, my, pointer.x, my);
      line(pointer.x, my, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, my, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const box = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, value.toFixed(0), thermX - u(8), my, { ...box, color, align: "right" });
      drawLabel(ctx, r.toFixed(2), pointer.x, plot.bottom + u(13), {
        ...box,
        color: tokens.textBright,
        align: "center",
      });
    }
  };

  const playback = useScenePlayback({
    elementRef: containerRef,
    draw,
    duration,
    rate: duration / SHOWN_SECONDS,
  });

  /** A new stroke time keeps the piston where it is. */
  const changeDuration = (next: number) => {
    playback.seek((playback.getTime() / duration) * next);
    setDuration(next);
  };

  const shown = pumpStateAt(path, playback.time / duration);
  const { props: presetLink } = useFigureLinkTarget("presets", "scene");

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
          <SceneControls playback={playback} scrub scrubKey="ratio" />
          <SceneReadout
            items={[
              {
                label: t("temperature"),
                value: `${celsius(shown.temperature).toFixed(0)} °C`,
                color: "var(--color-red)",
                guideKey: "temperature",
              },
              { label: t("pressure"), value: `${(shown.pressure / 1000).toFixed(0)} kPa`, guideKey: "pressure" },
              { label: t("ratio"), value: `${pumpCompression(playback.time / duration).toFixed(2)}×`, guideKey: "ratio" },
              {
                label: t("escaped"),
                value: `${(100 * shown.escaped).toFixed(0)}%`,
                color: "var(--color-mint)",
                guideKey: "escaped",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("stroke")}
            guideKey="stroke"
            value={Math.log10(duration)}
            min={Math.log10(T_FAST)}
            max={Math.log10(T_SLOW)}
            step={0.001}
            onChange={(v) => changeDuration(Math.min(T_SLOW, Math.max(T_FAST, 10 ** v)))}
            display={`${seconds(duration)} s`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...presetLink}>
            {PRESETS.map(([key, value]) => (
              <Button
                key={key}
                active={duration === value}
                aria-pressed={duration === value}
                onClick={() => {
                  changeDuration(value);
                  playback.replay();
                }}
              >
                {t(`presets.${key}`)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
