"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { powerOfTen } from "@/lib/physics/thermodynamics/boltzmann-figures";
import { COUNT_EXAMPLES, LIGHT_YEAR, countDigits, writtenLength } from "@/lib/physics/thermodynamics/dictionary-m4-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, drawPoint, tenTo } from "./m43-kit";

const POINTS = COUNT_EXAMPLES.map((e) => ({ ...e, x: Math.log10(countDigits(e.entropy)), y: Math.log10(e.entropy) }));
/** On double logarithmic axes S = k ln 10 × (number of digits) is a straight line. */
const OFFSET = POINTS[0].y - POINTS[0].x;
const ticks = (values: readonly number[]) => values.map((at) => ({ at, text: tenTo(at) }));
const X_TICKS = ticks([0, 5, 10, 15, 20, 25]);
const Y_TICKS = ticks([-20, -15, -10, -5, 0]);

/** The number of arrangements, as short as it can be written. */
function countText(entropy: number): string {
  const digits = countDigits(entropy);
  if (digits < 6) return Math.round(10 ** digits).toLocaleString("en-US");
  if (digits < 300) return powerOfTen(10 ** digits);
  return `10^(${digits < 1e4 ? Math.round(digits).toLocaleString("en-US") : powerOfTen(digits)})`;
}

/**
 * Boltzmann entropy formula, dictionary figure: entropy against the number of
 * digits in the number of arrangements, from one coin to a mole of argon.
 */
export function ArrangementScaleScene() {
  const t = useTranslations("scenes.arrangementScale");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 420, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [index, setIndex] = useState(2);
  const chosen = POINTS[index];

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(46), right: width - u(16), top: u(32), bottom: height - u(40), x: [-1, 26], y: [-24, 3] };
  const nearest = (x: number, y: number) => {
    const best = POINTS.map((p, i) => ({ i, d: Math.hypot(toX(plot, p.x) - x, toY(plot, p.y) - y) })).sort((a, b) => a.d - b.d)[0];
    return best.d < u(14) ? best.i : null;
  };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (nearest(x, y) !== null) return "example";
    return inPlot(plot, x, y) ? "entropy" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, { bounds, xTicks: X_TICKS, yTicks: Y_TICKS, title: t("entropyAxis"), xTitle: t("digitsAxis") });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "entropy" ? 3.2 : 2);
    strokeLine(ctx, toX(plot, -1), toY(plot, OFFSET - 1), toX(plot, 25.4), toY(plot, OFFSET + 25.4));
    POINTS.forEach((p, i) => {
      if (i !== index) hollowDot(ctx, toX(plot, p.x), toY(plot, p.y), u(4), tokens.textDim, tokens.bg1, u(1.6));
    });
    drawPoint(ctx, tokens, plot, chosen.x, chosen.y, tokens.mint, activeKey === "example" || activeKey === "count");
    const under = pointer ? nearest(pointer.x, pointer.y) : null;
    if (under !== null) drawPlate(ctx, tokens, plot, POINTS[under].x, POINTS[under].y, t(`examples.${POINTS[under].id}`), tokens.mint, bounds);
  });

  const length = writtenLength(chosen.entropy);
  const lengthText =
    length < 0.01 ? `${(length * 1000).toFixed(0)} mm`
      : length < 1 ? `${(length * 100).toFixed(0)} cm`
        : length < 1000 ? `${length.toFixed(1)} m`
          : length < LIGHT_YEAR ? `${(Math.round(length / 1e5) * 100).toLocaleString("en-US")} km`
            : t("lightYears", { n: (Math.round(length / LIGHT_YEAR / 1000) * 1000).toLocaleString("en-US") });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("count"), value: countText(chosen.entropy), color: "var(--color-mint)", guideKey: "count" },
            { label: t("entropy"), value: `${chosen.entropy < 0.01 ? powerOfTen(chosen.entropy, 2) : chosen.entropy.toPrecision(3)} J/K`, color: "var(--color-amber)", guideKey: "entropy" },
            { label: t("written"), value: lengthText, guideKey: "written" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("example")} guideKey="example" value={index} min={0} max={POINTS.length - 1} step={1} onChange={setIndex} display={t(`examples.${chosen.id}`)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
