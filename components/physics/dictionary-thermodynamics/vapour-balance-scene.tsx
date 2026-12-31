"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawLabel, hexToRgba, syncCanvas, useSceneHover,
  useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { dot } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { ZERO_C, bounce, fillingState, vapourDots } from "@/lib/physics/thermodynamics/dictionary-m7-1";
import { LINES } from "@/lib/physics/thermodynamics/phase-diagram";
import { hollowDot, strokeLine } from "./heat-kit";
import { polyline, vesselWidth } from "./m24-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";

/** Real time shown, in milliseconds, and the seconds it takes on the screen. */
const SPAN_MS = 5;
const LENGTH = 10;
const HEIGHT = { min: 4, max: 20 };
const DOTS = 200;
/** Dots per (Pa/K · m): the number drawn follows the real number of molecules. */
const DOT_SCALE = 15;

/**
 * Vapour pressure, dictionary figure: water under an empty space in a closed
 * vessel. Evaporation goes on at a steady rate, condensation grows with the
 * pressure, and the two meet at the vapour pressure whatever the volume.
 */
export function VapourBalanceScene() {
  const t = useTranslations("scenes.vapourBalance");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56, maxHeight: 380, minHeight: 290, initialWidth: 620, fullView: "fill",
  });
  const [tempC, setTempC] = useState(40);
  const [heightCm, setHeightCm] = useState(10);
  const dots = useMemo(() => vapourDots(DOTS), []);
  const tempK = Math.max(tempC + ZERO_C, LINES.water.tripleK);
  const at = (ms: number) => fillingState(tempK, heightCm / 100, ms / 1000);

  const u = (n: number) => n * tokens.scale;
  const jar = { left: u(12), right: u(12) + vesselWidth(width, tokens.scale) * 1.15, top: u(16), bottom: height - u(24) };
  const water = jar.bottom - (jar.bottom - jar.top) * 0.2;
  const lid = water - ((water - jar.top) * heightCm) / HEIGHT.max;
  const plot: Plot = { left: jar.right + u(40), right: width - u(12), top: u(30), bottom: height - u(40), x: [0, SPAN_MS], y: [0, 21] };
  const goal = at(0).vapourPressure / 1000;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x <= jar.right + u(6)) {
      if (y < lid - u(6)) return null;
      if (y < lid + u(8)) return "height";
      return x < (jar.left + jar.right) / 2 ? "evaporation" : "condensation";
    }
    if (!inPlot(plot, x, y)) return null;
    if (Math.abs(y - toY(plot, at(fromX(plot, x)).pressure / 1000)) < u(9)) return "pressure";
    return Math.abs(y - toY(plot, goal)) < u(9) ? "limit" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: LENGTH,
    draw: (clock) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = at((clock / LENGTH) * SPAN_MS);
      const on = (key: string) => activeKey === key;

      // ---- Vessel: water, vapour, lid ----
      ctx.fillStyle = hexToRgba(tokens.blue, 0.35);
      ctx.fillRect(jar.left, water, jar.right - jar.left, jar.bottom - water);
      const r = u(1.7);
      const count = (DOT_SCALE * now.pressure * heightCm) / 100 / tempK;
      ctx.fillStyle = hexToRgba(tokens.textBright, 0.75);
      for (let i = 0; i < Math.min(DOTS, Math.round(count)); i++) {
        const d = dots[i];
        const x = jar.left + r + bounce(d.x, d.vx, clock) * (jar.right - jar.left - 2 * r);
        // Speeds are the same whatever the height, so the vertical fraction is scaled.
        const y = lid + r + bounce(d.y, (d.vy * HEIGHT.max) / heightCm / 2, clock) * (water - lid - 2 * r);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.75);
      polyline(ctx, [[jar.left, jar.top], [jar.left, jar.bottom], [jar.right, jar.bottom], [jar.right, jar.top]]);
      ctx.stroke();
      ctx.strokeStyle = on("height") ? tokens.magenta : tokens.textBright;
      ctx.lineWidth = u(3.5);
      strokeLine(ctx, jar.left, lid, jar.right, lid);
      // The two rates, drawn relative to evaporation.
      const long = Math.min(u(30), (water - lid) * 0.7);
      const xUp = jar.left + (jar.right - jar.left) * 0.3;
      const xDown = jar.left + (jar.right - jar.left) * 0.7;
      drawArrow(ctx, xUp, water, xUp, water - long, tokens.cyan, u(on("evaporation") ? 3.5 : 2.2), u(7));
      const back = long * (now.condensation / now.evaporation);
      if (back > u(3)) drawArrow(ctx, xDown, water - back, xDown, water, tokens.amber, u(on("condensation") ? 3.5 : 2.2), Math.min(u(7), back));

      // ---- Graph ----
      drawAxes(ctx, tokens, plot, {
        bounds, xTicks: ticks(0, SPAN_MS, 1), yTicks: ticks(0, 20, 5), title: "", xTitle: t("timeAxis"),
      });
      drawLabel(ctx, "P (kPa)", plot.left - u(30), plot.top - u(14), { bounds, font: tokens.fontHudSmall, color: tokens.textDim });
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(on("limit") ? 3 : 1.5);
      ctx.setLineDash([u(5), u(4)]);
      strokeLine(ctx, plot.left, toY(plot, goal), plot.right, toY(plot, goal));
      ctx.setLineDash([]);
      const trace = (to: number) => {
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) ctx.lineTo(toX(plot, (to * i) / 80), toY(plot, at((to * i) / 80).pressure / 1000));
        ctx.stroke();
      };
      ctx.strokeStyle = hexToRgba(tokens.magenta, 0.35);
      ctx.lineWidth = u(1.25);
      trace(SPAN_MS);
      const ms = (clock / LENGTH) * SPAN_MS;
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(on("pressure") ? 3.4 : 2.2);
      trace(ms);
      dot(ctx, toX(plot, ms), toY(plot, now.pressure / 1000), u(4.5), tokens.magenta);
      if (on("pressure")) hollowDot(ctx, toX(plot, ms), toY(plot, now.pressure / 1000), u(8), tokens.magenta, tokens.bg1, u(2));
      drawLabel(ctx, t("limitTag"), plot.right, toY(plot, goal) - u(12), {
        bounds, font: tokens.fontHudSmall, color: tokens.mint, align: "right", plate: tokens.bg, scale: tokens.scale, direction: "inherit",
      });
      if (pointer && inPlot(plot, pointer.x, pointer.y)) {
        const x = fromX(plot, pointer.x);
        const p = at(x).pressure / 1000;
        drawPlate(ctx, tokens, plot, x, p, `${x.toFixed(1)} ms, ${p.toPrecision(3)} kPa`, tokens.magenta, bounds);
      }
    },
  });
  const s = at((playback.time / LENGTH) * SPAN_MS);
  const rate = (v: number) => `${v === 0 ? "0" : v.toPrecision(3)} kg/(m²·s)`;

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" />
        <SceneReadout
          items={[
            { label: t("pressure"), value: `${(s.pressure / 1000).toFixed(2)} kPa`, color: "var(--color-magenta)", guideKey: "pressure" },
            { label: t("limit"), value: `${goal.toFixed(2)} kPa`, color: "var(--color-mint)", guideKey: "limit" },
            { label: t("evaporation"), value: rate(s.evaporation), color: "var(--color-cyan)", guideKey: "evaporation" },
            { label: t("condensation"), value: rate(s.condensation), color: "var(--color-amber)", guideKey: "condensation" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={tempC} min={0} max={60} step={5} onChange={setTempC} display={`${tempC} °C`} />
        <SceneSlider
          label={t("height")} guideKey="height" value={heightCm} min={HEIGHT.min} max={HEIGHT.max} step={1} onChange={setHeightCm} display={`${heightCm} cm`}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
