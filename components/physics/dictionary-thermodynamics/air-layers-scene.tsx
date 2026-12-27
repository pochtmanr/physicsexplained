"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
import { g_SI } from "@/lib/physics/constants";
import { K_B } from "@/lib/physics/thermodynamics/distributions";
import { AIR, MASS, columnPlaces, heightFactor } from "@/lib/physics/thermodynamics/dictionary-m5-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, toX, toY, type Plot } from "./m33-kit";
import { ChoiceRow } from "./m14-choice-row";
import { drawGraphFrame } from "./m41-kit";
import { ticks } from "./m53-kit";

const GASES = ["He", "N₂", "Xe"] as const;
type Gas = (typeof GASES)[number];
const KM = 1000;
const X_TICKS = ticks(0, 1, 0.5, (v) => v.toFixed(1));
const Y_TICKS = ticks(0, 20, 5);

/**
 * Boltzmann factor, dictionary figure: molecules in a tall column at one
 * temperature, and beside it the density against height. Two layers of equal
 * thickness are compared: their energies differ by mgh, and their numbers of
 * molecules are in the ratio of the Boltzmann factor.
 */
export function AirLayersScene() {
  const t = useTranslations("scenes.airLayers");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66, maxHeight: 460, minHeight: 360, initialWidth: 640, fullView: "fill",
  });
  const [gas, setGas] = useState<Gas>("N₂");
  const [T, setT] = useState(300);
  const [h, setH] = useState(9);
  const m = MASS[gas];
  const energy = m * g_SI * h * KM;
  const kT = K_B * T;
  const factor = heightFactor(h * KM, T, m);
  const places = useMemo(() => columnPlaces(), []);

  // The column and the graph share the axis of height.
  const u = (n: number) => n * tokens.scale;
  const vertical = { top: u(32), bottom: height - u(40), y: [0, AIR.top / KM] as const };
  const middle = u(34) + (width - u(34)) * 0.46;
  const column: Plot = { ...vertical, left: u(34), right: middle, x: [0, 1] };
  const plot: Plot = { ...vertical, left: middle + u(26), right: width - u(16), x: [0, 1.05] };
  const slab = { h: AIR.layer / KM };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < vertical.top || y > vertical.bottom) return null;
    const at = ((vertical.bottom - y) / (vertical.bottom - vertical.top)) * 20;
    if (x > plot.left) {
      const curveX = toX(plot, heightFactor(at * KM, T, m));
      return Math.abs(x - curveX) < u(10) ? "factor" : null;
    }
    return Math.abs(at - h) < 0.8 ? "height" : "gas";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawGraphFrame(ctx, tokens, column, { bounds, xTicks: [], yTicks: Y_TICKS, yName: t("heightAxis") });
    drawGraphFrame(ctx, tokens, plot, { bounds, xTicks: X_TICKS, yTicks: [], yName: t("densityShort"), xName: t("densityAxis") });
    // The height is numbered at the column; here only its gridlines continue.
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (const { at } of Y_TICKS.slice(1)) strokeLine(ctx, plot.left, toY(plot, at), plot.right, toY(plot, at));

    // ---- The two layers, centred on their heights ----
    const layer = (at: number, color: string, on: boolean) => {
      const [y0, y1] = [toY(column, at + slab.h), toY(column, at)];
      ctx.fillStyle = hexToRgba(color, on ? 0.35 : 0.2);
      ctx.fillRect(column.left, y0, column.right - column.left, y1 - y0);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? 2 : 1);
      ctx.strokeRect(column.left, y0, column.right - column.left, y1 - y0);
    };
    layer(0, tokens.mint, false);
    layer(h, tokens.amber, activeKey === "height");

    // ---- Molecules: a place is filled when its mark is below the factor there ----
    ctx.fillStyle = activeKey === "gas" ? tokens.textBright : tokens.cyan;
    const r = Math.max(u(1.3), (column.right - column.left) / 170);
    for (const p of places) {
      if (p.mark > heightFactor(p.h, T, m)) continue;
      ctx.beginPath();
      ctx.arc(column.left + r + p.x * (column.right - column.left - 2 * r), toY(column, p.h / KM), r, 0, Math.PI * 2);
      ctx.fill();
    }

    // ---- Density against height ----
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const at = (i / 160) * 20;
      const [x, y] = [toX(plot, heightFactor(at * KM, T, m)), toY(plot, at)];
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "factor" ? 3.6 : 2.3);
    ctx.stroke();
    ctx.setLineDash([u(4), u(3)]);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.25);
    strokeLine(ctx, plot.left, toY(plot, h), toX(plot, factor), toY(plot, h));
    strokeLine(ctx, toX(plot, factor), toY(plot, h), toX(plot, factor), plot.bottom);
    ctx.setLineDash([]);
    hollowDot(ctx, toX(plot, 1), toY(plot, 0), u(4.5), tokens.mint, tokens.bg1, u(2.2));
    hollowDot(ctx, toX(plot, factor), toY(plot, h), u(activeKey === "factor" ? 7 : 5), tokens.amber, tokens.bg1, u(2.5));
    // The curve leans towards the axis as it rises, so above on the far side, or
    // below on the near side, the label is clear of it.
    const near = factor > 0.5;
    drawLabel(ctx, `${h} km`, toX(plot, factor) + u(near ? -9 : 9), toY(plot, h) + u(near ? 11 : -11), {
      bounds, font: tokens.fontHudSmall, color: tokens.amber, align: near ? "right" : "left", plate: tokens.bg1, scale: tokens.scale,
    });
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("energy"), value: `${(energy * 1e21).toFixed(2)} × 10⁻²¹ J`, guideKey: "energy" },
            { label: t("ratio"), value: (energy / kT).toFixed(2), guideKey: "ratio" },
            { label: t("factor"), value: factor < 0.001 ? "< 0.001" : factor.toFixed(3), color: "var(--color-amber)", guideKey: "factor" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("height")} guideKey="height" value={h} min={1} max={19} step={0.5} onChange={setH} display={`${h} km`} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={150} max={600} step={10} onChange={setT} display={`${T} K`} />
        <ChoiceRow guideKey="gas" label={t("gas")} options={GASES.map((key) => ({ key, label: key }))} value={gas} onChange={setGas} />
      </SceneControlGroup>
    </SceneShell>
  );
}
