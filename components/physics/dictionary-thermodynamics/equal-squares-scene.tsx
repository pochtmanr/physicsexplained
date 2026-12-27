"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  squareEnergy,
  squareMeanEnergy,
  squareWeight,
  thermalMeV,
  typicalX,
  type EnergyPower,
} from "@/lib/physics/thermodynamics/dictionary-m5-4";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, ticks, traceIn } from "./m44-kit";

const X_MAX = 5;
const E_MAX = 60;
const SAMPLES = 200;
const xs = Array.from({ length: SAMPLES + 1 }, (_, i) => -X_MAX + (2 * X_MAX * i) / SAMPLES);

/**
 * Equipartition theorem, dictionary figure: one square in the energy, ½ax².
 * A larger a makes the curve steeper and the usual x smaller, and the average
 * energy stays at ½k_BT.
 */
export function EqualSquaresScene() {
  const t = useTranslations("scenes.equalSquares");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.64, maxHeight: 420, minHeight: 330, fullView: "fill" });
  const [logA, setLogA] = useState(0);
  const [temperature, setTemperature] = useState(300);
  const [shape, setShape] = useState<"square" | "fourth">("square");
  const power: EnergyPower = shape === "square" ? 2 : 4;
  const a = 2 ** logA;
  const mean = squareMeanEnergy(a, temperature, power);
  const typical = typicalX(a, temperature, power);

  // ---- Layout: energy above, how often each x occurs below, one x axis ----
  const u = (n: number) => n * tokens.scale;
  const inner = height - u(28) - u(30) - u(42);
  const energy: Plot = {
    left: u(32), right: width - u(14), top: u(28), bottom: u(28) + inner * 0.64, x: [-X_MAX, X_MAX], y: [0, E_MAX],
  };
  const often: Plot = { ...energy, top: energy.bottom + u(30), bottom: height - u(42), y: [0, 1.08] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    for (const s of [-1, 1]) if (Math.abs(x - toX(energy, s * typical)) < u(6) && y > energy.top && y < often.bottom) return "typical";
    if (inPlot(often, x, y)) return "weight";
    if (!inPlot(energy, x, y)) return null;
    return Math.abs(y - toY(energy, mean)) < u(8) ? "mean" : "energy";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    drawAxes(ctx, tokens, energy, { bounds, xTicks: [], yTicks: ticks([0, 20, 40, 60]), title: t("energyAxis") });
    drawAxes(ctx, tokens, often, {
      bounds, xTicks: ticks([-4, -2, 0, 2, 4]), yTicks: [], title: t("weightAxis"), xTitle: t("xAxis"),
    });

    // ---- How often each x occurs ----
    ctx.beginPath();
    ctx.moveTo(often.left, often.bottom);
    for (const x of xs) ctx.lineTo(toX(often, x), toY(often, squareWeight(a, x, temperature, power)));
    ctx.lineTo(often.right, often.bottom);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.amber, on("weight") ? 0.35 : 0.16);
    ctx.fill();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("weight") ? 3 : 2);
    traceIn(ctx, often, xs.map((x) => [x, squareWeight(a, x, temperature, power)] as const));

    // ---- The energy of each x ----
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("energy") || on("constant") ? 3 : 2);
    traceIn(ctx, energy, xs.map((x) => [x, squareEnergy(a, x, power)] as const));

    // ---- The average, and the x that has it ----
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("mean") ? 3 : 1.75);
    ctx.setLineDash([u(6), u(4)]);
    strokeLine(ctx, energy.left, toY(energy, mean), energy.right, toY(energy, mean));
    ctx.strokeStyle = on("typical") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(on("typical") ? 1.75 : 1);
    ctx.setLineDash([u(3), u(3)]);
    for (const s of [-1, 1]) strokeLine(ctx, toX(energy, s * typical), toY(energy, mean), toX(energy, s * typical), often.bottom);
    ctx.setLineDash([]);
    for (const s of [-1, 1]) hollowDot(ctx, toX(energy, s * typical), toY(energy, mean), u(4.5), tokens.mint, tokens.bg1, u(2));
    drawLabel(ctx, t("average"), energy.right - u(2), toY(energy, mean) - u(12), {
      bounds, font: tokens.fontHudSmall, color: tokens.mint, align: "right", direction: "inherit", plate: tokens.bg, scale: tokens.scale,
    });

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(energy, pointer.x, pointer.y)) {
      const x = energy.x[0] + ((pointer.x - energy.left) / (energy.right - energy.left)) * 2 * X_MAX;
      const e = squareEnergy(a, x, power);
      if (e <= E_MAX) {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        strokeLine(ctx, energy.left, toY(energy, e), pointer.x, toY(energy, e));
        strokeLine(ctx, pointer.x, toY(energy, e), pointer.x, energy.bottom);
        ctx.setLineDash([]);
        hollowDot(ctx, pointer.x, toY(energy, e), u(4), tokens.cyan, tokens.bg1, u(2));
        const plate = { bounds, font: tokens.fontHudSmall, color: tokens.cyan, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, e.toFixed(1), energy.left + u(3), toY(energy, e) - u(10), plate);
        drawLabel(ctx, x.toFixed(2).replace("-", "−"), pointer.x, energy.bottom - u(10), { ...plate, align: "center" });
      }
    }
  });

  return (
    <SceneShell containerRef={containerRef} canvasRef={canvasRef} width={width} height={height} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            {
              label: t("mean"),
              value: `${mean.toFixed(1)} meV = ${(mean / thermalMeV(temperature)).toFixed(2)} k_BT`,
              color: "var(--color-mint)",
              guideKey: "mean",
            },
            { label: t("typical"), value: typical.toFixed(2), guideKey: "typical" },
            { label: "k_BT", value: `${thermalMeV(temperature).toFixed(1)} meV`, guideKey: "thermal" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label="a"
          ariaLabel={t("constant")}
          guideKey="constant"
          value={logA}
          min={-2}
          max={2}
          step={0.1}
          onChange={setLogA}
          display={a.toFixed(2)}
        />
        <SceneSlider
          label={t("temperature")}
          guideKey="temperature"
          value={temperature}
          min={100}
          max={600}
          step={10}
          onChange={setTemperature}
          display={`${temperature} K`}
        />
        <ChoiceRow
          guideKey="shape"
          label={t("shape")}
          value={shape}
          onChange={setShape}
          options={[
            { key: "square", label: "½ a x²" },
            { key: "fourth", label: "½ a x⁴" },
          ]}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
