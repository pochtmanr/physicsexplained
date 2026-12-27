"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { DICE, diceThrows, diceTotal, diceWays, type DiceCount } from "@/lib/physics/thermodynamics/dictionary-m4-1";
import { hollowDot } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, toX, toY, type Plot } from "./m33-kit";
import { drawGraphFrame } from "./m41-kit";

const FACES = [1, 2, 3, 4, 5, 6] as const;
const SUMS = Array.from({ length: 11 }, (_, i) => i + 2);
const percent = (share: number) => `${(share * 100).toFixed(1)} %`;

/**
 * Microstate, dictionary figure: every result of two dice as one square of a
 * table, and the chance of each sum. Counting 5 + 6 and 6 + 5 as one result,
 * as Leibniz did, gives chances that a run of throws refutes.
 */
export function DiceGridScene() {
  const t = useTranslations("scenes.diceGrid");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5, maxHeight: 400, minHeight: 360, initialWidth: 640, fullView: "fill",
  });
  const [sum, setSum] = useState(7);
  const [count, setCount] = useState<DiceCount>("ordered");
  const thrown = useMemo(() => diceThrows().map((n) => n / DICE.throws), []);
  const chance = (s: number) => diceWays(s, count) / diceTotal(count);

  // ---- Layout: table and graph, side by side or one above the other ----
  const u = (n: number) => n * tokens.scale;
  const beside = width > u(560);
  const side = beside ? Math.min(height - u(48), width * 0.42 - u(30)) : Math.min(width - u(60), height * 0.45);
  const grid = beside
    ? { left: u(28), top: (height - side) / 2 + u(12) }
    : { left: (width - side) / 2 + u(8), top: u(36) };
  const cell = side / 6;
  const plot: Plot = {
    left: beside ? grid.left + side + u(56) : u(34),
    right: width - u(12),
    top: beside ? grid.top : grid.top + side + u(30),
    bottom: height - u(38),
    x: [1.4, 12.6],
    y: [0, 0.2],
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x > grid.left && x < grid.left + side && y > grid.top && y < grid.top + side) return "ways";
    if (x < plot.left || y < plot.top || y > plot.bottom) return null;
    const s = Math.round(1.4 + ((x - plot.left) / (plot.right - plot.left)) * 11.2);
    if (s < 2 || s > 12) return null;
    return Math.abs(y - toY(plot, thrown[s - 2])) < u(9) ? "thrown" : "chance";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, align: "center" } as const;

    // ---- The table of results ----
    drawLabel(ctx, t("grid"), grid.left + side / 2, grid.top - u(27), { ...small, direction: "inherit" });
    for (const a of FACES) {
      drawLabel(ctx, String(a), grid.left + (a - 0.5) * cell, grid.top - u(11), { ...small, color: tokens.textDim });
      drawLabel(ctx, String(a), grid.left - u(11), grid.top + (a - 0.5) * cell, { ...small, color: tokens.textDim });
      for (const b of FACES) {
        const s = a + b;
        const x = grid.left + (a - 1) * cell;
        const y = grid.top + (b - 1) * cell;
        const merged = count === "unordered" && b > a;
        const chosen = s === sum;
        if (!merged) {
          ctx.fillStyle = chosen
            ? hexToRgba(tokens.cyan, activeKey === "ways" ? 0.95 : 0.8)
            : hexToRgba(tokens.cyan, 0.04 + 0.035 * (6 - Math.abs(7 - s)));
          ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
        }
        ctx.strokeStyle = merged ? tokens.grid : tokens.axes;
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 1, y + 1, cell - 2, cell - 2);
        if (!merged) drawLabel(ctx, String(s), x + cell / 2, y + cell / 2, { ...small, color: chosen ? tokens.bg : tokens.textDim });
      }
    }

    // ---- The chance of every sum ----
    drawGraphFrame(ctx, tokens, plot, {
      bounds,
      xTicks: SUMS.map((s) => ({ at: s, text: String(s) })),
      yTicks: [0, 0.05, 0.1, 0.15, 0.2].map((v) => ({ at: v, text: (v * 100).toFixed(0) })),
      yName: t("chanceAxis"),
      xName: t("sumAxis"),
    });
    drawLabel(ctx, `○ ${t("thrownShort")}`, plot.right, plot.top - u(12), { ...small, color: tokens.amber, align: "right", direction: "inherit" });
    const w = (toX(plot, 3) - toX(plot, 2)) * 0.72;
    for (const s of SUMS) {
      const y = toY(plot, chance(s));
      ctx.fillStyle = hexToRgba(tokens.cyan, s === sum ? 0.85 : activeKey === "chance" ? 0.55 : 0.32);
      ctx.fillRect(toX(plot, s) - w / 2, y, w, plot.bottom - y);
    }
    for (const s of SUMS) {
      hollowDot(ctx, toX(plot, s), toY(plot, thrown[s - 2]), u(activeKey === "thrown" ? 5 : 3.5), tokens.amber, tokens.bg1, u(2));
    }
    if (pointer && (activeKey === "chance" || activeKey === "thrown") && pointer.x > plot.left) {
      const s = Math.min(12, Math.max(2, Math.round(1.4 + ((pointer.x - plot.left) / (plot.right - plot.left)) * 11.2)));
      const read = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, percent(chance(s)), toX(plot, s), plot.top + u(9), { ...read, color: tokens.cyan });
      drawLabel(ctx, percent(thrown[s - 2]), toX(plot, s), plot.top + u(27), { ...read, color: tokens.amber });
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { sum })}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("ways"), value: `${diceWays(sum, count)} / ${diceTotal(count)}`, color: "var(--color-cyan)", guideKey: "ways" },
            { label: t("chance"), value: percent(chance(sum)), color: "var(--color-cyan)", guideKey: "chance" },
            { label: t("thrown"), value: percent(thrown[sum - 2]), color: "var(--color-amber)", guideKey: "thrown" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("sum")} guideKey="sum" value={sum} min={2} max={12} step={1} onChange={setSum} />
        <ChoiceRow
          guideKey="count"
          label={t("count")}
          value={count}
          onChange={setCount}
          options={[{ key: "ordered", label: t("ordered") }, { key: "unordered", label: t("unordered") }]}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
