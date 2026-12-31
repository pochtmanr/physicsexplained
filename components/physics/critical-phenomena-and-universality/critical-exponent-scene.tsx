"use client";

import { useEffect, useRef, useState } from "react";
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
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  PLOT_MARGIN,
  plotX,
  plotY,
  type Plot,
} from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { ISING_3D, MEAN_FIELD } from "@/lib/physics/thermodynamics/critical";
import { SATURATED_FLUIDS, fitFluid, gapPoints } from "@/lib/physics/thermodynamics/critical-figures";

/** Ranges and ticks of the two pairs of logarithmic axes. */
const AXES = {
  own: { x: [0.15, 250], y: [50, 3500], xTicks: [0.2, 1, 5, 20, 100], yTicks: [100, 300, 1000, 3000] },
  reduced: { x: [0.004, 0.4], y: [0.25, 3.5], xTicks: [0.005, 0.02, 0.1, 0.3], yTicks: [0.3, 0.5, 1, 2, 3] },
} as const;
type AxesId = keyof typeof AXES;

const CURVES = SATURATED_FLUIDS.map((fluid, i) => ({
  fluid,
  fit: fitFluid(fluid),
  points: gapPoints(fluid),
  /** One of the eight fluids of 1945. */
  simple: i < 8,
}));
/** Both reference lines pass through this point of the reduced axes. */
const ANCHOR = { x: 0.3, y: 2.36 } as const;
const SLOPES = [
  { key: "ising", slope: ISING_3D.beta, text: "0.326" },
  { key: "mean", slope: MEAN_FIELD.beta, text: "1/2" },
] as const;

/**
 * FIG.26b — liquid minus vapour density of ten fluids against the distance
 * below the critical temperature, on logarithmic axes. NIST saturation tables.
 */
export function CriticalExponentScene() {
  const t = useTranslations("scenes.criticalExponent");
  const { props: fluidLink } = useFigureLinkTarget("fluid", "scene");
  const { props: axesLink } = useFigureLinkTarget("axes", "scene");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 320,
    fullView: "fill",
  });
  const [chosen, setChosen] = useState(3);
  const [axes, setAxes] = useState<AxesId>("own");
  const { fluid, fit } = CURVES[chosen];

  const u = (n: number) => n * tokens.scale;
  const range = AXES[axes];
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top: u(PLOT_MARGIN.top),
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMin: Math.log10(range.x[0]),
    xMax: Math.log10(range.x[1]),
    yMin: Math.log10(range.y[0]),
    yMax: Math.log10(range.y[1]),
  };
  const place = (x: number, y: number) => ({ x: plotX(plot, Math.log10(x)), y: plotY(plot, Math.log10(y)) });
  const line = (slope: number, x: number) => ANCHOR.y * (x / ANCHOR.x) ** slope;
  const spots = CURVES.map(({ points }) =>
    points.map((p) => (axes === "own" ? place(p.kelvinBelow, p.gap) : place(p.distance, p.reducedGap))),
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (spots.some((curve) => curve.some((p) => Math.hypot(p.x - x, p.y - y) < u(8)))) return "points";
    if (axes === "own" || x < plot.left || x > plot.left + plot.width) return null;
    const value = 10 ** (plot.xMin! + ((x - plot.left) / plot.width) * (plot.xMax - plot.xMin!));
    return SLOPES.find((s) => Math.abs(place(value, line(s.slope, value)).y - y) < u(7))?.key ?? null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const right = plot.left + plot.width;
    const bottom = plot.top + plot.height;
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const stroke = (points: readonly { x: number; y: number }[]) => {
      ctx.beginPath();
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
    };

    // ---- Axes ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const v of range.xTicks) {
      const { x } = place(v, range.y[0]);
      stroke([{ x, y: plot.top }, { x, y: bottom }]);
      drawLabel(ctx, String(v), x, bottom + u(12), { ...small, align: "center" });
    }
    for (const v of range.yTicks) {
      const { y } = place(range.x[0], v);
      stroke([{ x: plot.left, y }, { x: right, y }]);
      drawLabel(ctx, String(v), plot.left - u(6), y, { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    stroke([{ x: plot.left, y: plot.top }, { x: plot.left, y: bottom }, { x: right, y: bottom }]);
    drawLabel(ctx, axes === "own" ? "ρ_liq − ρ_gas (kg/m³)" : "(ρ_liq − ρ_gas)/ρ_c", plot.left, plot.top - u(13), {
      bounds,
      font: tokens.fontLabel,
      color: tokens.textDim,
    });
    drawLabel(ctx, axes === "own" ? "T_c − T (K)" : "(T_c − T)/T_c", right, bottom + u(29), { ...small, align: "right" });

    // ---- The two slopes that theory offers ----
    if (axes === "reduced") {
      for (const s of SLOPES) {
        const active = activeKey === s.key;
        const color = s.key === "mean" ? tokens.red : tokens.mint;
        const from = Math.max(range.x[0], ANCHOR.x * (range.y[0] / ANCHOR.y) ** (1 / s.slope));
        ctx.strokeStyle = color;
        ctx.lineWidth = u(active ? 3 : 1.5);
        ctx.setLineDash(s.key === "mean" ? [u(6), u(4)] : []);
        stroke([place(from, line(s.slope, from)), place(range.x[1], line(s.slope, range.x[1]))]);
        ctx.setLineDash([]);
        // Named in the empty lower corner, each beside a sample of its line.
        const y = bottom - u(s.key === "mean" ? 14 : 31);
        const name = drawLabel(ctx, `${t("slope")} ${s.text}`, right - u(4), y, {
          ...small,
          color,
          align: "right",
          direction: "inherit",
        });
        ctx.setLineDash(s.key === "mean" ? [u(6), u(4)] : []);
        stroke([{ x: name.x - u(30), y }, { x: name.x - u(6), y }]);
        ctx.setLineDash([]);
      }
    }

    // ---- The fluids: round for the eight of 1945, square for the other two ----
    const order = CURVES.map((_, i) => i).filter((i) => i !== chosen).concat(chosen);
    for (const i of order) {
      const own = i === chosen;
      const color = own ? tokens.cyan : hexToRgba(tokens.textLabel, activeKey === "points" ? 0.9 : 0.6);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(own ? 1.75 : 0.75);
      if (axes === "own" || own) stroke(spots[i]);
      const r = u(own ? 4.5 : 3);
      for (const p of spots[i]) {
        ctx.beginPath();
        if (CURVES[i].simple) ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        else ctx.rect(p.x - r * 0.9, p.y - r * 0.9, r * 1.8, r * 1.8);
        if (own) {
          ctx.fillStyle = color;
          ctx.fill();
        } else ctx.stroke();
      }
    }

    // ---- The point under the pointer ----
    if (pointer) {
      let best = { d: u(8), i: -1, k: 0 };
      spots.forEach((curve, i) =>
        curve.forEach((p, k) => {
          const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (d < best.d) best = { d, i, k };
        }),
      );
      if (best.i >= 0) {
        const p = spots[best.i][best.k];
        const [T, liquid, vapour] = CURVES[best.i].fluid.saturation[best.k];
        const text = `${CURVES[best.i].fluid.formula}, ${T.toFixed(1)} K: ${liquid} − ${vapour} kg/m³`;
        drawLabel(ctx, text, p.x, p.y - u(16), {
          ...small,
          color: tokens.textBright,
          plate: tokens.bg1,
          scale: tokens.scale,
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
            aria-label={t(axes === "own" ? "ariaOwn" : "ariaReduced", { fluid: t(fluid.id) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("fluid"), value: t(fluid.id), color: "var(--color-cyan)", guideKey: "fluid" },
              { label: t("critical"), value: `${fluid.tcK.toFixed(1)} K, ${Math.round(fluid.rhoC)} kg/m³`, guideKey: "critical" },
              { label: t("fitted"), value: fit.exponent.toFixed(3), guideKey: "fitted" },
              { label: t("constant"), value: fit.amplitude.toFixed(2), guideKey: "constant" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...axesLink}>
            {(Object.keys(AXES) as AxesId[]).map((id) => (
              <Button key={id} active={id === axes} aria-pressed={id === axes} onClick={() => setAxes(id)}>
                {t(id)}
              </Button>
            ))}
          </div>
          <div className="figure-link flex flex-wrap items-center gap-2" {...fluidLink}>
            {SATURATED_FLUIDS.map((f, i) => (
              <Button key={f.id} active={i === chosen} aria-pressed={i === chosen} aria-label={t(f.id)} onClick={() => setChosen(i)}>
                {f.formula}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
