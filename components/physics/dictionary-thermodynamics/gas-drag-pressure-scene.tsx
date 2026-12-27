"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  DRAG_RANGE, lengthText, nitrogenPath, nitrogenViscosity, plateDrag, pressureText, scientific, tenPower,
} from "@/lib/physics/thermodynamics/dictionary-m5-2";
import { numberDensity } from "@/lib/physics/thermodynamics/mean-free-path";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawCurve, drawPlate, drawPoint, fromX } from "./m43-kit";

const TOP = 30;
/** What Maxwell covered in 1866: from half an inch to 30 inches of mercury, Pa. */
const MAXWELL = [1693, 101600] as const;
const GAPS = { "0.1 mm": 1e-4, "1 mm": 1e-3, "1 cm": 1e-2 } as const;
type Gap = keyof typeof GAPS;

/**
 * Kinetic theory, dictionary figure: the drag that nitrogen at 300 K puts
 * between two plates, from near vacuum to 300 bar. The flat middle is the
 * prediction that surprised Maxwell.
 */
export function GasDragPressureScene() {
  const t = useTranslations("scenes.gasDragPressure");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 310, initialWidth: 640, fullView: "fill",
  });
  const [log, setLog] = useState(5);
  const [gapKey, setGapKey] = useState<Gap>("1 mm");
  const gap = GAPS[gapKey];
  const pressure = 10 ** log;
  const drag = plateDrag(pressure, gap);
  const path = nitrogenPath(pressure);

  const u = (n: number) => n * tokens.scale;
  const [from, to] = DRAG_RANGE.map(Math.log10) as [number, number];
  const plot: Plot = { left: u(30), right: width - u(16), top: u(32), bottom: height - u(40), x: [from, to], y: [0, TOP] };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    if (Math.abs(y - toY(plot, plateDrag(10 ** fromX(plot, x), gap))) <= u(10)) return "drag";
    if (Math.abs(x - toX(plot, log)) <= u(7)) return "pressure";
    const at = 10 ** fromX(plot, x);
    return at >= MAXWELL[0] && at <= MAXWELL[1] ? "maxwell" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- The range of Maxwell's experiment ----
    const [m0, m1] = MAXWELL.map((p) => toX(plot, Math.log10(p))) as [number, number];
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "maxwell" ? 0.3 : 0.15);
    ctx.fillRect(m0, plot.top, m1 - m0, plot.bottom - plot.top);
    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: [-2, 0, 2, 4, 6].map((at) => ({ at, text: tenPower(at) })),
      yTicks: [0, 10, 20, 30].map((at) => ({ at, text: String(at) })),
      title: t("dragAxis"),
      xTitle: t("pressureAxis"),
    });
    drawLabel(ctx, t("maxwell"), (m0 + m1) / 2, plot.top + u(12), {
      bounds, font: tokens.fontHudSmall, color: tokens.amber, align: "center", direction: "inherit",
    });

    ctx.strokeStyle = tokens.cyan;
    ctx.lineJoin = "round";
    ctx.lineWidth = u(activeKey === "drag" ? 3.6 : 2.4);
    drawCurve(ctx, plot, from, to, (x) => plateDrag(10 ** x, gap));
    // Where the free path is as long as the gap.
    const meet = Math.log10(nitrogenPath(1) / gap);
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "path" || activeKey === "gap" ? 2.4 : 1.2);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, toX(plot, meet), plot.bottom, toX(plot, meet), toY(plot, 22));
    ctx.setLineDash([]);
    drawLabel(ctx, t("meet"), toX(plot, meet), toY(plot, 22) - u(8), {
      bounds, font: tokens.fontHudSmall, color: tokens.mint, align: "center", direction: "inherit",
    });
    drawPoint(ctx, tokens, plot, log, drag, tokens.cyan, activeKey === "pressure");
    if (pointer && activeKey === "drag") {
      const at = fromX(plot, pointer.x);
      const y = plateDrag(10 ** at, gap);
      drawPlate(ctx, tokens, plot, at, y, `${pressureText(10 ** at)} · ${y.toFixed(1)}`, tokens.cyan, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("drag"), value: `${drag < 1 ? drag.toFixed(2) : drag.toFixed(1)} µPa·s`, color: "var(--color-cyan)", guideKey: "drag" },
            { label: t("viscosity"), value: `${nitrogenViscosity(pressure).toFixed(1)} µPa·s`, guideKey: "viscosity" },
            { label: t("crowd"), value: `${scientific(numberDensity(pressure, 300) / 1e6)} /cm³`, guideKey: "crowd" },
            { label: t("path"), value: lengthText(path), color: "var(--color-mint)", guideKey: "path" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("pressure")} guideKey="pressure" value={log} min={-2} max={7.4} step={0.1} onChange={setLog} display={pressureText(pressure)} />
        <ChoiceRow guideKey="gap" label={t("gap")} options={(Object.keys(GAPS) as Gap[]).map((key) => ({ key, label: key }))} value={gapKey} onChange={setGapKey} />
      </SceneControlGroup>
    </SceneShell>
  );
}
