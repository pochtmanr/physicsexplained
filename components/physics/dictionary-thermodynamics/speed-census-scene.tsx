"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { maxwellBoltzmannSpeed } from "@/lib/physics/thermodynamics/distributions";
import { CENSUS, MASS, censusCounts, censusSpeeds, speedShare } from "@/lib/physics/thermodynamics/dictionary-m5-3";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { ChoiceRow } from "./m14-choice-row";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, ticks } from "./m53-kit";

const WIDTHS = [50, 100, 200] as const;
/** Top of the vertical axis, in percent, and its step, for each width of range. */
const AXIS = { 50: [14, 4], 100: [26, 5], 200: [46, 10] } as const;
const X_TICKS = ticks(0, CENSUS.vMax, 400);
const M = MASS["N₂"];

/**
 * Maxwell–Boltzmann distribution, dictionary figure: simulated nitrogen
 * molecules sorted by speed into ranges. The bars are counted, the curve is
 * the law; the more molecules, the closer they agree.
 */
export function SpeedCensusScene() {
  const t = useTranslations("scenes.speedCensus");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56, maxHeight: 400, minHeight: 320, initialWidth: 640, fullView: "fill",
  });
  const [size, setSize] = useState(0);
  const [bin, setBin] = useState<"50" | "100" | "200">("100");
  const [speed, setSpeed] = useState(425);
  const n = CENSUS.sizes[size];
  const w = Number(bin) as (typeof WIDTHS)[number];
  const speeds = useMemo(() => censusSpeeds(n), [n]);
  const counts = useMemo(() => censusCounts(speeds, w), [speeds, w]);
  const index = Math.floor(speed / w);
  const expected = n * speedShare(index * w, (index + 1) * w, CENSUS.T, M);

  const u = (v: number) => v * tokens.scale;
  const [yMax, yStep] = AXIS[w];
  const plot: Plot = { left: u(38), right: width - u(14), top: u(30), bottom: height - u(40), x: [0, CENSUS.vMax], y: [0, yMax] };
  const law = (v: number) => 100 * w * maxwellBoltzmannSpeed(v, CENSUS.T, M);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const v = ((x - plot.left) / (plot.right - plot.left)) * CENSUS.vMax;
    if (Math.abs(y - toY(plot, law(v))) < u(9)) return "expected";
    return Math.floor(v / w) === index ? "counted" : "molecules";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawGraphFrame(ctx, tokens, plot, {
      bounds, xTicks: X_TICKS, yTicks: ticks(0, Math.floor(yMax / yStep) * yStep, yStep), yName: t("shareAxis"), xName: t("speedAxis"),
    });
    counts.forEach((c, i) => {
      if (c === 0) return;
      const chosen = i === index;
      const [x0, x1] = [toX(plot, i * w), toX(plot, (i + 1) * w)];
      const y = Math.max(plot.top, toY(plot, (100 * c) / n));
      const color = chosen ? tokens.amber : tokens.cyan;
      const on = activeKey === (chosen ? "counted" : "molecules");
      ctx.fillStyle = hexToRgba(color, on ? 0.75 : chosen ? 0.6 : 0.35);
      ctx.fillRect(x0 + 1, y, x1 - x0 - 2, plot.bottom - y);
      if (chosen) {
        ctx.strokeStyle = color;
        ctx.lineWidth = u(1.75);
        ctx.strokeRect(x0 + 1, y, x1 - x0 - 2, plot.bottom - y);
      }
    });
    drawCurve(ctx, plot, law, { stroke: tokens.magenta, width: u(activeKey === "expected" ? 3.6 : 2.2) });
  });

  const count = (x: number) => Math.round(x).toLocaleString("en-US");
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("range"), value: `${index * w}–${(index + 1) * w} m/s`, guideKey: "range" },
            { label: t("counted"), value: `${count(counts[index])} / ${count(n)}`, color: "var(--color-amber)", guideKey: "counted" },
            { label: t("expected"), value: expected < 10 ? expected.toFixed(1) : count(expected), color: "var(--color-magenta)", guideKey: "expected" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("molecules")} guideKey="molecules" value={size} min={0} max={CENSUS.sizes.length - 1} step={1}
          onChange={setSize} display={count(n)}
        />
        <SceneSlider label={t("speed")} guideKey="speed" value={speed} min={0} max={1575} step={25} onChange={setSpeed} display={`${speed} m/s`} />
        <ChoiceRow
          guideKey="width" label={t("width")} value={bin} onChange={setBin}
          options={WIDTHS.map((x) => ({ key: String(x) as "50" | "100" | "200", label: `${x} m/s` }))}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
