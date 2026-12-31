"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { FILM_ESTIMATES, filmThickness, type FilmMethod } from "@/lib/physics/thermodynamics/dictionary-m7-1";
import { hollowDot } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawCurve, drawPlate, fromX } from "./m43-kit";

const METHODS: readonly FilmMethod[] = ["protons", "xray", "light", "tip", "absorption", "vibration", "simulation"];
const log = Math.log10;
/** The axis runs towards the melting point: minus the logarithm of the distance. */
const axis = (below: number) => -log(below);

/**
 * Premelting, dictionary figure: published estimates of the thickness of the
 * film on ice, by method, with the power law of a film held by van der Waals
 * forces. No single curve passes through them all.
 */
export function FilmThicknessScene() {
  const t = useTranslations("scenes.filmThickness");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 300, initialWidth: 620, fullView: "fill",
  });
  const [method, setMethod] = useState<FilmMethod>("tip");
  const [one, setOne] = useState(5);
  const mine = FILM_ESTIMATES.filter((e) => e.method === method);
  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(42), right: width - u(18), top: u(30), bottom: height - u(40), x: [axis(30), axis(0.08)], y: [log(0.4), log(200)] };
  const at = (e: { below: number; nm: number }) => ({ x: toX(plot, axis(e.below)), y: toY(plot, log(e.nm)) });

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    if (FILM_ESTIMATES.some((e) => Math.hypot(x - at(e).x, y - at(e).y) < u(11))) return "estimate";
    const below = 10 ** -fromX(plot, x);
    return Math.abs(y - toY(plot, log(filmThickness(one, below)))) < u(9) ? "law" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: [10, 1, 0.1].map((v) => ({ at: axis(v), text: String(v) })),
      yTicks: [1, 10, 100].map((v) => ({ at: log(v), text: String(v) })),
      title: t("thicknessAxis"),
      xTitle: t("belowAxis"),
    });
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "law" || activeKey === "one" ? 3 : 1.8);
    ctx.setLineDash([u(6), u(4)]);
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    drawCurve(ctx, plot, plot.x[0], plot.x[1], (x) => log(filmThickness(one, 10 ** -x)));
    ctx.restore();
    ctx.setLineDash([]);
    for (const e of FILM_ESTIMATES) {
      const p = at(e);
      const on = e.method === method;
      hollowDot(ctx, p.x, p.y, u(on ? 6 : 4), on ? tokens.cyan : tokens.textDim, on ? tokens.cyan : tokens.bg1, u(2));
      if (on && activeKey === "estimate") drawFocusRing(ctx, p.x, p.y, u(11), tokens.cyan, tokens.scale);
    }
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale } as const;
    for (const e of mine) {
      const p = at(e);
      placeLabel(
        ctx, `${Number(e.nm.toPrecision(2))} nm`,
        [
          { x: p.x + u(10), y: p.y }, { x: p.x - u(10), y: p.y, align: "right" }, { x: p.x, y: p.y - u(17), align: "center" },
          { x: p.x, y: p.y + u(17), align: "center" },
        ],
        { ...plate, color: tokens.cyan }, taken,
      );
    }
    if (pointer && activeKey === "law" && inPlot(plot, pointer.x, pointer.y)) {
      const below = 10 ** -fromX(plot, pointer.x);
      const nm = filmThickness(one, below);
      drawPlate(ctx, tokens, plot, axis(below), log(nm), `${Number(below.toPrecision(2))}°, ${Number(nm.toPrecision(2))} nm`, tokens.magenta, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            {
              label: t("estimate"), color: "var(--color-cyan)", guideKey: "estimate",
              value: mine.map((e) => `${Number(e.nm.toPrecision(2))} nm (−${e.below < 1 ? e.below : Math.round(e.below)} °C)`).join(", "),
            },
            { label: t("source"), value: <span dir="auto">{t(`sources.${method}`)}</span>, guideKey: "source" },
            { label: t("law"), value: `${Number(filmThickness(one, 10).toPrecision(2))} nm (−10 °C)`, color: "var(--color-magenta)", guideKey: "law" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="method" label={t("method")} options={METHODS.map((key) => ({ key, label: t(`methods.${key}`) }))} value={method} onChange={setMethod} />
        <SceneSlider label={t("one")} guideKey="one" value={one} min={1} max={60} step={1} onChange={setOne} display={`${one} nm`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
