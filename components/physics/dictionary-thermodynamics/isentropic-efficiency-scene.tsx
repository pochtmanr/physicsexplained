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
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawGraph, drawReading, makeGraph, trace } from "@/components/physics/engine-cycles/graph-kit";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { airEntropy, machineStep, type Machine } from "@/lib/physics/thermodynamics/dictionary-m3-2";
import { ChoiceRow } from "./m14-choice-row";

const S = { min: -0.1, max: 1.3 };
const T = { min: 200, max: 1300 };
const S_TICKS = [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2];
const T_TICKS = [200, 400, 600, 800, 1000, 1200];

/** Air at one pressure (a multiple of the low one), inside the frame. */
const isobar = (p: number) =>
  Array.from({ length: 111 }, (_, i) => {
    const temp = T.min + ((T.max - T.min) * i) / 110;
    return [airEntropy(temp, p) / 1000, temp] as const;
  }).filter(([s]) => s >= S.min && s <= S.max);

/**
 * Dictionary figure (isentropic process): a turbine or a compressor on the
 * T–S plane. A perfect machine moves along a vertical line; a real one ends on
 * the same pressure curve, hotter and with more entropy.
 */
export function IsentropicEfficiencyScene() {
  const t = useTranslations("scenes.isentropicEfficiency");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.6, maxHeight: 420, minHeight: 310, initialWidth: 600, fullView: "fill" });
  const [machine, setMachine] = useState<Machine>("turbine");
  const [r, setR] = useState(10);
  const [percent, setPercent] = useState(85);
  const step = machineStep(machine, r, percent / 100);

  const u = (n: number) => n * tokens.scale;
  const graph = makeGraph({ left: u(42), top: u(26), width: width - u(56), height: height - u(62) }, S, T);
  const x1 = graph.x(step.s1 / 1000);
  const y1 = graph.y(step.T1);
  const x2 = graph.x(step.s2 / 1000);
  const y2 = graph.y(step.T2);
  const yIdeal = graph.y(step.T2s);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!graph.inside(x, y)) return null;
    if (Math.hypot(x - x2, y - y2) < u(10)) return "outlet";
    if (Math.hypot(x - x1, y - yIdeal) < u(10)) return "ideal";
    if (Math.abs(x - x1) < u(7) && y > Math.min(y1, yIdeal) && y < Math.max(y1, yIdeal)) return "ideal";
    if (y > graph.top + graph.height - u(12) && x > x1 && x < x2) return "entropy";
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const off = Math.abs((x2 - x1) * (y1 - y) - (x1 - x) * (y2 - y1)) / len;
    if (off < u(7) && y > Math.min(y1, y2) && y < Math.max(y1, y2)) return "work";
    const s = graph.X(x) * 1000;
    const temp = graph.Y(y);
    return Math.abs(s - airEntropy(temp, 1)) < 25 || Math.abs(s - airEntropy(temp, r)) < 25 ? "pressure" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    drawGraph(ctx, tokens, graph, { x: S_TICKS, y: T_TICKS }, { x: "S (kJ/K)", y: "T (K)" }, bounds);

    // ---- The two pressures ----
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(on("pressure") ? 3 : 1.5);
    const low = isobar(1);
    const high = isobar(r);
    for (const line of [low, high]) {
      trace(ctx, graph, line);
      ctx.stroke();
    }

    // ---- Entropy made, along the foot of the graph ----
    const foot = graph.top + graph.height - u(4);
    ctx.setLineDash([u(2), u(3)]);
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.amber;
    ctx.beginPath();
    ctx.moveTo(x1, Math.max(y1, yIdeal));
    ctx.lineTo(x1, foot);
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2, foot);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = u(on("entropy") ? 7 : 5);
    ctx.beginPath();
    ctx.moveTo(x1, foot);
    ctx.lineTo(x2, foot);
    ctx.stroke();

    // ---- Perfect machine (solid, vertical) and real one (dashed: the states between are not known) ----
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("ideal") ? 4.5 : 3);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1, yIdeal);
    ctx.stroke();
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("work") || on("efficiency") ? 4 : 2.5);
    ctx.setLineDash([u(7), u(4)]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    dot(ctx, x1, yIdeal, u(4.5), tokens.cyan);
    dot(ctx, x1, y1, u(5), tokens.textBright);
    dot(ctx, x2, y2, u(5), tokens.textBright);
    if (on("outlet")) drawFocusRing(ctx, x2, y2, u(11), tokens.textBright, tokens.scale);
    if (on("ideal")) drawFocusRing(ctx, x1, yIdeal, u(11), tokens.cyan, tokens.scale);

    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale, plate: tokens.bg };
    const taken: { x: number; y: number; width: number; height: number }[] = [{ x: 0, y: 0, width: graph.left, height }];
    const turbine = machine === "turbine";
    placeLabel(ctx, `1 · ${step.T1} K`, [{ x: x1 + u(9), y: y1 + u(turbine ? -13 : 8) }, { x: x1 - u(9), y: y1, align: "right" }], { ...small, color: tokens.textBright }, taken);
    const beside = [{ x: x2 + u(9), y: y2 + u(2) }, { x: x2 + u(9), y: y2 - u(14) }, { x: x2 + u(9), y: y2 + u(18) }, { x: graph.left + graph.width, y: y2 + u(16), align: "right" as const }];
    const second = { ...small, color: tokens.textBright };
    // On a narrow screen the number alone; the temperature is in the readouts.
    if (!placeLabel(ctx, `2 · ${step.T2.toFixed(0)} K`, beside, second, taken)) placeLabel(ctx, "2", beside, second, taken);
    placeLabel(
      ctx,
      `${t("idealMark")} · ${step.T2s.toFixed(0)} K`,
      turbine
        ? [{ x: x1 - u(9), y: yIdeal, align: "right" }, { x: x1 - u(9), y: yIdeal + u(16), align: "right" }, { x: x1 + u(4), y: yIdeal + u(18) }]
        : [{ x: x1 + u(4), y: yIdeal - u(16) }, { x: x1 + u(9), y: yIdeal + u(14) }],
      { ...small, color: tokens.cyan },
      taken,
    );
    const at = (line: readonly (readonly [number, number])[], temp: number) => line.reduce((a, b) => (Math.abs(b[1] - temp) < Math.abs(a[1] - temp) ? b : a));
    const name = (text: string, line: readonly (readonly [number, number])[], below: boolean) =>
      placeLabel(
        ctx,
        text,
        [below, !below].flatMap((outer) =>
          [1080, 980, 1180, 880, 780, 480, 400, 330, 270].map((temp) => {
            const p = at(line, temp);
            return { x: graph.x(p[0]) + u(outer ? 8 : -8), y: graph.y(p[1]) + u(outer ? 6 : -4), align: outer ? ("left" as const) : ("right" as const) };
          }),
        ),
        small,
        taken,
      );
    name(t("lowPressure"), low, true);
    name(t("highPressure"), high, false);
    drawReading(ctx, tokens, graph, pointer, (s, temp) => ({ x: `${s.toFixed(2)} kJ/K`, y: `${temp.toFixed(0)} K` }), bounds);
  });

  const kJ = (v: number) => `${(v / 1000).toFixed(0)} kJ`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t(machine === "turbine" ? "workOut" : "workIn"), value: kJ(step.work), guideKey: "work" },
              { label: t("ideal"), value: kJ(step.idealWork), color: "var(--color-cyan)", guideKey: "ideal" },
              { label: t("outlet"), value: `${step.T2.toFixed(0)} K`, guideKey: "outlet" },
              { label: t("entropy"), value: `${step.dS.toFixed(0)} J/K`.replace("-0", "0"), color: "var(--color-amber)", guideKey: "entropy" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="machine"
            label={t("machine")}
            options={(["turbine", "compressor"] as const).map((key) => ({ key, label: t(key) }))}
            value={machine}
            onChange={setMachine}
          />
          <SceneSlider label={t("efficiency")} guideKey="efficiency" value={percent} min={60} max={100} step={1} onChange={setPercent} display={`${percent} %`} />
          <SceneSlider label={t("pressure")} guideKey="pressure" value={r} min={4} max={30} step={1} onChange={setR} display={`${r}:1`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
