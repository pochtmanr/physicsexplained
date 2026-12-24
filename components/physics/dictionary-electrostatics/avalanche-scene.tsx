"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawFocusRing, drawLabel, hexToRgba,
  syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  SceneFrame, dot, drawPlot, inside, makePlot, probe, trace,
} from "@/components/physics/dictionary-motion/friction-drag-kit";
import { avalancheSize, successors, townsendVoltage } from "@/lib/physics/gas-breakdown";

/** The gap shown: 1 cm of air at 1 kPa, about a hundredth of an atmosphere. */
const PRESSURE = 1;
const GAP_CM = 1;
const V_RANGE: readonly [number, number] = [400, 1000];
const TOP = 3;
/** Electrons drawn at most in one column; the count beside the figure is exact. */
const MOST_DRAWN = 40;
const COLUMNS = 34;

/** Same scatter at every redraw: the fractional part of a multiple of the golden ratio, 0 to 1. */
const scatter = (i: number) => (i * 0.6180339887) % 1;

/** An electron avalanche between two plates, and how many new starters each avalanche makes against the voltage. Static. */
export function AvalancheScene() {
  const t = useTranslations("scenes.avalanche");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.76, maxHeight: 470, minHeight: 400, initialWidth: 640, fullView: "fill",
  });
  const [voltage, setVoltage] = useState(800);

  const size = avalancheSize(voltage, PRESSURE, GAP_CM);
  const next = successors(voltage, PRESSURE, GAP_CM);
  const limit = townsendVoltage(PRESSURE * GAP_CM);
  const breaks = next >= 1;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const split = height * 0.45;
  const gap = { left: u(44), right: width - u(44), top: u(26), bottom: split - u(22) };
  const midY = (gap.top + gap.bottom) / 2;
  const plot = makePlot({ left: u(44), right: width - u(18), top: split + u(32), bottom: height - u(42) }, V_RANGE, [0, TOP]);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(plot, x, y)) return Math.abs(plot.y(1) - y) < u(7) ? "one" : "successors";
    if (y > split) return null;
    if (x < gap.left + u(4)) return "cathode";
    return x < gap.right ? "electrons" : "anode";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const text = { bounds, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit", scale } as const;

    // Plates
    for (const [x, key, color, mark] of [
      [gap.left - u(9), "cathode", tokens.blue, "−"], [gap.right, "anode", tokens.red, "+"],
    ] as const) {
      ctx.fillStyle = hexToRgba(color, activeKey === key ? 0.6 : 0.35);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(1.2);
      ctx.fillRect(x, gap.top, u(9), gap.bottom - gap.top);
      ctx.strokeRect(x, gap.top, u(9), gap.bottom - gap.top);
      drawLabel(ctx, mark, x + u(4.5), gap.top - u(11), { bounds, font: tokens.fontHudLarge, color, direction: "ltr", align: "center" });
    }

    // The avalanche: one electron starts at the cathode, e^(αx) have been set free after x
    const half = (gap.bottom - gap.top) / 2 - u(6);
    let index = 0;
    for (let c = 1; c <= COLUMNS; c++) {
      const share = c / COLUMNS;
      const count = Math.min(MOST_DRAWN, Math.round(avalancheSize(voltage, PRESSURE, GAP_CM, share * GAP_CM)));
      const spread = half * 0.8 * share * Math.min(1, Math.log(count) / Math.log(MOST_DRAWN));
      for (let i = 0; i < count; i++) {
        index++;
        const x = gap.left + (gap.right - gap.left - u(6)) * (share - (scatter(index * 7) * 0.7) / COLUMNS);
        const y = midY + (count === 1 ? 0 : (2 * scatter(index) - 1) * spread);
        dot(ctx, x, y, u(activeKey === "electrons" ? 2.2 : 1.7), tokens.blue);
      }
    }
    // The ions drift back to the cathode
    const ionY = gap.bottom - u(4);
    drawArrow(ctx, gap.right - u(20), ionY, gap.left + u(20), ionY, hexToRgba(tokens.red, 0.8), u(1.3), u(7));
    drawLabel(ctx, t("ions"), (gap.left + gap.right) / 2, ionY + u(15), { ...text, color: tokens.red, align: "center" });
    drawLabel(ctx, t("electronsLabel"), (gap.left + gap.right) / 2, gap.top - u(11), { ...text, color: tokens.blue, align: "center" });

    drawPlot(ctx, tokens, plot, {
      xTicks: [[400, "400"], [600, "600"], [800, "800"], [1000, "1000"]],
      yTicks: [[0, "0"], [1, "1"], [2, "2"], [3, "3"]],
      xTitle: t("voltageAxis"), yTitle: t("successorsAxis"), bounds,
    });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "one" ? 2.6 : 1.4);
    ctx.setLineDash([u(6), u(4)]);
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.y(1));
    ctx.lineTo(plot.right, plot.y(1));
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, t("keepsGoing"), plot.left + u(8), plot.y(1) - u(12), { ...text, font: tokens.fontHudSmall, color: tokens.amber });
    const f = (v: number) => successors(v, PRESSURE, GAP_CM);
    trace(ctx, plot, f, V_RANGE, { color: tokens.cyan, width: u(activeKey === "successors" ? 3.4 : 2.4) });
    dot(ctx, plot.x(limit), plot.y(1), u(4), tokens.amber);
    const y = plot.y(Math.min(TOP, next));
    dot(ctx, plot.x(voltage), y, u(5.5), tokens.textBright, next > TOP ? tokens.bg : undefined);
    if (activeKey === "voltage") drawFocusRing(ctx, plot.x(voltage), y, u(11), tokens.cyan, scale);
    if (pointer && inside(plot, pointer.x, pointer.y)) {
      probe(ctx, tokens, plot, pointer.x, f, { x: (v) => `${Math.round(v)} V`, y: (v) => v.toFixed(2) }, tokens.cyan, bounds);
    }
  });

  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("electrons"), value: size < 10 ? size.toFixed(1) : String(Math.round(size)), color: "var(--color-blue)", guideKey: "electrons" },
            { label: t("successors"), value: next < 0.01 ? next.toFixed(4) : next.toFixed(2), color: "var(--color-cyan)", guideKey: "successors" },
            { label: t("result"), value: breaks ? t("spark") : t("diesOut"), color: "var(--color-amber)", guideKey: "result" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("voltage")} guideKey="voltage" value={voltage} min={V_RANGE[0]} max={V_RANGE[1]} step={5}
          onChange={setVoltage} display={`${voltage} V`} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
