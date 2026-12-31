"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  TRICRITICAL, diluteShare, lambdaTemperature, mixtureAt, richShare,
} from "@/lib/physics/thermodynamics/dictionary-m8a-3";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { hollowDot, strokeLine } from "./heat-kit";
import { polyline, vesselWidth } from "./m24-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes } from "./m43-kit";
import { ticks } from "./m53-kit";

const T_TOP = 2.4;
const ATOMS = 260;
const percent = (x: number) => `${(100 * x).toFixed(x < 0.995 ? 1 : 0)}%`;

/**
 * Dilution refrigerator, dictionary figure: the phase diagram of liquid
 * helium-3 and helium-4 at their vapour pressure, with the vessel beside it.
 * The lower layer keeps 6.6 % helium-3 however cold it gets.
 */
export function HeliumMixtureScene() {
  const t = useTranslations("scenes.heliumMixture");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 310, initialWidth: 620, fullView: "fill",
  });
  const [share, setShare] = useState(30);
  const [kelvin, setKelvin] = useState(0.5);
  const x = share / 100;
  const mix = mixtureAt(x, kelvin);
  const layers = mix.state === "layers";

  /** Places of the atoms in the vessel and a number that decides which isotope each one is. */
  const atoms = useMemo(() => {
    const rng = createRng(29);
    return Array.from({ length: ATOMS }, (_, i) => ({
      across: rng(), depth: (i + rng()) / ATOMS, kind: ((i * 0.618034) % 1),
    }));
  }, []);

  const u = (n: number) => n * tokens.scale;
  const jar = { left: u(10), right: u(10) + vesselWidth(width, tokens.scale), top: u(30), bottom: height - u(40) };
  const plot: Plot = { left: jar.right + u(38), right: width - u(14), top: u(30), bottom: height - u(40), x: [0, 1], y: [0, T_TOP] };
  const surface = jar.top + (jar.bottom - jar.top) * 0.12;
  const divide = surface + (jar.bottom - surface) * mix.upperPart;

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (px >= jar.left && px <= jar.right && py > surface && py < jar.bottom) {
      if (!layers) return "state";
      return py < divide ? "upper" : "lower";
    }
    if (!inPlot(plot, px, py)) return null;
    const T = ((plot.bottom - py) / (plot.bottom - plot.top)) * T_TOP;
    const near = (share3: number) => Math.abs(px - toX(plot, share3)) < u(9);
    if (T < TRICRITICAL.T) return near(diluteShare(T)) ? "lower" : near(richShare(T)) ? "upper" : null;
    const across = Math.min(TRICRITICAL.x, Math.max(0, (px - plot.left) / (plot.right - plot.left)));
    return Math.abs(py - toY(plot, lambdaTemperature(across))) < u(8) ? "state" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- Vessel ----
    for (const a of atoms) {
      const y = surface + u(3) + a.depth * (jar.bottom - surface - u(6));
      const part = layers ? (a.depth < mix.upperPart ? mix.upper : mix.lower) : x;
      const light = a.kind < part;
      ctx.fillStyle = light ? tokens.amber : hexToRgba(tokens.blue, 0.75);
      const X = jar.left + u(5) + a.across * (jar.right - jar.left - u(10));
      if (light) {
        ctx.beginPath();
        ctx.arc(X, y, u(2.3), 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(X - u(1.7), y - u(1.7), u(3.4), u(3.4));
      }
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1);
    strokeLine(ctx, jar.left, surface, jar.right, surface);
    if (layers) {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.6);
      ctx.setLineDash([u(5), u(3)]);
      strokeLine(ctx, jar.left, divide, jar.right, divide);
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = activeKey === "state" ? tokens.magenta : tokens.textDim;
    ctx.lineWidth = u(1.75);
    polyline(ctx, [[jar.left, jar.top], [jar.left, jar.bottom], [jar.right, jar.bottom], [jar.right, jar.top]]);
    ctx.stroke();

    // ---- Phase diagram ----
    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: [0, 0.5, 1].map((v) => ({ at: v, text: `${v * 100}%` })), yTicks: ticks(0, 2, 0.5), title: "", xTitle: t("shareAxis"),
    });
    drawLabel(ctx, "T (K)", plot.left - u(26), plot.top - u(14), { bounds, font: tokens.fontHudSmall, color: tokens.textDim });
    const dome: [number, number][] = [];
    for (let i = 0; i <= 60; i++) dome.push([toX(plot, diluteShare((TRICRITICAL.T * i) / 60)), toY(plot, (TRICRITICAL.T * i) / 60)]);
    const right: [number, number][] = [];
    for (let i = 60; i >= 0; i--) right.push([toX(plot, richShare((TRICRITICAL.T * i) / 60)), toY(plot, (TRICRITICAL.T * i) / 60)]);
    polyline(ctx, [...dome, ...right]);
    ctx.fillStyle = hexToRgba(tokens.textDim, 0.12);
    ctx.fill();
    const curve = (points: [number, number][], color: string, on: boolean) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? 3.2 : 2);
      polyline(ctx, points);
      ctx.stroke();
    };
    curve(dome, tokens.blue, activeKey === "lower");
    curve(right, tokens.amber, activeKey === "upper");
    const line: [number, number][] = [];
    for (let i = 0; i <= 60; i++) line.push([toX(plot, (TRICRITICAL.x * i) / 60), toY(plot, lambdaTemperature((TRICRITICAL.x * i) / 60))]);
    ctx.setLineDash([u(6), u(4)]);
    curve(line, tokens.mint, activeKey === "state");
    ctx.setLineDash([]);

    const Y = toY(plot, kelvin);
    if (layers) {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1);
      strokeLine(ctx, toX(plot, mix.lower), Y, toX(plot, mix.upper), Y);
      hollowDot(ctx, toX(plot, mix.lower), Y, u(activeKey === "lower" ? 6.5 : 5), tokens.blue, tokens.bg1, u(2.5));
      hollowDot(ctx, toX(plot, mix.upper), Y, u(activeKey === "upper" ? 6.5 : 5), tokens.amber, tokens.bg1, u(2.5));
    }
    dot(ctx, toX(plot, x), Y, u(4.5), tokens.magenta);

    const taken = [{ x: toX(plot, x) - u(6), y: Y - u(6), width: u(12), height: u(12) }];
    if (layers) taken.push({ x: toX(plot, mix.lower), y: Y - u(5), width: toX(plot, mix.upper) - toX(plot, mix.lower), height: u(10) });
    const opts = { bounds, font: tokens.fontHudSmall, scale: tokens.scale, direction: "inherit" as const };
    placeLabel(ctx, t("superfluid"), [1.15, 0.95, 1.35].map((T) => ({ x: toX(plot, 0.03), y: toY(plot, T) })), { ...opts, color: tokens.mint }, taken);
    placeLabel(ctx, t("normal"), [2.05, 1.8].map((T) => ({ x: plot.right - u(2), y: toY(plot, T), align: "right" as const })), { ...opts, color: tokens.textDim }, taken);
    placeLabel(ctx, t("two"), [0.3, 0.12, 0.5].map((T) => ({ x: toX(plot, 0.55), y: toY(plot, T), align: "center" as const })), { ...opts, color: tokens.textDim }, taken);
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("state"), value: t(`states.${mix.state}`), guideKey: "state" },
            { label: t("upper"), value: layers ? percent(mix.upper) : t("none"), color: "var(--color-amber)", guideKey: "upper" },
            { label: t("lower"), value: layers ? percent(mix.lower) : t("none"), color: "var(--color-blue)", guideKey: "lower" },
            { label: t("part"), value: layers ? percent(mix.upperPart) : t("none"), guideKey: "part" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={kelvin} min={0} max={2.3} step={0.05} onChange={setKelvin} display={`${kelvin.toFixed(2)} K`} />
        <SceneSlider label={t("share")} guideKey="share" value={share} min={2} max={98} step={1} onChange={setShare} display={`${share}%`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
