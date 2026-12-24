"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawFocusRing, drawLabel, useSceneHover } from "@/components/physics/_shared";
import { pointChargeField } from "@/lib/physics/electric-field";
import { formatSi } from "@/lib/physics/format-si";
import { fieldFromLineSymmetry, fieldFromPlaneSymmetry } from "@/lib/physics/gauss";
import { FALLOFF_CHARGE, FALLOFF_LAMBDA, FALLOFF_NEAR, FALLOFF_SIGMA } from "@/lib/physics/field-and-flux-terms";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { Choices, TermFigureCards, useDrawing, useTermFigure } from "./field-terms-kit";

const FIELDS = {
  sheet: () => fieldFromPlaneSymmetry(FALLOFF_SIGMA),
  line: (r: number) => fieldFromLineSymmetry(FALLOFF_LAMBDA, r),
  point: (r: number) => pointChargeField(FALLOFF_CHARGE, r),
} as const;
type Shape = keyof typeof FIELDS;
const SHAPES = Object.keys(FIELDS) as Shape[];
const FAR = 1;

/** How fast a field weakens depends on the shape of the charge: a point, a long line, a wide sheet. */
export function FieldFalloffScene() {
  const t = useTranslations("scenes.fieldFalloff");
  const figure = useTermFigure({ ratio: 0.58, maxHeight: 380, minHeight: 280 });
  const { width, height, u, tokens } = figure;
  const [r, setR] = useState(0.2);
  const [scale, setScale] = useState<"even" | "powers">("even");
  const powers = scale === "powers";
  const lift = powers ? Math.log10 : (v: number) => v;
  const color: Record<Shape, string> = { sheet: tokens.mint, line: tokens.amber, point: tokens.cyan };

  const plot = makePlot(
    { left: u(48), right: width - u(18), top: u(30), bottom: height - u(40) },
    powers ? [FALLOFF_NEAR, FAR] : [0, FAR],
    powers ? [1, 3.1] : [0, 1100],
    powers,
  );
  const from = FALLOFF_NEAR;
  const y = (shape: Shape, at: number) => plot.y(lift(FIELDS[shape](at)));

  const { activeKey, pointer } = useSceneHover(figure.canvasRef, (px, py) => {
    if (!plot.inside(px, py)) return null;
    const at = plot.xAt(px);
    if (at < from) return null;
    return SHAPES.find((s) => Math.abs(py - y(s, at)) < u(10)) ?? (Math.abs(px - plot.x(r)) < u(8) ? "distance" : null);
  });

  useDrawing(figure, (pen) => {
    const { ctx, bounds } = pen;
    drawFrame(pen, plot, {
      xTicks: powers ? [0.1, 0.2, 0.5, 1] : [0, 0.2, 0.4, 0.6, 0.8, 1],
      yTicks: powers ? [1, 2, 3] : [0, 250, 500, 750, 1000],
      yText: powers ? (v) => String(10 ** v) : undefined,
      xTitle: t("distanceAxis"),
      yTitle: "E (N/C)",
      direction: "inherit",
    });
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = activeKey === "distance" ? u(2) : 1;
    ctx.setLineDash([u(3), u(3)]);
    line(ctx, plot.x(r), plot.top, plot.x(r), plot.bottom);
    ctx.setLineDash([]);
    for (const s of SHAPES) {
      drawCurve(pen, plot, (at) => lift(FIELDS[s](Math.max(at, from))), { color: color[s], width: u(activeKey === s ? 3.2 : 2.2), from });
      const at = powers ? 0.62 : 0.72;
      drawLabel(ctx, t(`shapes.${s}`), plot.x(at), y(s, at) - u(11), {
        bounds, color: color[s], font: tokens.fontHudSmall, align: "center", direction: "inherit",
      });
    }
    for (const s of SHAPES) {
      dot(ctx, plot.x(r), y(s, r), u(4.5), color[s]);
      if (activeKey === s) drawFocusRing(ctx, plot.x(r), y(s, r), u(10), color[s], tokens.scale);
    }
    const near = SHAPES.find((s) => s === activeKey);
    if (pointer && near && plot.inside(pointer.x, pointer.y)) {
      const at = Math.max(from, plot.xAt(pointer.x));
      drawProbe(pen, plot, at, lift(FIELDS[near](at)), color[near], `${at.toFixed(2)} m`, FIELDS[near](at).toFixed(0));
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={SHAPES.map((s) => ({
            label: t(`shapes.${s}`),
            value: formatSi(FIELDS[s](r), "N/C"),
            color: `var(--color-${s === "sheet" ? "mint" : s === "line" ? "amber" : "cyan"})`,
            guideKey: s,
          }))}
        />
      }
    >
      <SceneSlider
        label={t("distance")}
        guideKey="distance"
        value={r}
        min={FALLOFF_NEAR}
        max={FAR}
        step={0.05}
        onChange={setR}
        display={`${r.toFixed(2)} m`}
      />
      <Choices
        guideKey="scale"
        label={t("scale")}
        value={scale}
        onChange={setScale}
        options={[
          { value: "even", label: t("scales.even") },
          { value: "powers", label: t("scales.powers") },
        ]}
      />
    </TermFigureCards>
  );
}
