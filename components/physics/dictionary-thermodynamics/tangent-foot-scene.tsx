"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { oscillatorAt } from "@/lib/physics/thermodynamics/dictionary-m6-2";
import { hollowDot, signed, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { traceIn } from "./m44-kit";
import { drawGraphFrame } from "./m41-kit";
import { ticks } from "./m53-kit";

const T_MAX = 2;
const Y = [-2.2, 2.2] as const;
/** Points of both curves, by temperature. */
const CURVE = Array.from({ length: 200 }, (_, i) => {
  const T = 0.02 + (i / 199) * 2.6;
  return { T, ...oscillatorAt(T) };
});
const MANY = Array.from({ length: 11 }, (_, i) => 0.2 * i);
const minus = (v: number) => String(v).replace("-", "−");

/**
 * Legendre transform, main dictionary figure: U against S for one oscillator.
 * The tangent has slope T and meets the energy axis at F = U − TS. Carried
 * over to a second graph, those feet make the curve F(T).
 */
export function TangentFootScene() {
  const t = useTranslations("scenes.tangentFoot");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 420, minHeight: 320, initialWidth: 640, fullView: "fill",
  });
  const [T, setT] = useState(1.5);
  const [show, setShow] = useState<"one" | "many">("one");
  const { u: U, s: S, f: F } = oscillatorAt(T);

  // ---- Layout: two graphs with one scale of energy ----
  const u = (n: number) => n * tokens.scale;
  const [top, bottom] = [u(30), height - u(40)];
  const half = (width - u(30) - u(12) - u(26)) / 2;
  const before: Plot = { left: u(30), right: u(30) + half, top, bottom, x: [0, 2], y: Y };
  const after: Plot = { left: before.right + u(26), right: width - u(12), top, bottom, x: [0, T_MAX + 0.2], y: Y };

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (inPlot(after, px, py)) return "transform";
    if (!inPlot(before, px, py)) return null;
    if (px - before.left < u(12) && Math.abs(py - toY(before, F)) < u(12)) return "foot";
    const s = ((px - before.left) / (before.right - before.left)) * 2;
    if (Math.abs(py - toY(before, F + T * s)) < u(8)) return "slope";
    return "energy";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    drawGraphFrame(ctx, tokens, before, { bounds, xTicks: ticks(0, 2, 1), yTicks: ticks(-2, 2, 1, minus), yName: "U (ε)", xName: "S (k)" });
    drawGraphFrame(ctx, tokens, after, { bounds, xTicks: ticks(0, 2, 1), yTicks: [], yName: "F (ε)", xName: "T (ε/k)" });
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    for (const p of [before, after]) strokeLine(ctx, p.left, toY(p, 0), p.right, toY(p, 0));
    ctx.strokeStyle = tokens.grid;
    for (const y of [-2, -1, 1, 2]) strokeLine(ctx, after.left, toY(after, y), after.right, toY(after, y));

    const tangent = (at: number) => {
      const f = at === 0 ? 0 : oscillatorAt(at).f;
      traceIn(ctx, before, [[0, f], [2, f + 2 * at]]);
    };
    if (show === "many") {
      ctx.strokeStyle = hexToRgba(tokens.amber, 0.5);
      ctx.lineWidth = u(1);
      for (const at of MANY) tangent(at);
    } else {
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(on("energy") ? 3.4 : 2.2);
      traceIn(ctx, before, [[0, 0], ...CURVE.map((c) => [c.s, c.u] as const)]);
    }

    // ---- The tangent, its foot, and the same height in the second graph ----
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("slope") || on("temperature") ? 3 : 2);
    tangent(T);
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("foot") ? 2 : 1);
    ctx.setLineDash([u(3), u(4)]);
    strokeLine(ctx, before.left, toY(before, F), toX(after, T), toY(after, F));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("transform") ? 3.4 : 2.2);
    traceIn(ctx, after, [[0, 0], ...CURVE.map((c) => [c.T, c.f] as const)]);
    hollowDot(ctx, toX(before, S), toY(before, U), u(4.5), tokens.cyan, tokens.bg1, u(2));
    hollowDot(ctx, before.left, toY(before, F), u(on("foot") ? 6 : 4.5), tokens.mint, tokens.mint, u(1));
    hollowDot(ctx, toX(after, T), toY(after, F), u(4.5), tokens.mint, tokens.bg1, u(2));
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("entropy"), value: `${S.toFixed(2)} k`, guideKey: "entropy" },
            { label: t("energy"), value: `${U.toFixed(2)} ε`, color: "var(--color-cyan)", guideKey: "energy" },
            { label: t("slope"), value: `${T.toFixed(1)} ε/k`, color: "var(--color-amber)", guideKey: "slope" },
            { label: t("foot"), value: `${signed(F, 2)} ε`, color: "var(--color-mint)", guideKey: "foot" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={0.2} max={T_MAX} step={0.1} onChange={setT} display={`${T.toFixed(1)} ε/k`} />
        <ChoiceRow guideKey="show" label={t("show")} value={show} onChange={setShow} options={[{ key: "one", label: t("one") }, { key: "many", label: t("many") }]} />
      </SceneControlGroup>
    </SceneShell>
  );
}
