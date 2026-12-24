"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { dot, drawFrame, line, makePlot } from "@/components/physics/term-plot-kit";
import { LIGHT_MEASUREMENTS, deviationFromC } from "@/lib/physics/relativity/frame-terms";

const Y_MIN = -4;
const Y_MAX = 5.4;
const YEARS = [1660, 1995] as const;
/** The year in which the value was fixed by definition. */
const FIXED = 1983;

/** A size in km/s, or in m/s below one kilometre per second. */
function size(kmPerS: number): string {
  const n = Math.abs(kmPerS);
  return n >= 1
    ? `${Number(n.toPrecision(n >= 1000 ? 5 : 3)).toLocaleString("en-US")} km/s`
    : `${Number((n * 1000).toPrecision(2))} m/s`;
}

/** How far each published speed of light was from today's value, and how far it claimed to be. */
export function LightSpeedHistoryScene() {
  const t = useTranslations("scenes.lightSpeedHistory");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 330,
    initialWidth: 660,
    fullView: "fill",
  });
  const [index, setIndex] = useState(3);
  const chosen = LIGHT_MEASUREMENTS[index];
  const miss = deviationFromC(chosen);

  const u = (n: number) => n * tokens.scale;
  const plot = makePlot(
    { left: u(58), right: width - u(16), top: u(26), bottom: height - u(40) },
    YEARS,
    [Y_MIN, Y_MAX],
  );
  const points = LIGHT_MEASUREMENTS.map((m) => ({
    x: plot.x(m.year),
    miss: plot.y(Math.log10(Math.abs(deviationFromC(m)))),
    error: m.error === null ? null : plot.y(Math.log10(m.error)),
  }));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!plot.inside(x, y)) return null;
    if (Math.abs(x - plot.x(FIXED)) < u(6)) return "fixed";
    for (const p of points) {
      if (Math.hypot(x - p.x, y - p.miss) < u(9)) return "miss";
      if (p.error !== null && Math.hypot(x - p.x, y - p.error) < u(9)) return "error";
    }
    return null;
  });
  const hovered = pointer
    ? points.findIndex((p) => Math.abs(pointer.x - p.x) < u(8) && (Math.abs(pointer.y - p.miss) < u(10) || (p.error !== null && Math.abs(pointer.y - p.error) < u(10))))
    : -1;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
    const units: Record<string, string> = { "-3": "1 m/s", "-1": "100 m/s", "1": "10 km/s", "3": "10³ km/s", "5": "10⁵ km/s" };
    drawFrame({ ctx, tokens, bounds }, plot, {
      xTicks: [1700, 1750, 1800, 1850, 1900, 1950],
      yTicks: [-3, -1, 1, 3, 5],
      xText: String,
      yText: (v) => units[String(v)],
      xTitle: t("yearAxis"),
      yTitle: t("missAxis"),
      direction: "inherit",
    });
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "fixed" ? 3.5 : 2);
    line(ctx, plot.x(FIXED), plot.top, plot.x(FIXED), plot.bottom);
    drawLabel(ctx, "1983", plot.x(FIXED) - u(5), plot.top + u(10), { ...small, color: tokens.mint, align: "right" });

    points.forEach((p, i) => {
      const on = i === index;
      if (p.error !== null) {
        ctx.strokeStyle = hexToRgba(tokens.cyan, on || activeKey === "error" ? 1 : 0.65);
        ctx.lineWidth = u(on || activeKey === "error" ? 3 : 2);
        line(ctx, p.x - u(7), p.error, p.x + u(7), p.error);
        ctx.lineWidth = 1;
        ctx.setLineDash([u(2), u(3)]);
        line(ctx, p.x, p.error, p.x, p.miss);
        ctx.setLineDash([]);
      }
      dot(ctx, p.x, p.miss, u(activeKey === "miss" ? 5.5 : 4), tokens.amber);
    });
    const p = points[index];
    drawFocusRing(ctx, p.x, p.miss, u(9), tokens.textBright, tokens.scale);
    // The name sits on the side with more room.
    const label = (i: number, color: string) => {
      const q = points[i];
      const m = LIGHT_MEASUREMENTS[i];
      const early = q.x < (plot.left + plot.right) / 2;
      drawLabel(ctx, `${t(`who.${m.id}`)}, ${m.year}`, q.x + u(early ? 14 : -14), q.miss, {
        ...small,
        color,
        align: early ? "left" : "right",
        direction: "inherit",
      });
    };
    label(index, tokens.textBright);
    if (hovered >= 0 && hovered !== index) label(hovered, tokens.textDim);
  }, [tokens, width, height, index, hovered, activeKey, t]); // eslint-disable-line react-hooks/exhaustive-deps

  const value = chosen.value.toLocaleString("en-US", { maximumFractionDigits: 4 });
  return (
    <FigureShell
      containerRef={containerRef}
      canvasRef={canvasRef}
      width={width}
      height={height}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("value"), value: `${value} km/s`, guideKey: "value" },
            { label: t("miss"), value: `${miss < 0 ? "−" : "+"}${size(miss)}`, color: "var(--color-amber)", guideKey: "miss" },
            {
              label: t("error"),
              value: chosen.error === null ? "—" : `±${size(chosen.error)}`,
              color: "var(--color-cyan)",
              guideKey: "error",
            },
            { label: t("method"), value: t(`methods.${chosen.method}`), guideKey: "method" },
          ]}
        />
      }
    >
      <SceneSlider
        label={t("measurement")}
        guideKey="measurement"
        value={index}
        min={0}
        max={LIGHT_MEASUREMENTS.length - 1}
        step={1}
        onChange={setIndex}
        display={String(chosen.year)}
      />
    </FigureShell>
  );
}
