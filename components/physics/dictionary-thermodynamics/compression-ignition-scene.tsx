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
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { DIESEL_AUTOIGNITION, QUICK_IGNITION, compressedAirTemperature, ratioToReach } from "@/lib/physics/thermodynamics/dictionary-m3-2";
import { ZERO_CELSIUS_K as ZERO } from "@/lib/physics/thermodynamics/water-saturation";
import { ChoiceRow } from "./m14-choice-row";
import { drawGas, polyline, vesselWidth } from "./m24-kit";

const R_MAX = 24;
const LOSS = { none: 1.4, some: 1.35, much: 1.3 } as const;
type Loss = keyof typeof LOSS;
const QUICK = QUICK_IGNITION - ZERO;
const LOWEST = DIESEL_AUTOIGNITION - ZERO;

/**
 * Dictionary figure (Diesel cycle): how hot air gets when it is squeezed, and
 * the ratio at which diesel oil sprayed into it lights quickly enough.
 */
export function CompressionIgnitionScene() {
  const t = useTranslations("scenes.compressionIgnition");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.6, maxHeight: 400, minHeight: 300, initialWidth: 600, fullView: "fill" });
  const [r, setR] = useState(18);
  const [startC, setStartC] = useState(20);
  const [loss, setLoss] = useState<Loss>("none");
  const m = LOSS[loss];
  const airC = (ratio: number) => compressedAirTemperature(startC + ZERO, ratio, m) - ZERO;
  const now = airC(r);
  const needed = ratioToReach(QUICK_IGNITION, startC + ZERO, m);
  const lights = now >= QUICK;

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const cl = u(12);
  const cw = vesselWidth(width, tokens.scale);
  const graph = makeGraph(
    { left: cl + cw + u(46), top: u(28), width: width - cl - cw - u(46) - u(14), height: height - u(28) - u(38) },
    { min: 1, max: 25 },
    { min: -50, max: 950 },
  );
  // The gas is under the cylinder head; the piston comes up from below.
  const head = u(24);
  const foot = height - u(16);
  const piston = u(16);
  const stroke = foot - piston - head;
  const face = head + stroke / r;
  const x2 = graph.x(r);
  const y2 = graph.y(now);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= cl - u(4) && x <= cl + cw + u(4)) return y < face ? "temperature" : y < face + piston + u(6) ? "ratio" : null;
    if (!graph.inside(x, y)) return null;
    if (Math.hypot(x - x2, y - y2) < u(12)) return "temperature";
    if (Math.abs(y - graph.y(QUICK)) < u(7)) return "quick";
    if (Math.abs(y - graph.y(LOWEST)) < u(7)) return "lowest";
    return Math.abs(y - graph.y(airC(Math.max(1, graph.X(x))))) < u(8) ? "loss" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // ---- Cylinder ----
    drawGas(ctx, tokens, { x: cl, y: head, w: cw, h: face - head }, (now - 20) / 700);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(3);
    polyline(ctx, [[cl, foot], [cl, head], [cl + cw, head], [cl + cw, foot]]);
    ctx.stroke();
    ctx.fillStyle = on("ratio") ? tokens.cyan : tokens.textLabel;
    ctx.fillRect(cl + u(2), face, cw - u(4), piston);
    ctx.fillRect(cl + cw / 2 - u(3), face + piston, u(6), Math.max(0, foot - face - piston));
    // The injector in the head, with its spray once the air is hot enough.
    ctx.fillRect(cl + cw / 2 - u(3), head - u(14), u(6), u(14));
    if (lights) {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(2);
      const depth = Math.min(u(12), face - head - u(1));
      for (const dx of [-14, -5, 5, 14]) {
        polyline(ctx, [[cl + cw / 2, head], [cl + cw / 2 + u(dx), head + depth]]);
        ctx.stroke();
      }
    }

    // ---- Temperature against compression ratio ----
    const yQuick = graph.y(QUICK);
    ctx.fillStyle = hexToRgba(tokens.amber, on("quick") ? 0.22 : 0.1);
    ctx.fillRect(graph.left, graph.top, graph.width, yQuick - graph.top);
    drawGraph(ctx, tokens, graph, { x: [1, 5, 10, 15, 20, 25], y: [0, 200, 400, 600, 800] }, { x: t("ratioAxis"), y: "T (°C)" }, bounds);
    const level = (y: number, strong: boolean, dash: number[]) => {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(strong ? 3 : 1.5);
      ctx.setLineDash(dash);
      polyline(ctx, [[graph.left, y], [graph.left + graph.width, y]]);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    level(yQuick, on("quick"), [u(7), u(4)]);
    level(graph.y(LOWEST), on("lowest"), [u(2), u(4)]);
    const curve = Array.from({ length: 70 }, (_, i) => {
      const x = 1 + ((R_MAX - 1) * i) / 69;
      return [x, airC(x)] as const;
    });
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("loss") || on("start") ? 4 : 2.75);
    trace(ctx, graph, curve);
    ctx.stroke();
    if (needed <= R_MAX) {
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(on("needed") ? 2.5 : 1);
      ctx.setLineDash([u(3), u(3)]);
      polyline(ctx, [[graph.x(needed), yQuick], [graph.x(needed), graph.top + graph.height]]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    dot(ctx, x2, y2, u(6), tokens.textBright);
    if (on("temperature") || on("ratio")) drawFocusRing(ctx, x2, y2, u(12), tokens.textBright, tokens.scale);

    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale, plate: tokens.bg };
    const taken: { x: number; y: number; width: number; height: number }[] = [{ x: 0, y: 0, width: graph.left, height }];
    const end = graph.left + graph.width;
    placeLabel(ctx, `${now.toFixed(0)} °C`, [
      { x: x2 - u(10), y: y2 - u(13), align: "right" },
      { x: x2 + u(10), y: y2 + u(13) },
      { x: end, y: y2 + u(17), align: "right" },
      { x: x2 - u(10), y: y2 - u(30), align: "right" },
    ], { ...small, color: tokens.textBright }, taken);
    const amber = { ...small, color: tokens.amber };
    placeLabel(ctx, t("quickMark"), [{ x: graph.left + u(4), y: yQuick - u(11) }, { x: graph.left + u(4), y: yQuick - u(28) }, { x: graph.left + u(4), y: yQuick + u(12) }], amber, taken);
    placeLabel(ctx, t("lowestMark"), [{ x: end, y: graph.y(LOWEST) + u(12), align: "right" }, { x: end, y: graph.y(LOWEST) + u(26), align: "right" }], amber, taken);
    drawReading(ctx, tokens, graph, pointer, (x, y) => ({ x: `${x.toFixed(1)}:1`, y: `${y.toFixed(0)} °C` }), bounds);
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
              { label: t("temperature"), value: `${now.toFixed(0)} °C`, color: "var(--color-cyan)", guideKey: "temperature" },
              { label: t("result"), value: t(lights ? "yes" : "no"), color: "var(--color-amber)", guideKey: "quick" },
              { label: t("needed"), value: `${needed.toFixed(1)}:1`, guideKey: "needed" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("ratio")} guideKey="ratio" value={r} min={5} max={R_MAX} step={1} onChange={setR} display={`${r}:1`} />
          <SceneSlider label={t("start")} guideKey="start" value={startC} min={-30} max={60} step={5} onChange={setStartC} display={`${String(startC).replace("-", "−")} °C`} />
          <ChoiceRow
            guideKey="loss"
            label={t("loss")}
            options={(["none", "some", "much"] as const).map((key) => ({ key, label: t(`losses.${key}`) }))}
            value={loss}
            onChange={setLoss}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
