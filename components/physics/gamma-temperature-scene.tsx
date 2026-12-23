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
import { GAMMA_GASES, gammaAt, type GammaGas } from "@/lib/physics/thermodynamics/gas-gamma";

/** Ends of the logarithmic temperature axis, K. */
const T_LO = 20;
const T_HI = 2500;
const T_TICKS = [20, 50, 100, 200, 500, 1000, 2000];
const G_LO = 1.1;
const G_HI = 1.75;
const G_TICKS = [1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7];
/** Lines for 3, 5 and 7 ways to hold energy: γ = (f + 2)/f. */
const WAYS = [3, 5, 7] as const;
const PRESETS = [50, 293, 1000] as const;
const GASES: readonly GammaGas[] = ["helium", "hydrogen", "nitrogen", "carbonDioxide"];
const COLOR_VAR: Record<GammaGas, string> = {
  helium: "var(--color-mint)",
  hydrogen: "var(--color-cyan)",
  nitrogen: "var(--color-amber)",
  carbonDioxide: "var(--color-magenta)",
};
const STEPS = 120;
const lerpLog = (f: number) => T_LO * Math.pow(T_HI / T_LO, f);
const fraction = (T: number) => Math.log(T / T_LO) / Math.log(T_HI / T_LO);

/**
 * The adiabatic exponent of four gases against temperature. Each new way of
 * holding energy that wakes up (turning, then vibrating) brings γ down.
 */
export function GammaTemperatureScene() {
  const t = useTranslations("scenes.gammaTemperature");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 420,
    minHeight: 320,
    fullView: "fill",
  });
  const [temperature, setTemperature] = useState(293);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(40), right: width - u(14), top: u(28), bottom: height - u(42) };
  const toX = (T: number) => plot.left + fraction(T) * (plot.right - plot.left);
  const toT = (x: number) => lerpLog((x - plot.left) / (plot.right - plot.left));
  const toY = (g: number) => plot.bottom - ((g - G_LO) / (G_HI - G_LO)) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  /** The curve nearest to a point, among the gases that exist at that temperature. */
  const nearest = (x: number, y: number): GammaGas => {
    const T = toT(x);
    const gap = (g: GammaGas) => Math.abs(y - toY(gammaAt(g, T)));
    return GASES.filter((g) => GAMMA_GASES[g].from <= T).reduce((best, g) => (gap(g) < gap(best) ? g : best));
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => (inPlot(x, y) ? nearest(x, y) : null));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const colors: Record<GammaGas, string> = {
      helium: tokens.mint,
      hydrogen: tokens.cyan,
      nitrogen: tokens.amber,
      carbonDioxide: tokens.magenta,
    };
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const g of G_TICKS) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(g), plot.right, toY(g));
      drawLabel(ctx, g.toFixed(1), plot.left - u(6), toY(g), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    for (const T of T_TICKS) {
      line(toX(T), plot.bottom, toX(T), plot.bottom + u(4));
      drawLabel(ctx, String(T), toX(T), plot.bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, t("gammaAxis"), u(6), plot.top - u(14), prose);
    drawLabel(ctx, t("temperatureAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), {
      ...prose,
      align: "center",
    });

    // ---- Counted ways to hold energy ----
    for (const f of WAYS) {
      const y = toY((f + 2) / f);
      ctx.strokeStyle = on("ways") ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(on("ways") ? 1.75 : 1);
      ctx.setLineDash([u(2), u(4)]);
      line(plot.left, y, plot.right, y);
      ctx.setLineDash([]);
      drawLabel(ctx, `f = ${f}`, plot.left + u(5), y - u(10), {
        ...small,
        color: on("ways") ? tokens.textBright : tokens.textLabel,
      });
    }

    // ---- Curves ----
    const focused = GASES.some(on);
    for (const gas of GASES) {
      const start = Math.max(0, fraction(GAMMA_GASES[gas].from));
      ctx.strokeStyle = focused && !on(gas) ? hexToRgba(colors[gas], 0.35) : colors[gas];
      ctx.lineWidth = u(on(gas) ? 3 : 2);
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const T = lerpLog(start + (i / STEPS) * (1 - start));
        const y = toY(gammaAt(gas, T));
        if (i === 0) ctx.moveTo(toX(T), y);
        else ctx.lineTo(toX(T), y);
      }
      ctx.stroke();
    }

    // ---- The chosen temperature ----
    const x = toX(temperature);
    const marked = on("temperature") || on("presets");
    ctx.strokeStyle = marked ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(marked ? 1.75 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line(x, plot.top, x, plot.bottom);
    ctx.setLineDash([]);
    for (const gas of GASES) {
      if (GAMMA_GASES[gas].from > temperature) continue;
      const y = toY(gammaAt(gas, temperature));
      ctx.fillStyle = colors[gas];
      ctx.beginPath();
      ctx.arc(x, y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      if (on(gas)) drawFocusRing(ctx, x, y, u(10), colors[gas], tokens.scale);
    }

    // ---- Names, each beside an open stretch of its curve ----
    const name = (gas: GammaGas, T: number, g: number, dx: number, dy: number, align: "left" | "center" | "right") =>
      drawLabel(ctx, t(`gases.${gas}`), toX(T) + u(dx), toY(g) + u(dy), {
        ...prose,
        color: colors[gas],
        align,
        plate: tokens.bg,
        scale: tokens.scale,
      });
    name("helium", 700, 5 / 3, 0, -12, "center");
    name("hydrogen", 130, gammaAt("hydrogen", 130), 10, -4, "left");
    name("nitrogen", 110, 1.4, 0, 13, "center");
    name("carbonDioxide", 300, 1.25, -10, 0, "right");

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const gas = nearest(pointer.x, pointer.y);
      const T = toT(pointer.x);
      const value = gammaAt(gas, T);
      const y = toY(value);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, y, pointer.x, y);
      line(pointer.x, y, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = colors[gas];
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const box = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, value.toFixed(2), plot.left - u(2), y, { ...box, color: colors[gas], align: "right" });
      drawLabel(ctx, T.toFixed(0), pointer.x, plot.bottom + u(13), {
        ...box,
        color: tokens.textBright,
        align: "center",
      });
    }
  });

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
          <SceneReadout
            items={GASES.map((gas) => ({
              label: t(`gases.${gas}`),
              value:
                GAMMA_GASES[gas].from <= temperature
                  ? `γ = ${gammaAt(gas, temperature).toFixed(2)}`
                  : t("notGas"),
              color: COLOR_VAR[gas],
              guideKey: gas,
            }))}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={fraction(temperature)}
            min={0}
            max={1}
            step={0.001}
            onChange={(f) => setTemperature(Math.round(lerpLog(f)))}
            display={`${temperature} K`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...presetLink}>
            {PRESETS.map((T) => (
              <Button key={T} active={temperature === T} aria-pressed={temperature === T} onClick={() => setTemperature(T)}>
                {t(`presets.${T}`)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
