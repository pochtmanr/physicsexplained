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
  drawArrow,
  drawFocusRing,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawGraph, drawReading, makeGraph, trace } from "@/components/physics/engine-cycles/graph-kit";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { RUB_START, rubbingPiston } from "@/lib/physics/thermodynamics/dictionary-m3-2";
import { drawGas, polyline, vesselWidth } from "./m24-kit";

const RATIO_MAX = 3;
const V_TICKS = [10, 15, 20, 25, 30];
const T_TICKS = [160, 200, 240, 280, 320];
const S_MAX = rubbingPiston(0, RATIO_MAX).dS;
const V0 = RUB_START.V * 1000;

/** Temperature (K) against volume (L) for a given share of the push delivered. */
const curve = (share: number, ratio: number) =>
  Array.from({ length: 41 }, (_, i) => {
    const r = 1 + ((ratio - 1) * i) / 40;
    return [V0 * r, rubbingPiston(share, r).T] as const;
  });

/**
 * Dictionary figure (isentropic process): a gas expands without heat behind a
 * piston that may rub. Only without rubbing does the entropy stay as it was.
 */
export function RubbingPistonScene() {
  const t = useTranslations("scenes.rubbingPiston");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.6, maxHeight: 400, minHeight: 300, initialWidth: 600, fullView: "fill" });
  const [percent, setPercent] = useState(50);
  const [ratio, setRatio] = useState(2);
  const share = percent / 100;
  const now = rubbingPiston(share, ratio);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const cl = u(12);
  const cw = vesselWidth(width, tokens.scale);
  const barY = height - u(22);
  const barH = u(12);
  const graph = makeGraph(
    { left: cl + cw + u(46), top: u(28), width: width - cl - cw - u(46) - u(14), height: barY - u(28) - u(62) },
    { min: V0, max: V0 * RATIO_MAX },
    { min: 160, max: 320 },
  );
  const base = barY - u(34);
  const piston = u(9);
  // Room above the highest piston for the arrow.
  const perLitre = (base - u(44) - piston) / (V0 * RATIO_MAX);
  const top = base - V0 * ratio * perLitre;
  const barW = width - 2 * cl;
  const barEnd = cl + (now.dS / S_MAX) * barW;
  const x2 = graph.x(V0 * ratio);
  const y2 = graph.y(now.T);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y >= barY - u(16)) return "entropy";
    if (x >= cl - u(4) && x <= cl + cw + u(4)) {
      if (y > top) return "temperature";
      return y > top - piston - u(34) ? "work" : null;
    }
    if (!graph.inside(x, y)) return null;
    if (Math.hypot(x - x2, y - y2) < u(12)) return "temperature";
    const V = graph.X(x);
    return V <= V0 * ratio && Math.abs(y - graph.y(rubbingPiston(share, Math.max(1, V / V0)).T)) < u(8) ? "share" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // ---- Cylinder: thick walls let no heat through ----
    drawGas(ctx, tokens, { x: cl, y: top, w: cw, h: base - top }, (now.T - 190) / 130);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(5);
    polyline(ctx, [[cl, u(10)], [cl, base], [cl + cw, base], [cl + cw, u(10)]]);
    ctx.stroke();
    ctx.fillStyle = tokens.textLabel;
    ctx.fillRect(cl + u(3), top - piston, cw - u(6), piston);
    // Rubbing: more and longer strokes at both walls the less gets out.
    const strokes = Math.round((1 - share) * 5);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("share") ? 2.5 : 1.5);
    for (let i = 0; i < strokes; i++) {
      const y = top - piston + (piston * (i + 0.5)) / 5;
      polyline(ctx, [[cl + u(3), y], [cl + u(11), y + u(2)]]);
      ctx.stroke();
      polyline(ctx, [[cl + cw - u(3), y], [cl + cw - u(11), y + u(2)]]);
      ctx.stroke();
    }
    if (share > 0) {
      const length = u(8) + u(22) * share;
      const from = top - piston - u(1);
      drawArrow(ctx, cl + cw / 2, from, cl + cw / 2, from - length, tokens.cyan, u(on("work") ? 4 : 2.5), u(7));
    }

    // ---- Temperature against volume ----
    drawGraph(ctx, tokens, graph, { x: V_TICKS, y: T_TICKS }, { x: "V (L)", y: "T (K)" }, bounds);
    const none = curve(1, RATIO_MAX);
    const all = curve(0, RATIO_MAX);
    trace(ctx, graph, none);
    trace(ctx, graph, [...all].reverse(), false);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.textDim, 0.12);
    ctx.fill();
    ctx.setLineDash([u(6), u(4)]);
    ctx.lineWidth = u(1.5);
    ctx.strokeStyle = tokens.cyan;
    trace(ctx, graph, none);
    ctx.stroke();
    ctx.strokeStyle = tokens.amber;
    trace(ctx, graph, all);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("share") ? 4 : 2.75);
    trace(ctx, graph, curve(share, ratio));
    ctx.stroke();
    dot(ctx, graph.x(V0), graph.y(RUB_START.T), u(4), tokens.textBright);
    dot(ctx, x2, y2, u(6), tokens.textBright);
    if (on("temperature")) drawFocusRing(ctx, x2, y2, u(12), tokens.textBright, tokens.scale);

    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale, plate: tokens.bg };
    const taken: { x: number; y: number; width: number; height: number }[] = [{ x: 0, y: 0, width: graph.left - u(2), height: barY - u(18) }];
    const end = graph.left + graph.width;
    placeLabel(ctx, `${now.T.toFixed(0)} K`, [
      { x: x2 + u(9), y: y2 + u(12) },
      { x: x2 - u(9), y: y2 + u(14), align: "right" },
      { x: x2 - u(9), y: y2 - u(14), align: "right" },
      { x: end, y: y2 + u(16), align: "right" },
    ], { ...small, color: tokens.textBright }, taken);
    placeLabel(ctx, t("allLost"), [{ x: end, y: graph.y(300) - u(12), align: "right" }], { ...small, color: tokens.amber }, taken);
    placeLabel(ctx, t("noRubbing"), [{ x: graph.left + u(4), y: graph.y(172) }], { ...small, color: tokens.cyan }, taken);

    // ---- Entropy made ----
    ctx.fillStyle = on("entropy") ? tokens.amber : hexToRgba(tokens.amber, 0.8);
    ctx.fillRect(cl, barY, barEnd - cl, barH);
    ctx.strokeStyle = tokens.panelBorder;
    ctx.lineWidth = 1;
    ctx.strokeRect(cl, barY, barW, barH);
    placeLabel(ctx, `${t("entropyMark")}: ${now.dS.toFixed(2)} J/K`, [{ x: cl, y: barY - u(10) }], small, []);
    drawReading(ctx, tokens, graph, pointer, (V, T) => ({ x: `${V.toFixed(1)} L`, y: `${T.toFixed(0)} K` }), bounds);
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
              { label: t("heat"), value: "0 J", guideKey: "heat" },
              { label: t("work"), value: `${now.W.toFixed(0)} J`, color: "var(--color-cyan)", guideKey: "work" },
              { label: t("temperature"), value: `${now.T.toFixed(0)} K`, guideKey: "temperature" },
              { label: t("entropy"), value: `${now.dS.toFixed(2)} J/K`, color: "var(--color-amber)", guideKey: "entropy" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("share")} guideKey="share" value={percent} min={0} max={100} step={10} onChange={setPercent} display={`${percent} %`} />
          <SceneSlider label={t("ratio")} guideKey="ratio" value={ratio} min={1} max={RATIO_MAX} step={0.1} onChange={setRatio} display={`× ${ratio.toFixed(1)}`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
