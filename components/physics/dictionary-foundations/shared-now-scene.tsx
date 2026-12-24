"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { dot, drawFrame, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { nowLine, travellerTime, type TimeRule } from "@/lib/physics/relativity/frame-terms";

/** Half-widths of the diagram: light-seconds and seconds. */
const X_MAX = 5;
const T_MAX = 4;
/** Places of the two flashes, light-seconds; both happen at t = 0 at home. */
const FLASH = 4;

const signed = (v: number) => `${v > 0.004 ? "+" : ""}${fixed(v, 2)} s`;

/** The lines of "now" of a traveller, by Newton's rule and by Einstein's. */
export function SharedNowScene() {
  const t = useTranslations("scenes.sharedNow");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68,
    maxHeight: 420,
    minHeight: 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const [rule, setRule] = useState<TimeRule>("einstein");
  const [beta, setBeta] = useState(0.6);
  const timeA = travellerTime(rule, beta, 0, -FLASH);
  const timeB = travellerTime(rule, beta, 0, FLASH);

  const u = (n: number) => n * tokens.scale;
  // One light-second is drawn as long as one second, so light runs at 45°.
  const unit = Math.min((width - u(56)) / (2 * X_MAX), (height - u(64)) / (2 * T_MAX));
  const left = (width + u(24) - 2 * X_MAX * unit) / 2;
  const top = u(24);
  const plot = makePlot(
    { left, right: left + 2 * X_MAX * unit, top, bottom: top + 2 * T_MAX * unit },
    [-X_MAX, X_MAX],
    [-T_MAX, T_MAX],
  );
  const at = (x: number, y: number) => ({
    x: plot.xAt(x),
    t: T_MAX - ((y - plot.top) / (plot.bottom - plot.top)) * 2 * T_MAX,
  });

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!plot.inside(x, y)) return null;
    const p = at(x, y);
    const near = u(10) / unit;
    if (Math.hypot(p.x + FLASH, p.t) < near) return "timeA";
    if (Math.hypot(p.x - FLASH, p.t) < near) return "timeB";
    if (Math.abs(p.x - beta * p.t) < near * 0.8) return "speed";
    if (Math.abs(p.t - nowLine(rule, beta, timeA, p.x)) < near * 0.7) return "timeA";
    if (Math.abs(p.t - nowLine(rule, beta, timeB, p.x)) < near * 0.7) return "timeB";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
    drawFrame({ ctx, tokens, bounds }, plot, {
      xTicks: [-4, -2, 0, 2, 4],
      yTicks: [-4, -2, 0, 2, 4],
      xTitle: t("placeAxis"),
      yTitle: t("timeAxis"),
      direction: "inherit",
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    // Light through the meeting point.
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.7);
    ctx.lineWidth = u(1.25);
    ctx.setLineDash([u(3), u(4)]);
    line(ctx, plot.x(-X_MAX), plot.y(-X_MAX), plot.x(X_MAX), plot.y(X_MAX));
    line(ctx, plot.x(-X_MAX), plot.y(X_MAX), plot.x(X_MAX), plot.y(-X_MAX));
    ctx.setLineDash([]);
    // The traveller's clocks agree along each of these lines.
    const now = (value: number, color: string, w: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      line(
        ctx,
        plot.x(-X_MAX),
        plot.y(nowLine(rule, beta, value, -X_MAX)),
        plot.x(X_MAX),
        plot.y(nowLine(rule, beta, value, X_MAX)),
      );
    };
    for (let k = -10; k <= 10; k++) now(k, hexToRgba(tokens.magenta, 0.3), u(1));
    now(timeA, tokens.magenta, u(activeKey === "timeA" || activeKey === "gap" ? 3 : 1.75));
    now(timeB, tokens.magenta, u(activeKey === "timeB" || activeKey === "gap" ? 3 : 1.75));
    // Paths of the two observers.
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(2);
    line(ctx, plot.x(0), plot.top, plot.x(0), plot.bottom);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "speed" ? 4 : 2.5);
    line(ctx, plot.x(-beta * T_MAX), plot.bottom, plot.x(beta * T_MAX), plot.top);
    ctx.restore();

    for (const [x, name, key] of [
      [-FLASH, "A", "timeA"],
      [FLASH, "B", "timeB"],
    ] as const) {
      dot(ctx, plot.x(x), plot.y(0), u(activeKey === key ? 8 : 6), tokens.amber);
      drawLabel(ctx, name, plot.x(x), plot.y(0) - u(17), { ...small, color: tokens.amber, align: "center" });
    }
    // What the traveller's own clock shows on those two lines.
    if (rule === "einstein" && beta > 0) {
      for (const value of [timeA, timeB]) {
        const own = value / Math.sqrt(1 - beta * beta);
        dot(ctx, plot.x(beta * own), plot.y(own), u(4.5), tokens.bg1, tokens.magenta, u(2));
        // Towards the middle, unless the two points are so close that the labels would meet there.
        const inward = Math.abs(own) * unit > u(24) ? 1 : -1;
        drawLabel(ctx, signed(value), plot.x(beta * own) + u(9), plot.y(own) + u(value > 0 ? 13 : -13) * inward, {
          ...small,
          color: tokens.magenta,
        });
      }
    }
  }, [tokens, width, height, rule, beta, activeKey, t]); // eslint-disable-line react-hooks/exhaustive-deps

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
            { label: t("timeA"), value: signed(timeA), color: "var(--color-magenta)", guideKey: "timeA" },
            { label: t("timeB"), value: signed(timeB), color: "var(--color-magenta)", guideKey: "timeB" },
            { label: t("gap"), value: `${fixed(timeA - timeB, 2)} s`, guideKey: "gap" },
          ]}
        />
      }
    >
      <ChoiceRow
        guideKey="rule"
        value={rule}
        onChange={setRule}
        options={[
          { id: "newton", label: t("newton") },
          { id: "einstein", label: t("einstein") },
        ]}
      />
      <SceneSlider
        label={t("speed")}
        guideKey="speed"
        value={beta}
        min={0}
        max={0.6}
        step={0.05}
        onChange={(v) => setBeta(Math.round(v * 100) / 100)}
        display={`${beta.toFixed(2)} c`}
      />
    </FigureShell>
  );
}
