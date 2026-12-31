"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  AREA_SOLIDS, classicalOverTemperature, heatOverTemperature, solidEntropy, solidHeat, type AreaSolid,
} from "@/lib/physics/thermodynamics/dictionary-m8a-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate } from "./m43-kit";
import { drawCurve, pointedX, ticks } from "./m53-kit";

const T_TOP = 300;
const Y_TOP = 0.3;

/**
 * Third law, dictionary figure: heat capacity over temperature. Because the
 * entropy starts from zero, the area under the curve is the entropy itself.
 */
export function EntropyAreaScene() {
  const t = useTranslations("scenes.entropyArea");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 390, minHeight: 290, initialWidth: 620, fullView: "fill",
  });
  const [solid, setSolid] = useState<AreaSolid>("copper");
  const [kelvin, setKelvin] = useState(300);
  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(42), right: width - u(16), top: u(30), bottom: height - u(40), x: [0, T_TOP], y: [0, Y_TOP] };
  const real = (T: number) => heatOverTemperature(solid, T);
  const classical = (T: number) => (T > 0 ? classicalOverTemperature(solid, T) : 99);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const T = ((x - plot.left) / (plot.right - plot.left)) * T_TOP;
    if (Math.abs(y - toY(plot, real(T))) < u(9)) return "ratio";
    if (Math.abs(y - toY(plot, classical(T))) < u(9)) return "classical";
    return T <= kelvin && y > toY(plot, real(T)) ? "entropy" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: ticks(0, T_TOP, 100), yTicks: ticks(0, Y_TOP, 0.1, (v) => v.toFixed(1)), title: t("ratioAxis"), xTitle: "T (K)",
    });
    drawCurve(ctx, { ...plot, right: toX(plot, kelvin), x: [0, kelvin] }, real, {
      fill: hexToRgba(tokens.cyan, activeKey === "entropy" ? 0.42 : 0.24),
    });
    drawCurve(ctx, plot, classical, {
      stroke: hexToRgba(tokens.amber, activeKey === "ratio" ? 0.35 : 1), width: u(activeKey === "classical" ? 3 : 1.6), dash: [u(6), u(4)],
    });
    drawCurve(ctx, plot, real, {
      stroke: hexToRgba(tokens.cyan, activeKey === "classical" ? 0.35 : 1), width: u(activeKey === "ratio" ? 3 : 2),
    });
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(1.2);
    strokeLine(ctx, toX(plot, kelvin), toY(plot, real(kelvin)), toX(plot, kelvin), plot.bottom);
    hollowDot(ctx, toX(plot, kelvin), toY(plot, real(kelvin)), u(4.5), tokens.magenta, tokens.bg1, u(2.2));

    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const opts = { bounds, font: tokens.fontHudSmall, scale: tokens.scale, direction: "inherit" as const };
    placeLabel(
      ctx, t("classicalTag"),
      // Beside the dashed curve near the top of the graph.
      [{ x: Math.min(plot.right - u(4), toX(plot, classical(1) / 0.27) + u(8)), y: toY(plot, 0.275) }, { x: plot.right - u(4), y: toY(plot, 0.275), align: "right" }],
      { ...opts, color: tokens.amber }, taken,
    );
    if (kelvin >= 150) {
      placeLabel(
        ctx, t("areaTag", { s: solidEntropy(solid, kelvin).toFixed(1) }),
        [{ x: toX(plot, Math.max(110, kelvin / 2)), y: toY(plot, 0.045), align: "center" }],
        { ...opts, color: tokens.textBright, plate: tokens.bg }, taken,
      );
    }
    const T = pointedX(plot, pointer);
    if (T !== null && T > 3 && (activeKey === "ratio" || activeKey === "classical")) {
      const f = activeKey === "ratio" ? real : classical;
      drawPlate(ctx, tokens, plot, T, f(T), `${T.toFixed(0)} K, ${f(T).toFixed(3)}`, activeKey === "ratio" ? tokens.cyan : tokens.amber, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("entropy"), value: `${solidEntropy(solid, kelvin).toFixed(2)} J/(mol·K)`, color: "var(--color-cyan)", guideKey: "entropy" },
            { label: t("ratio"), value: `${real(kelvin).toFixed(3)} J/(mol·K²)`, guideKey: "ratio" },
            { label: t("heat"), value: `${(solidHeat(solid, kelvin) / 1000).toFixed(2)} kJ/mol`, guideKey: "heat" },
            { label: t("classical"), value: "∞", color: "var(--color-amber)", guideKey: "classical" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="solid" label={t("solid")} options={AREA_SOLIDS.map((key) => ({ key, label: t(`solids.${key}`) }))} value={solid} onChange={setSolid} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={kelvin} min={5} max={300} step={5} onChange={setKelvin} display={`${kelvin} K`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
