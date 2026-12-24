"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot, drawMeasurement } from "@/components/physics/kinetic-energy-plot";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import {
  FigureFrame, TWO_PART_SIZE, drawGraphFrame, inBox, plotOn, segment, twoParts,
} from "@/components/physics/dictionary-motion/picture-and-graph";
import { ELEMENTARY_CHARGE } from "@/lib/physics/constants";
import { formatPow } from "@/lib/physics/format-pow";
import { chargeEnergy, liftHeight } from "@/lib/physics/potential-and-permittivity";

const MASS = 1;
const Q_MAX = 10;
const V_MAX = 12;
const E_MAX = 125;
/** Metres at the top of the drawing's ruler. */
const H_MAX = 13;
const PRESETS = { cell: 1.5, usb: 5, car: 12 } as const;
type Preset = keyof typeof PRESETS;

/**
 * Energy against charge: the voltage is the slope of the line. The same
 * energy lifts a mass of 1 kg beside it. A still drawing.
 */
export function VoltEnergyScene() {
  const t = useTranslations("scenes.voltEnergy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, TWO_PART_SIZE);
  const [voltage, setVoltage] = useState<number>(PRESETS.car);
  const [charge, setCharge] = useState(4);
  const energy = chargeEnergy(charge, voltage);
  const lift = liftHeight(energy, MASS);
  const preset = (Object.keys(PRESETS) as Preset[]).find((p) => PRESETS[p] === voltage);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { picture, graph } = twoParts(width, height, scale, 0.42);
  const plot = plotOn(graph, bounds, [0, Q_MAX], [0, E_MAX]);
  const mid = (picture.left + picture.right) / 2;
  const floor = picture.bottom - u(8);
  const perMetre = (floor - picture.top - u(26)) / H_MAX;
  const size = u(20);
  const weightY = floor - lift * perMetre;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inBox(graph, x, y)) return Math.hypot(x - plot.toX(charge), y - plot.toY(energy)) < u(10) ? "energy" : "voltage";
    if (Math.abs(x - mid) <= size && y <= floor && y >= weightY - size) return "lift";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;

    // ---- The weight and its ruler ----
    const ruler = mid - u(46);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    segment(ctx, ruler, floor, ruler, floor - H_MAX * perMetre);
    const every = perMetre * 2 > u(16) ? 2 : 4;
    for (let m = 0; m <= 12; m += every) {
      segment(ctx, ruler - u(4), floor - m * perMetre, ruler, floor - m * perMetre);
      drawLabel(ctx, m === 12 ? "12 m" : String(m), ruler - u(8), floor - m * perMetre, {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right",
      });
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    segment(ctx, mid - u(56), floor, mid + u(56), floor);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("lift") ? 3 : 1.5);
    ctx.setLineDash([u(4), u(3)]);
    segment(ctx, mid, floor, mid, weightY);
    ctx.setLineDash([]);
    ctx.fillStyle = hexToRgba(tokens.amber, 0.25);
    ctx.lineWidth = u(1.5);
    ctx.fillRect(mid - size, weightY - size, 2 * size, size);
    ctx.strokeRect(mid - size, weightY - size, 2 * size, size);
    drawLabel(ctx, "1 kg", mid, weightY - size / 2, { bounds, color: tokens.textBright, font: tokens.fontHudSmall, align: "center" });
    if (on("lift")) drawFocusRing(ctx, mid, weightY - size / 2, size + u(8), tokens.amber, scale);

    // ---- Energy against charge ----
    drawGraphFrame(ctx, tokens, plot, {
      title: t("graphTitle"),
      x: { ticks: [0, 2, 4, 6, 8, 10], step: 2 },
      y: { ticks: [0, 40, 80, 120], step: 40 },
      xUnit: " C",
    });
    for (const p of Object.values(PRESETS)) {
      ctx.strokeStyle = hexToRgba(tokens.textDim, 0.4);
      ctx.lineWidth = u(1);
      segment(ctx, plot.toX(0), plot.toY(0), plot.toX(Q_MAX), plot.toY(p * Q_MAX));
      drawLabel(ctx, `${p} V`, plot.toX(8.6), plot.toY(p * 8.6), {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, plate: tokens.bg1, scale, align: "center",
      });
    }
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("voltage") || on("source") ? 3.5 : 2.25);
    segment(ctx, plot.toX(0), plot.toY(0), plot.toX(Q_MAX), plot.toY(voltage * Q_MAX));
    if (pointer && inBox(graph, pointer.x, pointer.y) && !on("energy")) {
      const at = ((pointer.x - graph.left) / (graph.right - graph.left)) * Q_MAX;
      drawMeasurement(ctx, tokens, plot, {
        x: at, y: at * voltage, xText: at.toFixed(1), yText: (at * voltage).toFixed(0), color: tokens.cyan,
      });
    } else {
      const x = plot.toX(charge);
      const y = plot.toY(energy);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(1.25);
      ctx.setLineDash([u(4), u(3)]);
      segment(ctx, x, graph.bottom, x, y);
      segment(ctx, graph.left, y, x, y);
      ctx.setLineDash([]);
      drawDot(ctx, x, y, u(5.5), tokens.amber);
      if (on("energy") || on("charge")) drawFocusRing(ctx, x, y, u(11), tokens.amber, scale);
    }
  });

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("energy"), value: `${energy.toFixed(1)} J`, color: "var(--color-amber)", guideKey: "energy" },
            { label: t("lift"), value: `${lift.toFixed(2)} m`, guideKey: "lift" },
            { label: t("electrons"), value: formatPow(charge / ELEMENTARY_CHARGE), guideKey: "electrons" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow<Preset | "">
          guideKey="source"
          value={preset ?? ""}
          options={(Object.keys(PRESETS) as Preset[]).map((id) => ({ id, label: t(id) }))}
          onChange={(id) => id !== "" && setVoltage(PRESETS[id])}
        />
        <SceneSlider label={t("voltage")} guideKey="voltage" value={voltage} min={0.5} max={V_MAX} step={0.5} onChange={setVoltage} display={`${voltage.toFixed(1)} V`} />
        <SceneSlider label={t("charge")} guideKey="charge" value={charge} min={0} max={Q_MAX} step={0.1} onChange={setCharge} display={`${charge.toFixed(1)} C`} />
      </SceneControlGroup>
    </FigureFrame>
  );
}
