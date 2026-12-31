"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { reachAbove, type ReachFluid } from "@/lib/physics/thermodynamics/dictionary-m7-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX, tenTo } from "./m43-kit";
import { drawCurve } from "./m53-kit";
import { lengthText } from "./m61-kit";

const FLUIDS: readonly ReachFluid[] = ["co2", "xenon"];
/** Things to measure the patches against, m. The molecule is the kinetic diameter of CO₂, 0.33 nm. */
const RULERS = [["molecule", 0.33e-9], ["virus", 100e-9], ["light", 550e-9]] as const;
const [HOT, COLD] = [2, -4];

/** 100 → "100 K", 0.01 → "10 mK", 0.0001 → "0.1 mK". */
const kelvins = (dT: number) => (dT >= 0.995 ? `${Number(dT.toPrecision(2))} K` : `${Number((dT * 1000).toPrecision(2))} mK`);

/**
 * Correlation length, dictionary figure: its size in a real fluid on the way to
 * the critical temperature, on logarithmic axes, beside things of known size.
 */
export function CorrelationReachScene() {
  const t = useTranslations("scenes.correlationReach");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.62, maxHeight: 440, minHeight: 340, initialWidth: 640, fullView: "fill" });
  const [fluid, setFluid] = useState<ReachFluid>("co2");
  // The slider runs towards the critical point: 0 is 100 K away, 6 is 0.1 mK away.
  const [approach, setApproach] = useState(2);
  const dT = 10 ** (HOT - approach);
  const xi = reachAbove(fluid, dT);
  const theory = reachAbove(fluid, dT, "meanField");

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(54), right: width - u(14), top: u(32), bottom: height - u(42), x: [0, HOT - COLD], y: [-10, -5.5] };
  const line = (theoryOf: "measured" | "meanField") => (a: number) => Math.log10(reachAbove(fluid, 10 ** (HOT - a), theoryOf));
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const at = fromX(plot, x);
    if (Math.abs(y - toY(plot, line("measured")(at))) < u(9)) return "xi";
    return Math.abs(y - toY(plot, line("meanField")(at))) < u(9) ? "theory" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const xText = ["100 K", "", "1 K", "", "10 mK", "", "0.1 mK"];
    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: xText.map((text, at) => ({ at, text })).filter((k) => k.text !== ""),
      yTicks: [-10, -9, -8, -7, -6].map((at) => ({ at, text: { "-10": "0.1 nm", "-9": "1 nm", "-8": "10 nm", "-7": "100 nm", "-6": "1 µm" }[String(at)] ?? tenTo(at) })),
      title: t("yAxis"), xTitle: t("xAxis"),
    });
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale, direction: "inherit" } as const;
    drawCurve(ctx, plot, line("meanField"), { stroke: tokens.textDim, width: u(activeKey === "theory" ? 2.8 : 1.5), dash: [u(6), u(4)] });
    drawCurve(ctx, plot, line("measured"), { stroke: tokens.amber, width: u(activeKey === "xi" ? 3.4 : 2.4) });
    for (const [key, size] of RULERS) {
      const y = toY(plot, Math.log10(size));
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(2), u(4)]);
      strokeLine(ctx, plot.left, y, plot.right, y);
      ctx.setLineDash([]);
      // The curve is low where it starts and high where it ends, so the names keep to the free side.
      if (key === "molecule") drawLabel(ctx, t(key), plot.right - u(4), y - u(9), { ...small, color: tokens.mint, align: "right" });
      else drawLabel(ctx, t(key), plot.left + u(6), y - u(9), { ...small, color: tokens.mint });
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "approach" ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    strokeLine(ctx, toX(plot, approach), toY(plot, Math.log10(xi)), toX(plot, approach), plot.bottom);
    ctx.setLineDash([]);
    hollowDot(ctx, toX(plot, approach), toY(plot, Math.log10(theory)), u(4.5), tokens.textDim, tokens.bg1, u(2));
    hollowDot(ctx, toX(plot, approach), toY(plot, Math.log10(xi)), u(6), tokens.amber, tokens.bg1, u(2.4));
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { fluid: t(fluid) })}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("xi"), value: lengthText(xi), color: "var(--color-amber)", guideKey: "xi" },
            { label: t("molecules"), value: String(Number((xi / RULERS[0][1]).toPrecision(2))), guideKey: "molecules" },
            { label: t("theory"), value: lengthText(theory), guideKey: "theory" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("approach")} guideKey="approach" value={approach} min={0} max={HOT - COLD} step={0.05} onChange={(v) => setApproach(Math.round(v * 100) / 100)} display={kelvins(dT)} />
        <ChoiceRow guideKey="fluid" label={t("fluid")} options={FLUIDS.map((key) => ({ key, label: t(key) }))} value={fluid} onChange={setFluid} />
      </SceneControlGroup>
    </SceneShell>
  );
}
