"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  PLOT_MARGIN,
  drawCurve,
  drawMeasure,
  drawPlotFrame,
  plotHoverX,
  plotX,
  plotY,
  type Plot,
} from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { drawLegend, strokePoints } from "@/components/physics/the-third-law/legend";
import {
  JILA_TRAP,
  cloudPicture,
  columnDensity,
  flightWidth,
  lineDensity,
  thermalSpeed,
  trapCriticalTemperature,
} from "@/lib/physics/thermodynamics/bose-condensation";

/** Rms blur of the imagined camera, m. */
const BLUR = 5e-6;
const T_C = trapCriticalTemperature(JILA_TRAP.atoms, JILA_TRAP.frequency);
/** The picture reaches this many widths of a cloud at T_c to each side. */
const REACH = 3.2;
const STOPS = 60;

const microns = (metres: number) => `${metres < 99.5e-6 ? (metres * 1e6).toFixed(1) : (metres * 1e6).toFixed(0)} µm`;

/**
 * FIG.31d — the shadow of a cloud of atoms some milliseconds after its trap
 * was switched off, and the density along a line through the picture. The
 * thermal atoms fly apart, the condensate hardly spreads.
 */
export function BecTimeOfFlightScene() {
  const t = useTranslations("scenes.becTimeOfFlight");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.8, maxHeight: 500, minHeight: 400, fullView: "fill" });
  const [temperature, setTemperature] = useState(260);
  const [flight, setFlight] = useState(20);
  const { condensate, thermal } = useMemo(() => cloudPicture(temperature * 1e-9, flight * 1e-3, BLUR), [temperature, flight]);
  const parts = useMemo(() => [condensate, ...thermal], [condensate, thermal]);
  const thermalWidth = thermal[0].width;
  const range = REACH * Math.hypot(flightWidth(thermalSpeed(T_C), JILA_TRAP.frequency, flight * 1e-3), BLUR) * 1e6;

  // ---- Layout: the picture over the graph, on one scale of length ----
  const u = (n: number) => n * tokens.scale;
  const left = u(PLOT_MARGIN.left);
  const plotWidth = width - u(PLOT_MARGIN.left + PLOT_MARGIN.right);
  const room = height - u(8 + PLOT_MARGIN.top + PLOT_MARGIN.bottom);
  const picture = { top: u(8), height: Math.min(room * 0.52, plotWidth) };
  const top = picture.top + picture.height + u(PLOT_MARGIN.top);
  const plot: Plot = {
    left, top, width: plotWidth, height: height - u(PLOT_MARGIN.bottom) - top, xMin: -range, xMax: range, yMin: 0, yMax: 1.05,
  };
  const centre = { x: left + plotWidth / 2, y: picture.top + picture.height / 2 };
  const pixels = plotWidth / (2 * range * 1e-6);
  const peak = lineDensity(parts, 0);
  const total = (x: number) => lineDensity(parts, x * 1e-6) / peak;
  const warm = (x: number) => lineDensity(thermal, x * 1e-6) / peak;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < picture.top + picture.height) {
      const r = Math.hypot(x - centre.x, y - centre.y) / pixels;
      if (condensate.share > 0 && r < Math.max(2 * condensate.width, u(6) / pixels)) return "condensate";
      return r < 2.5 * thermalWidth ? "thermal" : null;
    }
    const at = plotHoverX(plot, { x, y });
    if (at === null) return null;
    if (Math.abs(y - plotY(plot, warm(at))) < u(8)) return "thermal";
    return condensate.share > 0 && y > plotY(plot, total(at)) - u(8) && y < plotY(plot, warm(at)) ? "condensate" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- The picture: brightness is the square root of the column density ----
    const reach = 1.5 * range * 1e-6;
    const middle = columnDensity(parts, 0);
    const glow = ctx.createRadialGradient(centre.x, centre.y, 0, centre.x, centre.y, reach * pixels);
    for (let i = 0; i <= STOPS; i++) {
      const s = (i / STOPS) ** 2;
      glow.addColorStop(s, hexToRgba(tokens.cyan, Math.sqrt(columnDensity(parts, s * reach) / middle)));
    }
    ctx.fillStyle = glow;
    ctx.fillRect(left, picture.top, plotWidth, picture.height);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.strokeRect(left, picture.top, plotWidth, picture.height);
    const ring = (radius: number, color: string) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(left, picture.top, plotWidth, picture.height);
      ctx.clip();
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(centre.x, centre.y, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };
    if (activeKey === "thermal") ring(thermalWidth * pixels, tokens.amber);
    if (activeKey === "condensate" && condensate.share > 0) ring(Math.max(condensate.width * pixels, u(4)), tokens.mint);

    // ---- The graph ----
    drawPlotFrame(ctx, tokens, plot, {
      bounds,
      title: t("yAxis"),
      xLabel: t("xAxis"),
      yTicks: [0, 0.5, 1].map((value) => ({ value, label: value.toFixed(1) })),
    });
    const samples = Math.max(300, Math.round(plotWidth));
    const points = (f: (x: number) => number) =>
      Array.from({ length: samples + 1 }, (_, i) => {
        const x = -range + (2 * range * i) / samples;
        return { x: plotX(plot, x), y: plotY(plot, f(x)) };
      });
    if (condensate.share > 0) {
      const upper = points(total);
      const lower = points(warm).reverse();
      ctx.fillStyle = hexToRgba(tokens.mint, activeKey === "condensate" || activeKey === "share" ? 0.5 : 0.25);
      ctx.beginPath();
      for (const p of [...upper, ...lower]) ctx.lineTo(p.x, p.y);
      ctx.fill();
    }
    drawCurve(ctx, plot, total, tokens.cyan, u(2));
    strokePoints(ctx, points(warm), tokens.amber, u(activeKey === "thermal" ? 3.5 : 2), [u(6), u(4)]);
    drawLegend(ctx, tokens, plot, bounds, [
      { text: t("all"), color: tokens.cyan },
      { text: t("thermalName"), color: tokens.amber, dashed: true },
    ]);

    const at = plotHoverX(plot, pointer);
    if (at !== null && activeKey) {
      const f = activeKey === "thermal" ? warm : total;
      drawMeasure(ctx, tokens, plot, {
        x: at,
        y: f(at),
        xText: `${at.toFixed(range < 100 ? 1 : 0).replace("-", "−")} µm`,
        yText: f(at).toFixed(2),
        color: activeKey === "thermal" ? tokens.amber : tokens.cyan,
      }, bounds);
    }
  });

  const share = `${(condensate.share * 100).toFixed(0)} %`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria", { T: temperature, time: flight, share })} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("share"), value: share, color: "var(--color-mint)", guideKey: "share" },
              { label: t("thermal"), value: microns(thermalWidth), color: "var(--color-amber)", guideKey: "thermal" },
              { label: t("condensate"), value: condensate.share > 0 ? microns(condensate.width) : "—", color: "var(--color-mint)", guideKey: "condensate" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("temperature")} guideKey="temperature" value={temperature} min={60} max={380} step={5} onChange={setTemperature} display={`${temperature} nK`} />
          <SceneSlider label={t("flight")} guideKey="flight" value={flight} min={0} max={40} step={1} onChange={setFlight} display={`${flight} ms`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
