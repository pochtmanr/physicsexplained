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
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawGraph, drawReading, makeGraph, trace } from "@/components/physics/engine-cycles/graph-kit";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { GRIDS, heatingEmissions } from "@/lib/physics/thermodynamics/cooling-machines";

const GRID_MAX = 1000;
const Y_MAX = 400;
type Region = keyof typeof GRIDS;
const REGIONS = Object.keys(GRIDS) as Region[];

/**
 * Dictionary figure (heat pump): CO2 for one kilowatt-hour of warmth against
 * the CO2 of the electricity, for a heat pump, a gas boiler and an electric heater.
 */
export function HeatingEmissionsScene() {
  const t = useTranslations("scenes.heatingEmissions");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 300,
    initialWidth: 600,
    fullView: "fill",
  });
  const [grid, setGrid] = useState<number>(GRIDS.world);
  const [rating, setRating] = useState(3.7);
  const [boilerPercent, setBoilerPercent] = useState(90);

  const now = heatingEmissions(grid, rating, boilerPercent / 100);
  const at = (g: number) => heatingEmissions(g, rating, boilerPercent / 100);

  const u = (n: number) => n * tokens.scale;
  const graph = makeGraph(
    { left: u(38), top: u(28), width: width - u(38) - u(14), height: height - u(28) - u(36) },
    { min: 0, max: GRID_MAX },
    { min: 0, max: Y_MAX },
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!graph.inside(x, y)) return null;
    const e = at(graph.X(x));
    if (now.breakEven <= GRID_MAX && Math.hypot(x - graph.x(now.breakEven), y - graph.y(now.boiler)) < u(12)) return "breakEven";
    if (Math.abs(y - graph.y(e.pump)) < u(9)) return "pump";
    if (Math.abs(y - graph.y(e.boiler)) < u(9)) return "boiler";
    if (Math.abs(y - graph.y(e.heater)) < u(9)) return "heater";
    if (Math.abs(x - graph.x(grid)) < u(8)) return "grid";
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
    drawGraph(ctx, tokens, graph, { x: [0, 200, 400, 600, 800, 1000], y: [0, 100, 200, 300, 400] }, { x: t("xAxis"), y: t("yAxis") }, bounds);

    // Where the heat pump beats the boiler: the area between the two lines.
    const cross = Math.min(GRID_MAX, now.breakEven);
    ctx.fillStyle = hexToRgba(tokens.cyan, on("breakEven") ? 0.22 : 0.09);
    trace(ctx, graph, [[0, 0], [cross, cross / rating], [cross, now.boiler], [0, now.boiler]]);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("grid", "region") ? 2.5 : 1.2);
    trace(ctx, graph, [[grid, 0], [grid, Y_MAX]]);
    ctx.stroke();

    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("heater") ? 3 : 1.5);
    ctx.setLineDash([u(3), u(4)]);
    trace(ctx, graph, [[0, 0], [Y_MAX, Y_MAX]]);
    ctx.stroke();
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(on("boiler") ? 3.6 : 2.2);
    ctx.setLineDash([u(9), u(5)]);
    trace(ctx, graph, [[0, now.boiler], [GRID_MAX, now.boiler]]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("pump", "rating") ? 4 : 2.8);
    const end = Math.min(GRID_MAX, Y_MAX * rating);
    trace(ctx, graph, [[0, 0], [end, end / rating]]);
    ctx.stroke();

    dot(ctx, graph.x(grid), graph.y(now.boiler), u(4.5), tokens.magenta);
    if (grid <= Y_MAX) dot(ctx, graph.x(grid), graph.y(now.heater), u(4.5), tokens.textBright);
    if (now.pump <= Y_MAX) dot(ctx, graph.x(grid), graph.y(now.pump), u(5.5), tokens.cyan);
    if (now.breakEven <= GRID_MAX) drawFocusRing(ctx, graph.x(now.breakEven), graph.y(now.boiler), u(on("breakEven") ? 12 : 8), tokens.textBright, tokens.scale);

    const label = { bounds, font: tokens.fontLabel, color: tokens.textBright, scale: tokens.scale, plate: tokens.bg, direction: "inherit" as const };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const right = graph.left + graph.width - u(2);
    placeLabel(ctx, t("heaterName"), [{ x: graph.x(330), y: graph.y(375) }, { x: right, y: graph.y(375), align: "right" }], { ...label, color: tokens.textLabel }, taken);
    placeLabel(
      ctx,
      t("boilerName"),
      [{ x: graph.left + u(6), y: graph.y(now.boiler) - u(14) }],
      { ...label, color: tokens.magenta },
      taken,
    );
    placeLabel(ctx, t("pumpName"), [{ x: right, y: graph.y(12), align: "right" }], { ...label, color: tokens.cyan }, taken);
    drawReading(ctx, tokens, graph, pointer, (g, e) => ({ x: `${g.toFixed(0)} g`, y: `${e.toFixed(0)} g` }), bounds);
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
              { label: t("pump"), value: `${now.pump.toFixed(0)} g`, color: "var(--color-cyan)", guideKey: "pump" },
              { label: t("boiler"), value: `${now.boiler.toFixed(0)} g`, color: "var(--color-magenta)", guideKey: "boiler" },
              { label: t("heater"), value: `${now.heater.toFixed(0)} g`, guideKey: "heater" },
              { label: t("breakEven"), value: `${now.breakEven.toFixed(0)} g/kWh`, guideKey: "breakEven" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <OptionRow
            guideKey="region"
            label={t("region")}
            options={REGIONS.map((k) => ({ key: k, label: t(k) }))}
            value={REGIONS.find((k) => GRIDS[k] === grid) ?? ("" as Region)}
            onChange={(k) => setGrid(GRIDS[k])}
          />
          <SceneSlider label={t("grid")} guideKey="grid" value={grid} min={0} max={GRID_MAX} step={1} onChange={setGrid} display={`${grid} g/kWh`} />
          <SceneSlider label={t("rating")} guideKey="rating" value={rating} min={1.5} max={5} step={0.1} onChange={setRating} display={rating.toFixed(1)} />
          <SceneSlider label={t("efficiency")} guideKey="efficiency" value={boilerPercent} min={70} max={98} step={1} onChange={setBoilerPercent} display={`${boilerPercent} %`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
