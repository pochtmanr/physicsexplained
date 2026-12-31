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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ChoiceRow } from "@/components/physics/dictionary-thermodynamics/m14-choice-row";
import { PLOT_MARGIN, drawDot, type Plot } from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import {
  FORBIDDEN_GAP,
  STAIR_START,
  staircase,
  stepRatio,
  stepsDownTo,
  strongFieldEntropy,
  weakFieldEntropy,
} from "@/lib/physics/thermodynamics/third-law-figures";
import { clipTo, drawLegend, strokePoints } from "./legend";

const S_TOP = 1.5;
/** Lowest temperature of the logarithmic axis, K. */
const LOG_LOW = 1e-6;
const DECADES = Math.log10(STAIR_START / LOG_LOW);
const LINEAR_TICKS = [0, 0.02, 0.04, 0.06, 0.08, 0.1] as const;
const LOG_TICKS = [1e-6, 1e-5, 1e-4, 1e-3, 1e-2, 1e-1] as const;

/** "38 mK", "5.5 mK", "790 µK" */
function kelvins(T: number): string {
  if (T === 0) return "0 K";
  const [value, unit] = T >= 0.9995e-3 ? [T * 1e3, "mK"] : [T * 1e6, "µK"];
  return `${value >= 99.5 ? Math.round(value) : Number(value.toPrecision(2))} ${unit}`;
}

/**
 * FIG.30b — the staircase of magnetic cooling between the entropy curves of
 * chrome alum without a field and in one. The step ratio follows from the two
 * fields. An imagined salt whose curves end apart shows what the third law
 * rules out.
 */
export function UnattainabilityScene() {
  const t = useTranslations("scenes.unattainability");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.55, maxHeight: 400, minHeight: 300, fullView: "fill" });
  const [field, setField] = useState(0.1);
  const [steps, setSteps] = useState(3);
  const [axis, setAxis] = useState<"linear" | "log">("linear");
  const [salt, setSalt] = useState<"real" | "imagined">("real");
  const gap = salt === "real" ? 0 : FORBIDDEN_GAP;
  const stairs = useMemo(() => staircase(field, steps, gap), [field, steps, gap]);
  const last = stairs[stairs.length - 1];

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top: u(PLOT_MARGIN.top),
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMin: 0,
    xMax: STAIR_START,
    yMin: 0,
    yMax: S_TOP,
  };
  const bottom = plot.top + plot.height;
  const X = (T: number) =>
    axis === "linear"
      ? plot.left + (T / STAIR_START) * plot.width
      : plot.left + (T <= LOG_LOW ? 0 : (Math.log10(T / LOG_LOW) / DECADES) * plot.width);
  const Y = (s: number) => bottom - (s / S_TOP) * plot.height;
  const temperatureAt = (x: number) => {
    const share = (x - plot.left) / plot.width;
    return axis === "linear" ? share * STAIR_START : LOG_LOW * 10 ** (share * DECADES);
  };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - X(last.to), y - Y(last.low)) < u(12)) return "temperature";
    if (x < plot.left || x > plot.left + plot.width || y < plot.top || y > bottom) return null;
    for (const s of stairs) {
      if (Math.abs(x - X(s.from)) < u(6) && y > Y(s.high) && y < Y(s.low)) return "steps";
      if (Math.abs(y - Y(s.low)) < u(6) && x > X(s.to) && x < X(s.from)) return "ratio";
    }
    const T = temperatureAt(x);
    if (Math.abs(y - Y(strongFieldEntropy(T, field))) < u(9)) return "field";
    return Math.abs(y - Y(weakFieldEntropy(T, gap))) < u(9) ? "salt" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall };

    // ---- Frame ----
    ctx.lineWidth = 1;
    const ticks: readonly number[] = axis === "linear" ? LINEAR_TICKS : LOG_TICKS;
    for (const T of ticks) {
      ctx.strokeStyle = tokens.grid;
      ctx.beginPath();
      ctx.moveTo(X(T), plot.top);
      ctx.lineTo(X(T), bottom);
      ctx.stroke();
      drawLabel(ctx, T === 0 ? "0" : axis === "linear" ? String(Math.round(T * 1000)) : kelvins(T).replace(" ", width < u(420) ? "" : " "), X(T), bottom + u(12), {
        ...small,
        align: "center",
        margin: 0,
      });
    }
    for (const s of [0, 0.5, 1, 1.5]) {
      ctx.strokeStyle = s === 0 ? tokens.axes : tokens.grid;
      ctx.beginPath();
      ctx.moveTo(plot.left, Y(s));
      ctx.lineTo(plot.left + plot.width, Y(s));
      ctx.stroke();
      drawLabel(ctx, s.toFixed(1), plot.left - u(6), Y(s), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, bottom);
    ctx.stroke();
    drawLabel(ctx, t(axis === "linear" ? "xLinear" : "xLog"), plot.left + plot.width, bottom + u(29), { ...small, align: "right", direction: "inherit" });
    drawLabel(ctx, t("yAxis"), plot.left, plot.top - u(13), { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" });

    // ---- The two curves ----
    const samples = 260;
    const curve = (f: (T: number) => number) =>
      Array.from({ length: samples + 1 }, (_, i) => {
        const x = plot.left + (i / samples) * plot.width;
        return { x, y: Y(f(temperatureAt(x))) };
      });
    clipTo(ctx, plot, () => {
      strokePoints(ctx, curve((T) => weakFieldEntropy(T, gap)), tokens.cyan, u(activeKey === "salt" ? 3 : 2));
      strokePoints(ctx, curve((T) => strongFieldEntropy(T, field)), tokens.magenta, u(activeKey === "field" ? 3 : 2), [u(6), u(3)]);
    });
    drawLegend(ctx, tokens, plot, bounds, [
      { text: t("noField"), color: tokens.cyan },
      { text: t("inField"), color: tokens.magenta, dashed: true },
    ]);

    // ---- The staircase: down at one temperature, then colder at one entropy ----
    stairs.forEach((s, i) => {
      const leg = (x0: number, y0: number, x1: number, y1: number, key: string) => {
        ctx.strokeStyle = activeKey === key ? tokens.textBright : tokens.amber;
        ctx.lineWidth = u(activeKey === key ? 3 : 2);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      const x0 = X(s.from);
      const x1 = X(s.to);
      leg(x0, Y(s.high), x0, Y(s.low), "steps");
      leg(x0, Y(s.low), x1, Y(s.low), "ratio");
      if (i === 0) drawDot(ctx, x0, Y(s.high), u(4), tokens.amber);
      drawDot(ctx, x1, Y(s.low), u(i === stairs.length - 1 ? 5 : 3), tokens.amber);
    });
    const end = { x: X(last.to), y: Y(last.low) };
    if (activeKey === "temperature" || last.to === 0)
      drawFocusRing(ctx, end.x, end.y, u(11), last.to === 0 ? tokens.red : tokens.textBright, tokens.scale);
    if (gap > 0) {
      // Where the curve without a field meets absolute zero.
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.9);
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(plot.left, Y(gap), u(5), 0, Math.PI * 2);
      ctx.stroke();
    }
  });

  const real = salt === "real";
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t(last.to === 0 ? "ariaZero" : "aria", { n: stairs.length, T: kelvins(last.to) })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("temperature", { n: stairs.length }), value: kelvins(last.to), color: "var(--color-amber)", guideKey: "temperature" },
              { label: t("ratio"), value: real ? stepRatio(field).toFixed(2) : t("varies"), guideKey: "ratio" },
              { label: t("drop"), value: `${(last.high - last.low).toFixed(3)} R`, guideKey: "drop" },
              { label: t("toMicro"), value: real ? String(stepsDownTo(1e-6, field)) : "—", guideKey: "toMicro" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("steps")} guideKey="steps" value={steps} min={1} max={6} step={1} onChange={setSteps} display={String(steps)} />
          <SceneSlider label={t("field")} guideKey="field" value={field} min={0.03} max={0.25} step={0.01} onChange={setField} display={`${field.toFixed(2)} T`} />
          <ChoiceRow
            guideKey="salt"
            label={t("salt")}
            options={[{ key: "real", label: t("real") }, { key: "imagined", label: t("imagined") }]}
            value={salt}
            onChange={setSalt}
          />
          <ChoiceRow
            guideKey="axis"
            label={t("axis")}
            options={[{ key: "linear", label: t("linear") }, { key: "log", label: t("log") }]}
            value={axis}
            onChange={setAxis}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
