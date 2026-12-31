"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { Button } from "@/components/ui/button";
import { SODIUM_23, fringeDensity, fringeSpacing } from "@/lib/physics/thermodynamics/dictionary-m8b-1";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { LinkedRow, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes } from "./m43-kit";
import { drawCurve, ticks } from "./m53-kit";

type Source = "condensates" | "warm";
void SODIUM_23;

/** Bose–Einstein condensate, dictionary figure: two clouds let go side by side; condensates cross in stripes. */
export function CondensateFringesScene() {
  const t = useTranslations("scenes.condensateFringes");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 410, minHeight: 310, initialWidth: 620, fullView: "fill",
  });
  const [apart, setApart] = useState(46);
  const [milli, setMilli] = useState(40);
  const [source, setSource] = useState<Source>("condensates");
  const [run, setRun] = useState(0);
  const cold = source === "condensates";
  /** Unknown before the run, and different in every one. */
  const phase = createRng(501 + run)() * 2 * Math.PI;
  const [d, time] = [apart * 1e-6, milli / 1000];
  const spacing = fringeSpacing(d, time);
  const density = (micro: number) => fringeDensity(micro * 1e-6, d, time, phase, cold ? 1 : 0);

  const u = (n: number) => n * tokens.scale;
  const picture = { top: u(10), bottom: u(10) + (height - u(20)) * 0.36 };
  const plot: Plot = { left: u(34), right: width - u(14), top: picture.bottom + u(32), bottom: height - u(40), x: [-100, 100], y: [0, 4.2] };
  const middle = -(phase > Math.PI ? phase - 2 * Math.PI : phase) / (2 * Math.PI) * spacing * 1e6;

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (px < plot.left || px > plot.right) return null;
    if (py >= picture.top && py <= picture.bottom) return cold ? "contrast" : null;
    if (!inPlot(plot, px, py)) return null;
    return cold && Math.abs(px - toX(plot, middle + spacing * 5e5)) < Math.max(u(10), toX(plot, spacing * 5e5) - toX(plot, 0)) ? "spacing" : "contrast";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    // The clouds as a camera sees them: the more atoms, the stronger the tint.
    for (let x = Math.round(plot.left); x < plot.right; x++) {
      const micro = plot.x[0] + ((x - plot.left) / (plot.right - plot.left)) * 200;
      ctx.fillStyle = hexToRgba(tokens.cyan, Math.min(1, density(micro) / 4));
      ctx.fillRect(x, picture.top, 1, picture.bottom - picture.top);
    }
    ctx.strokeStyle = activeKey === "contrast" ? tokens.cyan : tokens.textDim;
    ctx.lineWidth = u(1);
    ctx.strokeRect(plot.left, picture.top, plot.right - plot.left, picture.bottom - picture.top);
    if (activeKey === "apart") {
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(2);
      for (const side of [-0.5, 0.5]) strokeLine(ctx, toX(plot, side * apart), picture.top, toX(plot, side * apart), plot.bottom);
    }

    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: ticks(-100, 100, 50, (v) => String(v).replace("-", "−")), yTicks: ticks(0, 4, 1), title: t("densityAxis"), xTitle: t("placeAxis"),
    });
    drawCurve(ctx, plot, density, { fill: hexToRgba(tokens.cyan, 0.15) });
    drawCurve(ctx, plot, density, { stroke: tokens.cyan, width: u(activeKey === "contrast" ? 3 : 2) });

    if (cold) {
      const [a, b] = [toX(plot, middle), toX(plot, middle + spacing * 1e6)];
      const y = toY(plot, 4.05);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(activeKey === "spacing" ? 3 : 1.75);
      strokeLine(ctx, a, y, b, y);
      strokeLine(ctx, a, y - u(4), a, y + u(4));
      strokeLine(ctx, b, y - u(4), b, y + u(4));
      drawLabel(ctx, `${(spacing * 1e6).toFixed(1)} µm`, b + u(6), y, {
        bounds, font: tokens.fontHudSmall, color: tokens.magenta, plate: tokens.bg1, scale: tokens.scale,
      });
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("spacing"), value: cold ? `${(spacing * 1e6).toFixed(1)} µm` : t("none"), color: "var(--color-magenta)", guideKey: "spacing" },
            { label: t("contrast"), value: cold ? t("dark") : t("smooth"), color: "var(--color-cyan)", guideKey: "contrast" },
            { label: t("speed"), value: `${((d / time) * 1000).toFixed(2)} mm/s`, guideKey: "speed" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("apart")} guideKey="apart" value={apart} min={30} max={90} step={1} onChange={setApart} display={`${apart} µm`} />
        <SceneSlider label={t("time")} guideKey="time" value={milli} min={20} max={60} step={1} onChange={setMilli} display={`${milli} ms`} />
        <ChoiceRow guideKey="source" label={t("source")} value={source} onChange={setSource} options={[{ key: "condensates", label: t("condensates") }, { key: "warm", label: t("warm") }]} />
        <LinkedRow guideKey="run">
          <Button onClick={() => setRun((n) => n + 1)}>{t("run")}</Button>
        </LinkedRow>
      </SceneControlGroup>
    </SceneShell>
  );
}
