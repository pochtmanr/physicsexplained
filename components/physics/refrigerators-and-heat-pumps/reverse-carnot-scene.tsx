"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawGraph, makeGraph } from "@/components/physics/engine-cycles/graph-kit";
import { dot, drawHead, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { machineCOPs, reversedCarnotAt } from "@/lib/physics/thermodynamics/heat-pump-season";
import { BOX_K, KITCHEN_K } from "@/lib/physics/thermodynamics/refrigerants";

const DURATION = 12;
/** The gas takes in 1000 J at 255 K; every setting keeps this change of entropy. */
const HEAT_AT_BOX = 1000;
const DELTA_S = HEAT_AT_BOX / BOX_K;
const T_MAX = 390;

/** Two decimals below 1, one above. */
const cop = (v: number) => v.toFixed(v < 1 ? 2 : 1);

/**
 * FIG.28a — a Carnot cycle run backwards, on a graph of temperature against
 * entropy: heat taken in is the area below the cold leg, work the area of the
 * loop, heat given out both together. Under it, one joule of work: ideal and real.
 */
export function ReverseCarnotScene() {
  const t = useTranslations("scenes.reverseCarnot");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 360,
    initialWidth: 600,
    fullView: "fill",
  });
  const [tCold, setTCold] = useState<number>(BOX_K);
  const [tHot, setTHot] = useState<number>(KITCHEN_K);
  const [percent, setPercent] = useState(40);

  const heatIn = tCold * DELTA_S;
  const heatOut = tHot * DELTA_S;
  const work = heatOut - heatIn;
  const m = machineCOPs(tHot, tCold, percent / 100);

  // ---- Layout: bars beside the graph when there is room, else under it ----
  const u = (n: number) => n * tokens.scale;
  const beside = width > u(560);
  const barsH = u(100);
  const graphW = beside ? width * 0.58 : width;
  const graph = makeGraph(
    { left: u(40), top: u(28), width: graphW - u(40) - u(12), height: height - u(28) - u(34) - (beside ? 0 : barsH) },
    { min: 0, max: 1 },
    { min: 0, max: T_MAX },
  );
  const X = (s: number) => graph.x(0.14 + 0.72 * s);
  const barLeft = beside ? graphW + u(16) : u(12);
  const barFull = width - u(14) - barLeft;
  const barTop = beside ? height / 2 - u(70) : height - barsH;
  const rowGap = beside ? u(62) : u(38);
  const barH = beside ? u(28) : u(14);
  const rows = [
    { key: "limits", name: t("ideal"), fridge: m.limitFridge, pump: m.limitPump, y: barTop + u(20) },
    { key: "real", name: t("realRow"), fridge: m.fridge, pump: m.pump, y: barTop + u(20) + rowGap },
  ] as const;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const s = reversedCarnotAt(playback.getTime() / DURATION, tHot, tCold);
    if (Math.hypot(x - X(s.s), y - graph.y(s.T)) < u(12)) return "gas";
    if (x >= X(0) && x <= X(1) && y <= graph.y(0)) {
      if (y >= graph.y(tCold)) return "heatIn";
      if (y >= graph.y(tHot)) return "work";
    }
    if (x < barLeft) return null;
    for (const r of rows) if (y >= r.y && y <= r.y + u(18) + barH) return r.key;
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (...keys: string[]) => activeKey !== null && keys.includes(activeKey);
    drawGraph(ctx, tokens, graph, { x: [], y: [0, 100, 200, 300] }, { x: t("entropy"), y: "T (K)" }, bounds);

    const x0 = X(0);
    const x1 = X(1);
    const yHot = graph.y(tHot);
    const yCold = graph.y(tCold);
    const y0 = graph.y(0);
    // Heat taken in: hatched. Work: plain fill.
    ctx.fillStyle = hexToRgba(tokens.blue, on("heatIn", "heatOut") ? 0.34 : 0.14);
    ctx.fillRect(x0, yCold, x1 - x0, y0 - yCold);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x0, yCold, x1 - x0, y0 - yCold);
    ctx.clip();
    ctx.strokeStyle = hexToRgba(tokens.blue, 0.5);
    ctx.lineWidth = u(1);
    ctx.beginPath();
    for (let d = 0; d < x1 - x0 + (y0 - yCold); d += u(9)) {
      ctx.moveTo(x0 + d, y0);
      ctx.lineTo(x0 + d - (y0 - yCold), yCold);
    }
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = hexToRgba(tokens.amber, on("work", "heatOut") ? 0.55 : 0.32);
    ctx.fillRect(x0, yHot, x1 - x0, yCold - yHot);

    const state = reversedCarnotAt(time / DURATION, tHot, tCold);
    const legs = [
      [x0, yHot, x0, yCold],
      [x0, yCold, x1, yCold],
      [x1, yCold, x1, yHot],
      [x1, yHot, x0, yHot],
    ] as const;
    legs.forEach(([ax, ay, bx, by], i) => {
      const strong = i === state.leg || (i === 1 && on("cold")) || (i === 3 && on("hot"));
      const color = i === 1 ? tokens.blue : i === 3 ? tokens.red : tokens.textDim;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong ? 4 : 2.2);
      ctx.setLineDash(i % 2 === 0 ? [u(6), u(4)] : []);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
      ctx.setLineDash([]);
      if (Math.hypot(bx - ax, by - ay) > u(26))
        drawHead(ctx, (ax + bx) / 2, (ay + by) / 2, Math.atan2(by - ay, bx - ax), u(10), color);
    });

    const label = { bounds, font: tokens.fontLabel, color: tokens.textBright, scale: tokens.scale, plate: tokens.bg };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const mid = (x0 + x1) / 2;
    const room = u(26);
    placeLabel(
      ctx,
      `${t("workMark")} ${Math.round(work)} J`,
      [{ x: mid, y: yCold - yHot > room ? (yCold + yHot) / 2 : yHot - u(14), align: "center" }],
      label,
      taken,
    );
    placeLabel(
      ctx,
      `${t("heatInMark")} ${Math.round(heatIn)} J`,
      [{ x: mid, y: y0 - yCold > room ? (y0 + yCold) / 2 : yCold - u(16), align: "center" }],
      label,
      taken,
    );

    const gx = X(state.s);
    const gy = graph.y(state.T);
    dot(ctx, gx, gy, u(6.5), tokens.textBright);
    if (on("gas")) drawFocusRing(ctx, gx, gy, u(13), tokens.textBright, tokens.scale);

    // One joule of work: what arrives on the warm side.
    drawLabel(ctx, t("perJoule"), barLeft, barTop + u(8), {
      bounds,
      font: tokens.fontHudSmall,
      color: tokens.textLabel,
      direction: "inherit",
    });
    const px = barFull / m.limitPump;
    for (const r of rows) {
      drawLabel(ctx, `${r.name} ${cop(r.fridge)} + 1 = ${cop(r.fridge + 1)}`, barLeft, r.y + u(8), {
        bounds,
        font: tokens.fontLabel,
        color: on(r.key) ? tokens.textBright : tokens.textDim,
      });
      const y = r.y + u(17);
      ctx.fillStyle = hexToRgba(tokens.amber, 0.7);
      ctx.fillRect(barLeft, y, px, barH);
      ctx.fillStyle = hexToRgba(tokens.blue, on(r.key) ? 0.6 : 0.35);
      ctx.fillRect(barLeft + px, y, r.fridge * px, barH);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(on(r.key) ? 2 : 1);
      ctx.strokeRect(barLeft, y, r.pump * px, barH);
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const now = reversedCarnotAt(playback.time / DURATION, tHot, tCold);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("gas"), value: `${Math.round(now.T)} K`, guideKey: "gas" },
              { label: t("heatIn"), value: `${Math.round(heatIn)} J`, color: "var(--color-blue)", guideKey: "heatIn" },
              { label: t("work"), value: `${Math.round(work)} J`, color: "var(--color-amber)", guideKey: "work" },
              { label: t("heatOut"), value: `${Math.round(heatOut)} J`, guideKey: "heatOut" },
              { label: t("limits"), value: `${cop(m.limitFridge)} / ${cop(m.limitFridge + 1)}`, guideKey: "limits" },
              { label: t("real"), value: `${cop(m.fridge)} / ${cop(m.fridge + 1)}`, guideKey: "real" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("cold")} guideKey="cold" value={tCold} min={10} max={279} step={1} onChange={setTCold} display={`${tCold} K`} />
          <SceneSlider label={t("hot")} guideKey="hot" value={tHot} min={280} max={330} step={1} onChange={setTHot} display={`${tHot} K`} />
          <SceneSlider label={t("share")} guideKey="share" value={percent} min={20} max={100} step={5} onChange={setPercent} display={`${percent} %`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
