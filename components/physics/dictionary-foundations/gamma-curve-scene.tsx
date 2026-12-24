"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { SceneReadout, SceneSlider, drawFocusRing, drawLabel, useSceneHover } from "@/components/physics/_shared";
import { TermFigureCards, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { LinkedRow, dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { formatSi } from "@/lib/physics/format-si";
import { MOUNT_WASHINGTON, clockLag, gammaExcess } from "@/lib/physics/relativity/foundation-term-figures";

const TOP = 11;
/** Lithium ions in the ring at Darmstadt (2014), and the muons of Frisch and Smith with their measured factor. */
const IONS = 0.338;
const MUONS = { beta: Math.sqrt(1 - 1 / MOUNT_WASHINGTON.gamma ** 2), gamma: 8.8, error: 0.8 };

/** The Lorentz factor against speed, its low-speed approximation, and two measured points. */
export function GammaCurveScene() {
  const t = useTranslations("scenes.gammaCurve");
  const figure = useTermFigure({ ratio: 0.56, maxHeight: 380, minHeight: 290 });
  const { canvasRef, tokens, width, height, u } = figure;
  const [beta, setBeta] = useState(0.6);
  const g = 1 + gammaExcess(beta);
  const lag = clockLag(beta, 3600);
  const full = (b: number) => (b >= 1 ? 1e3 : 1 + gammaExcess(b));
  const slow = (b: number) => 1 + (b * b) / 2;
  const plot = makePlot({ left: u(44), right: width - u(26), top: u(30), bottom: height - u(42) }, [0, 1], [0, TOP]);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!plot.inside(x, y)) return null;
    const b = plot.xAt(x);
    if (Math.hypot(x - plot.x(MUONS.beta), y - plot.y(MUONS.gamma)) < u(10)) return "muons";
    if (Math.hypot(x - plot.x(IONS), y - plot.y(full(IONS))) < u(10)) return "ions";
    if (b > 0.4 && Math.abs(y - plot.y(slow(b))) < u(6)) return "approximation";
    return "gamma";
  });

  useDrawing(figure, (pen) => {
    const { ctx, bounds } = pen;
    drawFrame(pen, plot, {
      xTicks: [0, 0.2, 0.4, 0.6, 0.8, 1],
      yTicks: [0, 1, 2, 4, 6, 8, 10],
      xTitle: t("xTitle"),
      yTitle: t("yTitle"),
      direction: "inherit",
    });
    drawCurve(pen, plot, slow, { color: tokens.textDim, width: u(activeKey === "approximation" ? 3 : 1.5), dash: [u(5), u(4)] });
    drawCurve(pen, plot, full, { color: tokens.cyan, width: u(activeKey === "gamma" ? 3.2 : 2.2), samples: 900, to: 0.9999 });
    // Measured: the bar shows the error given by the authors
    const mx = plot.x(MUONS.beta);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.5);
    line(ctx, mx, plot.y(MUONS.gamma - MUONS.error), mx, plot.y(MUONS.gamma + MUONS.error));
    dot(ctx, mx, plot.y(MUONS.gamma), u(4), tokens.bg1, tokens.amber, u(2));
    dot(ctx, plot.x(IONS), plot.y(full(IONS)), u(4), tokens.bg1, tokens.amber, u(2));
    const name = { bounds, font: tokens.fontHudSmall, color: tokens.amber, direction: "inherit" as const, plate: tokens.bg1, scale: tokens.scale };
    drawLabel(ctx, t("muons"), mx - u(9), plot.y(MUONS.gamma), { ...name, align: "right" });
    drawLabel(ctx, t("ions"), plot.x(IONS), plot.y(full(IONS)) - u(18), { ...name, align: "center" });
    if (activeKey === "muons") drawFocusRing(ctx, mx, plot.y(MUONS.gamma), u(9), tokens.amber, tokens.scale);
    if (activeKey === "ions") drawFocusRing(ctx, plot.x(IONS), plot.y(full(IONS)), u(9), tokens.amber, tokens.scale);
    dot(ctx, plot.x(beta), plot.y(g), u(5.5), tokens.magenta);
    if (activeKey === "shown" || activeKey === "behind" || activeKey === "speed") {
      drawFocusRing(ctx, plot.x(beta), plot.y(g), u(11), tokens.magenta, tokens.scale);
    }
    if (pointer && activeKey === "gamma" && plot.inside(pointer.x, pointer.y)) {
      const b = Math.min(0.995, plot.xAt(pointer.x));
      drawProbe(pen, plot, b, full(b), tokens.cyan, b.toFixed(2), full(b).toFixed(2));
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: "γ", value: g.toFixed(3), color: "var(--color-cyan)", guideKey: "gamma" },
            { label: t("shown"), value: `${(60 / g).toFixed(1)} min`, color: "var(--color-magenta)", guideKey: "shown" },
            { label: t("behind"), value: beta === 0 ? "0" : lag >= 60 ? `${(lag / 60).toFixed(1)} min` : formatSi(lag, "s"), guideKey: "behind" },
          ]}
        />
      }
    >
      <SceneSlider label="v/c" ariaLabel={t("speed")} guideKey="speed" value={beta} min={0} max={0.995} step={0.005} onChange={setBeta} display={beta.toFixed(3)} />
      <LinkedRow guideKey="speed">
        {[0.1, 0.6, 0.8, 0.995].map((b) => (
          <Button key={b} active={beta === b} aria-pressed={beta === b} onClick={() => setBeta(b)}>
            {`${b} c`}
          </Button>
        ))}
      </LinkedRow>
    </TermFigureCards>
  );
}
