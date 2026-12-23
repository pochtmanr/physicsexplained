"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { landingPoints, seededRandom } from "@/lib/physics/double-slit";
import { NEBRASKA, erasedGroup, sumGroupChance } from "@/lib/physics/quantum/one-at-a-time";
import { pathGuess, patternWithVisibility, visibilityFor } from "@/lib/physics/quantum/two-path";
import {
  LEGEND_ROW,
  dotSize,
  drawAxes,
  drawLegend,
  drawProbe,
  inPlot,
  legendRowCount,
  legendRows,
  toX,
  traceCurve,
  type LegendItem,
  type PlotBox,
} from "./pattern-kit";

/** Half of the screen shown, in mrad (1 mrad is 1 mm at 1 m). */
const HALF = 0.6;
const HITS = 5000;
const TOP = 4.3;
const MRAD = 1e-3;

/**
 * FIG.08c — how much the path record tells, and what is left of the fringes.
 * The slider sets D; the fringe contrast is V = √(1 − D²), the best a pure
 * state allows. Every hit keeps its random numbers, so moving the slider
 * shifts the same electrons into the new pattern. Sorting by the eraser moves
 * no hit along the screen: it only splits them into two rows.
 */
export function WhichPathScene() {
  const t = useTranslations("scenes.whichPath");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66,
    maxHeight: 510,
    minHeight: 500,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const [d, setD] = useState(0.6);
  const [sorted, setSorted] = useState(false);
  const v = visibilityFor(d);

  const all = (mrad: number) => patternWithVisibility(mrad * MRAD, NEBRASKA, v);
  const group = (which: "sum" | "difference") => (mrad: number) => erasedGroup(mrad * MRAD, NEBRASKA, v, which);

  const draws = useMemo(() => {
    const across = seededRandom(1996);
    const along = seededRandom(2154);
    const sort = seededRandom(1982);
    return {
      across: Float32Array.from({ length: HITS }, across),
      along: Float32Array.from({ length: HITS }, along),
      sort: Float32Array.from({ length: HITS }, sort),
    };
  }, []);
  const hits = useMemo(() => {
    const points = landingPoints(draws.across, (y) => patternWithVisibility(y * MRAD, NEBRASKA, v), HALF);
    const inSum = Uint8Array.from(points, (y, i) =>
      draws.sort[i] < sumGroupChance(y * MRAD, NEBRASKA, v) ? 1 : 0,
    );
    return { points, inSum };
  }, [draws, v]);

  const legend: LegendItem[] = sorted
    ? [
        { text: t("groupOne"), color: tokens.cyan },
        { text: t("groupTwo"), color: tokens.magenta, dashed: true },
        { text: t("together"), color: tokens.textDim },
      ]
    : [{ text: t("allHits"), color: tokens.cyan }];

  // The V–D graph stands beside the screen on a wide canvas, below it on a narrow one.
  const wide = width >= u(600);
  const colRight = wide ? width * 0.57 : width - u(16);
  const rows = legendRows(legend, colRight - u(8), scale);
  const side = wide
    ? Math.min(width - colRight - u(76), height - u(120))
    : Math.min(width - u(90), Math.max(u(130), height * 0.3));
  const circle: PlotBox = wide
    ? {
        left: colRight + u(54),
        right: colRight + u(54) + side,
        top: (height - side) / 2 - u(6),
        bottom: (height + side) / 2 - u(6),
        x0: 0,
        x1: 1,
      }
    : {
        left: (width - side) / 2 + u(8),
        right: (width + side) / 2 + u(8),
        top: height - u(40) - side,
        bottom: height - u(40),
        x0: 0,
        x1: 1,
      };
  const screenTop = u(10);
  const plotBottom = (wide ? height : circle.top - u(26)) - u(40);
  const between = u(16 + 10) + (legendRowCount(rows)) * u(LEGEND_ROW);
  const screenBottom = screenTop + (plotBottom - screenTop - between) * 0.46;
  const plot: PlotBox = {
    left: u(30),
    right: colRight - (wide ? u(8) : 0),
    top: screenBottom + between,
    bottom: plotBottom,
    x0: -HALF,
    x1: HALF,
  };
  const point = { x: toX(circle, d), y: circle.bottom - v * side };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= plot.left && x <= plot.right && y >= screenTop && y <= screenBottom) return "hits";
    if (inPlot(plot, x, y)) return "pattern";
    if (!inPlot(circle, x, y)) return null;
    if (Math.abs(x - point.x) < u(8) && y > point.y + u(8)) return "distinguishability";
    if (Math.abs(y - point.y) < u(8) && x < point.x - u(8)) return "visibility";
    return "limit";
  });
  const sortLink = useFigureLinkTarget("sort", "scene");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // The screen, face on
    const w = plot.right - plot.left;
    const h = screenBottom - screenTop;
    ctx.fillStyle = tokens.bg1;
    ctx.fillRect(plot.left, screenTop, w, h);
    const dot = dotSize(HITS, w * h, scale);
    const pad = u(3);
    ctx.globalAlpha = 0.9;
    for (let i = 0; i < HITS; i++) {
      const upper = hits.inSum[i] === 1;
      ctx.fillStyle = sorted && !upper ? tokens.magenta : tokens.cyan;
      const row = (h / 2 - 2 * pad) * draws.along[i];
      const y = !sorted
        ? pad + draws.along[i] * (h - 2 * pad)
        : upper
          ? pad + row
          : h / 2 + pad + row;
      ctx.fillRect(toX(plot, hits.points[i]) - dot / 2, screenTop + y - dot / 2, dot, dot);
    }
    ctx.globalAlpha = 1;
    const hitsOn = activeKey === "hits" || activeKey === "sort";
    ctx.strokeStyle = hitsOn ? tokens.textBright : tokens.gridHeavy;
    ctx.lineWidth = hitsOn ? u(2) : 1;
    ctx.strokeRect(plot.left, screenTop, w, h);
    if (sorted) {
      ctx.beginPath();
      ctx.moveTo(plot.left, screenTop + h / 2);
      ctx.lineTo(plot.right, screenTop + h / 2);
      ctx.stroke();
    }

    // The chance along the screen
    drawLabel(ctx, t("chanceAxis"), u(8), screenBottom + u(14), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    drawLegend(ctx, tokens, legend, rows, u(8), screenBottom + u(30), bounds);
    drawAxes(ctx, tokens, plot, {
      yTop: TOP,
      yTicks: [0, 2, 4],
      xTarget: 6,
      xTitle: t("angleAxis"),
      bounds,
    });
    const on = activeKey === "pattern";
    ctx.lineJoin = "round";
    if (sorted) {
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.2);
      traceCurve(ctx, plot, TOP, all);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(on ? 3 : 2);
      ctx.setLineDash([u(5), u(3)]);
      traceCurve(ctx, plot, TOP, group("difference"));
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.cyan;
      traceCurve(ctx, plot, TOP, group("sum"));
    } else {
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(on || activeKey === "visibility" ? 3 : 2);
      traceCurve(ctx, plot, TOP, all);
    }
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      drawProbe(
        ctx,
        tokens,
        plot,
        TOP,
        pointer.x,
        all,
        { x: (q) => q.toFixed(2), y: (q) => q.toFixed(1) },
        sorted ? tokens.textDim : tokens.cyan,
        bounds,
      );
    }

    // V against D: a quarter circle, and the space inside it that noise can reach
    const arc = () => ctx.arc(circle.left, circle.bottom, side, -Math.PI / 2, 0);
    ctx.fillStyle = hexToRgba(tokens.mint, activeKey === "limit" ? 0.2 : 0.09);
    ctx.beginPath();
    ctx.moveTo(circle.left, circle.bottom);
    arc();
    ctx.closePath();
    ctx.fill();
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    ctx.lineWidth = 1;
    for (const q of [0, 0.5, 1]) {
      const x = toX(circle, q);
      const y = circle.bottom - q * side;
      ctx.strokeStyle = q === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.3);
      ctx.beginPath();
      ctx.moveTo(x, circle.top);
      ctx.lineTo(x, circle.bottom);
      ctx.moveTo(circle.left, y);
      ctx.lineTo(circle.right, y);
      ctx.stroke();
      drawLabel(ctx, String(q), circle.left - u(6), y, { ...small, align: "right" });
      drawLabel(ctx, String(q), x, circle.bottom + u(12), { ...small, align: "center" });
    }
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "limit" ? 3 : 2);
    ctx.beginPath();
    arc();
    ctx.stroke();

    // The two legs of the point: D along, V up
    const legs = [
      { key: "visibility", color: tokens.cyan, x0: circle.left, y0: point.y, x1: point.x, y1: point.y },
      { key: "distinguishability", color: tokens.amber, x0: point.x, y0: point.y, x1: point.x, y1: circle.bottom },
    ];
    for (const leg of legs) {
      ctx.strokeStyle = leg.color;
      ctx.lineWidth = u(activeKey === leg.key ? 3 : 1.5);
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(leg.x0, leg.y0);
      ctx.lineTo(leg.x1, leg.y1);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(point.x, point.y, u(5.5), 0, Math.PI * 2);
    ctx.fill();

    drawLabel(ctx, "D² + V² = 1", circle.left + side * 0.42, circle.bottom - side * 0.24, {
      bounds,
      color: tokens.mint,
      font: tokens.fontHud,
      align: "center",
      plate: tokens.bg,
      scale,
    });
    drawLabel(ctx, t("visibilityAxis"), circle.left - u(24), circle.top - u(16), {
      bounds,
      color: tokens.cyan,
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
    drawLabel(ctx, t("knowledgeAxis"), (circle.left + circle.right) / 2, circle.bottom + u(28), {
      bounds,
      color: tokens.amber,
      font: tokens.fontHudSmall,
      align: "center",
      direction: "inherit",
    });
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "D", value: d.toFixed(2), color: "var(--color-amber)", guideKey: "distinguishability" },
              { label: "V", value: v.toFixed(2), color: "var(--color-cyan)", guideKey: "visibility" },
              { label: t("guess"), value: `${Math.round(pathGuess(d) * 100)} %`, guideKey: "guess" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("record")}
            guideKey="record"
            value={d}
            min={0}
            max={1}
            step={0.01}
            onChange={setD}
            display={`D = ${d.toFixed(2)}`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...sortLink.props}>
            {[false, true].map((s) => (
              <Button key={String(s)} active={sorted === s} aria-pressed={sorted === s} onClick={() => setSorted(s)}>
                {t(s ? "showSorted" : "showAll")}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
