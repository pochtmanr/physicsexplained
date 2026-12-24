"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawFocusRing, drawLabel, hexToRgba,
  syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot, drawMeasurement } from "@/components/physics/kinetic-energy-plot";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import {
  FigureFrame, TWO_PART_SIZE, drawGraphFrame, inBox, plotOn, segment, twoParts,
} from "@/components/physics/dictionary-motion/picture-and-graph";
import { plateChargeDensity } from "@/lib/physics/potential-and-permittivity";

/** Typical values at room temperature and low frequency (OpenStax, table 8.1). */
const MATERIALS = { vacuum: 1, teflon: 2.1, paper: 3.7, mica: 6 } as const;
type Material = keyof typeof MATERIALS;
const IDS = Object.keys(MATERIALS) as Material[];
const E_MAX = 1; // MV/m
const Y_MAX = 60; // µC/m²

/** µC/m² for a field in MV/m. */
const density = (field: number, kappa: number) => plateChargeDensity(field * 1e6, kappa) * 1e6;

/**
 * The charge per area two plates need for a given field in the gap. For each
 * material it is a straight line, and its slope is the permittivity. A still
 * drawing.
 */
export function PermittivitySlopeScene() {
  const t = useTranslations("scenes.permittivitySlope");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, TWO_PART_SIZE);
  const [material, setMaterial] = useState<Material>("vacuum");
  const [field, setField] = useState(0.5);
  const kappa = MATERIALS[material];
  const sigma = density(field, kappa);
  const epsilon = density(1, kappa); // µC/m² per MV/m, the same number as pF/m

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { picture, graph } = twoParts(width, height, scale, 0.38);
  const plot = plotOn(graph, bounds, [0, E_MAX], [0, Y_MAX]);
  const plates = { left: picture.left + u(16), right: picture.right - u(16), top: picture.top + u(20), bottom: picture.bottom - u(20) };
  const thick = u(6);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inBox(graph, x, y)) return Math.hypot(x - plot.toX(field), y - plot.toY(sigma)) < u(10) ? "density" : "epsilon";
    if (x < plates.left || x > plates.right) return null;
    if (Math.abs(y - plates.top) <= u(16) || Math.abs(y - plates.bottom) <= u(16)) return "density";
    return y > plates.top && y < plates.bottom ? "field" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const w = plates.right - plates.left;

    // ---- Plates, material, field ----
    if (material !== "vacuum") {
      ctx.fillStyle = hexToRgba(tokens.amber, 0.05 + 0.03 * kappa);
      ctx.fillRect(plates.left, plates.top, w, plates.bottom - plates.top);
    }
    ctx.fillStyle = tokens.red;
    ctx.fillRect(plates.left, plates.top - thick, w, thick);
    ctx.fillStyle = tokens.blue;
    ctx.fillRect(plates.left, plates.bottom, w, thick);
    // One mark for every 2.5 µC/m²: at most 21, which fit on a phone.
    const marks = Math.round(sigma / 2.5);
    for (let k = 0; k < marks; k++) {
      const x = plates.left + (w * (k + 0.5)) / marks;
      const style = { bounds, font: tokens.fontHudSmall, align: "center" } as const;
      drawLabel(ctx, "+", x, plates.top - thick - u(7), { ...style, color: tokens.red });
      drawLabel(ctx, "−", x, plates.bottom + thick + u(7), { ...style, color: tokens.blue });
    }
    const arrows = Math.max(3, Math.floor(w / u(48)));
    const length = field * (plates.bottom - plates.top - u(10));
    const middle = (plates.top + plates.bottom) / 2;
    if (length > u(4)) {
      for (let k = 0; k < arrows; k++) {
        const x = plates.left + (w * (k + 0.5)) / arrows;
        drawArrow(ctx, x, middle - length / 2, x, middle + length / 2, tokens.cyan, u(on("field") ? 3 : 1.75), Math.min(u(8), length));
      }
    }

    // ---- Charge per area against field ----
    drawGraphFrame(ctx, tokens, plot, {
      title: t("graphTitle"),
      // The unit on the last number needs room on a narrow canvas.
      x: graph.right - graph.left < u(260) ? { ticks: [0, 0.5, 1], step: 0.5 } : { ticks: [0, 0.2, 0.4, 0.6, 0.8, 1], step: 0.2 },
      y: { ticks: [0, 20, 40, 60], step: 20 },
      xUnit: " MV/m",
    });
    for (const id of IDS) {
      const chosen = id === material;
      ctx.strokeStyle = chosen ? tokens.amber : hexToRgba(tokens.textDim, 0.45);
      ctx.lineWidth = u(chosen ? (on("epsilon") || on("material") ? 3.5 : 2.5) : 1);
      segment(ctx, plot.toX(0), plot.toY(0), plot.toX(E_MAX), plot.toY(density(E_MAX, MATERIALS[id])));
    }
    if (pointer && on("epsilon") && inBox(graph, pointer.x, pointer.y)) {
      const at = ((pointer.x - graph.left) / (graph.right - graph.left)) * E_MAX;
      drawMeasurement(ctx, tokens, plot, {
        x: at, y: density(at, kappa), xText: at.toFixed(2), yText: density(at, kappa).toFixed(1), color: tokens.amber,
      });
    } else {
      drawDot(ctx, plot.toX(field), plot.toY(sigma), u(5.5), tokens.amber);
      if (on("density") || on("field")) drawFocusRing(ctx, plot.toX(field), plot.toY(sigma), u(11), tokens.amber, scale);
    }
  });

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("density"), value: `${sigma.toFixed(2)} µC/m²`, guideKey: "density" },
            { label: t("epsilon"), value: `${epsilon.toFixed(2)} pF/m`, color: "var(--color-amber)", guideKey: "epsilon" },
            { label: t("ratio"), value: `${kappa.toFixed(1)}`, guideKey: "ratio" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="material" value={material} options={IDS.map((id) => ({ id, label: t(id) }))} onChange={setMaterial} />
        <SceneSlider label={t("field")} guideKey="field" value={field} min={0} max={E_MAX} step={0.01} onChange={setField} display={`${field.toFixed(2)} MV/m`} />
      </SceneControlGroup>
    </FigureFrame>
  );
}
