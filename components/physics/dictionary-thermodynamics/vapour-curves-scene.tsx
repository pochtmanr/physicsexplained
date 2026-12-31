"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { ZERO_C, boilingPointOf, vapourPressureOf } from "@/lib/physics/thermodynamics/dictionary-m7-1";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawCurve, drawPlate, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";

const NAMES = ["ether", "ethanol", "water"] as const;
type Name = (typeof NAMES)[number];
const DASH: Record<Name, number[]> = { ether: [7, 3], ethanol: [2, 3], water: [] };
const P_TOP = 160;
const T_TOP = 120;

const kPa = (name: Name, c: number) => vapourPressureOf(name, c + ZERO_C) / 1000;
const boilsC = (name: Name, p: number) => boilingPointOf(name, p * 1000) - ZERO_C;

/**
 * Vapour pressure, dictionary figure: the measured curves of three liquids and
 * the pressure of the air as a level line. Where they cross, the liquid boils.
 */
export function VapourCurvesScene() {
  const t = useTranslations("scenes.vapourCurves");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 300, initialWidth: 620, fullView: "fill",
  });
  const [outside, setOutside] = useState(101);
  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(42), right: width - u(16), top: u(30), bottom: height - u(40), x: [0, T_TOP], y: [0, P_TOP] };
  const color: Record<Name, string> = { ether: tokens.amber, ethanol: tokens.magenta, water: tokens.blue };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const near = NAMES.map((name) => {
      // Distance across the curve: the smaller of the two axis distances.
      const p = ((plot.bottom - y) / (plot.bottom - plot.top)) * P_TOP;
      const dy = Math.abs(y - toY(plot, kPa(name, fromX(plot, x))));
      const dx = p > 1 ? Math.abs(x - toX(plot, boilsC(name, p))) : Infinity;
      return { name, d: Math.min(dx, dy) };
    }).sort((a, b) => a.d - b.d)[0];
    if (near.d < u(9)) return near.name;
    return Math.abs(y - toY(plot, outside)) < u(8) ? "outside" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const focused = NAMES.some((n) => n === activeKey);
    drawAxes(ctx, tokens, plot, { bounds, xTicks: ticks(0, T_TOP, 20), yTicks: ticks(0, 150, 50), title: t("pressureAxis"), xTitle: t("temperatureAxis") });

    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(activeKey === "outside" ? 2.6 : 1.3);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, plot.left, toY(plot, outside), plot.right, toY(plot, outside));
    ctx.setLineDash([]);

    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale } as const;
    for (const name of NAMES) {
      const on = activeKey === name;
      ctx.globalAlpha = focused && !on ? 0.35 : 1;
      ctx.strokeStyle = color[name];
      ctx.lineWidth = u(on ? 3 : 2);
      ctx.setLineDash(DASH[name].map(u));
      drawCurve(ctx, plot, 0, Math.min(T_TOP, boilsC(name, P_TOP)), (c) => kPa(name, c));
      ctx.setLineDash([]);
      const b = boilsC(name, outside);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      strokeLine(ctx, toX(plot, b), toY(plot, outside), toX(plot, b), plot.bottom);
      ctx.setLineDash([]);
      hollowDot(ctx, toX(plot, b), toY(plot, outside), u(on ? 6.5 : 5), color[name], tokens.bg1, u(2.5));
      ctx.globalAlpha = 1;
    }
    for (const name of NAMES) {
      const X = toX(plot, boilsC(name, P_TOP));
      placeLabel(
        ctx, t(name),
        [{ x: X + u(4), y: plot.top + u(8) }, { x: X - u(12), y: plot.top + u(8), align: "right" }, { x: X - u(12), y: plot.top + u(24), align: "right" }],
        { ...plate, color: color[name], direction: "inherit" }, taken,
      );
      const b = boilsC(name, outside);
      placeLabel(
        ctx, `${b.toFixed(0)} °C`,
        [{ x: toX(plot, b), y: plot.bottom - u(11), align: "center" }, { x: toX(plot, b), y: plot.bottom - u(27), align: "center" }],
        { ...plate, color: color[name] }, taken,
      );
    }
    if (pointer && focused && inPlot(plot, pointer.x, pointer.y)) {
      const name = activeKey as Name;
      const p = Math.max(1, ((plot.bottom - pointer.y) / (plot.bottom - plot.top)) * P_TOP);
      const c = Math.max(0, boilsC(name, p));
      drawPlate(ctx, tokens, plot, c, kPa(name, c), `${c.toFixed(0)} °C, ${kPa(name, c).toPrecision(3)} kPa`, color[name], bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("outside"), value: `${outside} kPa`, guideKey: "outside" },
            { label: t("etherBoils"), value: `${boilsC("ether", outside).toFixed(1)} °C`, color: "var(--color-amber)", guideKey: "ether" },
            { label: t("ethanolBoils"), value: `${boilsC("ethanol", outside).toFixed(1)} °C`, color: "var(--color-magenta)", guideKey: "ethanol" },
            { label: t("waterBoils"), value: `${boilsC("water", outside).toFixed(1)} °C`, color: "var(--color-blue)", guideKey: "water" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("setOutside")} guideKey="setOutside" value={outside} min={30} max={150} step={1} onChange={setOutside} display={`${outside} kPa`}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
