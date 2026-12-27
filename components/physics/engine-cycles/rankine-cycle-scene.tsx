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
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { carnotEfficiency } from "@/lib/physics/thermodynamics/carnot";
import { LINES } from "@/lib/physics/thermodynamics/phase-diagram";
import { rankineCycle, saturation, superheatedSteam } from "@/lib/physics/thermodynamics/steam";
import { ZERO_CELSIUS_K as ZERO } from "@/lib/physics/thermodynamics/water-saturation";
import { drawGraph, drawReading, makeGraph, trace } from "./graph-kit";

type Point = readonly [number, number];
type Steam = "saturated" | "superheated";

/** The dome: saturated liquid up to the critical point, then saturated steam down again. */
const LIQUID: Point[] = [];
const VAPOUR: Point[] = [];
for (let i = 0; i <= 90; i++) {
  const T = LINES.water.tripleK + (LINES.water.criticalK - LINES.water.tripleK) * (1 - (1 - i / 90) ** 2);
  const s = saturation(T);
  LIQUID.push([s.sLiquid / 1000, T - ZERO]);
  VAPOUR.unshift([s.sVapour / 1000, T - ZERO]);
}

/** Steam heated or cooled at constant pressure between two temperatures (K). */
function isobar(P: number, from: number, to: number): Point[] {
  return Array.from({ length: 21 }, (_, i) => {
    const T = from + ((to - from) * i) / 20;
    return [superheatedSteam(T, P).s / 1000, T - ZERO] as const;
  });
}

/**
 * FIG.10c — the ideal steam cycle of one kilogram of water on the T–S plane.
 * Boiler pressure, steam temperature and condenser temperature are free; all
 * properties are those of real water and steam.
 */
export function RankineCycleScene() {
  const t = useTranslations("scenes.rankineCycle");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.6, maxHeight: 420, minHeight: 330, initialWidth: 600, fullView: "fill" });
  const [pressure, setPressure] = useState(10);
  const [steam, setSteam] = useState<Steam>("superheated");
  const [steamC, setSteamC] = useState(500);
  const [condenserC, setCondenserC] = useState(45);

  const cycle = rankineCycle({
    boilerP: pressure * 1e6,
    steamT: steam === "superheated" ? steamC + ZERO : null,
    condenserT: condenserC + ZERO,
  });
  const [p1, , p3, p4] = cycle.states;
  const boilC = cycle.boilT - ZERO;
  const boil = saturation(cycle.boilT);
  const low = saturation(condenserC + ZERO);
  const meanC = cycle.meanT - ZERO;
  const limit = carnotEfficiency(p3.T, p1.T);

  const u = (n: number) => n * tokens.scale;
  const graph = makeGraph(
    { left: u(40), top: u(26), width: width - u(54), height: height - u(26) - u(36) },
    { min: 0, max: 9 },
    { min: 0, max: 650 },
  );
  const at = (s: { s: number; T: number }) => [graph.x(s.s / 1000), graph.y(s.T - ZERO)] as const;
  const [x1, y1] = at(p1);
  const [x3, y3] = at(p3);
  const [x4, y4] = at(p4);
  const yBoil = graph.y(boilC);
  const xBoil0 = graph.x(boil.sLiquid / 1000);
  const xBoil1 = graph.x(boil.sVapour / 1000);
  const yMean = graph.y(meanC);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!graph.inside(x, y)) return null;
    if (Math.hypot(x - x1, y - y1) < u(10)) return "pump";
    if (Math.hypot(x - x4, y - y4) < u(10)) return "dryness";
    if (Math.abs(x - x3) < u(8) && y > y3 && y < y4) return "turbine";
    if (Math.abs(y - yMean) < u(5) && x > x1 && x < x3) return "mean";
    if (Math.abs(y - y1) < u(8) && x > x1 && x < x4) return "heatOut";
    if (Math.abs(y - yBoil) < u(8) && x > xBoil0 && x < xBoil1) return "heatIn";
    return x > x1 && x < x3 && y < y1 && y > yBoil ? "efficiency" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawGraph(ctx, tokens, graph, { x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], y: [0, 100, 200, 300, 400, 500, 600] }, { x: "S (kJ/K)", y: "T (°C)" }, bounds);

    // The dome.
    trace(ctx, graph, [...LIQUID, ...VAPOUR]);
    ctx.fillStyle = hexToRgba(tokens.textDim, 0.1);
    ctx.fill();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    ctx.stroke();

    // The four parts of the loop. The compressed water follows the edge of the dome.
    const heating: Point[] = [
      ...LIQUID.filter(([, T]) => T > condenserC && T < boilC),
      [boil.sLiquid / 1000, boilC],
      [boil.sVapour / 1000, boilC],
      ...(p3.T > cycle.boilT ? isobar(p3.P, cycle.boilT, p3.T) : []),
    ];
    heating.unshift([p1.s / 1000, condenserC]);
    const expansion: Point[] = [[p3.s / 1000, p3.T - ZERO], [p4.s / 1000, p4.T - ZERO]];
    const condensing: Point[] = [
      ...(p4.T > p1.T + 0.01 ? [...isobar(p4.P, p4.T, p1.T), [low.sVapour / 1000, condenserC] as const] : [[p4.s / 1000, condenserC] as const]),
      [p1.s / 1000, condenserC],
    ];
    trace(ctx, graph, [...heating, ...expansion, ...condensing]);
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "efficiency" ? 0.32 : 0.14);
    ctx.fill();
    const part = (points: Point[], color: string, on: boolean, dash: number[] = []) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? 4.5 : 2.75);
      ctx.setLineDash(dash);
      ctx.lineJoin = "round";
      trace(ctx, graph, points);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    part(heating, tokens.amber, activeKey === "heatIn" || activeKey === "pressure");
    part(expansion, tokens.cyan, activeKey === "turbine");
    part(condensing, tokens.textLabel, activeKey === "heatOut" || activeKey === "condenser", [u(6), u(3)]);

    // The mean temperature at which heat comes in.
    ctx.strokeStyle = hexToRgba(tokens.amber, activeKey === "mean" ? 1 : 0.7);
    ctx.lineWidth = u(activeKey === "mean" ? 2 : 1);
    ctx.setLineDash([u(2), u(4)]);
    ctx.beginPath();
    ctx.moveTo(x1, yMean);
    ctx.lineTo(x3, yMean);
    ctx.stroke();
    ctx.setLineDash([]);

    for (const [x, y] of [[x1, y1], [x3, y3], [x4, y4]]) dot(ctx, x, y, u(4), tokens.textBright);
    const ring = activeKey === "pump" ? [x1, y1] : activeKey === "dryness" ? [x4, y4] : activeKey === "steam" ? [x3, y3] : null;
    if (ring) drawFocusRing(ctx, ring[0], ring[1], u(10), tokens.textBright, tokens.scale);

    const name = { bounds, font: tokens.fontHudLarge, color: tokens.textBright, scale: tokens.scale };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale, plate: tokens.bg };
    drawLabel(ctx, "1, 2", graph.left + u(3), y1 - u(14), name);
    drawLabel(ctx, "3", x3 + u(8), y3 - u(8), name);
    drawLabel(ctx, "4", x4 + u(8), y4 - u(11), name);
    const taken: { x: number; y: number; width: number; height: number }[] = [
      { x: x3 - u(2), y: y3, width: u(4), height: y4 - y3 },
      { x: x4 + u(4), y: y4 - u(20), width: u(14), height: u(18) },
      { x: x3 + u(4), y: y3 - u(17), width: u(14), height: u(18) },
    ];
    const middle = (xBoil0 + xBoil1) / 2;
    const above = { x: middle, y: yBoil - u(11), align: "center" as const };
    const below = { x: middle, y: yBoil + u(12), align: "center" as const };
    placeLabel(ctx, t("heatInMark"), boilC > 325 ? [below, { x: x3 - u(6), y: yBoil + u(12), align: "right" }] : [above, below], { ...small, color: tokens.amber }, taken);
    placeLabel(ctx, t("heatOutMark"), [{ x: (x1 + x4) / 2, y: y1 - u(11), align: "center" }], small, taken);
    // Beside the turbine's line on the outer side, or just inside it when that runs near the edge.
    placeLabel(ctx, t("meanMark"), [{ x: x3 + u(6), y: yMean }, { x: x3 + u(6), y: yMean + u(9) }, { x: x3 - u(6), y: yMean - u(10), align: "right" }], { ...small, color: tokens.amber }, taken);
    const mid = graph.y((boilC + condenserC) / 2);
    placeLabel(ctx, t("both"), [{ x: graph.x(3.9), y: mid, align: "center" }, { x: graph.x(3.9), y: yBoil - u(27), align: "center" }], small, taken);
    placeLabel(ctx, t("water"), [{ x: graph.x(0.25), y: graph.y(350) }], small, taken);
    placeLabel(ctx, t("steamName"), [{ x: graph.x(8.95), y: graph.y(620), align: "right" }, { x: graph.x(8.95), y: graph.y(480), align: "right" }, { x: graph.x(7.2), y: graph.y(615), align: "right" }], small, taken);
    drawReading(ctx, tokens, graph, pointer, (S, T) => ({ x: `${S.toFixed(2)} kJ/K`, y: `${T.toFixed(0)} °C` }), bounds);
  });

  const kJ = (v: number, digits = 0) => `${(v / 1000).toFixed(digits)} kJ`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("efficiency"), value: `${(100 * cycle.efficiency).toFixed(1)} %`, color: "var(--color-cyan)", guideKey: "efficiency" },
              { label: t("limit"), value: `${(100 * limit).toFixed(1)} %`, guideKey: "limit" },
              { label: t("heatIn"), value: kJ(cycle.heatIn), color: "var(--color-amber)", guideKey: "heatIn" },
              { label: t("heatOut"), value: kJ(cycle.heatOut), guideKey: "heatOut" },
              { label: t("turbine"), value: kJ(cycle.turbineWork), guideKey: "turbine" },
              { label: t("pump"), value: kJ(cycle.pumpWork, 1), guideKey: "pump" },
              { label: t("mean"), value: `${meanC.toFixed(0)} °C`, guideKey: "mean" },
              { label: t("dryness"), value: `${(100 * (1 - cycle.dryness)).toFixed(0)} %`, guideKey: "dryness" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("pressure")} guideKey="pressure" value={pressure} min={1} max={16} step={0.5} onChange={setPressure} display={`${pressure.toFixed(1)} MPa`} />
          <OptionRow
            guideKey="steam"
            label={t("steam")}
            options={[
              { key: "saturated", label: t("saturated") },
              { key: "superheated", label: t("superheated") },
            ]}
            value={steam}
            onChange={setSteam}
          />
          {steam === "superheated" ? (
            <SceneSlider label={t("steamT")} guideKey="steam" value={steamC} min={350} max={600} step={10} onChange={setSteamC} display={`${steamC} °C`} />
          ) : null}
          <SceneSlider label={t("condenser")} guideKey="condenser" value={condenserC} min={25} max={100} step={1} onChange={setCondenserC} display={`${condenserC} °C`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
