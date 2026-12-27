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
import {
  cycleOutline,
  dieselCycle,
  dieselEfficiency,
  ottoCycle,
  ottoEfficiency,
  type EngineKind,
} from "@/lib/physics/thermodynamics/engine-cycles";
import { drawGraph, drawReading, makeGraph, trace } from "./graph-kit";

/** Compression ratios each engine is offered, and the largest on the efficiency graph. */
const RATIO: Record<EngineKind, { min: number; max: number }> = { otto: { min: 2, max: 14 }, diesel: { min: 10, max: 24 } };
const R_MAX = 24;
const LINEAR = { V: { min: 0, max: 1.1 }, P: { min: 0, max: 12 }, vTicks: [0, 0.2, 0.4, 0.6, 0.8, 1], pTicks: [0, 2, 4, 6, 8, 10, 12] };
const LOG = {
  V: { min: 0.035, max: 1.6, log: true },
  P: { min: 0.06, max: 20, log: true },
  vTicks: [0.05, 0.1, 0.2, 0.5, 1],
  pTicks: [0.1, 0.2, 0.5, 1, 2, 5, 10],
};
type Scale = "linear" | "log";

/**
 * FIG.10b — the air-standard Otto and Diesel cycles on the P–V plane, and the
 * efficiency of both against the compression ratio. The charge is the same
 * litre of air throughout; each engine keeps its own compression ratio.
 */
export function EngineCyclesScene({ engine: first = "otto" }: { engine?: EngineKind }) {
  const t = useTranslations("scenes.engineCycles");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.6, maxHeight: 470, minHeight: 470, initialWidth: 600, fullView: "fill" });
  const [engine, setEngine] = useState<EngineKind>(first);
  const [ratios, setRatios] = useState<Record<EngineKind, number>>({ otto: 10, diesel: 18 });
  const [heat, setHeat] = useState(800);
  const [cutoff, setCutoff] = useState(2);
  const [scale, setScale] = useState<Scale>("linear");
  const r = ratios[engine];
  const cycle = engine === "otto" ? ottoCycle(r, heat) : dieselCycle(r, cutoff);
  const [s1, s2, s3, s4] = cycle.states;

  const u = (n: number) => n * tokens.scale;
  const axes = scale === "log" ? LOG : LINEAR;
  // Side by side when there is room, otherwise the loop above and the curves below.
  const wide = width >= u(560);
  const left = u(40);
  const right = u(14);
  const lower = u(36);
  const etaHeight = wide ? height - u(26) - lower : Math.max(u(100), (height - u(130)) * 0.36);
  const etaTop = height - lower - etaHeight;
  const etaWidth = wide ? width * 0.36 - left - right : width - left - right;
  const loop = makeGraph(
    {
      left,
      top: u(26),
      width: wide ? width * 0.64 - left - right : width - left - right,
      height: (wide ? height : etaTop - u(26)) - u(26) - lower,
    },
    axes.V,
    axes.P,
  );
  const curves = makeGraph({ left: width - right - etaWidth, top: etaTop, width: etaWidth, height: etaHeight }, { min: 0, max: 25 }, { min: 0, max: 100 });
  const px = (s: { V: number; P: number }) => [loop.x(s.V * 1000), loop.y(s.P / 1e6)] as const;

  const nearLeg = (x: number, y: number, a: { V: number; P: number }, b: { V: number; P: number }) => {
    const [ax, ay] = px(a);
    const [bx, by] = px(b);
    const len = Math.hypot(bx - ax, by - ay) || 1;
    const f = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / len ** 2));
    return Math.hypot(x - ax - f * (bx - ax), y - ay - f * (by - ay)) < u(8);
  };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (curves.inside(x, y)) return "efficiency";
    if (!loop.inside(x, y)) return null;
    const [x3, y3] = px(s3);
    if (Math.hypot(x - x3, y - y3) < u(9)) return "peak";
    const [x2, y2] = px(s2);
    if (Math.hypot(x - x2, y - y2) < u(9)) return "compressed";
    if (nearLeg(x, y, s2, s3)) return "heatIn";
    if (nearLeg(x, y, s4, s1)) return "heatOut";
    return "net";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const color = engine === "otto" ? tokens.cyan : tokens.magenta;

    // The loop.
    drawGraph(ctx, tokens, loop, { x: axes.vTicks, y: axes.pTicks }, { x: "V (L)", y: "P (MPa)" }, bounds);
    const outline = cycleOutline(cycle).map((p) => [p.V * 1000, p.P / 1e6] as const);
    ctx.lineJoin = "round";
    trace(ctx, loop, outline);
    ctx.fillStyle = hexToRgba(color, activeKey === "net" ? 0.35 : 0.16);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = u(2);
    ctx.stroke();
    const leg = (a: typeof s1, b: typeof s1, c: string, strong: boolean, dash: number[]) => {
      ctx.strokeStyle = c;
      ctx.lineWidth = u(strong ? 6 : 4);
      ctx.setLineDash(dash);
      trace(ctx, loop, [[a.V * 1000, a.P / 1e6], [b.V * 1000, b.P / 1e6]]);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    leg(s2, s3, tokens.amber, activeKey === "heatIn", []);
    leg(s4, s1, tokens.textDim, activeKey === "heatOut", [u(3), u(2)]);
    cycle.states.forEach((s) => dot(ctx, ...px(s), u(3.5), color));
    const [x1, y1] = px(s1);
    const [x2, y2] = px(s2);
    const [x3, y3] = px(s3);
    const [x4, y4] = px(s4);
    if (activeKey === "peak") drawFocusRing(ctx, x3, y3, u(10), tokens.textBright, tokens.scale);
    if (activeKey === "compressed" || activeKey === "ratio") drawFocusRing(ctx, x2, y2, u(10), tokens.textBright, tokens.scale);
    if (activeKey === "cutoff" || activeKey === "heat") drawFocusRing(ctx, x3, y3, u(10), tokens.textBright, tokens.scale);

    const name = { bounds, font: tokens.fontHudLarge, color: tokens.textBright, scale: tokens.scale };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale, plate: tokens.bg };
    drawLabel(ctx, "4", x4 + u(8), y4 - u(13), name);
    drawLabel(ctx, "1", x1 + u(8), y1 + u(1), name);
    // In a Diesel loop the heated leg is level, so 2 goes under it.
    drawLabel(ctx, "2", engine === "otto" ? x2 + u(9) : x2 - u(3), engine === "otto" ? y2 - u(2) : y2 - u(13), name);
    drawLabel(ctx, "3", x3 + u(8), y3 - u(9), name);
    const taken = [{ x: x3 + u(4), y: y3 - u(18), width: u(16), height: u(16) }];
    placeLabel(ctx, t("heatInMark"), [{ x: x3 + u(24), y: y3 - u(9) }, { x: x3 + u(10), y: y3 + u(8) }], { ...small, color: tokens.amber }, taken);
    placeLabel(ctx, t("heatOutMark"), [{ x: Math.min(x4 + u(20), width - u(4)), y: y4 - u(32), align: "right" }, { x: x4 - u(6), y: y4 - u(26), align: "right" }], small, taken);
    drawReading(ctx, tokens, loop, pointer, (V, P) => ({ x: `${V.toFixed(2)} L`, y: `${P.toFixed(P < 1 ? 2 : 1)} MPa` }), bounds);

    // The efficiencies.
    drawGraph(ctx, tokens, curves, { x: [0, 5, 10, 15, 20, 25], y: [0, 20, 40, 60, 80, 100] }, { x: t("ratioAxis"), y: "η (%)" }, bounds);
    const sweep = Array.from({ length: 93 }, (_, i) => 1 + ((R_MAX - 1) * i) / 92);
    const draws = [
      { kind: "otto" as const, c: tokens.cyan, eta: (v: number) => ottoEfficiency(v), dash: [] as number[], from: 0, dy: -11 },
      { kind: "diesel" as const, c: tokens.magenta, eta: (v: number) => dieselEfficiency(v, cutoff), dash: [u(6), u(3)], from: 1, dy: 12 },
    ];
    for (const d of draws) {
      const on = d.kind === engine;
      ctx.strokeStyle = hexToRgba(d.c, on ? 1 : 0.6);
      ctx.lineWidth = u(on ? (activeKey === "efficiency" ? 3 : 2.5) : 1.5);
      ctx.setLineDash(d.dash);
      // A Diesel engine cannot have a cut-off beyond its full volume.
      trace(ctx, curves, sweep.filter((v) => d.from === 0 || v >= cutoff).map((v) => [v, 100 * d.eta(v)] as const));
      ctx.stroke();
      ctx.setLineDash([]);
      const cx = curves.x(ratios[d.kind]);
      const cy = curves.y(100 * d.eta(ratios[d.kind]));
      dot(ctx, cx, cy, u(on ? 5 : 3.5), d.c);
      if (on && activeKey === "ratio") drawFocusRing(ctx, cx, cy, u(10), tokens.textBright, tokens.scale);
      drawLabel(ctx, t(d.kind), curves.x(R_MAX), curves.y(100 * d.eta(R_MAX)) + u(d.dy), {
        bounds,
        color: d.c,
        font: tokens.fontLabel,
        align: "right",
      });
    }
    drawReading(ctx, tokens, curves, pointer, (x, y) => ({ x: `${x.toFixed(1)}:1`, y: `${y.toFixed(0)} %` }), bounds);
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
              { label: t("efficiency"), value: `${(100 * cycle.efficiency).toFixed(1)} %`, color: engine === "otto" ? "var(--color-cyan)" : "var(--color-magenta)", guideKey: "efficiency" },
              { label: t("heatIn"), value: `${cycle.heatIn.toFixed(0)} J`, color: "var(--color-amber)", guideKey: "heatIn" },
              { label: t("heatOut"), value: `${cycle.heatOut.toFixed(0)} J`, guideKey: "heatOut" },
              { label: t("net"), value: `${cycle.net.toFixed(0)} J`, guideKey: "net" },
              { label: t("compressed"), value: `${s2.T.toFixed(0)} K, ${(s2.P / 1e6).toFixed(1)} MPa`, guideKey: "compressed" },
              { label: t("peak"), value: `${s3.T.toFixed(0)} K, ${(s3.P / 1e6).toFixed(1)} MPa`, guideKey: "peak" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <OptionRow
            guideKey="engine"
            label={t("engine")}
            options={[
              { key: "otto", label: t("otto") },
              { key: "diesel", label: t("diesel") },
            ]}
            value={engine}
            onChange={setEngine}
          />
          <SceneSlider
            label={t("ratio")}
            guideKey="ratio"
            value={r}
            min={RATIO[engine].min}
            max={RATIO[engine].max}
            step={0.5}
            onChange={(v) => setRatios((all) => ({ ...all, [engine]: v }))}
            display={`${r.toFixed(1)}:1`}
          />
          {engine === "otto" ? (
            <SceneSlider label={t("heat")} guideKey="heat" value={heat} min={400} max={1200} step={50} onChange={setHeat} display={`${heat} J`} />
          ) : (
            <SceneSlider label={t("cutoff")} guideKey="cutoff" value={cutoff} min={1.2} max={3} step={0.1} onChange={setCutoff} display={cutoff.toFixed(1)} />
          )}
          <OptionRow
            guideKey="scale"
            label={t("scale")}
            options={[
              { key: "linear", label: t("linear") },
              { key: "log", label: t("log") },
            ]}
            value={scale}
            onChange={setScale}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
