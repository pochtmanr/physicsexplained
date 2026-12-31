"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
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
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  PLOT_MARGIN,
  drawDot,
  drawMeasure,
  plotHoverX,
  plotX,
  plotY,
  powerOfTen,
  type Plot,
} from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import {
  LATTICES,
  LATTICE_TC,
  latticeMagnetization,
  latticeSlope,
  type LatticeName,
} from "@/lib/physics/thermodynamics/dictionary-m7-2";
import { ChoiceRow } from "./m14-choice-row";
import { distanceTo, drawAxes, strokePath, ticks } from "./m72-kit";

const T_MAX = 4;
const LOG_Y = [0.35, 1.1] as const;
const COLOR = { honeycomb: "amber", square: "cyan", triangular: "magenta" } as const;
type Axes = "temperature" | "distance";

/** Sites of one lattice around the origin, spacing 1. */
function sites(lattice: LatticeName): [number, number][] {
  const out: [number, number][] = [];
  for (let j = -9; j <= 9; j++) {
    for (let i = -14; i <= 14; i++) {
      if (lattice === "square") out.push([i, j]);
      // A honeycomb is a triangular lattice with every third site left out.
      else if (lattice === "triangular" || (((i - j - 1) % 3) + 3) % 3 !== 0) out.push([i + j / 2, (j * Math.sqrt(3)) / 2]);
    }
  }
  return out;
}
const SITES: Readonly<Record<LatticeName, [number, number][]>> = {
  honeycomb: sites("honeycomb"),
  square: sites("square"),
  triangular: sites("triangular"),
};

/**
 * Dictionary figure (universality): the exact magnetisation of the flat Ising
 * model on three lattices. The critical temperatures differ, the exponent does not.
 */
export function ThreeLatticesScene() {
  const t = useTranslations("scenes.threeLattices");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.66, maxHeight: 440, minHeight: 340, fullView: "fill" });
  const [near, setNear] = useState(1);
  const [chosen, setChosen] = useState<LatticeName>("square");
  const [axes, setAxes] = useState<Axes>("temperature");
  const distance = 10 ** -near;
  const log = axes === "distance";
  const m = (lattice: LatticeName, d: number) => latticeMagnetization(lattice, LATTICE_TC[lattice] * (1 - d));

  // ---- Layout: three patches of lattice over the graph ----
  const u = (n: number) => n * tokens.scale;
  const patchH = Math.max(u(52), height * 0.16);
  const third = (width - u(16)) / 3;
  const patches = LATTICES.map((lattice, i) => ({ lattice, x: u(8) + i * third + u(3), y: u(22), w: third - u(6), h: patchH }));
  const top = u(22) + patchH + u(PLOT_MARGIN.top);
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top,
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - top - u(PLOT_MARGIN.bottom),
    xMin: log ? -4 : 0,
    xMax: log ? 0 : T_MAX,
    yMin: log ? Math.log10(LOG_Y[0]) : 0,
    yMax: log ? Math.log10(LOG_Y[1]) : 1.1,
  };
  const place = (lattice: LatticeName, d: number) =>
    log
      ? ([plotX(plot, Math.log10(d)), plotY(plot, Math.log10(Math.max(m(lattice, d), 1e-6)))] as const)
      : ([plotX(plot, LATTICE_TC[lattice] * (1 - d)), plotY(plot, m(lattice, d))] as const);
  const curves = LATTICES.map((lattice) => ({
    lattice,
    points: Array.from({ length: 141 }, (_, i) => place(lattice, log ? 10 ** (-4 + (4 * i) / 140) : (i / 140) ** 6)),
  }));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const patch = patches.find((p) => x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h);
    if (patch) return patch.lattice;
    const best = curves
      .map((c) => ({ lattice: c.lattice, d: distanceTo(c.points, x, y) }))
      .reduce((a, b) => (b.d < a.d ? b : a));
    return best.d < u(8) ? best.lattice : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    for (const p of patches) {
      const color = tokens[COLOR[p.lattice]];
      const own = p.lattice === chosen || p.lattice === activeKey;
      const s = p.h / 3.2;
      const cx = p.x + p.w / 2;
      const cy = p.y + p.h / 2;
      const near1 = SITES[p.lattice].filter(([x, y]) => Math.abs(x * s) < p.w / 2 + s && Math.abs(y * s) < p.h / 2 + s);
      ctx.save();
      ctx.beginPath();
      ctx.rect(p.x, p.y, p.w, p.h);
      ctx.clip();
      for (const [x, y] of near1) {
        for (const [a, b] of near1) {
          if ((a < x || (a === x && b <= y)) || Math.abs(Math.hypot(a - x, b - y) - 1) > 0.01) continue;
          const centre = (x === 0 && y === 0) || (a === 0 && b === 0);
          ctx.strokeStyle = centre ? color : hexToRgba(tokens.textLabel, 0.5);
          ctx.lineWidth = u(centre ? 2 : 1);
          strokePath(ctx, [[cx + x * s, cy + y * s], [cx + a * s, cy + b * s]]);
        }
      }
      for (const [x, y] of near1) drawDot(ctx, cx + x * s, cy + y * s, u(x === 0 && y === 0 ? 4 : 2.5), x === 0 && y === 0 ? color : tokens.textDim);
      ctx.restore();
      ctx.strokeStyle = own ? color : tokens.panelBorder;
      ctx.lineWidth = own ? u(1.75) : 1;
      ctx.strokeRect(p.x, p.y, p.w, p.h);
      drawLabel(ctx, t(p.lattice), cx, p.y - u(10), { bounds, color, font: tokens.fontHudSmall, align: "center", direction: "inherit" });
    }

    drawAxes(ctx, tokens, plot, {
      bounds,
      title: t("magnetisation"),
      xLabel: log ? "(T_c − T)/T_c" : "T (J/k_B)",
      xTicks: log ? ticks([-4, -3, -2, -1, 0], (v) => (v === 0 ? "1" : v === -1 ? "0.1" : powerOfTen(v))) : ticks([0, 1, 2, 3, 4]),
      yTicks: log ? ticks([0.4, 0.6, 0.8, 1].map(Math.log10), (v) => String(Number((10 ** v).toPrecision(2)))) : ticks([0, 0.5, 1]),
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.width, plot.height + 1);
    ctx.clip();
    for (const { lattice, points } of curves) {
      const own = lattice === chosen || lattice === activeKey;
      ctx.strokeStyle = tokens[COLOR[lattice]];
      ctx.lineWidth = u(own ? 3 : 1.75);
      strokePath(ctx, points);
    }
    ctx.restore();
    for (const lattice of LATTICES) drawDot(ctx, ...place(lattice, distance), u(4.5), tokens[COLOR[lattice]]);

    const at = plotHoverX(plot, pointer);
    if (at !== null) {
      const d = log ? 10 ** at : 1 - at / LATTICE_TC[chosen];
      if (d > 0 && d <= 1) {
        const value = m(chosen, d);
        drawMeasure(
          ctx,
          tokens,
          plot,
          {
            x: at,
            y: log ? Math.log10(value) : value,
            xText: log ? d.toPrecision(2) : at.toFixed(2),
            yText: value.toFixed(2),
            color: tokens[COLOR[chosen]],
          },
          bounds,
        );
      }
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t(`aria.${axes}`)} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              ...LATTICES.map((lattice) => ({
                label: t(lattice),
                value: `m = ${m(lattice, distance).toFixed(3)}`,
                color: `var(--color-${COLOR[lattice]})`,
                guideKey: lattice,
              })),
              { label: "T_c", value: `${LATTICE_TC[chosen].toFixed(3)} J/k_B`, guideKey: "critical" },
              { label: t("slope"), value: latticeSlope(chosen, distance).toFixed(3), guideKey: "slope" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={near}
            min={0.1}
            max={4}
            step={0.05}
            onChange={setNear}
            display={String(Number(distance.toPrecision(2)))}
          />
          <ChoiceRow
            guideKey="lattice"
            label={t("lattice")}
            options={LATTICES.map((key) => ({ key, label: t(key) }))}
            value={chosen}
            onChange={setChosen}
          />
          <ChoiceRow
            guideKey="axes"
            label={t("axes")}
            options={(["temperature", "distance"] as const).map((key) => ({ key, label: t(`views.${key}`) }))}
            value={axes}
            onChange={setAxes}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
