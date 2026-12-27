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
import { THREE_R } from "@/lib/physics/thermodynamics/heat-capacity";
import {
  EINSTEIN_SOLIDS,
  ROOM_TEMPERATURE,
  einsteinMolarHeat,
  einsteinRatio,
  measuredMolarHeat,
  type EinsteinSolidId,
} from "@/lib/physics/thermodynamics/einstein-solid";

/** Ends and ticks of the two temperature axes: kelvin, and T/θ. */
const AXES = {
  kelvin: { max: 1000, ticks: [0, 200, 400, 600, 800, 1000] },
  reduced: { max: 4, ticks: [0, 1, 2, 3, 4] },
} as const;
type AxisMode = keyof typeof AXES;
const C_MAX = 30;
const C_TICKS = [0, 10, 20, 30];
const SAMPLES = 160;

/**
 * Molar heat capacity of four solids against temperature, from Einstein's
 * model. Lead is at 3R long before room temperature; diamond is still
 * climbing at 1000 K. Against T/θ the four curves are one curve.
 */
export function EinsteinSolidScene() {
  const t = useTranslations("scenes.einsteinSolid");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 360,
    minHeight: 300,
    fullView: "fill",
  });
  const [solidId, setSolidId] = useState<EinsteinSolidId>("diamond");
  const [temperature, setTemperature] = useState(300);
  const [mode, setMode] = useState<AxisMode>("kelvin");

  const solid = EINSTEIN_SOLIDS.find((s) => s.id === solidId)!;
  const axis = AXES[mode];

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(40), right: width - u(18), top: u(30), bottom: height - u(44) };
  /** Position on the temperature axis of a temperature of the given solid. */
  const axisValue = (kelvin: number, theta: number) => (mode === "kelvin" ? kelvin : kelvin / theta);
  const toX = (value: number) => plot.left + (value / axis.max) * (plot.right - plot.left);
  const toY = (c: number) => plot.bottom - (c / C_MAX) * (plot.bottom - plot.top);
  const fromX = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * axis.max;
  const inPlot = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= plot.top - u(8) && y <= plot.bottom;
  const measured = {
    x: toX(axisValue(ROOM_TEMPERATURE, solid.theta)),
    y: toY(measuredMolarHeat(solid.id)),
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    if (Math.hypot(x - measured.x, y - measured.y) <= u(10)) return "measured";
    if (Math.abs(y - toY(THREE_R)) <= u(7)) return "share";
    if (Math.abs(x - toX(axisValue(temperature, solid.theta))) <= u(8)) return "temperature";
    return "model";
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

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const tick of C_TICKS) {
      ctx.strokeStyle = tick === 0 ? tokens.axes : tokens.grid;
      line(plot.left, toY(tick), plot.right, toY(tick));
      drawLabel(ctx, String(tick), plot.left - u(6), toY(tick), { ...small, align: "right" });
    }
    for (const tick of axis.ticks) {
      ctx.strokeStyle = tick === 0 ? tokens.axes : tokens.grid;
      line(toX(tick), plot.top, toX(tick), plot.bottom);
      drawLabel(ctx, String(tick), toX(tick), plot.bottom + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, t("heatAxis"), u(6), u(11), prose);
    drawLabel(ctx, t(`axis.${mode}`), (plot.left + plot.right) / 2, plot.bottom + u(31), {
      ...prose,
      color: on("axis") ? tokens.textBright : tokens.textDim,
      align: "center",
    });

    // ---- Dulong and Petit's value ----
    ctx.strokeStyle = on("share") ? tokens.amber : hexToRgba(tokens.amber, 0.8);
    ctx.lineWidth = u(on("share") ? 2 : 1.25);
    ctx.setLineDash([u(5), u(4)]);
    line(plot.left, toY(THREE_R), plot.right, toY(THREE_R));
    ctx.setLineDash([]);
    drawLabel(ctx, `3R = ${THREE_R.toFixed(1)}`, plot.right - u(4), toY(THREE_R) - u(9), {
      ...small,
      color: tokens.amber,
      align: "right",
    });

    // ---- Curves: the others first, the chosen one on top ----
    const curve = (theta: number, chosen: boolean) => {
      ctx.strokeStyle = chosen ? tokens.cyan : hexToRgba(tokens.textMute, on("model") ? 0.35 : 0.7);
      ctx.lineWidth = u(chosen ? (on("model") ? 3 : 2) : 1.25);
      ctx.beginPath();
      for (let i = 0; i <= SAMPLES; i++) {
        const value = (i / SAMPLES) * axis.max;
        const kelvin = mode === "kelvin" ? value : value * theta;
        const x = toX(value);
        const y = toY(einsteinMolarHeat(kelvin, theta));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };
    // Against T/θ every solid has the same curve, so one line is enough.
    if (mode === "kelvin") for (const s of EINSTEIN_SOLIDS) if (s.id !== solid.id) curve(s.theta, false);
    curve(solid.theta, true);
    ctx.lineWidth = 1;

    // ---- Measured values at 25 °C ----
    for (const s of EINSTEIN_SOLIDS) {
      const chosen = s.id === solid.id;
      const x = toX(axisValue(ROOM_TEMPERATURE, s.theta));
      const y = toY(measuredMolarHeat(s.id));
      if (x > plot.right) continue;
      ctx.fillStyle = tokens.bg;
      ctx.strokeStyle = chosen ? tokens.magenta : tokens.textLabel;
      ctx.lineWidth = u(chosen ? 2 : 1.25);
      ctx.beginPath();
      ctx.arc(x, y, u(chosen ? 4.5 : 3.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = 1;
      if (chosen && on("measured")) drawFocusRing(ctx, x, y, u(9), tokens.magenta, tokens.scale);
      // Against T/θ the four points sit apart, so each can carry its name.
      if (mode === "reduced") {
        const below = s.id === "aluminium" || s.id === "diamond";
        drawLabel(ctx, t(`solids.${s.id}`), x + (s.id === "aluminium" ? -u(4) : u(4)), y + (below ? u(13) : -u(13)), {
          ...prose,
          font: tokens.fontHudSmall,
          color: chosen ? tokens.textBright : tokens.textLabel,
          align: s.id === "aluminium" ? "right" : "left",
          plate: tokens.bg,
          scale: tokens.scale,
        });
      }
    }

    // ---- The chosen temperature ----
    const here = axisValue(temperature, solid.theta);
    if (here <= axis.max) {
      const x = toX(here);
      const y = toY(einsteinMolarHeat(temperature, solid.theta));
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
      if (on("model") || on("reduced")) drawFocusRing(ctx, x, y, u(9), tokens.cyan, tokens.scale);
      if (mode === "kelvin") {
        const nearEnd = x > plot.right - u(70);
        // Under the curve there is room, except where the curve runs along the axis.
        const lift = y > plot.bottom - u(30) ? -u(14) : u(13);
        drawLabel(ctx, t(`solids.${solid.id}`), x + (nearEnd ? -u(9) : u(9)), y + lift, {
          ...prose,
          color: tokens.cyan,
          align: nearEnd ? "right" : "left",
          plate: tokens.bg,
          scale: tokens.scale,
        });
      }
    }

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y) && pointer.x > plot.left) {
      const value = fromX(pointer.x);
      const kelvin = mode === "kelvin" ? value : value * solid.theta;
      const c = einsteinMolarHeat(kelvin, solid.theta);
      const y = toY(c);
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
      drawLabel(ctx, mode === "kelvin" ? value.toFixed(0) : value.toFixed(2), pointer.x, plot.bottom + u(12), {
        ...plate,
        align: "center",
      });
      drawLabel(ctx, c.toFixed(1), plot.left - u(4), y, { ...plate, align: "right" });
    }
  });

  const model = einsteinMolarHeat(temperature, solid.theta);
  const { props: solidLink } = useFigureLinkTarget("solid", "scene");
  const { props: axisLink } = useFigureLinkTarget("axis", "scene");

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
              { label: t("model"), value: `${model.toFixed(1)} J/(mol·K)`, color: "var(--color-cyan)", guideKey: "model" },
              {
                label: t("share"),
                value: `${einsteinRatio(temperature, solid.theta).toFixed(2)} × 3R`,
                color: "var(--color-amber)",
                guideKey: "share",
              },
              {
                label: "T/θ",
                value: `${(temperature / solid.theta).toFixed(2)} (θ = ${solid.theta.toFixed(0)} K)`,
                guideKey: "reduced",
              },
              {
                label: t("measured"),
                value: `${measuredMolarHeat(solid.id).toFixed(1)} J/(mol·K)`,
                color: "var(--color-magenta)",
                guideKey: "measured",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            value={temperature}
            min={5}
            max={1000}
            step={5}
            onChange={setTemperature}
            display={`${temperature} K`}
            guideKey="temperature"
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...solidLink}>
            {EINSTEIN_SOLIDS.map((s) => (
              <Button key={s.id} active={s.id === solid.id} aria-pressed={s.id === solid.id} onClick={() => setSolidId(s.id)}>
                {t(`solidButtons.${s.id}`)}
              </Button>
            ))}
          </div>
          <div className="figure-link flex flex-wrap items-center gap-2" {...axisLink}>
            {(["kelvin", "reduced"] as const).map((option) => (
              <Button key={option} active={mode === option} aria-pressed={mode === option} onClick={() => setMode(option)}>
                {t(`modes.${option}`)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
