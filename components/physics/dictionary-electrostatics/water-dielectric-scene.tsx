"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, drawLabel, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot, drawMeasurement } from "@/components/physics/kinetic-energy-plot";
import {
  FigureFrame, TWO_PART_SIZE, drawGraphFrame, inBox, plotOn, sample, segment, trace, type Box,
} from "@/components/physics/dictionary-motion/picture-and-graph";
import { waterPermittivity, waterStaticKappa } from "@/lib/physics/potential-and-permittivity";

/** Powers of ten of the frequency in GHz at the ends of the axis: 0.1 to 200 GHz. */
const LOW = -1;
const HIGH = Math.log10(200);

const frequencyText = (exponent: number) => {
  const ghz = 10 ** exponent;
  return `${ghz < 10 ? ghz.toFixed(2) : ghz < 100 ? ghz.toFixed(1) : ghz.toFixed(0)} GHz`;
};

/**
 * The dielectric constant of liquid water, twice: against the frequency of
 * the field, with the loss, and against temperature for a steady field. A
 * still pair of graphs.
 */
export function WaterDielectricScene() {
  const t = useTranslations("scenes.waterDielectric");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, TWO_PART_SIZE);
  const [exponent, setExponent] = useState(Math.log10(2.45));
  const [celsius, setCelsius] = useState(25);
  const at = (x: number) => waterPermittivity(10 ** x * 1e9, celsius);
  const here = at(exponent);
  const still = waterStaticKappa(celsius);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const beside = width > 820 * scale && width > 1.7 * height;
  const cut = beside ? width * 0.6 : height * 0.58;
  const main: Box = { left: u(48), right: beside ? cut - u(16) : width - u(30), top: u(32), bottom: (beside ? height : cut) - u(28) };
  const side: Box = { left: (beside ? cut : 0) + u(48), right: width - u(30), top: (beside ? 0 : cut) + u(32), bottom: height - u(28) };
  const plot = plotOn(main, bounds, [LOW, HIGH], [0, 100]);
  const warm = plotOn(side, bounds, [0, 100], [0, 100]);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inBox(side, x, y)) return "still";
    if (!inBox(main, x, y)) return null;
    const p = at(LOW + ((x - main.left) / (main.right - main.left)) * (HIGH - LOW));
    return Math.abs(y - plot.toY(p.loss)) < Math.abs(y - plot.toY(p.real)) ? "loss" : "real";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const yTicks = { ticks: [0, 20, 40, 60, 80, 100], step: 20 };

    drawGraphFrame(ctx, tokens, plot, {
      title: t("graphFrequency"),
      x: { ticks: [-1, 0, 1, 2], step: 1 },
      y: yTicks,
      xUnit: " GHz",
      xText: (v) => String(10 ** v),
    });
    const real = (x: number) => at(x).real;
    const loss = (x: number) => at(x).loss;
    trace(ctx, sample(real, LOW, HIGH, 140), plot.toX, plot.toY, tokens.cyan, u(on("real") ? 3.5 : 2.25));
    trace(ctx, sample(loss, LOW, HIGH, 140), plot.toX, plot.toY, tokens.magenta, u(on("loss") ? 3.5 : 2.25), [u(7), u(4)]);
    if (pointer && inBox(main, pointer.x, pointer.y) && (on("real") || on("loss"))) {
      const x = LOW + ((pointer.x - main.left) / (main.right - main.left)) * (HIGH - LOW);
      const y = on("real") ? real(x) : loss(x);
      drawMeasurement(ctx, tokens, plot, {
        x, y, xText: frequencyText(x), yText: y.toFixed(1), color: on("real") ? tokens.cyan : tokens.magenta,
      });
    } else {
      const x = plot.toX(exponent);
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(3), u(4)]);
      segment(ctx, x, main.top, x, main.bottom);
      ctx.setLineDash([]);
      drawDot(ctx, x, plot.toY(here.real), u(5.5), tokens.cyan);
      drawDot(ctx, x, plot.toY(here.loss), u(5), tokens.magenta);
      if (on("frequency")) drawFocusRing(ctx, x, plot.toY(here.real), u(11), tokens.cyan, scale);
    }
    const name = { bounds, font: tokens.fontLabel, plate: tokens.bg1, scale, align: "center" } as const;
    drawLabel(ctx, "κ", plot.toX(-0.5), plot.toY(real(-0.5)) + u(15), { ...name, color: tokens.cyan });
    // Kept clear of the marker, wherever the frequency is set.
    const lossAt = Math.abs(exponent + 0.25) < 0.5 ? 0.7 : -0.25;
    drawLabel(ctx, t("lossShort"), plot.toX(lossAt), plot.toY(loss(lossAt)) - u(14), { ...name, color: tokens.magenta, direction: "inherit" });

    drawGraphFrame(ctx, tokens, warm, {
      title: t("graphTemperature"),
      x: { ticks: [0, 20, 40, 60, 80, 100], step: 20 },
      y: yTicks,
      xUnit: " °C",
    });
    trace(ctx, sample(waterStaticKappa, 0, 100, 60), warm.toX, warm.toY, tokens.amber, u(on("still") ? 3.5 : 2.25));
    if (pointer && inBox(side, pointer.x, pointer.y)) {
      const x = ((pointer.x - side.left) / (side.right - side.left)) * 100;
      drawMeasurement(ctx, tokens, warm, {
        x, y: waterStaticKappa(x), xText: x.toFixed(0), yText: waterStaticKappa(x).toFixed(1), color: tokens.amber,
      });
    } else {
      drawDot(ctx, warm.toX(celsius), warm.toY(still), u(5.5), tokens.amber);
      if (on("temperature")) drawFocusRing(ctx, warm.toX(celsius), warm.toY(still), u(11), tokens.amber, scale);
    }
  });

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("real"), value: here.real.toFixed(1), color: "var(--color-cyan)", guideKey: "real" },
            { label: t("loss"), value: here.loss.toFixed(1), color: "var(--color-magenta)", guideKey: "loss" },
            { label: t("still"), value: still.toFixed(1), color: "var(--color-amber)", guideKey: "still" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("frequency")} guideKey="frequency" value={exponent} min={LOW} max={HIGH} step={0.01} onChange={setExponent} display={frequencyText(exponent)} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={celsius} min={0} max={40} step={1} onChange={setCelsius} display={`${celsius} °C`} />
      </SceneControlGroup>
    </FigureFrame>
  );
}
