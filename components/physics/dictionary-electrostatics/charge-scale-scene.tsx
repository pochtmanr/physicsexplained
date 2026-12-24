"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { chargeForForce, chargesIn, forceAtOneMetre } from "@/lib/physics/charge-and-balance";
import { ELEMENTARY_CHARGE } from "@/lib/physics/constants";
import { formatPow } from "@/lib/physics/format-pow";

const MIN = -19;
const MAX = 6;
const sup = (n: number) =>
  String(n).replace(/-/g, "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]);
const power = (v: number) => (v === 0 ? "1" : `10${sup(v)}`);

/** Charges that occur, C. The shock is 100 pF at 5 kV; the battery 3692 mAh; the car battery 60 Ah. */
const MARKS = [
  ["electron", ELEMENTARY_CHARGE], ["shock", 5e-7], ["lightning", 20], ["phone", 13291], ["car", 216000],
] as const;
/** Weight of a 70 kg person, N. */
const PERSON = 687;

/** Charges from one electron to a car battery, and the force between two such charges a metre apart. Static. */
export function ChargeScaleScene() {
  const t = useTranslations("scenes.chargeScale");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.74, maxHeight: 460, minHeight: 410, initialWidth: 640, fullView: "fill",
  });
  /** Power of ten of the charge. */
  const [exp, setExp] = useState(0);
  const q = 10 ** exp;
  const force = forceAtOneMetre(q);

  const u = (n: number) => n * tokens.scale;
  const left = u(52);
  const right = width - u(22);
  const rowH = u(19);
  const ladderTop = u(30);
  const axisY = ladderTop + MARKS.length * rowH;
  const ladder = makePlot({ left, right, top: ladderTop, bottom: axisY }, [-19.5, 6], [0, 1]);
  const plot = makePlot({ left, right, top: axisY + u(46), bottom: height - u(42) }, [-19.5, 6], [-30, 22]);
  const logForce = (e: number) => Math.log10(forceAtOneMetre(10 ** e));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) return Math.abs(y - plot.y(Math.log10(PERSON))) < u(7) ? "person" : "force";
    return y > ladderTop && y < axisY + u(20) ? "marks" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const pen = { ctx, tokens, bounds };
    const ticks = width < u(480) ? [-18, -12, -6, 0, 6] : [-18, -15, -12, -9, -6, -3, 0, 3, 6];

    drawLabel(ctx, t("ladderTitle"), left, ladderTop - u(16), {
      bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit",
    });
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.axes;
    line(ctx, left, axisY, right, axisY);
    MARKS.forEach(([key, value], i) => {
      const x = ladder.x(Math.log10(value));
      const y = ladderTop + (i + 0.5) * rowH;
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      line(ctx, x, y, x, axisY);
      dot(ctx, x, y, u(activeKey === "marks" ? 5 : 3.5), tokens.cyan);
      const leftOf = x > (left + right) / 2;
      drawLabel(ctx, t(key), x + (leftOf ? -1 : 1) * u(9), y, {
        bounds, color: tokens.textBright, font: tokens.fontHud, align: leftOf ? "right" : "left", direction: "inherit",
      });
    });

    drawFrame(pen, plot, {
      xTicks: ticks,
      yTicks: [-24, -12, 0, 12],
      xText: power,
      yText: power,
      xTitle: t("chargeAxis"),
      yTitle: t("forceAxis"),
      direction: "inherit",
    });
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "person" ? 2.5 : 1);
    ctx.setLineDash([u(5), u(4)]);
    const personY = plot.y(Math.log10(PERSON));
    line(ctx, plot.left, personY, plot.right, personY);
    ctx.setLineDash([]);
    drawLabel(ctx, t("person"), plot.left + u(6), personY - u(9), {
      bounds, color: tokens.mint, font: tokens.fontHudSmall, direction: "inherit",
    });
    drawCurve(pen, plot, logForce, { color: tokens.cyan, width: u(activeKey === "force" ? 3 : 2), samples: 2 });
    dot(ctx, plot.x(Math.log10(chargeForForce(PERSON))), personY, u(3.5), tokens.mint);

    // The chosen charge, through both parts.
    const x = plot.x(exp);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "charge" ? 2.5 : 1.25);
    line(ctx, x, ladderTop, x, axisY);
    line(ctx, x, plot.y(logForce(exp)), x, plot.bottom);
    dot(ctx, x, plot.y(logForce(exp)), u(5.5), tokens.amber, tokens.bg1, u(1.5));
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const at = plot.xAt(pointer.x);
      drawProbe(pen, plot, at, logForce(at), tokens.cyan, `${formatPow(10 ** at, 2)} C`, `${formatPow(10 ** logForce(at), 1)} N`);
    }
  });

  return (
    <FigureShell
      {...{ containerRef, canvasRef, width, height }}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("charge"), value: `${formatPow(q)} C`, color: "var(--color-amber)", guideKey: "charge" },
            { label: t("electrons"), value: formatPow(chargesIn(q)), guideKey: "electrons" },
            { label: t("force"), value: `${formatPow(force)} N`, color: "var(--color-cyan)", guideKey: "force" },
          ]}
        />
      }
    >
      <SceneSlider label={t("charge")} guideKey="charge" value={exp} min={MIN + 0.25} max={MAX} step={0.25}
        onChange={setExp} display={`${formatPow(q, 2)} C`} />
    </FigureShell>
  );
}
