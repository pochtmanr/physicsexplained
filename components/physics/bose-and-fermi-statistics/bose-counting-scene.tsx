"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
  useFigureLinkTarget,
} from "@/components/physics/_shared";
import {
  allTogether,
  listArrangements,
  type CountingRule,
} from "@/lib/physics/thermodynamics/quantum-gases";

/** [particles, states] offered as buttons. */
const CASES = [
  [2, 2],
  [2, 3],
  [2, 4],
  [3, 3],
] as const;
const RULES = [
  { rule: "classical", color: "amber" },
  { rule: "bosons", color: "cyan" },
  { rule: "fermions", color: "magenta" },
] as const satisfies readonly { rule: CountingRule; color: string }[];
const NAMES = "ABC";

interface Group {
  rule: CountingRule;
  color: (typeof RULES)[number]["color"];
  rows: number[][];
  x: number;
  y: number;
  perRow: number;
  bottom: number;
}

/**
 * FIG.24a — every way to put a few particles into a few states: with names, as
 * bosons, as fermions. Arrangements with all particles in one state are marked.
 * Static; self-contained, so other pages can show it with their own numbers.
 */
export function BoseCountingScene({
  particles = 2,
  states = 3,
}: {
  /** 1 to 3. */
  particles?: number;
  /** 2 to 4 (3 at most for three particles). */
  states?: number;
}) {
  const { props: buttonsLink } = useFigureLinkTarget("case", "scene");
  const t = useTranslations("scenes.boseCounting");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 400,
    minHeight: 390,
    fullView: "fill",
  });
  const [size, setSize] = useState<readonly [number, number]>([particles, states]);
  const [n, g] = size;
  const lists = useMemo(
    () => RULES.map(({ rule, color }) => ({ rule, color, rows: listArrangements(rule, n, g) })),
    [n, g],
  );

  // ---- Layout: three columns when wide, three bands when narrow ----
  const u = (v: number) => v * tokens.scale;
  const pad = u(8);
  const head = u(22);
  const gapX = u(9);
  const gapY = u(7);
  const columns = width >= u(560);
  const areaW = columns ? (width - 2 * pad - 2 * u(24)) / 3 : width - 2 * pad;
  const areaH = height - 2 * pad;
  const smallest = u(n === 3 ? 24 : 17);
  const measure = (cellW: number) => {
    const cellH = Math.max(u(15), cellW * 0.62);
    const perRow = Math.max(1, Math.floor((areaW + gapX) / (g * cellW + gapX)));
    const heights = lists.map((l) => head + Math.ceil(l.rows.length / perRow) * (cellH + gapY));
    const needed = columns ? Math.max(...heights) : heights.reduce((a, b) => a + b, 0);
    return { cellW, cellH, perRow, heights, fits: needed <= areaH && g * cellW <= areaW };
  };
  let grid = measure(smallest);
  for (let w = u(48); w > smallest; w -= 0.5) {
    const tried = measure(w);
    if (tried.fits) {
      grid = tried;
      break;
    }
  }
  const { cellW, cellH, perRow } = grid;
  let y0 = pad;
  const groups: Group[] = lists.map((l, i) => {
    const x = columns ? pad + i * (areaW + u(24)) : pad;
    const y = columns ? pad : y0;
    y0 += grid.heights[i];
    return { ...l, x, y, perRow, bottom: columns ? height : y0 };
  });

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const group = groups.find((q) => x >= q.x - gapX && x <= q.x + areaW && y >= q.y && y <= q.bottom);
    if (!group) return null;
    const col = Math.floor((x - group.x) / (g * cellW + gapX));
    const row = Math.floor((y - group.y - head) / (cellH + gapY));
    const tile = row >= 0 && col >= 0 && col < perRow ? group.rows[row * perRow + col] : undefined;
    return tile && allTogether(tile) ? "together" : group.rule;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const picked = groups.some((q) => q.rule === activeKey);

    for (const group of groups) {
      const color = tokens[group.color];
      ctx.globalAlpha = picked && group.rule !== activeKey ? 0.35 : 1;
      drawLabel(ctx, `${t(group.rule)}: ${group.rows.length}`, group.x, group.y + u(9), {
        bounds,
        color,
        font: tokens.fontLabel,
        direction: "inherit",
      });
      group.rows.forEach((row, index) => {
        const x = group.x + (index % perRow) * (g * cellW + gapX);
        const y = group.y + head + Math.floor(index / perRow) * (cellH + gapY);
        const together = allTogether(row);
        if (together) {
          ctx.fillStyle = hexToRgba(tokens.mint, activeKey === "together" ? 0.45 : 0.2);
          ctx.fillRect(x, y, g * cellW, cellH);
        }
        ctx.strokeStyle = together ? tokens.mint : tokens.axes;
        ctx.lineWidth = together && activeKey === "together" ? u(2) : 1;
        ctx.beginPath();
        ctx.rect(x, y, g * cellW, cellH);
        for (let s = 1; s < g; s++) {
          ctx.moveTo(x + s * cellW, y);
          ctx.lineTo(x + s * cellW, y + cellH);
        }
        ctx.stroke();

        for (let s = 0; s < g; s++) {
          const here = row.flatMap((state, p) => (state === s ? [p] : []));
          if (!here.length) continue;
          const cx = x + (s + 0.5) * cellW;
          const cy = y + cellH / 2;
          if (group.rule === "classical") {
            drawLabel(ctx, here.map((p) => NAMES[p]).join(""), cx, cy, {
              bounds,
              color: tokens.textBright,
              font: tokens.fontHudSmall,
              align: "center",
              margin: 0,
            });
            continue;
          }
          const r = Math.min(cellH * 0.24, cellW / (n * 2.9));
          ctx.fillStyle = color;
          here.forEach((_, i) => {
            ctx.beginPath();
            ctx.arc(cx + (i - (here.length - 1) / 2) * 2.7 * r, cy, r, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      });
    }
    ctx.globalAlpha = 1;
  });

  const share = (rows: number[][]) => `${rows.filter(allTogether).length}/${rows.length}`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { n, g, a: lists[0].rows.length, b: lists[1].rows.length, c: lists[2].rows.length })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              ...lists.map((l) => ({
                label: t(l.rule),
                value: String(l.rows.length),
                color: `var(--color-${l.color})`,
                guideKey: l.rule,
              })),
              { label: t("together"), value: lists.map((l) => share(l.rows)).join(" · "), color: "var(--color-mint)", guideKey: "together" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...buttonsLink}>
            {CASES.map(([a, b]) => (
              <Button key={`${a}-${b}`} active={a === n && b === g} onClick={() => setSize([a, b])}>
                {t("case", { n: a, g: b })}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
