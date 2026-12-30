"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dimerConstant, dimerEquilibrium, dimerGibbs, dimerMixtureGibbs } from "@/lib/physics/thermodynamics/dictionary-m6-2";
import { hollowDot, signed, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, pointedX, ticks } from "./m53-kit";
import { fillDot, scatter } from "./m62-kit";

/** The vessel shows twenty-five molecules of N₂O₄ or what became of them. */
const COUNT = 25;
const PLACES = scatter(2 * COUNT, 63);
const minus = (v: number) => String(v).replace("-", "−");

/**
 * Gibbs free energy, second dictionary figure: G of a reacting gas,
 * N₂O₄ into 2 NO₂ at 1 bar, against the share that has split. Mixing makes the
 * curve sag, so its lowest point lies between the two ends: equilibrium.
 */
export function ReactionValleyScene() {
  const t = useTranslations("scenes.reactionValley");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 440, minHeight: 380, initialWidth: 640, fullView: "fill",
  });
  const [percent, setPercent] = useState(60);
  const [T, setT] = useState(300);
  const xi = percent / 100;
  const G = dimerMixtureGibbs(xi, T);
  const rest = dimerEquilibrium(T);
  const way = Math.abs(xi - rest) < 0.006 ? "still" : xi < rest ? "splits" : "joins";

  const u = (n: number) => n * tokens.scale;
  const left = u(36);
  const right = width - u(14);
  const box = { y: u(28), h: Math.max(u(62), height * 0.18) };
  const plot: Plot = { left, right, top: box.y + box.h + u(32), bottom: height - u(40), x: [0, 1], y: [-12, 6] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (py >= box.y - u(20) && py <= box.y + box.h) return "progress";
    if (!inPlot(plot, px, py)) return null;
    if (Math.abs(px - toX(plot, rest)) < u(8)) return "rest";
    const at = pointedX(plot, { x: px, y: py })!;
    const toLine = Math.abs(py - toY(plot, dimerMixtureGibbs(at, T, false) / 1000));
    return toLine < u(9) ? "standard" : "energy";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // ---- The vessel: pairs that are whole, and halves that are apart ----
    ctx.strokeStyle = on("progress") ? tokens.textBright : tokens.axes;
    ctx.lineWidth = u(1.5);
    ctx.strokeRect(left, box.y, right - left, box.h);
    const split = Math.round(xi * COUNT);
    const spot = (i: number) => ({
      x: left + u(10) + PLACES[i].x * (right - left - u(20)),
      y: box.y + u(8) + PLACES[i].y * (box.h - u(16)),
    });
    for (let i = 0; i < COUNT; i++) {
      const a = spot(i);
      if (i >= split) {
        fillDot(ctx, a.x - u(3), a.y, u(3), tokens.cyan);
        fillDot(ctx, a.x + u(3), a.y, u(3), tokens.cyan);
      } else {
        for (const s of [a, spot(COUNT + i)]) hollowDot(ctx, s.x, s.y, u(2.6), tokens.amber, tokens.bg, u(1.6));
      }
    }
    const word = { bounds, font: tokens.fontHudSmall } as const;
    drawLabel(ctx, "N₂O₄", left, box.y - u(12), { ...word, color: tokens.cyan });
    drawLabel(ctx, "2 NO₂", right, box.y - u(12), { ...word, color: tokens.amber, align: "right" });

    // ---- G against the share that is split ----
    drawGraphFrame(ctx, tokens, plot, {
      bounds, xTicks: ticks(0, 1, 0.25, String), yTicks: ticks(-12, 4, 4, minus), yName: t("energyAxis"), xName: t("shareAxis"),
    });
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    strokeLine(ctx, left, toY(plot, 0), right, toY(plot, 0));
    drawCurve(ctx, plot, (v) => dimerMixtureGibbs(v, T, false) / 1000, { stroke: tokens.textDim, width: u(on("standard") ? 3 : 1.6), dash: [u(6), u(4)] });
    drawCurve(ctx, plot, (v) => dimerMixtureGibbs(v, T) / 1000, { stroke: tokens.magenta, width: u(on("energy") ? 3.4 : 2.3) });
    const X = toX(plot, rest);
    const Y = toY(plot, dimerMixtureGibbs(rest, T) / 1000);
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("rest") ? 2.2 : 1.2);
    ctx.setLineDash([u(3), u(4)]);
    strokeLine(ctx, X, Y, X, plot.bottom);
    ctx.setLineDash([]);
    hollowDot(ctx, X, Y, u(on("rest") ? 6 : 4), tokens.mint, tokens.mint, u(1));
    hollowDot(ctx, toX(plot, xi), toY(plot, G / 1000), u(5.5), tokens.magenta, tokens.bg1, u(2.2));

    const at = pointedX(plot, pointer);
    if (at !== null && on("energy")) {
      const g = dimerMixtureGibbs(at, T) / 1000;
      drawGuides(ctx, tokens, plot, { x: at, y: g, xText: at.toFixed(2), yText: `${signed(g, 2)} kJ` }, tokens.magenta, bounds);
    }
  });

  const K = dimerConstant(T);
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("energy"), value: `${signed(G / 1000, 2)} kJ`, color: "var(--color-magenta)", guideKey: "energy" },
            { label: t("way"), value: t(way), guideKey: "way" },
            { label: t("rest"), value: `${(100 * rest).toFixed(0)} %`, color: "var(--color-mint)", guideKey: "rest" },
            { label: <span dir="ltr">ΔG°</span>, value: `${signed(dimerGibbs(T) / 1000, 2)} kJ/mol`, guideKey: "standard" },
            { label: <span dir="ltr">K</span>, value: K.toFixed(K < 1 ? 3 : K < 10 ? 2 : 1), guideKey: "constant" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("progress")} guideKey="progress" value={percent} min={0} max={100} step={1} onChange={setPercent} display={`${percent} %`} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={295} max={390} step={5} onChange={setT} display={`${T} K`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
