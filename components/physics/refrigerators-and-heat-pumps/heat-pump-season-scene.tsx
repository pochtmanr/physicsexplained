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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawGraph, drawReading, makeGraph, trace } from "@/components/physics/engine-cycles/graph-kit";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  SEASON,
  SEASON_MAX_C,
  SEASON_MIN_C,
  seasonalCOP,
  sourceLimit,
  testedCOP,
  type HeatSource,
} from "@/lib/physics/thermodynamics/heat-pump-season";

const celsius = (c: number) => `${c < 0 ? "−" : ""}${Math.abs(c)} °C`;
const HEAT_KWH = 10;
const Y = { min: 0.85, max: 24, log: true } as const;
const TOP_SHARE = 0.095;

/**
 * FIG.28c — heat delivered per unit of electricity against the outdoor
 * temperature: the Carnot limit and a fit to test data. The bars under it show
 * at which temperatures a season's heat is needed.
 */
export function HeatPumpSeasonScene() {
  const t = useTranslations("scenes.heatPumpSeason");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 340,
    initialWidth: 600,
    fullView: "fill",
  });
  const [source, setSource] = useState<HeatSource>("air");
  const [water, setWater] = useState(35);
  const [outdoor, setOutdoor] = useState(0);

  const real = testedCOP(source, water, outdoor);
  const limit = sourceLimit(source, water, outdoor);
  const season = seasonalCOP(source, water);

  const u = (n: number) => n * tokens.scale;
  const left = u(38);
  const inner = width - left - u(14);
  const strip = { left, top: height - u(34) - u(44), width: inner, height: u(44) };
  const xAxis = { min: SEASON_MIN_C - 0.5, max: SEASON_MAX_C + 0.5 };
  const graph = makeGraph({ left, top: u(28), width: inner, height: strip.top - u(26) - u(28) }, xAxis, Y);
  const bars = makeGraph(strip, xAxis, { min: 0, max: TOP_SHARE });

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (bars.inside(x, y)) return "demand";
    if (!graph.inside(x, y)) return null;
    const T = graph.X(x);
    if (Math.abs(y - graph.y(testedCOP(source, water, T))) < u(10)) return "real";
    if (Math.abs(y - graph.y(sourceLimit(source, water, T))) < u(10)) return "limit";
    if (Math.abs(x - graph.x(outdoor)) < u(8)) return "outdoor";
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (...keys: string[]) => activeKey !== null && keys.includes(activeKey);
    const ticks = [-10, -5, 0, 5, 10, 15];

    drawGraph(ctx, tokens, graph, { x: [], y: [1, 2, 5, 10, 20] }, { x: "", y: t("yAxis") }, bounds);
    drawGraph(ctx, tokens, bars, { x: ticks, y: [] }, { x: t("xAxis"), y: t("strip") }, bounds);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const v of ticks) {
      ctx.moveTo(graph.x(v), graph.top);
      ctx.lineTo(graph.x(v), graph.top + graph.height);
    }
    ctx.stroke();

    const barW = (inner / SEASON.length) * 0.72;
    for (const b of SEASON) {
      const here = b.outdoorC === outdoor;
      ctx.fillStyle = hexToRgba(here ? tokens.amber : tokens.textDim, here || on("demand", "season") ? 0.9 : 0.5);
      ctx.fillRect(bars.x(b.outdoorC) - barW / 2, bars.y(b.share), barW, bars.y(0) - bars.y(b.share));
    }

    // Outdoor temperature.
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("outdoor") ? 2.5 : 1.2);
    ctx.beginPath();
    ctx.moveTo(graph.x(outdoor), graph.top);
    ctx.lineTo(graph.x(outdoor), graph.top + graph.height);
    ctx.stroke();

    // Electric heater: one for one.
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("heater") ? 3 : 1.5);
    ctx.setLineDash([u(3), u(4)]);
    trace(ctx, graph, [[xAxis.min, 1], [xAxis.max, 1]]);
    ctx.stroke();

    const points = (f: (T: number) => number) =>
      Array.from({ length: 53 }, (_, i) => {
        const T = xAxis.min + ((xAxis.max - xAxis.min) * i) / 52;
        return [T, f(T)] as const;
      });
    ctx.strokeStyle = on("real", "season") ? hexToRgba(tokens.textBright, 0.35) : tokens.textBright;
    ctx.lineWidth = u(on("limit") ? 3 : 2);
    ctx.setLineDash([u(8), u(5)]);
    trace(ctx, graph, points((T) => sourceLimit(source, water, T)));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = on("limit") ? hexToRgba(tokens.cyan, 0.35) : tokens.cyan;
    ctx.lineWidth = u(on("real", "season") ? 4 : 2.8);
    trace(ctx, graph, points((T) => testedCOP(source, water, T)));
    ctx.stroke();

    dot(ctx, graph.x(outdoor), graph.y(limit), u(4.5), tokens.textBright);
    dot(ctx, graph.x(outdoor), graph.y(real), u(5.5), tokens.cyan);
    if (on("real", "electricity")) drawFocusRing(ctx, graph.x(outdoor), graph.y(real), u(12), tokens.cyan, tokens.scale);

    const label = { bounds, font: tokens.fontLabel, color: tokens.textBright, scale: tokens.scale, plate: tokens.bg, direction: "inherit" as const };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const lx = graph.left + u(6);
    const yReal = graph.y(testedCOP(source, water, SEASON_MIN_C));
    const yLimit = graph.y(sourceLimit(source, water, SEASON_MIN_C));
    placeLabel(ctx, t("limitName"), [{ x: lx, y: yLimit - u(20) }, { x: lx, y: yLimit + u(16) }], label, taken);
    placeLabel(ctx, t("realName"), [{ x: lx, y: yReal + u(15) }, { x: lx, y: yReal - u(14) }], { ...label, color: tokens.cyan }, taken);
    placeLabel(
      ctx,
      t("heaterName"),
      [{ x: graph.left + graph.width - u(4), y: graph.y(1) - u(12), align: "right" }],
      { ...label, font: tokens.fontHudSmall, color: tokens.textLabel },
      taken,
    );
    drawReading(
      ctx,
      tokens,
      graph,
      pointer,
      (T, C) => ({ x: celsius(Math.round(T)), y: C.toFixed(1) }),
      bounds,
    );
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
              { label: t("real"), value: real.toFixed(2), color: "var(--color-cyan)", guideKey: "real" },
              { label: t("limit"), value: limit.toFixed(1), guideKey: "limit" },
              { label: t("electricity"), value: `${(HEAT_KWH / real).toFixed(1)} kWh`, guideKey: "electricity" },
              { label: t("heater"), value: `${HEAT_KWH.toFixed(1)} kWh`, guideKey: "heater" },
              { label: t("demand"), value: `${(100 * SEASON[outdoor - SEASON_MIN_C].share).toFixed(1)} %`, color: "var(--color-amber)", guideKey: "demand" },
              { label: t("season"), value: season.toFixed(2), guideKey: "season" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <OptionRow
            guideKey="source"
            label={t("source")}
            options={(["air", "ground"] as const).map((k) => ({ key: k, label: t(k) }))}
            value={source}
            onChange={setSource}
          />
          <SceneSlider label={t("outdoor")} guideKey="outdoor" value={outdoor} min={SEASON_MIN_C} max={SEASON_MAX_C} step={1} onChange={setOutdoor} display={celsius(outdoor)} />
          <SceneSlider label={t("water")} guideKey="water" value={water} min={30} max={60} step={5} onChange={setWater} display={celsius(water)} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
