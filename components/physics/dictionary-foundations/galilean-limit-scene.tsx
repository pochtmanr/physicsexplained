"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { SceneReadout, SceneSlider, drawFocusRing, drawLabel, useSceneHover } from "@/components/physics/_shared";
import { TermFigureCards, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { drawPlot, inside, makePlot, probe, trace } from "@/components/physics/dictionary-motion/friction-drag-kit";
import { LinkedRow, dot, line } from "@/components/physics/term-plot-kit";
import { SPEED_OF_LIGHT, YEAR_S } from "@/lib/physics/constants";
import { formatSi } from "@/lib/physics/format-si";
import { clockLag, gammaExcess, gammaExcessSlow } from "@/lib/physics/relativity/foundation-term-figures";

/** Speeds in m/s: a car, an airliner, a GPS satellite, the Earth in orbit, Parker Solar Probe (430,000 mph), ions at Darmstadt (0.338 c). */
const EXAMPLES = [
  { key: "car", v: 30 },
  { key: "airliner", v: 250 },
  { key: "gps", v: 3874 },
  { key: "earth", v: 29_800 },
  { key: "probe", v: 192_000 },
  { key: "ions", v: 0.338 * SPEED_OF_LIGHT },
] as const;
/** Accuracy of the best clock of 2010: one second in 3.7 billion years. */
const CLOCK = 1 / (3.7e9 * YEAR_S);
const V: readonly [number, number] = [1, SPEED_OF_LIGHT];

const RAISED: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const raised = (n: number) => String(n).replace(/./g, (c) => RAISED[c] ?? c);
const tenTo = (n: number) => (n === 0 ? "1" : `10${raised(n)}`);
function power(v: number): string {
  if (v >= 0.01) return v.toFixed(v < 1 ? 3 : 2);
  let e = Math.floor(Math.log10(v));
  let m = (v / 10 ** e).toFixed(1);
  if (m === "10.0") {
    m = "1.0";
    e += 1;
  }
  return `${m} × 10${raised(e)}`;
}

const showSpeed = (v: number) =>
  v < 1000 ? `${v.toPrecision(3)} m/s` : `${Number((v / 1000).toPrecision(3)).toLocaleString("en-US")} km/s`;

/** How far γ is from 1 at every speed from a walk to light, on two logarithmic axes. */
export function GalileanLimitScene() {
  const t = useTranslations("scenes.galileanLimit");
  const figure = useTermFigure({ ratio: 0.58, maxHeight: 390, minHeight: 300 });
  const { canvasRef, tokens, width, height, u } = figure;
  const [power10, setPower10] = useState(Math.log10(29_800));
  const v = 10 ** power10;
  const off = (speed: number) => gammaExcess(Math.min(speed / SPEED_OF_LIGHT, 0.99999));
  const lag = clockLag(Math.min(v / SPEED_OF_LIGHT, 0.99999), YEAR_S);
  const slow = (speed: number) => gammaExcessSlow(speed / SPEED_OF_LIGHT);
  const plot = makePlot({ left: u(50), right: width - u(26), top: u(32), bottom: height - u(44) }, V, [1e-18, 100], { x: true, y: true });

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inside(plot, x, y)) return null;
    if (EXAMPLES.some((e) => Math.hypot(x - plot.x(e.v), y - plot.y(off(e.v))) < u(9))) return "examples";
    if (Math.abs(y - plot.y(CLOCK)) < u(6)) return "clock";
    return "excess";
  });

  useDrawing(figure, ({ ctx, bounds }) => {
    drawPlot(ctx, tokens, plot, {
      bounds,
      xTicks: [0, 2, 4, 6, 8].map((n) => [10 ** n, tenTo(n)] as const),
      yTicks: [-18, -15, -12, -9, -6, -3, 0].map((n) => [10 ** n, tenTo(n)] as const),
      xTitle: t("xTitle"),
      yTitle: t("yTitle"),
    });
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "clock" ? 3 : 1.5);
    ctx.setLineDash([u(2), u(4)]);
    line(ctx, plot.left, plot.y(CLOCK), plot.right, plot.y(CLOCK));
    ctx.setLineDash([]);
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale, direction: "inherit" as const };
    drawLabel(ctx, t("clockLabel"), plot.right - u(4), plot.y(CLOCK) - u(12), { ...small, color: tokens.mint, align: "right" });
    trace(ctx, plot, off, V, { color: tokens.cyan, width: u(activeKey === "excess" ? 3.2 : 2.2) });
    trace(ctx, plot, slow, V, { color: tokens.amber, width: u(activeKey === "slow" ? 3 : 1.6), dash: [u(5), u(5)] });
    for (const e of EXAMPLES) {
      dot(ctx, plot.x(e.v), plot.y(off(e.v)), u(4), tokens.bg1, tokens.textBright, u(1.8));
      if (activeKey === "examples") drawFocusRing(ctx, plot.x(e.v), plot.y(off(e.v)), u(8), tokens.textBright, tokens.scale);
    }
    dot(ctx, plot.x(v), plot.y(off(v)), u(5.5), tokens.magenta);
    const chosen = EXAMPLES.find((e) => Math.abs(Math.log10(e.v) - power10) < 1e-9);
    if (chosen) {
      // Above the curve, which rises, and never over the numbers of the axis: a long name on a narrow screen starts at the axis.
      ctx.font = tokens.fontHudSmall;
      const start = plot.x(v) - u(16) - ctx.measureText(t(chosen.key)).width;
      const pushed = start < plot.left + u(2);
      drawLabel(ctx, t(chosen.key), Math.max(start, plot.left + u(2)), plot.y(off(v)) - u(pushed ? 16 : 12), { ...small, color: tokens.magenta });
    }
    if (pointer && activeKey === "excess" && inside(plot, pointer.x, pointer.y)) {
      probe(ctx, tokens, plot, pointer.x, off, { x: (s) => `${power(s)} m/s`, y: power }, tokens.cyan, bounds);
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: "v/c", value: power(v / SPEED_OF_LIGHT), color: "var(--color-magenta)", guideKey: "share" },
            { label: "γ − 1", value: power(off(v)), color: "var(--color-cyan)", guideKey: "excess" },
            { label: "½(v/c)²", value: power(slow(v)), color: "var(--color-amber)", guideKey: "slow" },
            { label: t("year"), value: lag >= 86_400 ? `${(lag / 86_400).toFixed(1)} ${t("days")}` : formatSi(lag, "s"), guideKey: "year" },
          ]}
        />
      }
    >
      <LinkedRow guideKey="examples">
        {EXAMPLES.map((e) => {
          const on = Math.abs(Math.log10(e.v) - power10) < 1e-9;
          return (
            <Button key={e.key} active={on} aria-pressed={on} onClick={() => setPower10(Math.log10(e.v))}>
              {t(e.key)}
            </Button>
          );
        })}
      </LinkedRow>
      <SceneSlider label={t("speed")} guideKey="speed" value={power10} min={0} max={8.45} step={0.05} onChange={setPower10} display={showSpeed(v)} />
    </TermFigureCards>
  );
}
