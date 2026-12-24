"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, drawFocusRing, drawLabel, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot } from "@/components/physics/kinetic-energy-plot";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { FigureFrame, drawGraphFrame, inBox, plotOn, segment } from "@/components/physics/dictionary-motion/picture-and-graph";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { LIGHT_SPEEDS, UNIT_RATIOS, permittivityFromSpeed } from "@/lib/physics/potential-and-permittivity";

type Id = keyof typeof UNIT_RATIOS;
const IDS = Object.keys(UNIT_RATIOS) as Id[];
const FROM = 1845;
const TO = 1910;

/**
 * Speeds worked out from charges and currents alone, by year, with the speed
 * of light as a line and two optical measurements for comparison. Each one
 * is also a measurement of ε₀. A still graph.
 */
export function ElectricLightSpeedScene() {
  const t = useTranslations("scenes.electricLightSpeed");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 400, minHeight: 300, initialWidth: 640, fullView: "fill",
  });
  const [id, setId] = useState<Id>("weber");
  const { year, speed } = UNIT_RATIOS[id];
  const off = (speed / SPEED_OF_LIGHT - 1) * 100;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const graph = { left: u(52), right: width - u(30), top: u(36), bottom: height - u(30) };
  const plot = plotOn(graph, bounds, [FROM, TO], [275, 320]);
  const at = (p: { year: number; speed: number }) => ({ x: plot.toX(p.year), y: plot.toY(p.speed / 1e6) });
  const chosen = at(UNIT_RATIOS[id]);
  const lightY = plot.toY(SPEED_OF_LIGHT / 1e6);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!inBox(graph, x, y)) return null;
    const close = (p: { x: number; y: number }) => Math.hypot(x - p.x, y - p.y) < u(12);
    if (close(chosen)) return "speed";
    if (IDS.some((k) => close(at(UNIT_RATIOS[k])))) return "experiment";
    if (Object.values(LIGHT_SPEEDS).some((p) => close(at(p)))) return "optical";
    if (Math.abs(x - chosen.x) < u(7) && y > Math.min(chosen.y, lightY) && y < Math.max(chosen.y, lightY)) return "difference";
    return Math.abs(y - lightY) < u(8) ? "light" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    drawGraphFrame(ctx, tokens, plot, {
      title: t("graphTitle"),
      x: { ticks: [1850, 1870, 1890, 1910], step: 10 },
      y: { ticks: [280, 290, 300, 310, 320], step: 10 },
      xUnit: "",
    });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("light") ? 3.5 : 2);
    segment(ctx, graph.left, lightY, graph.right, lightY);
    drawLabel(ctx, "c", plot.toX(1890), lightY - u(12), { bounds, color: tokens.amber, font: tokens.fontLabel, align: "center" });

    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(on("difference") ? 5 : 2.5);
    segment(ctx, chosen.x, chosen.y, chosen.x, lightY);
    for (const p of Object.values(LIGHT_SPEEDS)) {
      const { x, y } = at(p);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(1.75);
      ctx.beginPath();
      ctx.arc(x, y, u(5), 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
      if (on("optical")) drawFocusRing(ctx, x, y, u(11), tokens.amber, scale);
    }
    for (const k of IDS) {
      const { x, y } = at(UNIT_RATIOS[k]);
      drawDot(ctx, x, y, u(k === id ? 6.5 : 4.5), k === id ? tokens.cyan : tokens.textDim);
      if (on("experiment")) drawFocusRing(ctx, x, y, u(11), tokens.cyan, scale);
    }
    if (on("speed") || on("epsilon")) drawFocusRing(ctx, chosen.x, chosen.y, u(12), tokens.cyan, scale);
    drawLabel(ctx, (speed / 1e6).toFixed(1), chosen.x + (year > 1890 ? -u(12) : u(12)), chosen.y + (speed > SPEED_OF_LIGHT ? -u(12) : u(14)), {
      bounds, color: tokens.cyan, font: tokens.fontLabel, plate: tokens.bg1, scale, align: year > 1890 ? "right" : "left",
    });
  });

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("speed"), value: `${Math.round(speed / 1000).toLocaleString("en-US")} km/s`, color: "var(--color-cyan)", guideKey: "speed" },
            { label: t("difference"), value: `${off > 0 ? "+" : "−"}${Math.abs(off).toFixed(Math.abs(off) < 0.1 ? 2 : 1)}%`, color: "var(--color-magenta)", guideKey: "difference" },
            { label: "ε₀", value: `${(permittivityFromSpeed(speed) * 1e12).toFixed(2)} pF/m`, guideKey: "epsilon" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="experiment" value={id} options={IDS.map((k) => ({ id: k, label: t(k) }))} onChange={setId} />
      </SceneControlGroup>
    </FigureFrame>
  );
}
