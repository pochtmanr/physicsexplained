"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  SceneFrame, dot, drawPlot, inside, makePlot, probe, trace,
} from "@/components/physics/dictionary-motion/friction-drag-kit";
import { formatSi } from "@/lib/physics/format-si";
import { ATMOSPHERE_KPA, MODEL_MINIMUM_PD, airBreakdownField, airBreakdownVoltage } from "@/lib/physics/gas-breakdown";

const { log10 } = Math;
/** Log10 of pressure × gap, kPa·cm, and of volts. */
const X_RANGE: readonly [number, number] = [log10(0.04), log10(300)];
const Y_RANGE: readonly [number, number] = [2, 5];
const PRESSURE: readonly [number, number] = [log10(0.1), log10(ATMOSPHERE_KPA)];
const GAP_MM: readonly [number, number] = [-2, log10(20)];

const curve = (x: number) => {
  const v = airBreakdownVoltage(10 ** x);
  return Number.isFinite(v) ? log10(v) : 9;
};

/** Three significant figures; whole numbers from 1000 up, where toPrecision would write 1.00e+3. */
const threeFigures = (v: number) => (v >= 999.5 ? String(Math.round(v)) : v.toPrecision(3));

/** Breakdown voltage of air between flat plates against pressure × gap, both scales in powers of ten. Static. */
export function PaschenCurveScene() {
  const t = useTranslations("scenes.paschenCurve");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 420, minHeight: 320, initialWidth: 640, fullView: "fill",
  });
  const [logP, setLogP] = useState<number>(PRESSURE[1]);
  const [logGap, setLogGap] = useState(1);

  const pressure = 10 ** logP;
  const gapCm = 10 ** logGap / 10;
  const pd = pressure * gapCm;
  const voltage = airBreakdownVoltage(pd);
  const reached = Number.isFinite(voltage) && voltage < 1e5;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const plot = makePlot({ left: u(58), right: width - u(16), top: u(30), bottom: height - u(42) }, X_RANGE, Y_RANGE);
  const lowest = log10(MODEL_MINIMUM_PD);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inside(plot, x, y)) return null;
    const at = plot.xAt(x);
    if (Math.abs(plot.y(curve(at)) - y) < u(14)) {
      return Math.hypot(x - plot.x(lowest), y - plot.y(curve(lowest))) < u(16) ? "minimum" : "curve";
    }
    return at < lowest ? "few" : "many";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit", scale, align: "center" } as const;

    const x0 = plot.x(lowest);
    ctx.fillStyle = hexToRgba(tokens.magenta, activeKey === "few" ? 0.18 : 0.08);
    ctx.fillRect(plot.left, plot.top, x0 - plot.left, plot.bottom - plot.top);
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "many" ? 0.14 : 0.05);
    ctx.fillRect(x0, plot.top, plot.right - x0, plot.bottom - plot.top);
    drawPlot(ctx, tokens, plot, {
      xTicks: [[-1, "0.1"], [0, "1"], [1, "10"], [2, "100"]],
      yTicks: [[2, "100 V"], [3, "1 kV"], [4, "10 kV"], [5, "100 kV"]],
      xTitle: t("productAxis"), yTitle: t("voltageAxis"), bounds,
    });
    // On two rows: side by side they would run into each other on a phone
    drawLabel(ctx, t("fewLabel"), plot.left + u(6), plot.bottom - u(12), { ...small, align: "left" });
    drawLabel(ctx, t("manyLabel"), plot.right - u(8), plot.bottom - u(34), { ...small, align: "right" });

    trace(ctx, plot, curve, X_RANGE, { color: tokens.cyan, width: u(activeKey === "curve" ? 3.6 : 2.6) });
    dot(ctx, x0, plot.y(curve(lowest)), u(activeKey === "minimum" ? 6 : 4), tokens.amber);
    drawLabel(ctx, formatSi(airBreakdownVoltage(MODEL_MINIMUM_PD), "V"), x0, plot.y(curve(lowest)) + u(16), {
      bounds, font: tokens.fontHud, color: tokens.amber, direction: "ltr", scale, align: "center",
    });

    // This gap: a mark on the curve, or on the edge of the graph when it is off the scale
    const xNow = plot.x(Math.max(X_RANGE[0], Math.min(X_RANGE[1], log10(pd))));
    const yNow = reached ? plot.y(log10(voltage)) : plot.top;
    ctx.strokeStyle = hexToRgba(tokens.textBright, 0.45);
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    ctx.moveTo(xNow, plot.bottom);
    ctx.lineTo(xNow, yNow);
    ctx.stroke();
    ctx.setLineDash([]);
    dot(ctx, xNow, yNow, u(5.5), tokens.textBright, reached ? undefined : tokens.bg);
    if (activeKey === "voltage" || activeKey === "pressure" || activeKey === "gap") drawFocusRing(ctx, xNow, yNow, u(11), tokens.cyan, scale);

    if (pointer && inside(plot, pointer.x, pointer.y)) {
      probe(ctx, tokens, plot, pointer.x, (x) => Math.min(Y_RANGE[1], curve(x)), {
        x: (x) => `${(10 ** x).toPrecision(2)} kPa·cm`, y: (y) => formatSi(10 ** y, "V"),
      }, tokens.cyan, bounds);
    }
  });

  const mm = gapCm * 10;
  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("voltage"), value: reached ? formatSi(voltage, "V") : t("none"), color: "var(--color-cyan)", guideKey: "voltage" },
            { label: t("field"), value: reached ? `${threeFigures(airBreakdownField(pressure, gapCm) / 1e6)} MV/m` : "–", guideKey: "field" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("pressure")} guideKey="pressure" value={logP} min={PRESSURE[0]} max={PRESSURE[1]} step={0.01}
          onChange={setLogP} display={`${pressure.toPrecision(3)} kPa`} />
        <SceneSlider label={t("gap")} guideKey="gap" value={logGap} min={GAP_MM[0]} max={GAP_MM[1]} step={0.01}
          onChange={setLogGap} display={mm < 0.9995 ? `${(mm * 1000).toPrecision(3)} µm` : `${mm.toPrecision(3)} mm`} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
