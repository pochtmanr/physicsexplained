"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  EVAPORATION_START, ZETA_3, evaporationPath, levelSpacing, type EvaporationPath,
} from "@/lib/physics/thermodynamics/dictionary-m8b-1";
import { hollowDot } from "./heat-kit";
import { polyline } from "./m24-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, fromX, tenTo } from "./m43-kit";

const RATIOS = [300, 500, 700, 1000, 2000, 5000, 20000] as const;
const log = Math.log10;
const micro = (K: number) => (K < 1e-6 ? `${Number((K * 1e9).toPrecision(2))} nK` : `${Number((K * 1e6).toPrecision(2))} µK`);
/** Temperature below which N atoms in the trap condense, K. */
const condenses = (N: number) => levelSpacing(EVAPORATION_START.hertz) * Math.cbrt(N / ZETA_3);

/** Evaporative cooling, dictionary figure: the race of a trapped cloud to the condensate, against atoms lost for nothing. */
export function EvaporationRaceScene() {
  const t = useTranslations("scenes.evaporationRace");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 410, minHeight: 310, initialWidth: 620, fullView: "fill",
  });
  const [eta, setEta] = useState(7);
  const [pick, setPick] = useState(3);
  const ratio = RATIOS[pick];
  const path = useMemo(() => evaporationPath(eta, ratio), [eta, ratio]);
  const ideal = useMemo(() => evaporationPath(eta, 1e12), [eta]);
  const end = path.points[path.points.length - 1];

  const u = (n: number) => n * tokens.scale;
  // Atoms are lost as time goes on, so the start is at the end of the axis with the most atoms.
  const plot: Plot = { left: u(42), right: width - u(16), top: u(30), bottom: height - u(40), x: [4, 9.3], y: [-7.2, -3] };
  const spot = (p: { atoms: number; kelvin: number }): [number, number] => [toX(plot, log(p.atoms)), toY(plot, log(p.kelvin))];
  const nearest = (px: number) => {
    const at = 10 ** fromX(plot, px);
    return path.points.find((p) => p.atoms <= at) ?? end;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (!inPlot(plot, px, py)) return null;
    const [ex, ey] = spot(end);
    if (Math.hypot(px - ex, py - ey) < u(11)) return "atoms";
    if (px >= ex - u(4) && Math.abs(py - spot(nearest(px))[1]) < u(9)) return "path";
    return py > toY(plot, log(condenses(10 ** fromX(plot, px)))) ? "outcome" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: [4, 5, 6, 7, 8, 9].map((v) => ({ at: v, text: tenTo(v) })),
      yTicks: [[-7, "0.1"], [-6, "1"], [-5, "10"], [-4, "100"], [-3, "1000"]].map(([at, text]) => ({ at: at as number, text: text as string })),
      title: t("temperatureAxis"), xTitle: t("atomsAxis"),
    });

    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    const [a, b] = [plot.x[0], plot.x[1]].map((v) => toY(plot, log(condenses(10 ** v))));
    polyline(ctx, [[plot.left, a], [plot.right, b], [plot.right, plot.bottom], [plot.left, plot.bottom]]);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.mint, activeKey === "outcome" ? 0.35 : 0.18);
    ctx.fill();
    polyline(ctx, [[plot.left, a], [plot.right, b]]);
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "outcome" ? 3 : 1.75);
    ctx.stroke();
    const trace = (p: EvaporationPath, color: string, w: number, dash: number[]) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.setLineDash(dash);
      polyline(ctx, p.points.map(spot));
      ctx.stroke();
      ctx.setLineDash([]);
    };
    trace(ideal, tokens.textDim, u(1.5), [u(5), u(4)]);
    trace(path, path.condensed ? tokens.cyan : tokens.red, u(activeKey === "path" ? 3.4 : 2.4), []);
    ctx.restore();

    hollowDot(ctx, ...spot(path.points[0]), u(4.5), tokens.textBright, tokens.bg1, u(2));
    if (path.condensed) hollowDot(ctx, ...spot(end), u(activeKey === "atoms" ? 7 : 5.5), tokens.magenta, tokens.bg1, u(2.5));

    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const opts = { bounds, font: tokens.fontHudSmall, scale: tokens.scale, direction: "inherit" as const, plate: tokens.bg1 };
    const [sx, sy] = spot(path.points[0]);
    placeLabel(ctx, t("start"), [{ x: sx - u(10), y: sy - u(6), align: "right" }], { ...opts, color: tokens.textBright }, taken);
    placeLabel(ctx, t("condensate"), [{ x: plot.right - u(4), y: plot.bottom - u(12), align: "right" }], { ...opts, color: tokens.mint }, taken);
    if (!path.condensed) placeLabel(ctx, t("stalled"), [{ x: plot.left + u(6), y: plot.top + u(12) }], { ...opts, color: tokens.red }, taken);

    if (pointer && activeKey === "path" && inPlot(plot, pointer.x, pointer.y)) {
      const p = nearest(pointer.x);
      drawPlate(ctx, tokens, plot, log(p.atoms), log(p.kelvin), `${Number(p.atoms.toPrecision(2)).toLocaleString("en-US")}, ${micro(p.kelvin)}`, tokens.cyan, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("outcome"), value: path.condensed ? t("condensed") : t("lost"), color: path.condensed ? "var(--color-mint)" : "var(--color-red)", guideKey: "outcome" },
            { label: t("atoms"), value: path.condensed ? t("millions", { n: Number((end.atoms / 1e6).toPrecision(2)) }) : t("none"), color: "var(--color-magenta)", guideKey: "atoms" },
            { label: t("temperature"), value: path.condensed ? micro(end.kelvin) : t("none"), guideKey: "temperature" },
            { label: t("time"), value: path.condensed ? t("lifetimes", { n: end.time.toFixed(2) }) : t("none"), guideKey: "time" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("edge")} guideKey="edge" value={eta} min={6} max={10} step={0.5} onChange={setEta} display={`${eta} kT`} />
        <SceneSlider label={t("collisions")} guideKey="collisions" value={pick} min={0} max={RATIOS.length - 1} step={1} onChange={setPick} display={ratio.toLocaleString("en-US")} />
      </SceneControlGroup>
    </SceneShell>
  );
}
