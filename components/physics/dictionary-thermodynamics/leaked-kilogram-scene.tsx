"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { LEAKS, LEAK_FLUIDS, carbonDioxideEquivalent, leftInAir, type LeakFluid } from "@/lib/physics/thermodynamics/dictionary-m8a-2";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, drawPoint, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";

const YEARS = 200;
const DASH: Record<LeakFluid, number[]> = { r12: [], r134a: [8, 4], r32: [2, 4], propane: [10, 3, 2, 3] };
/** Where the name of each curve stands, years. */
const NAME_AT: Record<LeakFluid, number> = { r12: 90, r134a: 24, r32: 9, propane: 0.5 };

const percent = (v: number) => (v >= 0.0995 ? `${(100 * v).toFixed(0)} %` : v >= 0.001 ? `${(100 * v).toFixed(1)} %` : "< 0.1 %");
const mass = (grams: number) =>
  grams >= 1000 ? `${(grams / 1000).toLocaleString("en-US", { maximumFractionDigits: grams < 1e5 ? 1 : 0 })} kg` : `${Number(grams.toPrecision(2))} g`;

/**
 * Refrigerant, dictionary figure: how much of a leak is still in the air after
 * some years, and the mass of carbon dioxide that would warm as much.
 */
export function LeakedKilogramScene() {
  const t = useTranslations("scenes.leakedRefrigerant");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.55, maxHeight: 380, minHeight: 290, initialWidth: 620, fullView: "fill" });
  const [fluid, setFluid] = useState<LeakFluid>("r134a");
  const [years, setYears] = useState(20);
  const [charge, setCharge] = useState(100);
  const left = leftInAir(fluid, years);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(42), right: width - u(16), top: u(30), bottom: height - u(40), x: [0, YEARS], y: [0, 105] };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    if (Math.hypot(x - toX(plot, years), y - toY(plot, 100 * left)) < u(10)) return "left";
    const at = fromX(plot, x);
    const share = (plot.bottom - y) / (plot.bottom - plot.top) * 1.05;
    const across = share > 0.001 ? Math.abs(x - toX(plot, -LEAKS[fluid].lifetime * Math.log(Math.min(1, share)))) : Infinity;
    return Math.min(across, Math.abs(y - toY(plot, 100 * leftInAir(fluid, at)))) < u(9) ? "fluid" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, { bounds, xTicks: ticks(0, YEARS, 50), yTicks: ticks(0, 100, 25), title: t("shareAxis"), xTitle: t("yearsAxis") });
    for (const f of [...LEAK_FLUIDS.filter((k) => k !== fluid), fluid]) {
      const mine = f === fluid;
      ctx.strokeStyle = mine ? tokens.cyan : hexToRgba(tokens.textDim, 0.6);
      ctx.lineWidth = u(mine ? (activeKey === "fluid" ? 3.2 : 2.4) : 1.4);
      ctx.setLineDash(DASH[f].map(u));
      ctx.beginPath();
      // Steps in equal shares of the time constant near the start, so that short lives are drawn too.
      for (let i = 0; i <= 200; i++) {
        const at = YEARS * (i / 200) ** 3;
        if (i === 0) ctx.moveTo(toX(plot, 0), toY(plot, 100));
        else ctx.lineTo(toX(plot, at), toY(plot, 100 * leftInAir(f, at)));
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }
    drawPoint(ctx, tokens, plot, years, 100 * left, tokens.magenta, activeKey === "left");
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale, direction: "inherit" as const };
    for (const f of [fluid, ...LEAK_FLUIDS.filter((k) => k !== fluid)]) {
      const at = NAME_AT[f];
      const [x, y] = [toX(plot, at), toY(plot, 100 * leftInAir(f, at))];
      placeLabel(ctx, t(`fluids.${f}`), [8, 24, 40, -14, 56].map((d) => ({ x: x + u(8), y: y - u(d) })), { ...plate, color: f === fluid ? tokens.cyan : tokens.textLabel }, taken);
    }
    if (pointer && activeKey === "fluid") {
      const at = fromX(plot, pointer.x);
      drawPlate(ctx, tokens, plot, at, 100 * leftInAir(fluid, at), `${at.toFixed(0)} ${t("yearsShort")}, ${percent(leftInAir(fluid, at))}`, tokens.cyan, bounds);
    }
  });

  const life = LEAKS[fluid].lifetime;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("left"), value: percent(left), color: "var(--color-magenta)", guideKey: "left" },
            { label: t("lifetime"), value: <span dir="auto">{life < 1 ? t("days", { n: Math.round(life * 365) }) : t("years", { n: life })}</span>, guideKey: "lifetime" },
            { label: t("warming"), value: `× ${LEAKS[fluid].gwp.toLocaleString("en-US")}`, guideKey: "warming" },
            { label: t("counts"), value: mass(carbonDioxideEquivalent(fluid, charge)), color: "var(--color-amber)", guideKey: "counts" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <OptionRow guideKey="fluid" label={t("fluid")} options={LEAK_FLUIDS.map((k) => ({ key: k, label: t(`fluids.${k}`) }))} value={fluid} onChange={setFluid} />
        <SceneSlider label={t("setYears")} guideKey="setYears" value={years} min={0} max={YEARS} step={1} onChange={setYears} display={t("years", { n: years })} />
        <SceneSlider label={t("charge")} guideKey="charge" value={charge} min={50} max={2000} step={50} onChange={setCharge} display={mass(charge)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
