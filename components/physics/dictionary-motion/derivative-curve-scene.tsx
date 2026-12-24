"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { CURVES, type CurveId } from "@/lib/physics/dictionary-motion";
import { FigureShell } from "./figure-shell";

const IDS: readonly CurveId[] = ["square", "sine", "exponential", "corner"];
/** Names on the canvas and the buttons: mathematics, the same in every language. */
const NAMES: Readonly<Record<CurveId, { f: string; slope: string }>> = {
  square: { f: "x²", slope: "2x" },
  sine: { f: "sin x", slope: "cos x" },
  exponential: { f: "eˣ", slope: "eˣ" },
  corner: { f: "|x|", slope: "±1" },
};
const STARTS = Object.fromEntries(IDS.map((id) => [id, CURVES[id].start])) as Record<CurveId, number>;

/** A curve above, its derivative below: the slope of one is the height of the other. Static. */
export function DerivativeCurveScene() {
  const t = useTranslations("scenes.derivativeCurve");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.8,
    maxHeight: 460,
    minHeight: 380,
    initialWidth: 600,
    fullView: "fill",
  });
  const [id, setId] = useState<CurveId>("square");
  const [points, setPoints] = useState(STARTS);

  const spec = CURVES[id];
  const x0 = points[id];
  const y0 = spec.f(x0);
  const slope = spec.slope(x0);

  const u = (n: number) => n * tokens.scale;
  const left = u(44);
  const right = width - u(16);
  const plotH = (height - u(26 + 30 + 24)) / 2;
  const upper = makePlot({ left, right, top: u(26), bottom: u(26) + plotH }, spec.x, spec.y);
  const lowerTop = u(26) + plotH + u(30);
  const lower = makePlot({ left, right, top: lowerTop, bottom: lowerTop + plotH }, spec.x, spec.dy);
  const tangentAt = (x: number) => y0 + (slope ?? 0) * (x - x0);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (upper.inside(px, py)) {
      if (Math.hypot(px - upper.x(x0), py - upper.y(y0)) < u(11)) return "point";
      const x = upper.xAt(px);
      const toCurve = Math.abs(py - upper.y(spec.f(x)));
      const toTangent = slope === null ? Infinity : Math.abs(py - upper.y(tangentAt(x)));
      if (Math.min(toCurve, toTangent) > u(9)) return null;
      return toCurve <= toTangent ? "height" : "slope";
    }
    return lower.inside(px, py) ? "derivative" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const pen = { ctx, tokens, bounds };
    const xTicks = niceTicks(spec.x[0], spec.x[1], 6).ticks;

    drawFrame(pen, upper, {
      xTicks,
      yTicks: niceTicks(spec.y[0], spec.y[1], 5).ticks,
      yTitle: `f(x) = ${NAMES[id].f}`,
      yColor: tokens.cyan,
      xNumbers: false,
    });
    drawFrame(pen, lower, {
      xTicks,
      yTicks: niceTicks(spec.dy[0], spec.dy[1], 5).ticks,
      yTitle: `f′(x) = ${NAMES[id].slope}`,
      yColor: tokens.amber,
    });

    // The two graphs share one x: the same line in both, broken at the title between them.
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = activeKey === "point" ? u(1.5) : 1;
    ctx.setLineDash([u(2), u(3)]);
    for (const plot of [upper, lower]) line(ctx, plot.x(x0), plot.top, plot.x(x0), plot.bottom);
    ctx.setLineDash([]);

    drawCurve(pen, upper, spec.f, { color: tokens.cyan, width: u(activeKey === "height" ? 3 : 2) });
    if (slope !== null) {
      drawCurve(pen, upper, tangentAt, {
        color: tokens.amber,
        width: u(activeKey === "slope" ? 3 : 1.75),
        samples: 1,
      });
      // One step across, `slope` steps up: the height of that side is the derivative.
      const xb = x0 + 1 <= spec.x[1] ? x0 + 1 : x0 - 1;
      const yb = tangentAt(xb);
      ctx.save();
      ctx.beginPath();
      ctx.rect(upper.left, upper.top, upper.right - upper.left, upper.bottom - upper.top);
      ctx.clip();
      ctx.strokeStyle = activeKey === "slope" ? tokens.amber : hexToRgba(tokens.amber, 0.6);
      ctx.lineWidth = u(1.25);
      ctx.setLineDash([u(3), u(3)]);
      line(ctx, upper.x(x0), upper.y(y0), upper.x(xb), upper.y(y0));
      line(ctx, upper.x(xb), upper.y(y0), upper.x(xb), upper.y(yb));
      ctx.setLineDash([]);
      ctx.restore();
    }
    dot(ctx, upper.x(x0), upper.y(y0), u(5), tokens.cyan);
    if (activeKey === "point") drawFocusRing(ctx, upper.x(x0), upper.y(y0), u(11), tokens.cyan, tokens.scale);

    // The derivative: one curve, or for |x| two halves with nothing at the corner.
    const style = { color: tokens.amber, width: u(activeKey === "derivative" ? 3 : 2) };
    if (id === "corner") {
      drawCurve(pen, lower, () => -1, { ...style, to: 0, samples: 1 });
      drawCurve(pen, lower, () => 1, { ...style, from: 0, samples: 1 });
      for (const y of [-1, 1]) dot(ctx, lower.x(0), lower.y(y), u(4), tokens.bg1, tokens.amber, u(1.5));
    } else {
      drawCurve(pen, lower, (x) => spec.slope(x)!, style);
    }
    if (slope !== null) dot(ctx, lower.x(x0), lower.y(slope), u(5), tokens.amber);
    else {
      drawLabel(ctx, t("none"), lower.x(x0) + u(10), lower.y(0) - u(12), {
        bounds,
        color: tokens.textBright,
        font: tokens.fontLabel,
        plate: tokens.bg1,
        direction: "inherit",
        scale: tokens.scale,
      });
    }

    if (pointer) {
      if (upper.inside(pointer.x, pointer.y)) {
        const x = upper.xAt(pointer.x);
        drawProbe(pen, upper, x, spec.f(x), tokens.cyan, fixed(x, 2), fixed(spec.f(x), 2));
      } else if (lower.inside(pointer.x, pointer.y)) {
        const x = lower.xAt(pointer.x);
        const d = spec.slope(x);
        if (d !== null) drawProbe(pen, lower, x, d, tokens.amber, fixed(x, 2), fixed(d, 2));
      }
    }
  });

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
            { label: "x", value: fixed(x0, 2), guideKey: "point" },
            { label: t("height"), value: fixed(y0, 2), color: "var(--color-cyan)", guideKey: "height" },
            {
              label: t("slope"),
              value: slope === null ? "—" : fixed(slope, 2),
              color: "var(--color-amber)",
              guideKey: "slope",
            },
          ]}
        />
      }
    >
      <ChoiceRow
        guideKey="curve"
        value={id}
        onChange={setId}
        options={IDS.map((option) => ({ id: option, label: NAMES[option].f }))}
      />
      <SceneSlider
        label="x"
        ariaLabel={t("point")}
        guideKey="point"
        value={x0}
        min={spec.x[0]}
        max={spec.x[1]}
        step={0.1}
        // Whole tenths, so that x = 0 is exactly zero.
        onChange={(next) => setPoints((prev) => ({ ...prev, [id]: Math.round(next * 10) / 10 }))}
        display={fixed(x0, 1)}
      />
    </FigureShell>
  );
}
