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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { spreadLabels } from "@/lib/physics/thermodynamics/absolute-zero";
import {
  CALORIES,
  WATER_CP_MAX_C,
  WATER_CP_MIN_C,
  degreeCalorie,
  meanCalorieFromCurve,
  waterSpecificHeat,
  type CalorieKind,
} from "@/lib/physics/thermodynamics/heat-units";
import { LinkedRow, hollowDot, signed, strokeLine } from "./heat-kit";

/** Ends of the vertical axis, J per gram per degree. */
const Y_LOW = 4.172;
const Y_HIGH = 4.224;
const Y_TICKS = [4.18, 4.19, 4.2, 4.21, 4.22] as const;
const X_TICKS = [0, 20, 40, 60, 80, 100] as const;
/** The degree a calorie is named after, where it has one. */
const AT: Partial<Record<CalorieKind, number>> = { fifteen: 15, twenty: 20 };
const MEAN = meanCalorieFromCurve();

/**
 * How much heat warms one gram of water by one degree, against the
 * temperature at which the degree is taken. The curve is why "the calorie"
 * became five slightly different units, drawn as level lines.
 */
export function WaterCalorieCurveScene() {
  const t = useTranslations("scenes.waterCalorieCurve");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const [celsius, setCelsius] = useState(15);
  const [kind, setKind] = useState<CalorieKind>("thermochemical");

  const here = degreeCalorie(celsius);
  const chosen = CALORIES.find((c) => c.key === kind)!;

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const narrow = width < u(520);
  const left = u(46);
  const right = width - u(narrow ? 76 : 138);
  const top = u(30);
  const bottom = height - u(34);
  const toX = (c: number) => left + ((c - WATER_CP_MIN_C) / (WATER_CP_MAX_C - WATER_CP_MIN_C)) * (right - left);
  const toC = (x: number) => WATER_CP_MIN_C + ((x - left) / (right - left)) * (WATER_CP_MAX_C - WATER_CP_MIN_C);
  const toY = (j: number) => bottom - ((j - Y_LOW) / (Y_HIGH - Y_LOW)) * (bottom - top);
  // Names of the level lines, kept apart, in order from the top
  const sorted = [...CALORIES].sort((a, b) => b.joules - a.joules);
  const rows = spreadLabels(sorted.map((c) => toY(c.joules)), u(15), top + u(4), bottom - u(4));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < top - u(8) || y > bottom + u(8) || x < left - u(4)) return null;
    if (x > right) {
      const i = rows.findIndex((row) => Math.abs(y - row) <= u(7.5));
      return i >= 0 ? "named" : null;
    }
    if (Math.abs(x - toX(celsius)) <= u(6)) return "temperature";
    const c = Math.min(WATER_CP_MAX_C, Math.max(WATER_CP_MIN_C, toC(x)));
    if (Math.abs(y - toY(waterSpecificHeat(c))) <= u(9)) return "curve";
    if (Math.abs(y - toY(chosen.joules)) <= u(6)) return "named";
    if (Math.abs(y - toY(MEAN)) <= u(5)) return "mean";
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

    // Grid and axes
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
    for (const j of Y_TICKS) strokeLine(ctx, left, toY(j), right, toY(j));
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, left, top, left, bottom);
    strokeLine(ctx, left, bottom, right, bottom);
    for (const j of Y_TICKS) drawLabel(ctx, j.toFixed(2), left - u(6), toY(j), { ...small, align: "right" });
    for (const c of X_TICKS) {
      strokeLine(ctx, toX(c), bottom, toX(c), bottom + u(4));
      drawLabel(ctx, String(c), toX(c), bottom + u(14), { ...small, align: "center" });
    }
    drawLabel(ctx, t("yAxis"), u(8), u(13), { ...small, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" });
    drawLabel(ctx, t("xAxis"), right, bottom + u(27), { ...small, color: tokens.textDim, align: "right", direction: "inherit" });

    // The named calories: level lines, the chosen one strong
    sorted.forEach((c, i) => {
      const on = c.key === kind;
      const lit = on && activeKey === "named";
      const y = toY(c.joules);
      ctx.strokeStyle = hexToRgba(tokens.amber, on ? 1 : 0.4);
      ctx.lineWidth = u(lit ? 2.5 : on ? 1.75 : 1);
      ctx.setLineDash(c.exact ? [] : [u(5), u(3)]);
      strokeLine(ctx, left, y, right, y);
      ctx.setLineDash([]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(right, y);
      ctx.lineTo(right + u(6), rows[i]!);
      ctx.lineTo(right + u(10), rows[i]!);
      ctx.stroke();
      const name = narrow ? c.joules.toFixed(4) : `${t(`short.${c.key}`)}  ${c.joules.toFixed(4)}`;
      drawLabel(ctx, name, right + u(13), rows[i]!, {
        ...small,
        color: on ? tokens.amber : tokens.textLabel,
        direction: "inherit",
      });
      const at = AT[c.key];
      if (at !== undefined) hollowDot(ctx, toX(at), y, u(on ? 4 : 3), tokens.amber, tokens.bg1, u(1.5));
    });

    // The mean of the curve from 0 to 100 °C
    const meanOn = activeKey === "mean";
    ctx.strokeStyle = hexToRgba(tokens.mint, meanOn ? 1 : 0.6);
    ctx.lineWidth = u(meanOn ? 2 : 1);
    ctx.setLineDash([u(2), u(3)]);
    strokeLine(ctx, left, toY(MEAN), right, toY(MEAN));
    ctx.setLineDash([]);

    // The measured curve
    const curveOn = activeKey === "curve" || activeKey === "here";
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(curveOn ? 3 : 2);
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const c = (i / 200) * WATER_CP_MAX_C;
      const x = toX(c);
      const y = toY(waterSpecificHeat(c));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // The chosen degree: a band one degree wide and a dot on the curve
    const tempOn = activeKey === "temperature";
    const x = toX(celsius);
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.25);
    ctx.fillRect(toX(celsius - 0.5), toY(here), Math.max(1, toX(celsius + 0.5) - toX(celsius - 0.5)), bottom - toY(here));
    ctx.strokeStyle = tempOn ? tokens.textBright : hexToRgba(tokens.textBright, 0.5);
    ctx.lineWidth = u(tempOn ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    strokeLine(ctx, x, toY(here), x, bottom);
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(x, toY(here), u(5), 0, Math.PI * 2);
    ctx.fill();

    // Measurement at the pointer, on the curve
    if (pointer && pointer.x >= left && pointer.x <= right && pointer.y >= top && pointer.y <= bottom) {
      const c = toC(pointer.x);
      const j = waterSpecificHeat(c);
      const y = toY(j);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, left, y, pointer.x, y);
      strokeLine(ctx, pointer.x, y, pointer.x, bottom);
      ctx.setLineDash([]);
      hollowDot(ctx, pointer.x, y, u(4), tokens.cyan, tokens.bg1, u(2));
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, j.toFixed(4), left - u(2), y, { ...plate, color: tokens.cyan, align: "right" });
      drawLabel(ctx, c.toFixed(0), pointer.x, bottom + u(14), { ...plate, color: tokens.textBright, align: "center" });
    }
  });

  const percent = (ratio: number) => `${signed((ratio - 1) * 100, 2)} %`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("here", { celsius: celsius.toFixed(0) }), value: `${here.toFixed(4)} J`, color: "var(--color-cyan)", guideKey: "here" },
              { label: t(`names.${kind}`), value: `${chosen.joules.toFixed(4)} J`, color: "var(--color-amber)", guideKey: "named" },
              { label: t("difference"), value: percent(here / chosen.joules), guideKey: "difference" },
              { label: t("mean"), value: `${MEAN.toFixed(4)} J`, color: "var(--color-mint)", guideKey: "mean" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={celsius}
            min={1}
            max={99}
            step={1}
            onChange={setCelsius}
            display={`${celsius.toFixed(0)} °C`}
          />
          <LinkedRow guideKey="kind">
            {CALORIES.map((c) => (
              <Button key={c.key} active={kind === c.key} aria-pressed={kind === c.key} onClick={() => setKind(c.key)}>
                {t(`short.${c.key}`)}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
