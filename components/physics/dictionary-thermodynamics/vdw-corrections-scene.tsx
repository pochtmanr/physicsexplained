"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, formatTick, hexToRgba, niceTicks, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { vdwBoyleTemperature, vdwGas } from "@/lib/physics/thermodynamics/compressibility-isotherms";
import { MAX_DENSITY, balanceDensity, corrections, temperatureRange } from "@/lib/physics/thermodynamics/dictionary-m5-2";
import { LINE_GASES, type LineGas } from "@/lib/physics/thermodynamics/gas-isobars";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawCurve, drawPlate, fromX } from "./m43-kit";

const SYMBOL: Record<LineGas, string> = { helium: "He", hydrogen: "H₂", nitrogen: "N₂", carbonDioxide: "CO₂" };
const START: Record<LineGas, number> = { helium: 12, hydrogen: 77, nitrogen: 300, carbonDioxide: 400 };
/** A pressure in bar with one more digit when it is small. */
const bar = (v: number) => (Math.abs(v) < 10 ? v.toFixed(2) : v.toFixed(1)).replace("-", "−");

/**
 * Van der Waals equation, dictionary figure: what each correction does to the
 * pressure as a gas is made denser, and where the two cancel.
 */
export function VdwCorrectionsScene() {
  const t = useTranslations("scenes.vdwCorrections");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 420, minHeight: 320, initialWidth: 640, fullView: "fill",
  });
  const [gas, setGas] = useState<LineGas>("nitrogen");
  const [kelvin, setKelvin] = useState(START.nitrogen);
  const [density, setDensity] = useState(4);
  const now = corrections(gas, kelvin, density);
  const balance = balanceDensity(gas, kelvin);
  const [low, high] = temperatureRange(gas);
  const top = 1.32 * corrections(gas, high, MAX_DENSITY).size;

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(38), right: width - u(14), top: u(32), bottom: height - u(40), x: [0, MAX_DENSITY], y: [0, top] };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const c = corrections(gas, kelvin, fromX(plot, x));
    const [a, b] = [Math.abs(y - toY(plot, c.size)), Math.abs(y - toY(plot, c.attraction))];
    if (Math.min(a, b) <= u(9)) return a <= b ? "size" : "attraction";
    return Math.abs(x - toX(plot, density)) <= u(7) ? "density" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const { ticks: yTicks, step } = niceTicks(0, top, 5);
    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: [0, 2, 4, 6, 8].map((at) => ({ at, text: String(at) })),
      yTicks: yTicks.map((at) => ({ at, text: formatTick(at, step) })),
      title: t("pressureAxis"),
      xTitle: t("densityAxis"),
    });

    const curves = [
      { key: "size", color: tokens.magenta, f: (r: number) => corrections(gas, kelvin, r).size },
      { key: "attraction", color: tokens.cyan, f: (r: number) => corrections(gas, kelvin, r).attraction },
    ] as const;
    const picked = activeKey === "size" || activeKey === "attraction";
    ctx.lineJoin = "round";
    for (const { key, color, f } of curves) {
      ctx.strokeStyle = hexToRgba(color, picked && activeKey !== key ? 0.35 : 1);
      ctx.lineWidth = u(activeKey === key ? 3.4 : 2.2);
      ctx.setLineDash(key === "attraction" ? [u(8), u(4)] : []);
      drawCurve(ctx, plot, 0, MAX_DENSITY, f);
      ctx.setLineDash([]);
    }

    // ---- The chosen density: the gap between the curves is the net correction ----
    const X = toX(plot, density);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "density" ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    strokeLine(ctx, X, plot.bottom, X, plot.top + u(42));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "result" ? 5 : 3);
    strokeLine(ctx, X, toY(plot, now.size), X, toY(plot, now.attraction));
    hollowDot(ctx, X, toY(plot, now.size), u(4.5), tokens.magenta, tokens.bg1, u(2.2));
    hollowDot(ctx, X, toY(plot, now.attraction), u(4.5), tokens.cyan, tokens.bg1, u(2.2));
    if (balance !== null && balance <= MAX_DENSITY) {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.6);
      ctx.beginPath();
      ctx.arc(toX(plot, balance), toY(plot, corrections(gas, kelvin, balance).size), u(9), 0, Math.PI * 2);
      ctx.stroke();
    }

    // ---- Names, in the upper corner where neither curve comes ----
    curves.forEach(({ key, color }, i) => {
      const y = plot.top + u(10 + 16 * i);
      const x = plot.left + u(8);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.setLineDash(key === "attraction" ? [u(5), u(3)] : []);
      strokeLine(ctx, x, y, x + u(16), y);
      ctx.setLineDash([]);
      drawLabel(ctx, t(`names.${key}`), x + u(22), y, {
        bounds, font: tokens.fontHudSmall, color, plate: tokens.bg1, scale: tokens.scale, direction: "inherit",
      });
    });
    if (pointer && picked) {
      const at = fromX(plot, pointer.x);
      const c = curves.find((k) => k.key === activeKey)!;
      drawPlate(ctx, tokens, plot, at, c.f(at), `${at.toFixed(1)} mol/L · ${bar(c.f(at))} bar`, c.color, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("ideal"), value: `${bar(now.ideal)} bar`, guideKey: "ideal" },
            { label: t("size"), value: `+${bar(now.size)} bar`, color: "var(--color-magenta)", guideKey: "size" },
            { label: t("attraction"), value: `−${bar(now.attraction)} bar`, color: "var(--color-cyan)", guideKey: "attraction" },
            { label: t("result"), value: `${bar(now.result)} bar`, color: "var(--color-amber)", guideKey: "result" },
            { label: t("boyle"), value: `${vdwBoyleTemperature(vdwGas(gas)).toFixed(0)} K`, guideKey: "boyle" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("density")} guideKey="density" value={density} min={0.1} max={MAX_DENSITY} step={0.1} onChange={setDensity} display={`${density.toFixed(1)} mol/L`} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={kelvin} min={low} max={high} step={1} onChange={setKelvin} display={`${kelvin} K`} />
        <ChoiceRow
          guideKey="gas" label={t("gas")} options={LINE_GASES.map((key) => ({ key, label: SYMBOL[key] }))} value={gas}
          onChange={(next) => {
            setGas(next);
            setKelvin(START[next]);
          }}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
