"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawGraph, drawReading, makeGraph, trace } from "@/components/physics/engine-cycles/graph-kit";
import { COMPRESSOR_W, HALF_BAND, freezerCycle, freezerPhases } from "@/lib/physics/thermodynamics/cooling-machines";

/** Length of the time axis, hours. */
const HOURS = 6;
const celsius = (c: number) => `${Math.round(c) < 0 ? "−" : ""}${Math.abs(Math.round(c))} °C`;

/**
 * Dictionary figure (refrigerator): the temperature of a freezer over six
 * hours while the thermostat switches the compressor on and off, with the
 * electric power under it.
 */
export function FreezerThermostatScene() {
  const t = useTranslations("scenes.freezerThermostat");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 320,
    initialWidth: 600,
    fullView: "fill",
  });
  const [boxC, setBoxC] = useState(-18);
  const [kitchenC, setKitchenC] = useState(25);
  const [leak, setLeak] = useState(0.8);

  const setting = { boxC, kitchenC, leak };
  const cycle = freezerCycle(setting);
  const phases = freezerPhases(setting, HOURS);
  const last = phases[phases.length - 1];
  const warmest = Math.max(boxC + HALF_BAND, last.at(last.to));
  const range = { min: boxC - 6, max: Math.max(boxC + 6, warmest + 3) };

  const u = (n: number) => n * tokens.scale;
  const left = u(38);
  const inner = width - left - u(14);
  const strip = { left, top: height - u(34) - u(40), width: inner, height: u(40) };
  const xAxis = { min: 0, max: HOURS };
  const graph = makeGraph({ left, top: u(28), width: inner, height: strip.top - u(26) - u(28) }, xAxis, range);
  const power = makeGraph(strip, xAxis, { min: 0, max: 60 });
  const tempAt = (h: number) => (phases.find((p) => h <= p.to) ?? last).at(h);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (power.inside(x, y)) return "running";
    if (!graph.inside(x, y)) return null;
    if (Math.abs(y - graph.y(tempAt(graph.X(x)))) < u(9)) return "temperature";
    return Math.abs(y - graph.y(boxC)) < u(8) ? "box" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (...keys: string[]) => activeKey !== null && keys.includes(activeKey);
    const hours = [0, 1, 2, 3, 4, 5, 6];
    const { ticks } = niceTicks(range.min, range.max, 5);

    drawGraph(ctx, tokens, graph, { x: [], y: [] }, { x: "", y: t("yAxis") }, bounds);
    drawGraph(ctx, tokens, power, { x: hours, y: [] }, { x: t("xAxis"), y: t("strip") }, bounds);
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    ctx.beginPath();
    for (const v of ticks) {
      ctx.moveTo(graph.left, graph.y(v));
      ctx.lineTo(graph.left + inner, graph.y(v));
    }
    ctx.stroke();
    for (const v of ticks) {
      drawLabel(ctx, `${v < 0 ? "−" : ""}${Math.abs(v)}`, left - u(6), graph.y(v), {
        bounds,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
        align: "right",
      });
    }

    // The band the thermostat allows, and the chosen temperature.
    ctx.fillStyle = hexToRgba(tokens.mint, on("box") ? 0.22 : 0.1);
    ctx.fillRect(graph.left, graph.y(boxC + HALF_BAND), inner, graph.y(boxC - HALF_BAND) - graph.y(boxC + HALF_BAND));
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("box") ? 2.5 : 1.2);
    ctx.setLineDash([u(5), u(4)]);
    trace(ctx, graph, [[0, boxC], [HOURS, boxC]]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Compressor on: solid line and a filled block under it. Off: dashed line.
    for (const p of phases) {
      const n = 40;
      const points = Array.from({ length: n + 1 }, (_, i) => {
        const h = p.from + ((p.to - p.from) * i) / n;
        return [h, p.at(h)] as const;
      });
      ctx.strokeStyle = p.on ? tokens.cyan : tokens.amber;
      ctx.lineWidth = u(on("temperature") || (p.on && on("running")) ? 4 : 2.6);
      ctx.setLineDash(p.on ? [] : [u(6), u(3)]);
      trace(ctx, graph, points);
      ctx.stroke();
      ctx.setLineDash([]);
      if (p.on) {
        ctx.fillStyle = hexToRgba(tokens.cyan, on("running", "daily") ? 0.65 : 0.38);
        ctx.fillRect(power.x(p.from), power.y(COMPRESSOR_W), power.x(p.to) - power.x(p.from), power.y(0) - power.y(COMPRESSOR_W));
      }
    }
    drawReading(ctx, tokens, graph, pointer, (h, T) => ({ x: `${h.toFixed(1)} h`, y: celsius(T) }), bounds);
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("heatIn"), value: `${cycle.heatIn.toFixed(0)} W`, color: "var(--color-amber)", guideKey: "heatIn" },
              { label: t("rating"), value: cycle.cop.toFixed(2), guideKey: "rating" },
              { label: t("running"), value: `${(100 * cycle.running).toFixed(0)} %`, color: "var(--color-cyan)", guideKey: "running" },
              { label: t("daily"), value: `${cycle.dailyKWh.toFixed(2)} kWh`, guideKey: "daily" },
              { label: t("temperature"), value: cycle.holds ? `${celsius(boxC - HALF_BAND)} … ${celsius(boxC + HALF_BAND)}` : celsius(cycle.lowestC), guideKey: "temperature" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("box")} guideKey="box" value={boxC} min={-24} max={5} step={1} onChange={setBoxC} display={celsius(boxC)} />
          <SceneSlider label={t("kitchen")} guideKey="kitchen" value={kitchenC} min={10} max={40} step={1} onChange={setKitchenC} display={celsius(kitchenC)} />
          <SceneSlider label={t("leak")} guideKey="leak" value={leak} min={0.3} max={2} step={0.1} onChange={setLeak} display={`${leak.toFixed(1)} W/K`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
