"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { afterCuts, trapEnergyQuantile, trapEnergyShare } from "@/lib/physics/thermodynamics/dictionary-m8b-1";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { strokeLine } from "./heat-kit";
import { polyline } from "./m24-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes } from "./m43-kit";
import { drawCurve, ticks } from "./m53-kit";

const DOTS = 240;
const TOP = 10;
const percent = (v: number) => `${Number((100 * v).toPrecision(2))}%`;

/** Evaporative cooling, dictionary figure: skim the fastest atoms off a trapped cloud, let the rest settle, repeat. */
export function EvaporationCutsScene() {
  const t = useTranslations("scenes.evaporationCuts");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 300, initialWidth: 620, fullView: "fill",
  });
  const [eta, setEta] = useState(4);
  const [cuts, setCuts] = useState(0);
  const now = afterCuts(eta, cuts);
  const next = afterCuts(eta, 1);
  const edge = eta * now.temperature;

  /** Where each dot is drawn across the bowl, as a share of the width there. */
  const across = useMemo(() => {
    const rng = createRng(77);
    return Array.from({ length: DOTS }, () => Math.sin(Math.PI * (rng() - 0.5)));
  }, []);
  const count = Math.max(1, Math.round(DOTS * now.atoms));
  const energies = useMemo(() => Array.from({ length: count }, (_, i) => trapEnergyQuantile((i + 0.5) / count)), [count]);

  const u = (n: number) => n * tokens.scale;
  const bowl = { left: u(8), right: u(8) + Math.min(u(240), width * 0.36), top: u(30), bottom: height - u(40) };
  const plot: Plot = { left: bowl.right + u(40), right: width - u(14), top: u(30), bottom: height - u(40), x: [0, TOP], y: [0, 0.5] };
  const mid = (bowl.left + bowl.right) / 2;
  const half = (bowl.right - bowl.left) / 2;
  const heightOf = (E: number) => bowl.bottom - (Math.min(E, TOP * 1.02) / TOP) * (bowl.bottom - bowl.top);
  const reach = (E: number) => half * Math.sqrt(Math.min(E, TOP) / TOP);
  const curve = (E: number) => (now.atoms / now.temperature) * trapEnergyShare(E / now.temperature);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const inBowl = px >= bowl.left && px <= bowl.right && py >= bowl.top && py <= bowl.bottom;
    if (inBowl) return Math.abs(py - heightOf(edge)) < u(8) ? "edge" : "atoms";
    if (!inPlot(plot, px, py)) return null;
    const X = toX(plot, edge);
    return Math.abs(px - X) < u(8) ? "edge" : px > X ? "lost" : "temperature";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    // ---- The trap: a bowl, with each atom at the height of its energy ----
    const wall: [number, number][] = [];
    for (let i = -40; i <= 40; i++) wall.push([mid + (half * i) / 40, bowl.bottom - (i / 40) ** 2 * (bowl.bottom - bowl.top)]);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.75);
    polyline(ctx, wall);
    ctx.stroke();
    energies.forEach((e, i) => {
      const E = e * now.temperature;
      const x = mid + across[(i * 89) % DOTS] * reach(E) * 0.94;
      dot(ctx, x, heightOf(E), u(activeKey === "atoms" ? 2.8 : 2.1), e > eta ? tokens.red : tokens.cyan);
    });
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "edge" ? 3 : 1.6);
    ctx.setLineDash([u(5), u(4)]);
    if (edge < TOP) strokeLine(ctx, mid - reach(edge), heightOf(edge), mid + reach(edge), heightOf(edge));
    ctx.setLineDash([]);
    drawLabel(ctx, t("trap"), mid, u(14), { bounds, font: tokens.fontHudSmall, color: tokens.textDim, align: "center", direction: "inherit" });

    // ---- The same atoms as a curve ----
    drawAxes(ctx, tokens, plot, { bounds, xTicks: ticks(0, TOP, 2), yTicks: ticks(0, 0.5, 0.1, (v) => v.toFixed(1)), title: t("numberAxis"), xTitle: t("energyAxis") });
    drawCurve(ctx, plot, curve, { fill: hexToRgba(tokens.cyan, activeKey === "atoms" ? 0.4 : 0.2) });
    ctx.save();
    ctx.beginPath();
    ctx.rect(toX(plot, edge), plot.top, Math.max(0, plot.right - toX(plot, edge)), plot.bottom - plot.top);
    ctx.clip();
    drawCurve(ctx, plot, curve, { fill: hexToRgba(tokens.red, activeKey === "lost" ? 0.85 : 0.55) });
    ctx.restore();
    if (cuts > 0) drawCurve(ctx, plot, trapEnergyShare, { stroke: tokens.textDim, width: u(1.5), dash: [u(5), u(4)] });
    drawCurve(ctx, plot, curve, { stroke: tokens.cyan, width: u(activeKey === "temperature" ? 3.2 : 2.2) });
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "edge" ? 3 : 1.6);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, toX(plot, edge), plot.top, toX(plot, edge), plot.bottom);
    ctx.setLineDash([]);

    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const opts = { bounds, font: tokens.fontHudSmall, scale: tokens.scale, direction: "inherit" as const, plate: tokens.bg1 };
    placeLabel(ctx, t("cut"), [
      { x: toX(plot, edge) + u(5), y: plot.top + u(10) }, { x: toX(plot, edge) - u(5), y: plot.top + u(10), align: "right" },
    ], { ...opts, color: tokens.magenta }, taken);
    if (cuts > 0) placeLabel(ctx, t("before"), [{ x: plot.right, y: toY(plot, 0.17), align: "right" }], { ...opts, color: tokens.textDim }, taken);
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("atoms"), value: percent(now.atoms), color: "var(--color-cyan)", guideKey: "atoms" },
            { label: t("temperature"), value: t("ofStart", { p: percent(now.temperature) }), guideKey: "temperature" },
            { label: t("crowding"), value: `× ${Number(now.phaseSpace.toPrecision(2)).toLocaleString("en-US")}`, guideKey: "crowding" },
            { label: t("lost"), value: percent(1 - next.atoms), color: "var(--color-red)", guideKey: "lost" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("cuts")} guideKey="cuts" value={cuts} min={0} max={10} step={1} onChange={setCuts} display={String(cuts)} />
        <SceneSlider label={t("edge")} guideKey="edge" value={eta} min={2} max={8} step={0.5} onChange={setEta} display={`${eta} kT`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
