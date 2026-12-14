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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  condensationTemperature,
  idealGasPressure,
  vesselPressure,
  type GasName,
} from "@/lib/physics/thermodynamics/absolute-zero";
import { ABSOLUTE_ZERO_C } from "@/lib/physics/thermodynamics/thermometry";

const GASES = ["helium", "hydrogen", "nitrogen"] as const;
const CSS_COLOR: Record<GasName, string> = {
  helium: "var(--color-cyan)",
  hydrogen: "var(--color-mint)",
  nitrogen: "var(--color-amber)",
};
/** Ends of the temperature axis, °C. */
const T_LOW = -295;
const T_HIGH = 155;
/** Last temperature the curves are drawn for, °C. */
const T_END = 150;
/** Top of the pressure axis, bar. */
const P_TOP = 11;
const CELSIUS_TICKS = [-273, -200, -100, 0, 100] as const;
/** Points on the bend below the condensation temperature. */
const BEND_POINTS = 60;

const toKelvin = (celsius: number) => celsius - ABSOLUTE_ZERO_C;
const toCelsius = (kelvin: number) => kelvin + ABSOLUTE_ZERO_C;
const signed = (value: number, digits: number) => value.toFixed(digits).replace("-", "−");

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Pressure against temperature for three gases, each in its own closed
 * one-litre vessel. The lines differ in steepness with the amount of gas, but
 * extended past the point where the gas turns liquid they all meet at zero
 * pressure at −273.15 °C.
 */
export function GasToZeroScene() {
  const t = useTranslations("scenes.gasToZero");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 340,
    initialWidth: 640,
    fullView: "fill",
  });
  const [gas, setGas] = useState<GasName>("helium");
  const [amounts, setAmounts] = useState<Record<GasName, number>>({
    helium: 0.25,
    hydrogen: 0.17,
    nitrogen: 0.1,
  });
  const [celsius, setCelsius] = useState(20);

  const color: Record<GasName, string> = {
    helium: tokens.cyan,
    hydrogen: tokens.mint,
    nitrogen: tokens.amber,
  };
  const turns: Record<GasName, number> = {
    helium: condensationTemperature("helium", amounts.helium),
    hydrogen: condensationTemperature("hydrogen", amounts.hydrogen),
    nitrogen: condensationTemperature("nitrogen", amounts.nitrogen),
  };
  const pressureAt = (name: GasName, c: number) => vesselPressure(name, amounts[name], toKelvin(c));
  // The chosen gas is drawn last, on top of the others.
  const order = [...GASES.filter((g) => g !== gas), gas];

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const left = u(44);
  const right = width - u(12);
  const top = u(30);
  const bottom = height - u(42);
  const toX = (c: number) => left + ((c - T_LOW) / (T_HIGH - T_LOW)) * (right - left);
  const toT = (x: number) => T_LOW + ((x - left) / (right - left)) * (T_HIGH - T_LOW);
  const toY = (bar: number) => bottom - (bar / P_TOP) * (bottom - top);
  const zeroX = toX(ABSOLUTE_ZERO_C);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < left || x > right || y < top - u(8) || y > bottom + u(8)) return null;
    const turnX = toX(toCelsius(turns[gas]));
    const turnY = toY(idealGasPressure(amounts[gas], turns[gas]));
    if (Math.hypot(x - turnX, y - turnY) <= u(8) && x > zeroX + u(4)) return "liquid";
    if (Math.abs(x - zeroX) <= u(8)) return "zero";
    if (Math.abs(x - toX(celsius)) <= u(5)) return "temperature";
    const c = toT(x);
    const nearest = order
      .map((g) => ({ g, d: Math.abs(y - toY(pressureAt(g, c))) }))
      .reduce((a, b) => (b.d <= a.d ? b : a));
    return nearest.d <= u(12) ? nearest.g : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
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

    // Grid, axes and numbers: °C on the first row, kelvin on the second
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    for (let p = 2; p <= 10; p += 2) line(left, toY(p), right, toY(p));
    ctx.strokeStyle = tokens.axes;
    line(left, top, left, bottom);
    line(left, bottom, right, bottom);
    for (let p = 0; p <= 10; p += 2) {
      drawLabel(ctx, String(p), left - u(6), toY(p), { ...small, align: "right" });
    }
    for (const c of CELSIUS_TICKS) {
      const x = c === -273 ? zeroX : toX(c);
      line(x, bottom, x, bottom + u(4));
      drawLabel(ctx, signed(c, 0), x, bottom + u(14), { ...small, align: "center" });
      drawLabel(ctx, String(c + 273), x, bottom + u(29), { ...small, align: "center" });
    }
    drawLabel(ctx, "°C", left - u(8), bottom + u(14), { ...small, align: "right" });
    drawLabel(ctx, "K", left - u(8), bottom + u(29), { ...small, align: "right" });
    drawLabel(ctx, t("pressureAxis"), u(8), u(14), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });

    // Absolute zero
    const zeroOn = activeKey === "zero";
    ctx.strokeStyle = zeroOn ? tokens.textBright : hexToRgba(tokens.textBright, 0.55);
    ctx.lineWidth = u(zeroOn ? 2.5 : 1.25);
    line(zeroX, top, zeroX, bottom);

    const anyGas = GASES.some((g) => g === activeKey);
    for (const g of order) {
      const strong = anyGas ? g === activeKey : g === gas;
      const turn = toCelsius(turns[g]);
      const turnPressure = idealGasPressure(amounts[g], turns[g]);
      // The line as it would go on if the gas stayed a gas
      ctx.strokeStyle = hexToRgba(color[g], strong ? 0.9 : 0.6);
      ctx.lineWidth = u(strong ? 2 : 1.25);
      ctx.setLineDash([u(4), u(3)]);
      line(toX(turn), toY(turnPressure), zeroX, toY(0));
      ctx.setLineDash([]);
      // What a gauge would show
      ctx.strokeStyle = hexToRgba(color[g], strong ? 1 : 0.65);
      ctx.lineWidth = u(strong ? 3 : 2);
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(toX(T_END), toY(idealGasPressure(amounts[g], toKelvin(T_END))));
      ctx.lineTo(toX(turn), toY(turnPressure));
      for (let i = 1; i <= BEND_POINTS; i++) {
        const k = turns[g] * (1 - i / BEND_POINTS);
        ctx.lineTo(toX(toCelsius(k)), toY(vesselPressure(g, amounts[g], k)));
      }
      ctx.stroke();
    }
    for (const g of order) {
      const turn = toCelsius(turns[g]);
      const y = toY(idealGasPressure(amounts[g], turns[g]));
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = color[g];
      ctx.lineWidth = u(1.75);
      ctx.beginPath();
      ctx.arc(toX(turn), y, u(3.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (activeKey === "liquid" && g === gas) {
        drawFocusRing(ctx, toX(turn), y, u(9), color[g], tokens.scale);
      }
    }

    // The corner above the lines stays empty at every setting.
    drawLabel(ctx, "0 K = −273.15 °C", zeroX + u(6), top + u(9), {
      bounds,
      color: tokens.textBright,
      font: tokens.fontHudSmall,
      plate: tokens.bg1,
      scale: tokens.scale,
    });

    // The temperature of the three vessels
    const on = activeKey === "temperature";
    const x = toX(celsius);
    ctx.strokeStyle = on ? tokens.textBright : hexToRgba(tokens.textBright, 0.5);
    ctx.lineWidth = u(on ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line(x, toY(Math.max(...GASES.map((g) => pressureAt(g, celsius)))), x, bottom);
    ctx.setLineDash([]);
    for (const g of order) {
      ctx.fillStyle = color[g];
      ctx.beginPath();
      ctx.arc(x, toY(pressureAt(g, celsius)), u(g === gas ? 5.5 : 4), 0, Math.PI * 2);
      ctx.fill();
    }

    // Measurement at the pointer, on the curve it is nearest to
    if (pointer && pointer.x > zeroX && pointer.x <= toX(T_END) && pointer.y >= top && pointer.y <= bottom) {
      const g = GASES.find((name) => name === activeKey) ?? gas;
      const c = toT(pointer.x);
      const p = pressureAt(g, c);
      const y = toY(p);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(left, y, pointer.x, y);
      line(pointer.x, y, pointer.x, bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = color[g];
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = {
        bounds,
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      } as const;
      drawLabel(ctx, p.toFixed(2), left - u(2), y, { ...plate, color: color[g], align: "right" });
      for (const [text, row] of [
        [signed(c, 0), 14],
        [toKelvin(c).toFixed(0), 29],
      ] as const) {
        drawLabel(ctx, text, pointer.x, bottom + u(row), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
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
              ...GASES.map((g) => ({
                label: t(g),
                value: `${pressureAt(g, celsius).toFixed(2)} bar`,
                color: CSS_COLOR[g],
                guideKey: g,
              })),
              {
                label: t("zero"),
                value: "−273.15 °C",
                guideKey: "zero",
              },
              {
                label: t("liquid", { gas: t(gas) }),
                value: `${turns[gas].toFixed(1)} K`,
                color: CSS_COLOR[gas],
                guideKey: "liquid",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="gas">
            {GASES.map((g) => (
              <Button key={g} active={gas === g} aria-pressed={gas === g} onClick={() => setGas(g)}>
                <span
                  aria-hidden
                  className="inline-block size-2 rounded-full"
                  style={{ background: CSS_COLOR[g] }}
                />
                {t(g)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("amount", { gas: t(gas) })}
            guideKey="amount"
            value={amounts[gas]}
            min={0.08}
            max={0.3}
            step={0.01}
            onChange={(n) => setAmounts((a) => ({ ...a, [gas]: n }))}
            display={`${amounts[gas].toFixed(2)} mol`}
          />
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={celsius}
            min={-272}
            max={T_END}
            step={1}
            onChange={setCelsius}
            display={`${signed(celsius, 0)} °C`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
