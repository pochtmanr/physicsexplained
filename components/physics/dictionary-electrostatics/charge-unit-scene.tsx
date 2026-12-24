"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { DROP_CHARGES, unitMisfit } from "@/lib/physics/charge-and-balance";

/** Everything here is in units of 10⁻¹⁹ C. */
const CHARGES = DROP_CHARGES.map((q) => q * 1e19);
const FROM = 24;
const TO = 42;
const MIN = 0.7;
const MAX = 3.4;
const misfit = (u: number) => unitMisfit(u, CHARGES);

/** Eight charges measured on one oil drop, against the multiples of a trial unit. Static. */
export function ChargeUnitScene() {
  const t = useTranslations("scenes.chargeUnit");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72, maxHeight: 450, minHeight: 390, initialWidth: 640, fullView: "fill",
  });
  const [unit, setUnit] = useState(1.3);

  const u = (n: number) => n * tokens.scale;
  const left = u(44);
  const right = width - u(18);
  const rulerTop = u(30);
  const rulerBottom = height * 0.36;
  const ruler = makePlot({ left, right, top: rulerTop, bottom: rulerBottom }, [FROM, TO], [0, 1]);
  const plot = makePlot({ left, right, top: rulerBottom + u(74), bottom: height - u(42) }, [MIN, MAX], [0, 1.4]);
  const rowY = (rulerTop + rulerBottom) / 2;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) return "misfit";
    if (y < rulerTop || y > rulerBottom + u(8)) return null;
    return CHARGES.some((q) => Math.hypot(ruler.x(q) - x, rowY - y) < u(10)) ? "charges" : "unit";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const pen = { ctx, tokens, bounds };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center" } as const;

    // ── Upper part: the ladder of whole multiples and the measured charges.
    drawLabel(ctx, t("rulerTitle"), left, rulerTop - u(16), {
      bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit",
    });
    const strong = activeKey === "unit";
    let lastRight = -Infinity;
    for (let n = Math.ceil(FROM / unit); n * unit <= TO; n++) {
      const x = ruler.x(n * unit);
      ctx.strokeStyle = hexToRgba(tokens.amber, strong ? 0.95 : 0.55);
      ctx.lineWidth = strong ? u(1.5) : 1;
      line(ctx, x, rulerTop, x, rulerBottom);
      if (x - lastRight > u(18)) {
        drawLabel(ctx, String(n), x, rulerBottom + u(10), { ...small, color: tokens.amber });
        lastRight = x;
      }
    }
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    line(ctx, left, rowY, right, rowY);
    for (const q of CHARGES) {
      const nearest = Math.round(q / unit) * unit;
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(3);
      line(ctx, ruler.x(nearest), rowY, ruler.x(q), rowY);
      dot(ctx, ruler.x(q), rowY, u(activeKey === "charges" ? 7 : 5), tokens.cyan, tokens.bg1, u(1));
    }
    drawLabel(ctx, t("multiples"), left, rulerBottom + u(27), {
      bounds, color: tokens.amber, font: tokens.fontHudSmall, direction: "inherit",
    });

    // ── Lower part: the misfit for every trial unit.
    drawFrame(pen, plot, {
      xTicks: [1, 1.5, 2, 2.5, 3],
      yTicks: [0, 0.5, 1],
      xText: (v) => v.toFixed(1),
      yText: (v) => v.toFixed(1),
      xTitle: t("unitAxis"),
      yTitle: t("misfitAxis"),
      direction: "inherit",
    });
    drawCurve(pen, plot, misfit, { color: tokens.cyan, width: u(activeKey === "misfit" ? 2.5 : 1.5), samples: 900 });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(4), u(3)]);
    line(ctx, plot.x(unit), plot.top, plot.x(unit), plot.bottom);
    ctx.setLineDash([]);
    dot(ctx, plot.x(unit), plot.y(misfit(unit)), u(5.5), tokens.amber, tokens.bg1, u(1.5));
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const at = plot.xAt(pointer.x);
      drawProbe(pen, plot, at, misfit(at), tokens.cyan, at.toFixed(2), misfit(at).toFixed(2));
    }
  });

  return (
    <FigureShell
      {...{ containerRef, canvasRef, width, height }}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("unit"), value: `${unit.toFixed(2)} × 10⁻¹⁹ C`, color: "var(--color-amber)", guideKey: "unit" },
            { label: t("misfit"), value: misfit(unit).toFixed(2), color: "var(--color-cyan)", guideKey: "misfit" },
            { label: t("counts"), value: CHARGES.map((q) => Math.round(q / unit)).join(" "), guideKey: "charges" },
          ]}
        />
      }
    >
      <SceneSlider label={t("unit")} guideKey="unit" value={unit} min={MIN} max={MAX} step={0.01}
        onChange={setUnit} display={unit.toFixed(2)} />
    </FigureShell>
  );
}
