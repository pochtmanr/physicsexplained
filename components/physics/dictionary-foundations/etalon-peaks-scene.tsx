"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { TermFigureCards, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { fabryPerotTransmission, finesse, peakWidth, twoBeamBrightness } from "@/lib/physics/two-beam-instruments";

const WAVE = 633;
const FROM = -100;
const TO = 500;
const PASSES = 14;

/** A Fabry–Pérot: light bounces between two mirrors, and the better they reflect, the narrower the peaks. Static. */
export function EtalonPeaksScene() {
  const t = useTranslations("scenes.etalonPeaks");
  const figure = useTermFigure({ ratio: 0.62, maxHeight: 400, minHeight: 390 });
  const { width, height, u, tokens } = figure;
  const [percent, setPercent] = useState(80);
  const [move, setMove] = useState(0);
  const r = percent / 100;

  const split = height * 0.34;
  const plot = makePlot({ left: u(44), right: width - u(16), top: split + u(26), bottom: height - u(44) }, [FROM, TO], [0, 1.08]);
  const through = (d: number) => fabryPerotTransmission(d, WAVE, r);
  const twoBeam = (d: number) => twoBeamBrightness(2 * d, WAVE);
  const a = width * 0.32;
  const b = width * 0.6 + (move / TO) * u(30);
  const top = u(12);
  const step = (split - top - u(14)) / PASSES;

  const { activeKey, pointer } = useSceneHover(figure.canvasRef, (x, y) => {
    if (plot.inside(x, y)) {
      const d = plot.xAt(x);
      return Math.abs(y - plot.y(twoBeam(d))) < Math.abs(y - plot.y(through(d))) ? "twoBeam" : "through";
    }
    if (y > split) return null;
    if (Math.abs(x - a) < u(10) || Math.abs(x - b) < u(10)) return "mirrors";
    return x > a && x < b ? "bounces" : null;
  });

  useDrawing(figure, (pen) => {
    const { ctx } = pen;
    const on = (k: string) => activeKey === k;
    // One ray, drawn aslant so that its crossings can be told apart; each reflection keeps the share R.
    ctx.lineWidth = u(on("bounces") ? 2.6 : 1.8);
    let y = top + u(4);
    ctx.strokeStyle = tokens.amber;
    line(ctx, u(16), y - step * 0.6, a, y);
    for (let i = 0; i < PASSES; i++) {
      const power = r ** i;
      if (power < 0.02) break;
      const [from, to] = i % 2 === 0 ? [a, b] : [b, a];
      ctx.strokeStyle = hexToRgba(tokens.amber, power);
      line(ctx, from, y, to, y + step);
      y += step;
      if (i % 2 === 0) {
        ctx.strokeStyle = hexToRgba(tokens.mint, Math.max(0.12, power));
        line(ctx, b, y, width - u(16), y + step * 0.9);
      }
    }
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("mirrors") ? 6 : 4);
    line(ctx, a, u(6), a, split - u(4));
    line(ctx, b, u(6), b, split - u(4));

    drawFrame(pen, plot, {
      xTicks: [-100, 0, 100, 200, 300, 400, 500],
      yTicks: [0, 0.5, 1],
      xTitle: t("gapAxis"),
      yTitle: t("lightAxis"),
      direction: "inherit",
    });
    drawCurve(pen, plot, twoBeam, { color: tokens.textDim, width: u(on("twoBeam") ? 3 : 1.5), dash: [u(6), u(4)] });
    drawCurve(pen, plot, through, { color: tokens.mint, width: u(on("through") ? 3.4 : 2.4), samples: 900 });
    dot(ctx, plot.x(move), plot.y(through(move)), u(5.5), tokens.mint);
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const d = plot.xAt(pointer.x);
      const f = on("twoBeam") ? twoBeam : through;
      drawProbe(pen, plot, d, f(d), on("twoBeam") ? tokens.textBright : tokens.mint, `${d.toFixed(0)} nm`, f(d).toFixed(2));
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("through"), value: `${(100 * through(move)).toFixed(1)} %`, color: "var(--color-mint)", guideKey: "through" },
            { label: t("width"), value: `${peakWidth(WAVE, r).toPrecision(3)} nm`, guideKey: "width" },
            { label: t("finesse"), value: finesse(r).toPrecision(3), guideKey: "finesse" },
          ]}
        />
      }
    >
      <SceneSlider label={t("mirrors")} guideKey="mirrors" value={percent} min={20} max={98} step={1} onChange={setPercent} display={`${percent} %`} />
      <SceneSlider label={t("move")} guideKey="move" value={move} min={FROM} max={TO} step={1} onChange={setMove} display={`${String(move).replace("-", "−")} nm`} />
    </TermFigureCards>
  );
}
