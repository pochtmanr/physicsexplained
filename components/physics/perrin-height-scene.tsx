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
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  AVOGADRO,
  PERRIN,
  grainCount,
  grainHeight,
  grainScaleHeight,
  perrinMiss,
} from "@/lib/physics/thermodynamics/avogadro";
import { R_GAS } from "@/lib/physics/thermodynamics/ideal-gas";
import { createRng, shuffled } from "@/lib/physics/thermodynamics/random";

const MICRON = 1e-6;
const DEPTH = PERRIN.depth / MICRON;
const GRAINS = 170;
/** The count axis runs a little past 100. */
const COUNT_MAX = 125;
/** Slider ends, as powers of ten. */
const LOG_MIN = 23;
const LOG_MAX = 25;
const TINY_ATOMS = 1e25;
const VALUES = [
  ["perrin", PERRIN.result],
  ["today", AVOGADRO],
  ["tiny", TINY_ATOMS],
] as const;

/** "7.05 × 10²³" */
function format(n: number): string {
  const exponent = Math.floor(Math.log10(n) + 1e-9);
  return `${(n / 10 ** exponent).toFixed(2)} × 10${{ 23: "²³", 24: "²⁴", 25: "²⁵" }[exponent] ?? ""}`;
}

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Perrin's column of gamboge grains and his four counts. The column and the
 * graph share the height axis. The reader chooses Avogadro's number; the
 * grains and the curve are what it predicts, the dots are what he counted.
 */
export function PerrinHeightScene() {
  const t = useTranslations("scenes.perrinHeight");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const [avogadro, setAvogadro] = useState<number>(PERRIN.result);

  /** Each grain keeps its place across and its rank in height. */
  const grains = useMemo(() => {
    const rng = createRng(1908);
    const ranks = shuffled(rng, Array.from({ length: GRAINS }, (_, i) => (i + 0.5) / GRAINS));
    return ranks.map((q) => ({ q, x: rng() }));
  }, []);

  // ---- Layout: the column, then the graph, on one height axis ----
  const u = (n: number) => n * tokens.scale;
  const top = u(36);
  const bottom = height - u(44);
  const column = { left: u(38), right: u(38) + Math.min(u(200), Math.max(u(84), width * 0.27)) };
  const plot = { left: column.right + u(20), right: width - u(16) };
  const toY = (h: number) => bottom - (h / DEPTH) * (bottom - top);
  const toX = (n: number) => plot.left + (n / COUNT_MAX) * (plot.right - plot.left);
  const heightAt = (y: number) => ((bottom - y) / (bottom - top)) * DEPTH;
  const countAt = (h: number, n = avogadro) => grainCount(h * MICRON, n);
  const inGraph = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= top && y <= bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < top || y > bottom) return null;
    if (x >= column.left && x <= column.right) return "number";
    if (!inGraph(x, y)) return null;
    if (PERRIN.counts.some((p) => Math.hypot(x - toX(p.count), y - toY(p.height / MICRON)) < u(10))) return "miss";
    return Math.abs(x - toX(countAt(heightAt(y)))) < u(14) ? "halving" : null;
  });

  const scale = grainScaleHeight(avogadro);
  const miss = perrinMiss(avogadro);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const stroke = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const h of [0, 25, 50, 75, 100]) {
      ctx.strokeStyle = tokens.grid;
      if (h > 0) stroke(plot.left, toY(h), plot.right, toY(h));
      drawLabel(ctx, String(h), column.left - u(6), toY(h), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    stroke(plot.left, top, plot.left, bottom);
    stroke(plot.left, bottom, plot.right, bottom);
    for (const n of [0, 50, 100]) {
      stroke(toX(n), bottom, toX(n), bottom + u(4));
      drawLabel(ctx, String(n), toX(n), bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, t("heightAxis"), u(6), u(14), prose);
    drawLabel(ctx, t("countAxis"), (plot.left + plot.right) / 2, bottom + u(32), { ...prose, align: "center" });

    // ---- The column of water ----
    ctx.fillStyle = hexToRgba(tokens.blue, 0.1);
    ctx.fillRect(column.left, top, column.right - column.left, bottom - top);
    ctx.lineWidth = u(on("number") ? 2 : 1);
    ctx.strokeStyle = on("number") ? tokens.cyan : tokens.axes;
    ctx.strokeRect(column.left, top, column.right - column.left, bottom - top);
    const r = u(2.2);
    ctx.fillStyle = tokens.amber;
    for (const g of grains) {
      const x = column.left + r + u(1) + g.x * (column.right - column.left - 2 * r - u(2));
      const y = Math.min(bottom - r, toY(grainHeight(g.q, avogadro) / MICRON));
      ctx.beginPath();
      ctx.arc(x, Math.max(top + r, y), r, 0, Math.PI * 2);
      ctx.fill();
    }

    // ---- The four levels, across both parts ----
    ctx.setLineDash([u(3), u(4)]);
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, on("miss") ? 1 : 0.6);
    for (const p of PERRIN.counts) {
      const y = toY(p.height / MICRON);
      stroke(column.left, y, toX(p.count), y);
    }
    ctx.setLineDash([]);

    // ---- Curves: today's value for comparison, then the chosen one ----
    const curve = (n: number) => {
      ctx.beginPath();
      for (let i = 0; i <= 160; i++) {
        const h = (i / 160) * DEPTH;
        const x = toX(Math.min(COUNT_MAX * 1.5, countAt(h, n)));
        if (i === 0) ctx.moveTo(x, toY(h));
        else ctx.lineTo(x, toY(h));
      }
      ctx.stroke();
    };
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, top, plot.right - plot.left, bottom - top);
    ctx.clip();
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("values") ? 2.5 : 1.5);
    ctx.setLineDash([u(5), u(4)]);
    curve(AVOGADRO);
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("halving") || on("number") ? 3 : 2);
    curve(avogadro);
    ctx.restore();

    // ---- Perrin's counts ----
    for (const p of PERRIN.counts) {
      const x = toX(p.count);
      const y = toY(p.height / MICRON);
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(x, y, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = tokens.bg;
      ctx.lineWidth = u(1.5);
      ctx.stroke();
      if (on("miss")) drawFocusRing(ctx, x, y, u(10), tokens.amber, tokens.scale);
    }

    // ---- Measurement at the pointer ----
    if (pointer && inGraph(pointer.x, pointer.y)) {
      const h = heightAt(pointer.y);
      const n = countAt(h);
      if (n <= COUNT_MAX) {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        stroke(plot.left, pointer.y, toX(n), pointer.y);
        stroke(toX(n), pointer.y, toX(n), bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(toX(n), pointer.y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, h.toFixed(0), column.left - u(2), pointer.y, { ...plate, color: tokens.textBright, align: "right" });
        drawLabel(ctx, n < 10 ? n.toFixed(1) : n.toFixed(0), toX(n), bottom + u(13), {
          ...plate,
          color: tokens.cyan,
          align: "center",
        });
      }
    }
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
              {
                label: t("halving"),
                value: `${((scale * Math.LN2) / MICRON).toFixed(1)} µm`,
                color: "var(--color-cyan)",
                guideKey: "halving",
              },
              {
                label: t("miss"),
                value: miss > 100 ? "> ×100" : `×${miss.toFixed(2)}`,
                color: "var(--color-amber)",
                guideKey: "miss",
              },
              {
                label: "k = R/N",
                value: `${((R_GAS / avogadro) * 1e23).toFixed(2)} × 10⁻²³ J/K`,
                guideKey: "boltzmann",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("number")}
            guideKey="number"
            value={Math.log10(avogadro)}
            min={LOG_MIN}
            max={LOG_MAX}
            step={0.002}
            onChange={(log) => setAvogadro(10 ** log)}
            display={format(avogadro)}
          />
          <LinkedRow guideKey="values">
            {VALUES.map(([key, value]) => (
              <Button key={key} active={avogadro === value} aria-pressed={avogadro === value} onClick={() => setAvogadro(value)}>
                {t(`values.${key}`)}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
