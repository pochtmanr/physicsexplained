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
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { lagPerDay } from "@/lib/physics/relativity/frame-terms";

/** Speeds of the marked examples, m/s. */
const EXAMPLES = { walker: 1.4, airliner: 250, satellite: 3874, earth: 29_800, probe: 192_000 } as const;
type Example = keyof typeof EXAMPLES;
const NAMES = Object.keys(EXAMPLES) as Example[];

/** Errors of real clocks, seconds a day. */
const CLOCKS = {
  /** Early pendulum clocks. */
  pendulum: 15,
  /** An ordinary quartz watch: 15 s in 30 days. */
  quartz: 0.5,
  /** NIST-F2: 1 s in 300 million years. */
  caesium: 1 / (300e6 * 365.25),
} as const;

const Y_MIN = -13;
const Y_MAX = 6;
const LOG_MAX = Math.log10(0.99 * SPEED_OF_LIGHT);

/** Three significant digits with a unit that suits the size. */
function duration(s: number, units: { year: string; day: string }): string {
  const day = 86400;
  const year = 365.25 * day;
  const steps: [number, string][] = [
    [year, units.year],
    [day, units.day],
    [1, "s"],
    [1e-3, "ms"],
    [1e-6, "µs"],
    [1e-9, "ns"],
    [1e-12, "ps"],
  ];
  const [size, unit] = steps.find(([n]) => s >= n) ?? [1e-15, "fs"];
  const n = s / size;
  const text = n >= 1000 ? Number(n.toPrecision(2)).toLocaleString("en-US") : String(Number(n.toPrecision(3)));
  // "1.0 days" rather than "1 days".
  return `${text === "1" && size >= day ? "1.0" : text} ${unit}`;
}

const speedText = (v: number) =>
  v >= 1000 ? `${Number((v / 1000).toPrecision(3)).toLocaleString("en-US")} km/s` : `${Number(v.toPrecision(3))} m/s`;

/** A small ratio in powers of ten, a large one as a decimal. */
function ratioText(ratio: number): string {
  if (ratio >= 0.01) return ratio.toFixed(3);
  const [digits, power] = ratio.toExponential(1).split("e-");
  return `${digits} × 10⁻${[...power].map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]).join("")}`;
}

/** How far a moving clock falls behind in a day, against its speed, with the errors of real clocks. */
export function ClockLagScene() {
  const t = useTranslations("scenes.clockLag");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 400,
    minHeight: 330,
    initialWidth: 660,
    fullView: "fill",
  });
  const [logV, setLogV] = useState(Math.log10(EXAMPLES.airliner));
  const speed = 10 ** logV;
  const lag = lagPerDay(speed);
  const example = NAMES.find((n) => Math.abs(EXAMPLES[n] / speed - 1) < 1e-6);

  const u = (n: number) => n * tokens.scale;
  const plot = makePlot(
    { left: u(46), right: width - u(16), top: u(26), bottom: height - u(40) },
    [1, 10 ** LOG_MAX],
    [Y_MIN, Y_MAX],
    true,
  );
  const units = { year: t("years"), day: t("days") };
  const curve = (v: number) => Math.log10(lagPerDay(v));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!plot.inside(x, y)) return null;
    if (Math.hypot(x - plot.x(speed), y - plot.y(curve(speed))) < u(11)) return "lag";
    for (const [name, error] of Object.entries(CLOCKS)) {
      if (Math.abs(y - plot.y(Math.log10(error))) < u(7)) return name;
    }
    return Math.abs(y - plot.y(curve(plot.xAt(x)))) < u(10) ? "lag" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const pen = { ctx, tokens, bounds };
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
    const seconds: Record<string, string> = { "-12": "1 ps", "-9": "1 ns", "-6": "1 µs", "-3": "1 ms", "0": "1 s", "3": "10³ s", "6": "10⁶ s" };
    const speeds: Record<string, string> = { "1": "1", "100": "10²", "10000": "10⁴", "1000000": "10⁶", "100000000": "10⁸" };
    drawFrame(pen, plot, {
      xTicks: [1, 1e2, 1e4, 1e6, 1e8],
      yTicks: [-12, -9, -6, -3, 0, 3, 6],
      xText: (v) => speeds[String(v)],
      yText: (v) => seconds[String(v)],
      xTitle: t("speedAxis"),
      yTitle: t("lagAxis"),
      direction: "inherit",
    });
    // Errors of real clocks. A lag above the line is one that clock can notice.
    for (const [name, error] of Object.entries(CLOCKS) as [keyof typeof CLOCKS, number][]) {
      const y = plot.y(Math.log10(error));
      const focus = activeKey === name;
      ctx.strokeStyle = lag >= error ? tokens.mint : tokens.textDim;
      ctx.lineWidth = u(focus ? 3 : 1.5);
      ctx.setLineDash([u(6), u(4)]);
      line(ctx, plot.left, y, plot.right, y);
      ctx.setLineDash([]);
      // Pendulum above its line and quartz below: the two are close. The curve
      // crosses the caesium line near the left end, so that name stands at the right.
      const atRight = name === "caesium";
      drawLabel(ctx, t(`clocks.${name}`), atRight ? plot.right - u(6) : plot.left + u(6), y + u(name === "quartz" ? 11 : -10), {
        ...small,
        align: atRight ? "right" : "left",
        color: lag >= error ? tokens.mint : tokens.textDim,
        direction: "inherit",
      });
    }
    drawCurve(pen, plot, curve, { color: tokens.magenta, width: u(activeKey === "lag" ? 3.5 : 2.25) });
    for (const name of NAMES) {
      const x = plot.x(EXAMPLES[name]);
      const y = plot.y(curve(EXAMPLES[name]));
      dot(ctx, x, y, u(3.5), tokens.bg1, hexToRgba(tokens.magenta, 0.9), u(1.5));
      drawLabel(ctx, t(`names.${name}`), x + u(7), y + u(10), {
        ...small,
        color: name === example ? tokens.textBright : tokens.textLabel,
        direction: "inherit",
      });
    }
    dot(ctx, plot.x(speed), plot.y(curve(speed)), u(6), tokens.magenta, tokens.textBright, u(1.5));
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const v = plot.xAt(pointer.x);
      drawProbe(pen, plot, v, curve(v), tokens.magenta, speedText(v), duration(lagPerDay(v), units));
    }
  }, [tokens, width, height, speed, activeKey, pointer, t]); // eslint-disable-line react-hooks/exhaustive-deps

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
            { label: t("lag"), value: duration(lag, units), color: "var(--color-magenta)", guideKey: "lag" },
            { label: "v/c", value: ratioText(speed / SPEED_OF_LIGHT), guideKey: "ratio" },
            { label: t("second"), value: duration(86400 / lag, units), guideKey: "second" },
          ]}
        />
      }
    >
      <SceneSlider
        label={t("speed")}
        guideKey="speed"
        value={logV}
        min={0}
        max={LOG_MAX}
        step={0.01}
        onChange={setLogV}
        display={speedText(speed)}
      />
      <ChoiceRow
        guideKey="example"
        value={(example ?? "") as Example}
        onChange={(name) => setLogV(Math.log10(EXAMPLES[name]))}
        options={NAMES.map((id) => ({ id, label: t(`names.${id}`) }))}
      />
    </FigureShell>
  );
}
