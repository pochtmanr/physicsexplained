"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, syncCanvas, useSceneHover, useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  SceneFrame, dot, drawPlot, inside, makePlot, probe, trace,
} from "@/components/physics/dictionary-motion/friction-drag-kit";
import { formatPow } from "@/lib/physics/format-pow";
import {
  SILICON_MAX_CELSIUS, copperResistivity, siliconCarriers, siliconResistivity,
} from "@/lib/physics/material-conduction";

const COLD = -30;
const HOT = SILICON_MAX_CELSIUS;
const T_TICKS = [[-20, "−20"], [0, "0"], [20, "20"], [40, "40"], [60, "60"]] as const;

/** The resistivity of copper (a straight scale) and of pure silicon (a scale in powers of ten) against temperature. Static. */
export function HeatAndConductionScene() {
  const t = useTranslations("scenes.heatAndConduction");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 440, minHeight: 400, initialWidth: 640, fullView: "fill",
  });
  const [celsius, setCelsius] = useState(20);
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  // Side by side when there is room, else one above the other.
  const beside = width > 560 * scale;
  const w = beside ? width / 2 : width;
  const h = beside ? height : height / 2;
  const rect = (i: number) => ({
    left: (beside ? i * w : 0) + u(52), right: (beside ? i * w : 0) + w - u(18),
    top: (beside ? 0 : i * h) + u(34), bottom: (beside ? 0 : i * h) + h - u(42),
  });
  const copper = makePlot(rect(0), [COLD, HOT], [0, 2.5e-8]);
  const silicon = makePlot(rect(1), [COLD, HOT], [100, 2e6], { y: true });

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) =>
    inside(copper, x, y) ? "copper" : inside(silicon, x, y) ? "silicon" : null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawPlot(ctx, tokens, copper, {
      xTicks: T_TICKS, yTicks: [[0, "0"], [0.5e-8, "0.5"], [1e-8, "1.0"], [1.5e-8, "1.5"], [2e-8, "2.0"], [2.5e-8, "2.5"]],
      xTitle: t("temperatureAxis"), yTitle: t("copperAxis"), bounds,
    });
    drawPlot(ctx, tokens, silicon, {
      xTicks: T_TICKS, yTicks: [[100, "10²"], [1e3, "10³"], [1e4, "10⁴"], [1e5, "10⁵"], [1e6, "10⁶"]],
      xTitle: t("temperatureAxis"), yTitle: t("siliconAxis"), bounds,
    });
    const parts = [
      { plot: copper, f: copperResistivity, color: tokens.cyan, key: "copper" },
      { plot: silicon, f: siliconResistivity, color: tokens.amber, key: "silicon" },
    ];
    for (const { plot, f, color, key } of parts) {
      const on = activeKey === key || (key === "silicon" && activeKey === "carriers");
      trace(ctx, plot, f, [COLD, HOT], { color, width: u(on ? 3.2 : 2.2) });
      dot(ctx, plot.x(celsius), plot.y(f(celsius)), u(5), tokens.textBright);
      if (activeKey === "temperature") drawFocusRing(ctx, plot.x(celsius), plot.y(f(celsius)), u(10), tokens.cyan, scale);
      if (pointer && inside(plot, pointer.x, pointer.y)) {
        probe(ctx, tokens, plot, pointer.x, f, {
          x: (v) => `${v.toFixed(0).replace("-", "−")} °C`,
          y: (v) => (key === "copper" ? (v * 1e8).toFixed(2) : formatPow(v, 2)),
        }, color, bounds);
      }
    }
  });

  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("copper"), value: `${formatPow(copperResistivity(celsius), 3)} Ω·m`, color: "var(--color-cyan)", guideKey: "copper" },
            { label: t("silicon"), value: `${formatPow(siliconResistivity(celsius), 2)} Ω·m`, color: "var(--color-amber)", guideKey: "silicon" },
            { label: t("carriers"), value: `${formatPow(siliconCarriers(celsius) / 1e6, 2)} /cm³`, color: "var(--color-amber)", guideKey: "carriers" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={celsius} min={COLD} max={HOT} step={1}
          onChange={setCelsius} display={`${String(celsius).replace("-", "−")} °C`} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
