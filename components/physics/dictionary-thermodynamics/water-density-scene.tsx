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
  WATER_DENSEST_C,
  WATER_MAX_DENSITY,
  waterDensity,
  waterExpansionCoefficient,
  waterVolumePerKilogram,
} from "@/lib/physics/thermodynamics/water-density";

/** The two views: the first ten degrees, where the maximum shows, and the whole range. */
const VIEWS = {
  near: { tMax: 10, tTicks: [0, 2, 4, 6, 8, 10], dMin: 999.65, dMax: 1000.0, dTicks: [999.7, 999.8, 999.9, 1000.0], digits: 1 },
  wide: { tMax: 40, tTicks: [0, 10, 20, 30, 40], dMin: 992, dMax: 1000.5, dTicks: [992, 994, 996, 998, 1000], digits: 0 },
} as const;
type View = keyof typeof VIEWS;
const SAMPLES = 160;

/**
 * Density of water against temperature. From 0 °C to 3.98 °C water shrinks as
 * it warms; above that it expands like other liquids.
 */
export function WaterDensityScene() {
  const t = useTranslations("scenes.waterDensity");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 360,
    minHeight: 300,
    fullView: "fill",
  });
  const [temperature, setTemperature] = useState(1);
  const [viewId, setViewId] = useState<View>("near");
  const view = VIEWS[viewId];

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(54), right: width - u(18), top: u(30), bottom: height - u(44) };
  const toX = (celsius: number) => plot.left + (celsius / view.tMax) * (plot.right - plot.left);
  const toY = (density: number) =>
    plot.bottom - ((density - view.dMin) / (view.dMax - view.dMin)) * (plot.bottom - plot.top);
  const fromX = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * view.tMax;
  const inPlot = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const densest = { x: toX(WATER_DENSEST_C), y: toY(WATER_MAX_DENSITY) };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    if (Math.abs(x - densest.x) <= u(8)) return "maximum";
    if (temperature <= view.tMax && Math.abs(x - toX(temperature)) <= u(8)) return "temperature";
    return "density";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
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

    // ---- The range in which water shrinks as it warms ----
    ctx.fillStyle = hexToRgba(tokens.amber, on("maximum") || on("beta") ? 0.16 : 0.08);
    ctx.fillRect(plot.left, plot.top, densest.x - plot.left, plot.bottom - plot.top);

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const tick of view.dTicks) {
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      line(plot.left, toY(tick), plot.right, toY(tick));
      drawLabel(ctx, tick.toFixed(view.digits), plot.left - u(6), toY(tick), { ...small, align: "right" });
    }
    for (const tick of view.tTicks) {
      ctx.strokeStyle = tick === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.35);
      line(toX(tick), plot.top, toX(tick), plot.bottom);
      drawLabel(ctx, String(tick), toX(tick), plot.bottom + u(12), { ...small, align: "center" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    drawLabel(ctx, t("densityAxis"), u(6), u(11), prose);
    drawLabel(ctx, t("temperatureAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), {
      ...prose,
      color: on("range") ? tokens.textBright : tokens.textDim,
      align: "center",
    });

    // ---- The densest point ----
    ctx.strokeStyle = on("maximum") ? tokens.amber : hexToRgba(tokens.amber, 0.8);
    ctx.lineWidth = u(on("maximum") ? 2 : 1.25);
    ctx.setLineDash([u(5), u(4)]);
    line(densest.x, plot.top, densest.x, plot.bottom);
    ctx.setLineDash([]);
    ctx.lineWidth = 1;
    drawLabel(ctx, `${WATER_DENSEST_C.toFixed(2)} °C`, densest.x + u(5), plot.bottom - u(10), {
      ...small,
      color: tokens.amber,
      plate: tokens.bg,
      scale: tokens.scale,
    });

    // ---- The curve ----
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("density") ? 3 : 2);
    ctx.beginPath();
    for (let i = 0; i <= SAMPLES; i++) {
      const celsius = (i / SAMPLES) * view.tMax;
      const x = toX(celsius);
      const y = toY(waterDensity(celsius));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.lineWidth = 1;

    // ---- Which way the water goes ----
    if (viewId === "near") {
      const y = plot.bottom - u(30);
      drawLabel(ctx, t("shrinks"), (plot.left + densest.x) / 2, y, {
        ...prose,
        font: tokens.fontHudSmall,
        color: tokens.amber,
        align: "center",
      });
      drawLabel(ctx, t("expands"), (densest.x + plot.right) / 2, y, {
        ...prose,
        font: tokens.fontHudSmall,
        color: tokens.textLabel,
        align: "center",
      });
    }

    // ---- The chosen temperature ----
    if (temperature <= view.tMax) {
      const x = toX(temperature);
      const y = toY(waterDensity(temperature));
      ctx.strokeStyle = on("temperature") ? tokens.textBright : tokens.textLabel;
      ctx.lineWidth = u(on("temperature") ? 1.75 : 1);
      ctx.setLineDash([u(3), u(3)]);
      line(x, y, x, plot.bottom);
      ctx.setLineDash([]);
      ctx.lineWidth = 1;
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(x, y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      if (on("density") || on("volume") || on("beta")) drawFocusRing(ctx, x, y, u(9), tokens.cyan, tokens.scale);
    }

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const celsius = Math.min(view.tMax, Math.max(0, fromX(pointer.x)));
      const density = waterDensity(celsius);
      const y = toY(density);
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
      drawLabel(ctx, celsius.toFixed(1), pointer.x, plot.bottom + u(12), { ...plate, align: "center" });
      drawLabel(ctx, density.toFixed(2), plot.left - u(4), y, { ...plate, align: "right" });
    }
  });

  const beta = waterExpansionCoefficient(temperature) * 1e6;
  const { props: rangeLink } = useFigureLinkTarget("range", "scene");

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
              { label: t("density"), value: `${waterDensity(temperature).toFixed(2)} kg/m³`, color: "var(--color-cyan)", guideKey: "density" },
              { label: t("volume"), value: `${waterVolumePerKilogram(temperature).toFixed(2)} cm³`, guideKey: "volume" },
              {
                label: "β",
                value: `${beta < 0 ? "−" : ""}${Math.abs(beta).toFixed(0)} × 10⁻⁶ /K`,
                color: beta < 0 ? "var(--color-amber)" : undefined,
                guideKey: "beta",
              },
              { label: t("maximum"), value: `${WATER_DENSEST_C.toFixed(2)} °C`, color: "var(--color-amber)", guideKey: "maximum" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            value={temperature}
            min={0}
            max={40}
            step={0.5}
            onChange={setTemperature}
            display={`${temperature.toFixed(1)} °C`}
            guideKey="temperature"
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...rangeLink}>
            {(["near", "wide"] as const).map((option) => (
              <Button key={option} active={viewId === option} aria-pressed={viewId === option} onClick={() => setViewId(option)}>
                {t(`views.${option}`)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
