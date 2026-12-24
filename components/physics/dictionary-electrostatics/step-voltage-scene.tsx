"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot, drawMeasurement } from "@/components/physics/kinetic-energy-plot";
import {
  FigureFrame, TWO_PART_SIZE, drawGraphFrame, inBox, plotOn, sample, segment, trace, twoParts,
} from "@/components/physics/dictionary-motion/picture-and-graph";
import { feetDistances, groundPotential } from "@/lib/physics/potential-and-permittivity";

/** Current into the ground, A, and the resistivity of the soil, Ω·m. */
const CURRENT = 100;
const SOIL = 100;
const R_MIN = 1;
const R_MAX = 15;
const Y_MAX = 1600;
/** Volts between neighbouring rings. */
const RING = 100;

const potential = (r: number) => groundPotential(CURRENT, SOIL, r);

/**
 * The ground around a fallen power line, seen from above, with equipotential
 * rings every 100 V and a person's two feet. The voltage between the feet
 * depends on the length and the direction of the step. A still drawing.
 */
export function StepVoltageScene() {
  const t = useTranslations("scenes.stepVoltage");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, TWO_PART_SIZE);
  const [distance, setDistance] = useState(2);
  const [step, setStep] = useState(0.8);
  const [angle, setAngle] = useState(0);
  const rad = (angle * Math.PI) / 180;
  const [near, far] = feetDistances(distance, step, rad);
  const between = potential(near) - potential(far);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { picture, graph } = twoParts(width, height, scale, 0.48);
  const plot = plotOn(graph, bounds, [0, R_MAX], [0, Y_MAX]);
  const origin = { x: picture.left + u(18), y: (picture.top + picture.bottom) / 2 };
  const perMetre = (picture.right - origin.x) / R_MAX;
  const foot = (side: 1 | -1) => ({
    x: origin.x + (distance + (side * step * Math.cos(rad)) / 2) * perMetre,
    y: origin.y - ((side * step * Math.sin(rad)) / 2) * perMetre,
  });
  const a = foot(-1);
  const b = foot(1);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inBox(graph, x, y)) {
      return x >= plot.toX(near) - u(5) && x <= plot.toX(far) + u(5) ? "between" : "curve";
    }
    if (!inBox(picture, x, y)) return null;
    if (Math.hypot(x - (a.x + b.x) / 2, y - origin.y) <= Math.max(u(12), (step * perMetre) / 2 + u(6))) return "feet";
    if (Math.hypot(x - origin.x, y - origin.y) <= u(12)) return "contact";
    return "rings";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;

    // ---- From above ----
    ctx.save();
    ctx.beginPath();
    ctx.rect(picture.left, picture.top, picture.right - picture.left, picture.bottom - picture.top);
    ctx.clip();
    for (let v = RING; v <= Y_MAX; v += RING) {
      const r = ((CURRENT * SOIL) / (2 * Math.PI * v)) * perMetre;
      ctx.strokeStyle = hexToRgba(tokens.red, on("rings") ? 0.95 : 0.55);
      ctx.lineWidth = u(on("rings") ? 1.75 : 1);
      ctx.beginPath();
      ctx.arc(origin.x, origin.y, r, 0, 2 * Math.PI);
      ctx.stroke();
    }
    ctx.restore();
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, plate: tokens.bg1, scale, align: "center" } as const;
    for (const v of [100, 200, 400]) {
      const r = ((CURRENT * SOIL) / (2 * Math.PI * v)) * perMetre;
      const lift = Math.min(r * 0.8, (picture.bottom - picture.top) / 2 - u(12));
      const x = origin.x + Math.sqrt(r * r - lift * lift);
      if (x < picture.right - u(14)) drawLabel(ctx, `${v} V`, x, origin.y + lift, small);
    }
    drawDot(ctx, origin.x, origin.y, u(5), tokens.amber);
    if (on("contact")) drawFocusRing(ctx, origin.x, origin.y, u(11), tokens.amber, scale);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(1.5);
    segment(ctx, a.x, a.y, b.x, b.y);
    drawDot(ctx, a.x, a.y, u(4.5), tokens.cyan);
    drawDot(ctx, b.x, b.y, u(4.5), tokens.magenta);
    if (on("feet") || on("distance") || on("step") || on("angle")) {
      drawFocusRing(ctx, (a.x + b.x) / 2, origin.y, (step * perMetre) / 2 + u(10), tokens.cyan, scale);
    }

    // ---- Potential against distance ----
    drawGraphFrame(ctx, tokens, plot, {
      title: t("graphTitle"),
      x: { ticks: [0, 5, 10, 15], step: 5 },
      y: { ticks: [0, 400, 800, 1200, 1600], step: 400 },
      xUnit: " m",
    });
    trace(ctx, sample(potential, R_MIN, R_MAX, 160), plot.toX, plot.toY, tokens.red, u(on("curve") ? 3.5 : 2.25));
    if (pointer && on("curve") && inBox(graph, pointer.x, pointer.y)) {
      const at = ((pointer.x - graph.left) / (graph.right - graph.left)) * R_MAX;
      if (at >= R_MIN) {
        drawMeasurement(ctx, tokens, plot, {
          x: at, y: potential(at), xText: at.toFixed(1), yText: potential(at).toFixed(0), color: tokens.red,
        });
      }
    }
    ctx.lineWidth = u(on("between") ? 2 : 1.25);
    ctx.setLineDash([u(4), u(3)]);
    ctx.strokeStyle = tokens.cyan;
    segment(ctx, graph.left, plot.toY(potential(near)), plot.toX(near), plot.toY(potential(near)));
    ctx.strokeStyle = tokens.magenta;
    segment(ctx, graph.left, plot.toY(potential(far)), plot.toX(far), plot.toY(potential(far)));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("between") ? 7 : 4);
    segment(ctx, graph.left + u(3), plot.toY(potential(near)), graph.left + u(3), plot.toY(potential(far)));
    drawDot(ctx, plot.toX(near), plot.toY(potential(near)), u(4.5), tokens.cyan);
    drawDot(ctx, plot.toX(far), plot.toY(potential(far)), u(4.5), tokens.magenta);
  });

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("nearFoot"), value: `${potential(near).toFixed(0)} V`, color: "var(--color-cyan)", guideKey: "feet" },
            { label: t("farFoot"), value: `${potential(far).toFixed(0)} V`, color: "var(--color-magenta)", guideKey: "feet" },
            { label: t("between"), value: `${between < 0.5 ? 0 : between.toFixed(0)} V`, color: "var(--color-amber)", guideKey: "between" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("distance")} guideKey="distance" value={distance} min={1.5} max={14} step={0.1} onChange={setDistance} display={`${distance.toFixed(1)} m`} />
        <SceneSlider label={t("step")} guideKey="step" value={step} min={0} max={1} step={0.05} onChange={setStep} display={`${step.toFixed(2)} m`} />
        <SceneSlider label={t("angle")} guideKey="angle" value={angle} min={0} max={90} step={5} onChange={setAngle} display={`${angle}°`} />
      </SceneControlGroup>
    </FigureFrame>
  );
}
