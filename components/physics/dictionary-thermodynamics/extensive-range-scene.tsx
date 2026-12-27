"use client";

import { useEffect, useRef, useState } from "react";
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
import { doublingFactor, gravityShare, moleculesInBall, surfaceShare } from "@/lib/physics/thermodynamics/dictionary-m4-2";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, inPlot, toX, toY, type Plot } from "./m33-kit";

const SUPERS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const power = (n: number) => `10${n < 0 ? "⁻" : ""}${[...String(Math.abs(n))].map((d) => SUPERS[Number(d)]).join("")}`;
/** Radii named on the axis: exponent of the radius in metres. */
const X_NAMES: readonly [number, string][] = [[-9, "1 nm"], [-6, "1 µm"], [-3, "1 mm"], [0, "1 m"], [3, "1 km"], [6, "1000 km"]];
/** From one part in a million million to a thousand per cent of the evaporation energy. */
const Y: readonly [number, number] = [-12, 1];

function scientific(v: number): string {
  let e = Math.floor(Math.log10(v));
  let lead = v / 10 ** e;
  if (lead >= 9.95) {
    lead = 1;
    e += 1;
  }
  return `${lead.toFixed(1)} × ${power(e)}`;
}

/** A share as a percentage, or as a power of ten once it is too small to print. */
const shareText = (s: number) =>
  s >= 0.1 ? `${(s * 100).toFixed(0)}%` : s >= 1e-4 ? `${(s * 100).toPrecision(2)}%` : scientific(s);

function radiusText(m: number): string {
  for (const [size, unit] of [[1e3, "km"], [1, "m"], [1e-3, "mm"], [1e-6, "µm"], [1e-9, "nm"]] as const) {
    if (m >= size * 0.995) return `${Number((m / size).toPrecision(2))} ${unit}`;
  }
  return `${m} m`;
}

/**
 * Extensive quantity, dictionary figure: the energy that takes a ball of water
 * apart. A surface spoils the proportion for tiny balls and gravity for giant
 * ones. In between, twice the water is twice the energy.
 */
export function ExtensiveRangeScene() {
  const t = useTranslations("scenes.extensiveRange");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 430, minHeight: 320, initialWidth: 640, fullView: "fill",
  });
  const [exponent, setExponent] = useState(-9);
  const r = 10 ** exponent;

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(42), right: width - u(16), top: u(30), bottom: height - u(40), x: [-9.2, 7.2], y: Y };
  const curves = [
    { key: "surface", color: tokens.cyan, at: (e: number) => Math.log10(surfaceShare(10 ** e)) },
    { key: "gravity", color: tokens.amber, at: (e: number) => Math.log10(gravityShare(10 ** e)) },
  ] as const;

  const exponentAt = (x: number) => plot.x[0] + ((x - plot.left) / (plot.right - plot.left)) * (plot.x[1] - plot.x[0]);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    if (Math.abs(x - toX(plot, exponent)) < u(6)) return "radius";
    const near = curves.map((c) => ({ key: c.key, d: Math.abs(toY(plot, c.at(exponentAt(x))) - y) })).sort((a, b) => a.d - b.d)[0];
    return near.d < u(12) ? near.key : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale } as const;

    // ---- Both axes count in powers of ten ----
    ctx.lineWidth = 1;
    for (let e = Y[0]; e <= 0; e += 2) {
      ctx.strokeStyle = tokens.grid;
      strokeLine(ctx, plot.left, toY(plot, e), plot.right, toY(plot, e));
      if (e % 4 === 0) drawLabel(ctx, e === 0 ? "1" : power(e), plot.left - u(6), toY(plot, e), { ...small, align: "right", margin: 1 });
    }
    const room = (plot.right - plot.left) / (plot.x[1] - plot.x[0]);
    const every = room * 3 < u(56) ? 2 : 1;
    X_NAMES.forEach(([e, name], i) => {
      ctx.strokeStyle = tokens.grid;
      strokeLine(ctx, toX(plot, e), plot.top, toX(plot, e), plot.bottom);
      if (i % every === 0) drawLabel(ctx, name, toX(plot, e), plot.bottom + u(11), { ...small, align: "center" });
    });
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, plot.left, plot.top, plot.left, plot.bottom);
    strokeLine(ctx, plot.left, plot.bottom, plot.right, plot.bottom);
    drawLabel(ctx, t("shareAxis"), u(6), u(12), { ...small, color: tokens.textDim, direction: "inherit" });
    drawLabel(ctx, t("radiusAxis"), plot.right, plot.bottom + u(27), { ...small, align: "right", direction: "inherit" });

    // ---- The two parts of the energy that are not proportional to the amount ----
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    for (const c of curves) {
      const other = curves.some((o) => o.key !== c.key && o.key === activeKey);
      ctx.strokeStyle = hexToRgba(c.color, other ? 0.35 : 1);
      ctx.lineWidth = u(activeKey === c.key ? 3.6 : 2.4);
      strokeLine(ctx, toX(plot, plot.x[0]), toY(plot, c.at(plot.x[0])), toX(plot, plot.x[1]), toY(plot, c.at(plot.x[1])));
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "radius" ? 2.4 : 1.2);
    strokeLine(ctx, toX(plot, exponent), plot.top, toX(plot, exponent), plot.bottom);
    for (const c of curves) {
      if (c.at(exponent) >= Y[0]) hollowDot(ctx, toX(plot, exponent), toY(plot, c.at(exponent)), u(5), c.color, tokens.bg1, u(2.4));
    }
    ctx.restore();
    const hit = curves.find((c) => c.key === activeKey);
    if (pointer && hit && inPlot(plot, pointer.x, pointer.y)) {
      const e = exponentAt(pointer.x);
      const v = hit.at(e);
      if (v >= Y[0] && v <= Y[1]) drawGuides(ctx, tokens, plot, { x: e, y: v, xText: radiusText(10 ** e), yText: shareText(10 ** v) }, hit.color, bounds);
    }
  });

  const factor = doublingFactor(r);
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("molecules"), value: scientific(moleculesInBall(r)), guideKey: "molecules" },
            { label: t("surface"), value: shareText(surfaceShare(r)), color: "var(--color-cyan)", guideKey: "surface" },
            { label: t("gravity"), value: shareText(gravityShare(r)), color: "var(--color-amber)", guideKey: "gravity" },
            { label: t("doubling"), value: `× ${factor.toFixed(3)}`, color: "var(--color-mint)", guideKey: "doubling" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("radius")} guideKey="radius" value={exponent} min={-9} max={7} step={0.1} onChange={setExponent} display={radiusText(r)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
