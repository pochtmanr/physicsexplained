"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { LIQUIDS, ZERO_C, latentFromTwoPoints, vapourPressureOf } from "@/lib/physics/thermodynamics/dictionary-m7-1";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, fromX, tenTo } from "./m43-kit";

const NAMES = ["acetone", "ethanol", "water", "mercury"] as const;
type Name = (typeof NAMES)[number];
const T_MIN = 25;
const T_MAX = 95;
/** The axis runs in 1000/T, so that equal steps are equal steps of 1/T. */
const X_RANGE = [2.65, 3.4] as const;
const inverse = (c: number) => 1000 / (c + ZERO_C);
const celsius = (x: number) => 1000 / x - ZERO_C;
const logP = (name: Name, c: number) => Math.log10(vapourPressureOf(name, c + ZERO_C));

const pressureText = (pa: number) => (pa >= 1000 ? `${(pa / 1000).toPrecision(3)} kPa` : `${Number(pa.toPrecision(3))} Pa`);

/**
 * Clausius–Clapeyron relation, dictionary figure: vapour pressure on a
 * logarithmic scale against 1/T. Every liquid gives a line that is nearly
 * straight, and its steepness is the latent heat divided by R.
 */
export function LatentHeatLineScene() {
  const t = useTranslations("scenes.latentHeatLine");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 420, minHeight: 310, initialWidth: 620, fullView: "fill",
  });
  const [liquid, setLiquid] = useState<Name>("water");
  const [low, setLow] = useState(30);
  const [high, setHigh] = useState(90);
  const latent = latentFromTwoPoints(liquid, low + ZERO_C, high + ZERO_C);
  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(42), right: width - u(16), top: u(30), bottom: height - u(40), x: X_RANGE, y: [-1, 6] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const near = (c: number) => Math.hypot(x - toX(plot, inverse(c)), y - toY(plot, logP(liquid, c))) < u(11);
    if (near(low)) return "low";
    if (near(high)) return "high";
    return Math.abs(y - toY(plot, logP(liquid, celsius(fromX(plot, x))))) < u(9) ? "latent" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: [2.8, 3, 3.2, 3.4].map((at) => ({ at, text: at.toFixed(1) })),
      yTicks: [0, 2, 4, 6].map((at) => ({ at, text: tenTo(at) })),
      title: t("pressureAxis"),
      xTitle: t("inverseAxis"),
    });
    for (const name of NAMES) {
      const on = name === liquid;
      ctx.globalAlpha = on ? 1 : 0.45;
      ctx.strokeStyle = on ? tokens.cyan : tokens.textDim;
      ctx.lineWidth = u(on ? (activeKey === "latent" || activeKey === "liquid" ? 3.2 : 2.2) : 1.3);
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const c = T_MIN + ((T_MAX - T_MIN) * i) / 60;
        ctx.lineTo(toX(plot, inverse(c)), toY(plot, logP(name, c)));
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // The slope triangle between the two chosen points.
    const a = { x: toX(plot, inverse(low)), y: toY(plot, logP(liquid, low)) };
    const b = { x: toX(plot, inverse(high)), y: toY(plot, logP(liquid, high)) };
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "latent" ? 2 : 1.2);
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, a.x, a.y, a.x, b.y);
    strokeLine(ctx, a.x, b.y, b.x, b.y);
    ctx.setLineDash([]);
    hollowDot(ctx, a.x, a.y, u(activeKey === "low" ? 7 : 5), tokens.blue, tokens.bg1, u(2.5));
    hollowDot(ctx, b.x, b.y, u(activeKey === "high" ? 7 : 5), tokens.magenta, tokens.bg1, u(2.5));

    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale } as const;
    for (const name of [liquid, ...NAMES.filter((n) => n !== liquid)]) {
      const Y = (c: number) => toY(plot, logP(name, c));
      const X = (c: number) => toX(plot, inverse(c));
      placeLabel(
        ctx, t(name),
        [
          { x: X(27), y: Y(27) + u(13), align: "right" },
          { x: X(27), y: Y(27) - u(16), align: "right" },
          { x: X(60), y: Y(60) + u(16), align: "center" },
        ],
        { ...plate, color: name === liquid ? tokens.cyan : tokens.textLabel, direction: "inherit" }, taken,
      );
    }
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const c = Math.min(T_MAX, Math.max(T_MIN, celsius(fromX(plot, pointer.x))));
      drawPlate(ctx, tokens, plot, inverse(c), logP(liquid, c), `${c.toFixed(0)} °C, ${pressureText(vapourPressureOf(liquid, c + ZERO_C))}`, tokens.cyan, bounds);
    }
  });

  const kJ = (v: number) => `${(v / 1000).toFixed(1)} kJ/mol`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("lowPressure"), value: pressureText(vapourPressureOf(liquid, low + ZERO_C)), color: "var(--color-blue)", guideKey: "low" },
            { label: t("highPressure"), value: pressureText(vapourPressureOf(liquid, high + ZERO_C)), color: "var(--color-magenta)", guideKey: "high" },
            { label: t("latent"), value: latent === null ? "—" : kJ(latent), color: "var(--color-amber)", guideKey: "latent" },
            { label: t("measured"), value: kJ(LIQUIDS[liquid].latent), guideKey: "measured" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="liquid" label={t("liquid")} options={NAMES.map((key) => ({ key, label: t(key) }))} value={liquid} onChange={setLiquid} />
        <SceneSlider label={t("setLow")} guideKey="setLow" value={low} min={25} max={55} step={1} onChange={setLow} display={`${low} °C`} />
        <SceneSlider label={t("setHigh")} guideKey="setHigh" value={high} min={60} max={95} step={1} onChange={setHigh} display={`${high} °C`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
