"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot, drawMeasurement } from "@/components/physics/kinetic-energy-plot";
import {
  FigureFrame, drawGraphFrame, inBox, plotOn, segment, trace,
} from "@/components/physics/dictionary-motion/picture-and-graph";
import { josephsonStep, junctionVoltage } from "@/lib/physics/potential-and-permittivity";

const I_MAX = 3;
const Y_MAX = 360;
const POINTS = 90;

/**
 * Voltage across a Josephson junction under microwaves, against the steady
 * current. The voltage waits at whole multiples of hf/2e. A still graph,
 * integrated afresh for each frequency.
 */
export function JosephsonStepsScene() {
  const t = useTranslations("scenes.josephsonSteps");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 400, minHeight: 300, initialWidth: 640, fullView: "fill",
  });
  const [ghz, setGhz] = useState(70);
  const [current, setCurrent] = useState(1.4);

  // The whole curve takes some milliseconds on a computer and more on a phone, so it may follow a drag a moment later.
  const settled = useDeferredValue(ghz);
  const curve = useMemo(
    () => Array.from({ length: POINTS + 1 }, (_, k) => {
      const x = (I_MAX * k) / POINTS;
      return { x, y: junctionVoltage(x, settled * 1e9) * 1e6 };
    }),
    [settled],
  );
  const voltage = useMemo(() => junctionVoltage(current, ghz * 1e9) * 1e6, [current, ghz]);
  const step = josephsonStep(ghz * 1e9) * 1e6; // µV
  const n = Math.round(voltage / step);
  const locked = Math.abs(voltage - n * step) < 0.004 * step;

  const scale = tokens.scale;
  const u = (k: number) => k * scale;
  const bounds = { width, height };
  const graph = { left: u(52), right: width - u(22), top: u(36), bottom: height - u(30) };
  const plot = plotOn(graph, bounds, [0, I_MAX], [0, Y_MAX]);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inBox(graph, x, y)) return null;
    if (Math.hypot(x - plot.toX(current), y - plot.toY(voltage)) < u(10)) return "voltage";
    const value = ((graph.bottom - y) / (graph.bottom - graph.top)) * Y_MAX;
    const near = Math.round(value / step) * step;
    return Math.abs(plot.toY(near) - y) < u(6) ? "step" : "curve";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    drawGraphFrame(ctx, tokens, plot, {
      title: t("graphTitle"),
      x: { ticks: [0, 1, 2, 3], step: 1 },
      y: { ticks: [0, 100, 200, 300], step: 100 },
      xUnit: " I₀",
    });
    ctx.strokeStyle = hexToRgba(tokens.amber, on("step") || on("frequency") ? 1 : 0.6);
    ctx.lineWidth = u(on("step") || on("frequency") ? 2 : 1);
    ctx.setLineDash([u(5), u(4)]);
    for (let k = 1; k * step < Y_MAX; k++) segment(ctx, graph.left, plot.toY(k * step), graph.right, plot.toY(k * step));
    ctx.setLineDash([]);
    trace(ctx, curve, plot.toX, plot.toY, tokens.cyan, u(on("curve") ? 3.5 : 2.5));
    if (pointer && on("curve") && inBox(graph, pointer.x, pointer.y)) {
      const at = Math.round(((pointer.x - graph.left) / (graph.right - graph.left)) * POINTS);
      const p = curve[at];
      drawMeasurement(ctx, tokens, plot, { ...p, xText: p.x.toFixed(2), yText: p.y.toFixed(0), color: tokens.cyan });
    } else {
      drawDot(ctx, plot.toX(current), plot.toY(voltage), u(5.5), tokens.textBright);
      if (on("voltage") || on("current") || on("number")) {
        drawFocusRing(ctx, plot.toX(current), plot.toY(voltage), u(11), tokens.cyan, scale);
      }
    }
  });

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("step"), value: `${step.toFixed(2)} µV`, color: "var(--color-amber)", guideKey: "step" },
            { label: t("voltage"), value: `${Math.abs(voltage).toFixed(2)} µV`, color: "var(--color-cyan)", guideKey: "voltage" },
            { label: t("number"), value: locked ? String(Math.abs(n)) : t("between"), guideKey: "number" },
            { label: t("junctions"), value: Math.ceil(1e6 / step).toLocaleString("en-US"), guideKey: "junctions" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("frequency")} guideKey="frequency" value={ghz} min={40} max={100} step={1} onChange={setGhz} display={`${ghz} GHz`} />
        <SceneSlider label={t("current")} guideKey="current" value={current} min={0} max={I_MAX} step={0.02} onChange={setCurrent} display={`${current.toFixed(2)} I₀`} />
      </SceneControlGroup>
    </FigureFrame>
  );
}
