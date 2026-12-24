"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { drawAxes, drawCurve, drawGuidelines, drawPoint, drawingAndGraph, graphOn } from "@/components/physics/dictionary-motion/force-graph";
import { energyDensity } from "@/lib/physics/capacitance";
import { ballEnergyShare, ballField, ballFieldEnergy } from "@/lib/physics/dictionary-capacitors";
import { formatSi } from "@/lib/physics/format-si";
import { PAIR_SIZE } from "./capacitor-kit";

const FAR = 10;

/** Where the energy of a charged ball is: density around it, and the share inside a growing sphere. */
export function BallFieldEnergyScene() {
  const t = useTranslations("scenes.ballFieldEnergy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, PAIR_SIZE);
  const [nC, setNC] = useState(100);
  const [cm, setCm] = useState(10);
  const [times, setTimes] = useState(2);
  const Q = nC * 1e-9;
  const R = cm / 100;
  const u0 = (n: number) => energyDensity(ballField(Q, R, n * R));
  const total = ballFieldEnergy(Q, R);
  const share = ballEnergyShare(1, times);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { drawing: D, graph } = drawingAndGraph(width, height, scale);
  const g = graphOn(graph, [1, FAR], [0, 100]);
  const cx = D.x + D.w / 2;
  const cy = D.y + D.h / 2;
  // Radii in balls; the picture reaches five of them, so the sphere is cut off beyond that.
  const unit = Math.min(D.w, D.h) / 10;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (g.inside(px, py)) {
      const n = g.xAt(px);
      return Math.abs(py - g.py(100 / n ** 4)) < u(9) ? "density" : "share";
    }
    if (px < D.x || px > D.x + D.w || py < D.y || py > D.y + D.h) return null;
    const r = Math.hypot(px - cx, py - cy) / unit;
    return r < 1 ? "ball" : Math.abs(r - times) * unit < u(9) ? "radius" : "density";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(D.x, D.y, D.w, D.h);
    ctx.clip();
    // Shading follows the fourth root of the density, so the faint outer part can be seen at all.
    const shade = ctx.createRadialGradient(cx, cy, unit, cx, cy, 7 * unit);
    for (let i = 0; i <= 12; i++) {
      const n = 1 + (6 * i) / 12;
      shade.addColorStop(i / 12, hexToRgba(tokens.amber, (activeKey === "density" ? 0.95 : 0.75) / n));
    }
    ctx.fillStyle = shade;
    ctx.fillRect(D.x, D.y, D.w, D.h);
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = tokens.red;
    ctx.lineWidth = u(activeKey === "ball" ? 4 : 2.5);
    ctx.beginPath();
    ctx.arc(cx, cy, unit, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "radius" || activeKey === "share" ? 3 : 1.8);
    ctx.setLineDash([u(6), u(4)]);
    ctx.beginPath();
    ctx.arc(cx, cy, times * unit, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.restore();
    drawLabel(ctx, "+", cx, cy, { bounds, color: tokens.red, font: tokens.fontHudLarge, align: "center" });

    drawAxes(ctx, tokens, bounds, g, { x: "r / R", y: t("percent") });
    drawCurve(ctx, g, (n) => 100 / n ** 4, { color: tokens.amber, width: u(activeKey === "density" ? 3 : 1.6), dash: [u(5), u(4)] });
    const f = (n: number) => 100 * ballEnergyShare(1, n);
    drawCurve(ctx, g, f, { color: tokens.cyan, width: u(activeKey === "share" ? 3 : 2.2) });
    if (pointer && g.inside(pointer.x, pointer.y)) {
      const n = g.xAt(pointer.x);
      drawGuidelines(ctx, tokens, bounds, g, { x: n, y: f(n), xText: n.toFixed(1), yText: `${f(n).toFixed(0)}%`, color: tokens.cyan });
    } else {
      drawPoint(ctx, g.px(times), g.py(100 * share), u(5), tokens.textBright);
    }
  });

  return (
    <FigureShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")} panel={
      <SceneReadout items={[
        { label: t("surface"), value: formatSi(u0(1), "J/m³"), color: "var(--color-amber)", guideKey: "density" },
        { label: t("total"), value: formatSi(total, "J"), guideKey: "total" },
        { label: t("within"), value: `${(100 * share).toFixed(0)}%`, color: "var(--color-cyan)", guideKey: "share" },
      ]} />
    }>
      <SceneSlider label="r / R" ariaLabel={t("radius")} guideKey="radius" value={times} min={1} max={FAR} step={0.1} onChange={setTimes} display={times.toFixed(1)} />
      <SceneSlider label="Q" ariaLabel={t("charge")} guideKey="charge" value={nC} min={10} max={300} step={10} onChange={setNC} display={`${nC} nC`} />
      <SceneSlider label="R" ariaLabel={t("ballRadius")} guideKey="ball" value={cm} min={5} max={30} step={1} onChange={setCm} display={`${cm} cm`} />
    </FigureShell>
  );
}
