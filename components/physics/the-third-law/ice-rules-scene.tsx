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
  drawFocusRing,
  drawLabel,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { PLOT_MARGIN, drawDot, drawPlotFrame, formatFraction, plotX, plotY, powerOfTen, type Plot } from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import {
  FLAT_ICE_WAYS,
  ICE_SHEETS,
  allowedSheet,
  entropyOfWays,
  movedProton,
  obeying,
  sheetCounts,
  siteBonds,
  thrownSheet,
} from "@/lib/physics/thermodynamics/third-law-figures";

/** Below this canvas width (at scale 1) the graph stands under the sheet. */
const SIDE_BY_SIDE = 560;
/** Directions of the four bonds of `siteBonds`: across, down, back, up. */
const DIRECTIONS = [[1, 0], [0, 1], [-1, 0], [0, -1]] as const;

/** "2,970", "7.2 × 10¹⁶" */
function count(n: number): string {
  if (n < 1e8) return Math.round(n).toLocaleString("en-US");
  const [mantissa, exponent] = n.toExponential(1).split("e");
  return `${mantissa} × ${powerOfTen(Number(exponent))}`;
}

/**
 * FIG.30c — proton arrangements of a small flat sheet of ice. The reader moves
 * protons by hand; the graph shows the exact number of allowed arrangements, as
 * ways per molecule, for sheets of growing size beside Pauling's estimate 3/2.
 */
export function IceRulesScene() {
  const t = useTranslations("scenes.iceRules");
  const { props: throwLink } = useFigureLinkTarget("placing", "scene");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.5, maxHeight: 460, minHeight: 440, fullView: "fill" });
  const [size, setSize] = useState(2);
  const [draw, setDraw] = useState({ kind: "thrown" as "thrown" | "allowed", seed: 1 });
  const [moved, setMoved] = useState<number[]>([]);
  const [columns, rows] = ICE_SHEETS[size];
  const sheet = useMemo(
    () =>
      moved.reduce(movedProton, draw.kind === "thrown" ? thrownSheet(columns, rows, draw.seed) : allowedSheet(columns, rows, draw.seed)),
    [columns, rows, draw, moved],
  );
  const good = obeying(sheet);
  const counts = sheetCounts();
  const now = counts[size];
  const redraw = (kind: "thrown" | "allowed") => {
    setDraw({ kind, seed: draw.seed + 1 });
    setMoved([]);
  };

  // ---- Layout: the sheet, and the graph beside or under it ----
  const u = (n: number) => n * tokens.scale;
  const beside = width >= u(SIDE_BY_SIDE);
  const area = beside ? { width: width / 2, height } : { width, height: height * 0.54 };
  const cell = Math.min((area.width - u(16)) / columns, (area.height - u(16)) / rows, beside ? Infinity : u(76));
  const left = (area.width - cell * columns) / 2;
  const top = (area.height - cell * rows) / 2;
  const site = (s: number) => ({ x: left + ((s % columns) + 0.5) * cell, y: top + (Math.floor(s / columns) + 0.5) * cell });
  const graph: Plot = {
    left: (beside ? area.width : 0) + u(PLOT_MARGIN.left + 4),
    top: (beside ? 0 : area.height) + u(PLOT_MARGIN.top),
    width: (beside ? width - area.width : width) - u(PLOT_MARGIN.left + 4 + PLOT_MARGIN.right),
    height: (beside ? height : height - area.height) - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMin: 0,
    xMax: 40,
    yMin: 1.4,
    yMax: 1.8,
  };

  /** The bond whose middle is nearest to a point of the sheet, or null outside it. */
  const bondAt = (x: number, y: number): number | null => {
    if (x < left || x > left + cell * columns || y < top || y > top + cell * rows) return null;
    const s = Math.min(rows - 1, Math.floor((y - top) / cell)) * columns + Math.min(columns - 1, Math.floor((x - left) / cell));
    const at = site(s);
    const [dx, dy] = [x - at.x, y - at.y];
    if (Math.hypot(dx, dy) < cell * 0.17) return null;
    const d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 0 : 2) : dy > 0 ? 1 : 3;
    return siteBonds(sheet, s)[d].bond;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (bondAt(x, y) !== null) return "proton";
    if (x < area.width && y < area.height) return "obeying";
    if (x < graph.left || x > graph.left + graph.width || y < graph.top || y > graph.top + graph.height) return null;
    if (Math.abs(y - plotY(graph, 1.5)) < u(9)) return "pauling";
    return "ways";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- The sheet: half a bond on each side of every oxygen ----
    const hovered = pointer ? bondAt(pointer.x, pointer.y) : null;
    for (let s = 0; s < columns * rows; s++) {
      const { x, y } = site(s);
      const bonds = siteBonds(sheet, s);
      bonds.forEach(({ bond, near }, d) => {
        const [dx, dy] = DIRECTIONS[d];
        ctx.strokeStyle = bond === hovered ? tokens.amber : tokens.textDim;
        ctx.globalAlpha = bond === hovered ? 1 : 0.55;
        ctx.lineWidth = u(bond === hovered ? 2.5 : 1.25);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + dx * cell * 0.5, y + dy * cell * 0.5);
        ctx.stroke();
        ctx.globalAlpha = 1;
        if (near) drawDot(ctx, x + dx * cell * 0.3, y + dy * cell * 0.3, cell * 0.07, tokens.textBright);
      });
      const n = bonds.filter((b) => b.near).length;
      drawDot(ctx, x, y, cell * 0.15, n === 2 ? tokens.cyan : tokens.bg1);
      ctx.strokeStyle = n === 2 ? tokens.cyan : tokens.red;
      ctx.lineWidth = u(activeKey === "obeying" ? 3 : 1.75);
      ctx.stroke();
      if (n !== 2)
        drawLabel(ctx, String(n), x, y, {
          bounds,
          color: tokens.red,
          font: tokens.fontHudSmall,
          align: "center",
          margin: 0,
        });
    }

    // ---- Ways per molecule against the size of the sheet ----
    drawPlotFrame(ctx, tokens, graph, { bounds, title: t("waysAxis"), xLabel: t("sizeAxis") });
    const level = (value: number, color: string, bold: boolean) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(bold ? 2.5 : 1.5);
      ctx.setLineDash([u(5), u(4)]);
      ctx.beginPath();
      ctx.moveTo(graph.left, plotY(graph, value));
      ctx.lineTo(graph.left + graph.width, plotY(graph, value));
      ctx.stroke();
      ctx.setLineDash([]);
    };
    level(FLAT_ICE_WAYS, tokens.textLabel, false);
    level(1.5, tokens.mint, activeKey === "pauling");
    counts.forEach((c, i) => {
      const x = plotX(graph, c.molecules);
      const y = plotY(graph, c.ways);
      drawDot(ctx, x, y, u(i === size ? 6 : 4), tokens.cyan);
      if (i === size) drawFocusRing(ctx, x, y, u(activeKey === "ways" || activeKey === "size" ? 12 : 10), tokens.textBright, tokens.scale);
    });
    const small = { bounds, font: tokens.fontHudSmall, direction: "inherit" as const };
    drawLabel(ctx, t("endless"), graph.left + u(6), plotY(graph, FLAT_ICE_WAYS) - u(9), { ...small, color: tokens.textLabel });
    drawLabel(ctx, t("paulingLine"), graph.left + u(6), plotY(graph, 1.5) + u(9), { ...small, color: tokens.mint });
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { n: now.molecules, good })}
            className={`${SCENE_CANVAS_CLASS} ${activeKey === "proton" ? "cursor-pointer" : ""}`}
            style={{ width, height }}
            onClick={(event) => {
              const box = event.currentTarget.getBoundingClientRect();
              const bond = bondAt(event.clientX - box.left, event.clientY - box.top);
              if (bond !== null) setMoved((list) => [...list, bond]);
            }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("obeying"), value: t("of", { n: good, all: now.molecules }), color: good === now.molecules ? "var(--color-cyan)" : "var(--color-red)", guideKey: "obeying" },
              { label: t("free"), value: count(now.free), guideKey: "free" },
              { label: t("allowed"), value: count(now.allowed), color: "var(--color-cyan)", guideKey: "allowed" },
              { label: t("share"), value: formatFraction(now.allowed / now.free), guideKey: "share" },
              { label: t("ways"), value: now.ways.toFixed(3), color: "var(--color-cyan)", guideKey: "ways" },
              { label: t("pauling"), value: `${entropyOfWays(1.5).toFixed(2)} J/(mol·K)`, color: "var(--color-mint)", guideKey: "pauling" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("size")}
            guideKey="size"
            value={size}
            min={0}
            max={ICE_SHEETS.length - 1}
            step={1}
            onChange={(value) => {
              setSize(value);
              setMoved([]);
            }}
            display={`${columns} × ${rows}`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...throwLink}>
            <Button onClick={() => redraw("thrown")}>{t("throw")}</Button>
            <Button onClick={() => redraw("allowed")}>{t("obey")}</Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
