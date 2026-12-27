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
import { ICE_LEFTOVER, iceHeatedEntropy, iceWholeEntropy, waysPerMolecule } from "@/lib/physics/thermodynamics/dictionary-m4-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawCurve, drawPlate, fromX } from "./m43-kit";

const VIEWS = {
  whole: { max: 273, end: 280, top: 45, x: [0, 50, 100, 150, 200, 250], y: [0, 10, 20, 30, 40], upper: [135, 31], lower: [165, 13] },
  close: { max: 20, end: 20.5, top: 6, x: [0, 5, 10, 15, 20], y: [0, 1, 2, 3, 4, 5, 6], upper: [16, 4.9], lower: [10, 1] },
} as const;
type View = keyof typeof VIEWS;
const labels = (values: readonly number[]) => values.map((at) => ({ at, text: String(at) }));

/**
 * Residual entropy, dictionary figure: the entropy of a mole of ice against
 * temperature, as heat alone builds it up, and with what is left at zero.
 */
export function LeftoverEntropyScene() {
  const t = useTranslations("scenes.leftoverEntropy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 420, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [view, setView] = useState<View>("whole");
  const [T, setT] = useState(100);
  const v = VIEWS[view];

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(34), right: width - u(16), top: u(32), bottom: height - u(40), x: [0, v.end], y: [0, v.top] };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const at = fromX(plot, x);
    const [low, high] = [toY(plot, iceHeatedEntropy(at)), toY(plot, iceWholeEntropy(at))];
    if (y > low - u(4)) return "heated";
    return y > high + u(4) ? "leftover" : "whole";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- The gap that never closes ----
    ctx.fillStyle = tokens.mint;
    ctx.globalAlpha = activeKey === "leftover" ? 0.4 : 0.2;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) ctx.lineTo(toX(plot, (v.max * i) / 100), toY(plot, iceWholeEntropy((v.max * i) / 100)));
    for (let i = 100; i >= 0; i--) ctx.lineTo(toX(plot, (v.max * i) / 100), toY(plot, iceHeatedEntropy((v.max * i) / 100)));
    ctx.fill();
    ctx.globalAlpha = 1;

    drawAxes(ctx, tokens, plot, { bounds, xTicks: labels(v.x), yTicks: labels(v.y), title: t("entropyAxis"), xTitle: t("temperatureAxis") });
    ctx.lineJoin = "round";
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "heated" ? 3.4 : 2.2);
    drawCurve(ctx, plot, 0, v.max, iceHeatedEntropy);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "whole" ? 3.4 : 2.2);
    drawCurve(ctx, plot, 0, v.max, iceWholeEntropy);
    const small = { bounds, font: tokens.fontHudSmall, direction: "inherit" } as const;
    drawLabel(ctx, t("wholeCurve"), toX(plot, v.upper[0]), toY(plot, v.upper[1]), { ...small, color: tokens.amber, align: "right" });
    drawLabel(ctx, t("heatedCurve"), toX(plot, v.lower[0]), toY(plot, v.lower[1]), { ...small, color: tokens.cyan });

    // ---- The chosen temperature ----
    const x = toX(plot, T);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "temperature" ? 2 : 1);
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, x, plot.bottom, x, toY(plot, iceHeatedEntropy(T)));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(3);
    strokeLine(ctx, x, toY(plot, iceHeatedEntropy(T)), x, toY(plot, iceWholeEntropy(T)));
    hollowDot(ctx, x, toY(plot, iceHeatedEntropy(T)), u(4.5), tokens.cyan, tokens.bg1, u(2.2));
    hollowDot(ctx, x, toY(plot, iceWholeEntropy(T)), u(4.5), tokens.amber, tokens.bg1, u(2.2));
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const at = Math.min(v.max, fromX(plot, pointer.x));
      drawPlate(ctx, tokens, plot, at, iceWholeEntropy(at), `${at.toFixed(view === "close" ? 1 : 0)} K · ${iceWholeEntropy(at).toFixed(1)} J/K`, tokens.amber, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("heated"), value: `${iceHeatedEntropy(T).toFixed(2)} J/K`, color: "var(--color-cyan)", guideKey: "heated" },
            { label: t("leftover"), value: `${ICE_LEFTOVER.toFixed(2)} J/K`, color: "var(--color-mint)", guideKey: "leftover" },
            { label: t("whole"), value: `${iceWholeEntropy(T).toFixed(2)} J/K`, color: "var(--color-amber)", guideKey: "whole" },
            { label: t("ways"), value: waysPerMolecule(ICE_LEFTOVER).toFixed(3), guideKey: "ways" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={0} max={v.max} step={1} onChange={setT} display={`${T} K`} />
        <ChoiceRow
          guideKey="range"
          label={t("range")}
          options={[{ key: "whole", label: t("rangeWhole") }, { key: "close", label: t("rangeClose") }]}
          value={view}
          onChange={(next) => {
            setView(next);
            setT((old) => Math.min(old, VIEWS[next].max));
          }}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
