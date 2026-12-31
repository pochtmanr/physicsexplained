"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
import { ChoiceRow } from "@/components/physics/dictionary-thermodynamics/m14-choice-row";
import {
  PLOT_MARGIN,
  drawDot,
  drawMeasure,
  drawPlotFrame,
  plotHoverX,
  plotX,
  plotY,
  type Plot,
} from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { ENTROPY_PAIRS, type EntropyPairId } from "@/lib/physics/thermodynamics/third-law-figures";
import { clipTo, drawLegend, strokePoints } from "./legend";

/** Below this canvas width (at scale 1) the two graphs stand one above the other. */
const SIDE_BY_SIDE = 560;
const SAMPLES = 240;

/** Axes of the two graphs, J/(mol·K). */
const AXES: Record<EntropyPairId, { entropy: [number, number]; gap: [number, number]; digits: number }> = {
  sulphur: { entropy: [0, 45], gap: [0, 1.2], digits: 2 },
  silica: { entropy: [0, 70], gap: [0, 8], digits: 2 },
  classical: { entropy: [-40, 40], gap: [-60, 10], digits: 1 },
};

const signed = (value: number, digits: number) =>
  value === -Infinity ? "−∞" : `${value < 0 && Number(value.toFixed(digits)) !== 0 ? "−" : ""}${Math.abs(value).toFixed(digits)}`;

/**
 * FIG.30a — the entropies of two states of one substance against temperature,
 * and their difference. Between two crystals it vanishes at absolute zero; a
 * glass keeps a fixed amount; a solid with the classical heat capacity 3R
 * would have no lowest entropy at all.
 */
export function ThirdLawEntropyScene() {
  const t = useTranslations("scenes.thirdLawEntropy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.5, maxHeight: 420, minHeight: 400, fullView: "fill" });
  const [id, setId] = useState<EntropyPairId>("sulphur");
  const [chosenT, setT] = useState(298);
  const pair = ENTROPY_PAIRS[id];
  const top = Math.floor(pair.tMax);
  const T = Math.min(chosenT, top);
  const curves = useMemo(
    () =>
      Array.from({ length: SAMPLES + 1 }, (_, i) => {
        // Closer together near zero, where the classical curve plunges.
        const at = pair.tMax * (i / SAMPLES) ** 1.5;
        return { T: at, first: pair.first(at), second: pair.second(at) };
      }),
    [pair],
  );
  const first = pair.first(T);
  const second = pair.second(T);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const beside = width >= u(SIDE_BY_SIDE);
  const boxWidth = beside ? width / 2 : width;
  const boxHeight = beside ? height : height / 2;
  const { entropy: sRange, gap: gRange, digits } = AXES[id];
  const entropy: Plot = {
    left: u(PLOT_MARGIN.left),
    top: u(PLOT_MARGIN.top),
    width: boxWidth - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: boxHeight - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMin: 0,
    xMax: pair.tMax,
    yMin: sRange[0],
    yMax: sRange[1],
  };
  const gap: Plot = {
    ...entropy,
    left: entropy.left + (beside ? boxWidth : 0),
    top: entropy.top + (beside ? 0 : boxHeight),
    yMin: gRange[0],
    yMax: gRange[1],
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const overS = plotHoverX(entropy, { x, y });
    if (overS !== null) {
      const a = Math.abs(plotY(entropy, pair.first(overS)) - y);
      const b = Math.abs(plotY(entropy, pair.second(overS)) - y);
      return b < a ? "second" : "first";
    }
    if (plotHoverX(gap, { x, y }) === null) return null;
    return x < gap.left + u(14) ? "floor" : "difference";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const faded = (key: string, other: string) => activeKey === other && activeKey !== key;
    const color = { first: tokens.cyan, second: tokens.amber, difference: tokens.mint };
    const paint = (key: "first" | "second", c: string) => (faded(key, key === "first" ? "second" : "first") ? hexToRgba(c, 0.35) : c);

    // ---- Entropies ----
    drawPlotFrame(ctx, tokens, entropy, { bounds, title: t("entropyAxis"), xLabel: t("temperatureAxis") });
    clipTo(ctx, entropy, () => {
      if (sRange[0] < 0) {
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(entropy.left, plotY(entropy, 0));
        ctx.lineTo(entropy.left + entropy.width, plotY(entropy, 0));
        ctx.stroke();
      }
      for (const key of ["first", "second"] as const) {
        const points = curves.map((c) => ({ x: plotX(entropy, c.T), y: plotY(entropy, c[key]) }));
        strokePoints(ctx, points, paint(key, color[key]), u(activeKey === key ? 3 : 2), key === "second" ? [u(6), u(3)] : []);
      }
      for (const [at, s] of pair.firstPoints) drawDot(ctx, plotX(entropy, at), plotY(entropy, s), u(3), paint("first", color.first));
      for (const [at, s] of pair.secondPoints) drawDot(ctx, plotX(entropy, at), plotY(entropy, s), u(3), paint("second", color.second));
    });
    drawLegend(ctx, tokens, entropy, bounds, [
      { text: t(`${id}.second`), color: paint("second", color.second), dashed: true },
      { text: t(`${id}.first`), color: paint("first", color.first) },
    ]);

    // ---- Their difference ----
    drawPlotFrame(ctx, tokens, gap, { bounds, title: t("gapAxis"), xLabel: t("temperatureAxis") });
    clipTo(ctx, gap, () => {
      const points = curves.map((c) => ({ x: plotX(gap, c.T), y: plotY(gap, c.second - c.first) }));
      strokePoints(ctx, points, color.difference, u(activeKey === "difference" ? 3 : 2));
    });

    // ---- The chosen temperature, and where the difference ends ----
    for (const p of [entropy, gap]) {
      ctx.strokeStyle = hexToRgba(tokens.textBright, 0.5);
      ctx.lineWidth = u(activeKey === "temperature" ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plotX(p, T), p.top);
      ctx.lineTo(plotX(p, T), p.top + p.height);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    const mark = (p: Plot, value: number, c: string, key: string) => {
      if (value < p.yMin) return;
      drawDot(ctx, plotX(p, T), plotY(p, value), u(5), c);
      if (activeKey === key) drawFocusRing(ctx, plotX(p, T), plotY(p, value), u(10), tokens.textBright, tokens.scale);
    };
    mark(entropy, first, color.first, "first");
    mark(entropy, second, color.second, "second");
    mark(gap, second - first, color.difference, "difference");
    if (Number.isFinite(pair.floor)) {
      const y = plotY(gap, pair.floor);
      drawDot(ctx, gap.left, y, u(4.5), tokens.bg1);
      ctx.strokeStyle = color.difference;
      ctx.lineWidth = u(2);
      ctx.stroke();
      if (activeKey === "floor") drawFocusRing(ctx, gap.left, y, u(11), tokens.textBright, tokens.scale);
    }

    // ---- Reading a curve under the pointer ----
    const overS = plotHoverX(entropy, pointer);
    const overGap = plotHoverX(gap, pointer);
    if (overS !== null && (activeKey === "first" || activeKey === "second")) {
      const y = activeKey === "first" ? pair.first(overS) : pair.second(overS);
      if (y >= entropy.yMin) drawMeasure(ctx, tokens, entropy, { x: overS, y, xText: `${Math.round(overS)} K`, yText: signed(y, 1), color: color[activeKey] }, bounds);
    }
    if (overGap !== null && activeKey === "difference") {
      const y = pair.second(overGap) - pair.first(overGap);
      if (y >= gap.yMin) drawMeasure(ctx, tokens, gap, { x: overGap, y, xText: `${Math.round(overGap)} K`, yText: signed(y, digits), color: color.difference }, bounds);
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t(`${id}.aria`, { T })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t(`${id}.first`), value: `${signed(first, 2)} J/(mol·K)`, color: "var(--color-cyan)", guideKey: "first" },
              { label: t(`${id}.second`), value: `${signed(second, 2)} J/(mol·K)`, color: "var(--color-amber)", guideKey: "second" },
              { label: t("difference", { T }), value: signed(second - first, 2), color: "var(--color-mint)", guideKey: "difference" },
              { label: t("floor"), value: signed(pair.floor, 2), guideKey: "floor" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="pair"
            label={t("pair")}
            options={(["sulphur", "silica", "classical"] as const).map((key) => ({ key, label: t(`${key}.name`) }))}
            value={id}
            onChange={setId}
          />
          <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={0} max={top} step={1} onChange={setT} display={`${T} K`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
