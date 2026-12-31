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
  useScenePlayback,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  PLOT_MARGIN,
  drawCurve,
  drawDot,
  drawMeasure,
  drawPlotFrame,
  plotHoverX,
  plotX,
  plotY,
  type Plot,
} from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { drawLegend } from "@/components/physics/the-third-law/legend";
import { waterLayerOnsetDeltaT } from "@/lib/physics/thermodynamics/heat-transfer";
import {
  CELLS_PER_PAIR,
  LAYER,
  ROLL_STEP,
  layerState,
  restingLayer,
  rollStrength,
  stepRolls,
  type RollField,
} from "@/lib/physics/thermodynamics/life-figures";

const SIDE_BY_SIDE = 600;
const DT_MAX = 2;
/** Entropy axis, mW/(m²·K). */
const S_MAX = 10;
const COLUMNS = 9 * CELLS_PER_PAIR;
const ROWS = 5 * CELLS_PER_PAIR;
/** Model time units for one second on the clock, and the length of a run. */
const RATE = 6;
const RUN_SECONDS = 15;
/** One pair of rolls is twice the depth, so the drawn piece of the layer is 9 pairs long. */
const PIECE_MM = { long: 9 * 2 * LAYER.depth * 1000, wide: 5 * 2 * LAYER.depth * 1000 };
const ONSET = waterLayerOnsetDeltaT(LAYER.depth);
const milli = (deltaT: number, rolls: boolean) => {
  const s = layerState(deltaT);
  return 1000 * (rolls ? s.entropy : s.entropyConduction);
};
const rgb = (hex: string): [number, number, number] => {
  const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(hexToRgba(hex, 1));
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [128, 128, 128];
};

/**
 * FIG.33d — a layer of water heated from below, seen from above. Under the
 * threshold small disturbances die out; above it they grow into rolls, and
 * the layer then makes more entropy than still water would.
 */
export function BenardCellsScene() {
  const t = useTranslations("scenes.benardCells");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.45, maxHeight: 400, minHeight: 300, fullView: "fill" });
  const [deltaT, setDeltaT] = useState(1.5);
  const state = layerState(deltaT);

  // ---- The model layer ----
  const seed = useRef(1);
  const field = useRef<RollField | null>(null);
  field.current ??= restingLayer(COLUMNS, ROWS, seed.current);
  const pending = useRef(0);
  const elapsed = useRef(0);
  const image = useRef<HTMLCanvasElement | null>(null);

  // ---- Layout: the layer keeps its shape, the graph takes the rest ----
  const u = (n: number) => n * tokens.scale;
  const beside = width >= u(SIDE_BY_SIDE);
  const head = u(24);
  const foot = u(24);
  const areaW = (beside ? width * 0.52 : width) - u(16);
  const areaH = (beside ? height : height * 0.46) - head - foot;
  const size = Math.min(areaW / COLUMNS, areaH / ROWS);
  const layer = { width: size * COLUMNS, height: size * ROWS, left: 0, top: 0 };
  layer.left = u(8) + (areaW - layer.width) / 2;
  layer.top = head + (beside ? (areaH - layer.height) / 2 : 0);
  const graphTop = beside ? 0 : head + layer.height + foot;
  const graphLeft = beside ? width * 0.52 : 0;
  const graph: Plot = {
    left: graphLeft + u(PLOT_MARGIN.left),
    top: graphTop + u(PLOT_MARGIN.top),
    width: width - graphLeft - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - graphTop - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMin: 0,
    xMax: DT_MAX,
    yMin: 0,
    yMax: S_MAX,
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x > layer.left && x < layer.left + layer.width && y > layer.top && y < layer.top + layer.height) return "pattern";
    const at = plotHoverX(graph, { x, y });
    if (at === null) return null;
    if (Math.abs(x - plotX(graph, ONSET)) < u(7)) return "threshold";
    return "entropy";
  });

  const draw = () => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx || !field.current) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, direction: "inherit" } as const;

    // ---- The layer from above, smoothed between the points of the model ----
    const picture = (image.current ??= document.createElement("canvas"));
    if (picture.width !== COLUMNS) picture.width = COLUMNS;
    if (picture.height !== ROWS) picture.height = ROWS;
    const paint = picture.getContext("2d");
    const pixels = paint?.createImageData?.(COLUMNS, ROWS);
    if (paint && pixels) {
      const warm = rgb(tokens.amber);
      const cool = rgb(tokens.blue);
      const { u: flow } = field.current;
      for (let i = 0; i < flow.length; i++) {
        const c = flow[i] > 0 ? warm : cool;
        pixels.data[4 * i] = c[0];
        pixels.data[4 * i + 1] = c[1];
        pixels.data[4 * i + 2] = c[2];
        pixels.data[4 * i + 3] = 255 * Math.min(1, Math.abs(flow[i]) / 1.1);
      }
      paint.putImageData(pixels, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(picture, layer.left, layer.top, layer.width, layer.height);
    }
    ctx.strokeStyle = on("pattern") ? tokens.textBright : tokens.axes;
    ctx.lineWidth = on("pattern") ? u(2) : 1;
    ctx.strokeRect(layer.left, layer.top, layer.width, layer.height);
    drawLabel(ctx, t("fromAbove"), layer.left, layer.top - u(12), { ...small, color: tokens.textDim });
    drawLabel(ctx, `${PIECE_MM.long} × ${PIECE_MM.wide} mm`, layer.left + layer.width, layer.top + layer.height + u(11), {
      ...small,
      direction: "ltr",
      align: "right",
    });

    // ---- Entropy made in the layer ----
    drawPlotFrame(ctx, tokens, graph, { bounds, title: t("entropyAxis"), xLabel: t("deltaAxis") });
    ctx.strokeStyle = hexToRgba(tokens.textBright, 0.6);
    ctx.lineWidth = u(on("threshold") ? 2.5 : 1);
    ctx.setLineDash([u(2), u(4)]);
    ctx.beginPath();
    ctx.moveTo(plotX(graph, ONSET), graph.top + u(40));
    ctx.lineTo(plotX(graph, ONSET), graph.top + graph.height);
    ctx.stroke();
    ctx.setLineDash([u(6), u(4)]);
    drawCurve(ctx, graph, (x) => milli(x, false), tokens.textLabel, u(1.75));
    ctx.setLineDash([]);
    drawCurve(ctx, graph, (x) => milli(x, true), tokens.mint, u(on("entropy") ? 3.5 : 2.25));
    const x = plotX(graph, deltaT);
    const y = plotY(graph, milli(deltaT, true));
    drawDot(ctx, x, y, u(5), tokens.mint);
    if (on("entropy") || on("difference") || on("gain")) drawFocusRing(ctx, x, y, u(11), tokens.textBright, tokens.scale);
    drawLegend(ctx, tokens, graph, bounds, [
      { text: t("actual"), color: tokens.mint },
      { text: t("still"), color: tokens.textLabel, dashed: true },
    ]);
    const over = plotHoverX(graph, pointer);
    if (over !== null && on("entropy")) {
      const s = milli(over, true);
      drawMeasure(ctx, tokens, graph, { x: over, y: s, xText: `${over.toFixed(2)} K`, yText: s.toFixed(1), color: tokens.mint }, bounds);
    }
  };

  const playback = useScenePlayback({
    elementRef: containerRef,
    draw,
    simulation: {
      step: (dt) => {
        elapsed.current += dt;
        pending.current += (dt * RATE) / ROLL_STEP;
        const steps = Math.floor(pending.current);
        pending.current -= steps;
        stepRolls(field.current!, state.excess, steps);
      },
      reset: () => {
        // Each run starts from other small disturbances.
        seed.current += 1;
        field.current = restingLayer(COLUMNS, ROWS, seed.current);
        elapsed.current = 0;
        pending.current = 0;
      },
      isDone: () => elapsed.current >= RUN_SECONDS,
    },
  });
  const moving = rollStrength(field.current) > 0.15;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { dT: deltaT.toFixed(2) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} note={t("note")} />
          <SceneReadout
            items={[
              { label: t("rayleigh"), value: Math.round(state.rayleigh).toLocaleString("en-US"), guideKey: "rayleigh" },
              { label: t("threshold"), value: `${ONSET.toFixed(2)} K`, guideKey: "threshold" },
              { label: t("pattern"), value: <span dir="auto">{t(moving ? "rolls" : "none")}</span>, guideKey: "pattern" },
              { label: t("gain"), value: `× ${state.nusselt.toFixed(2)}`, guideKey: "gain" },
              { label: t("entropy"), value: `${(1000 * state.entropy).toFixed(2)} mW/(m²·K)`, color: "var(--color-mint)", guideKey: "entropy" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("difference")}
            guideKey="difference"
            value={deltaT}
            min={0}
            max={DT_MAX}
            step={0.05}
            onChange={setDeltaT}
            onCommit={() => {
              if (playback.status === "ended") playback.replay();
            }}
            display={`${deltaT.toFixed(2)} K`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
