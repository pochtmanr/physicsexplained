"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { FILLINGS, ZERO_C, leavesCurveAt, vesselState, type Filling } from "@/lib/physics/thermodynamics/dictionary-m7-1";
import { LINES, vapourPressure } from "@/lib/physics/thermodynamics/phase-diagram";
import { WATER_CRITICAL_DENSITY, saturatedVapourDensity } from "@/lib/physics/thermodynamics/water-saturation";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { polyline, vesselWidth } from "./m24-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawCurve, drawPlate, fromX, tenTo } from "./m43-kit";
import { ticks } from "./m53-kit";

const CRITICAL_C = LINES.water.criticalK - ZERO_C;
const KEYS: readonly Filling[] = ["little", "critical", "full"];
const logP = (pa: number) => Math.log10(pa);
const kelvin = (c: number) => Math.max(c + ZERO_C, LINES.water.tripleK);
const pressureText = (pa: number) =>
  pa >= 1e6 ? `${(pa / 1e6).toPrecision(3)} MPa` : pa >= 1000 ? `${(pa / 1000).toPrecision(3)} kPa` : `${pa.toFixed(0)} Pa`;

/**
 * Coexistence curve, dictionary figure: water sealed in a rigid vessel. As
 * long as liquid and vapour are both there, the state slides along the curve.
 * How full the vessel is decides where it leaves.
 */
export function SealedVesselScene() {
  const t = useTranslations("scenes.sealedVessel");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 400, minHeight: 300, initialWidth: 620, fullView: "fill",
  });
  const [filling, setFilling] = useState<Filling>("little");
  const [tempC, setTempC] = useState(100);
  const mean = FILLINGS[filling];
  const state = vesselState(mean, kelvin(tempC));
  const leaves = leavesCurveAt(mean) - ZERO_C;

  const u = (n: number) => n * tokens.scale;
  const jar = { left: u(12), right: u(12) + vesselWidth(width, tokens.scale), top: u(30), bottom: height - u(28) };
  const plot: Plot = { left: jar.right + u(42), right: width - u(14), top: u(30), bottom: height - u(40), x: [0, 420], y: [2, 8] };
  const tall = jar.bottom - jar.top;
  const surface = jar.bottom - state.liquidVolume * tall;
  const px = toX(plot, tempC);
  const py = state.pressure === null ? null : toY(plot, logP(state.pressure));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x <= jar.right + u(4)) {
      if (y < jar.top || y > jar.bottom) return null;
      return state.phases === "both" ? "level" : "phases";
    }
    if (!inPlot(plot, x, y)) return null;
    if (py !== null && Math.hypot(x - px, y - py) < u(11)) return "pressure";
    if (Math.abs(x - toX(plot, leaves)) < u(8) && Math.abs(y - toY(plot, logP(vapourPressure("water", leaves + ZERO_C)))) < u(10)) return "leaves";
    const c = fromX(plot, x);
    return c < CRITICAL_C && Math.abs(y - toY(plot, logP(vapourPressure("water", kelvin(c))))) < u(9) ? "curve" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // ---- Vessel: the liquid's share is to scale, the vapour's tint follows its density ----
    const w = jar.right - jar.left;
    const vapourDensity =
      state.phases === "both" ? saturatedVapourDensity(kelvin(tempC)) : state.phases === "vapour" ? mean : WATER_CRITICAL_DENSITY;
    const tint = (rho: number) => 0.05 + 0.4 * Math.sqrt(rho / 1000);
    if (state.phases === "fluid") {
      ctx.fillStyle = hexToRgba(tokens.blue, tint(mean));
      ctx.fillRect(jar.left, jar.top, w, tall);
    } else {
      ctx.fillStyle = hexToRgba(tokens.blue, tint(vapourDensity));
      ctx.fillRect(jar.left, jar.top, w, surface - jar.top);
      ctx.fillStyle = hexToRgba(tokens.blue, 0.45);
      ctx.fillRect(jar.left, surface, w, jar.bottom - surface);
    }
    if (state.phases === "both") {
      ctx.strokeStyle = on("level") ? tokens.magenta : tokens.textBright;
      ctx.lineWidth = u(on("level") ? 3 : 1.6);
      strokeLine(ctx, jar.left, surface, jar.right, surface);
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(3);
    polyline(ctx, [[jar.left, jar.top], [jar.left, jar.bottom], [jar.right, jar.bottom], [jar.right, jar.top]]);
    ctx.closePath();
    ctx.stroke();

    // ---- Map ----
    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: ticks(0, 400, 100), yTicks: [2, 4, 6, 8].map((at) => ({ at, text: tenTo(at) })), title: "", xTitle: "T (°C)",
    });
    drawLabel(ctx, "P (Pa)", plot.left - u(30), plot.top - u(14), { bounds, font: tokens.fontHudSmall, color: tokens.textDim });
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("curve") ? 3.2 : 2);
    drawCurve(ctx, plot, 0, CRITICAL_C, (c) => logP(vapourPressure("water", kelvin(c))));
    if (filling === "little") {
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(1.4);
      ctx.setLineDash([u(5), u(4)]);
      drawCurve(ctx, plot, leaves, 420, (c) => logP(vesselState(mean, c + ZERO_C).pressure ?? 1));
      ctx.setLineDash([]);
    }
    const cx = toX(plot, CRITICAL_C);
    const cy = toY(plot, logP(LINES.water.criticalPa));
    dot(ctx, cx, cy, u(4), tokens.textBright);
    const lx = toX(plot, leaves);
    const ly = toY(plot, logP(vapourPressure("water", leaves + ZERO_C)));
    hollowDot(ctx, lx, ly, u(on("leaves") ? 7 : 4.5), tokens.amber, tokens.bg1, u(2));

    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, px, py ?? plot.top, px, plot.bottom);
    if (py !== null) strokeLine(ctx, plot.left, py, px, py);
    ctx.setLineDash([]);
    if (py !== null) {
      dot(ctx, px, py, u(5.5), tokens.magenta);
      if (on("pressure") || on("temperature")) drawFocusRing(ctx, px, py, u(11), tokens.magenta, tokens.scale);
    }

    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale, direction: "inherit" as const };
    const mid = (jar.left + jar.right) / 2;
    if (state.phases === "both") {
      const deep = jar.bottom - surface;
      if (deep > u(24)) placeLabel(ctx, t("liquid"), [{ x: mid, y: surface + deep / 2, align: "center" }], { ...plate, color: tokens.textBright }, taken);
      placeLabel(ctx, t("vapour"), [{ x: mid, y: jar.top + (surface - jar.top) / 2, align: "center" }], { ...plate, color: tokens.textBright }, taken);
    } else {
      placeLabel(ctx, t(state.phases), [{ x: mid, y: jar.top + tall / 2, align: "center" }], { ...plate, color: tokens.textBright }, taken);
    }
    placeLabel(ctx, t("criticalTag"), [{ x: cx, y: cy - u(16), align: "center" }, { x: cx - u(8), y: cy - u(16), align: "right" }], { ...plate, color: tokens.textLabel }, taken);
    placeLabel(ctx, t("liquid"), [{ x: toX(plot, 90), y: toY(plot, 6.6), align: "center" }], { ...plate, color: tokens.textLabel }, taken);
    placeLabel(ctx, t("vapour"), [{ x: toX(plot, 300), y: toY(plot, 3.4), align: "center" }], { ...plate, color: tokens.textLabel }, taken);

    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const c = Math.min(CRITICAL_C, fromX(plot, pointer.x));
      const p = vapourPressure("water", kelvin(c));
      drawPlate(ctx, tokens, plot, c, logP(p), `${c.toFixed(0)} °C, ${pressureText(p)}`, tokens.cyan, bounds);
    }
  });

  const percent = (v: number) => `${(100 * v).toFixed(1)}%`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("phases"), value: <span dir="auto">{t(`state.${state.phases}`)}</span>, guideKey: "phases" },
            {
              label: t("pressure"), color: "var(--color-magenta)", guideKey: "pressure",
              value: state.pressure === null ? "—" : `${filling === "little" && state.phases === "vapour" ? "≈ " : ""}${pressureText(state.pressure)}`,
            },
            { label: t("level"), value: state.phases === "fluid" ? "—" : percent(state.liquidVolume), guideKey: "level" },
            { label: t("mass"), value: state.phases === "fluid" ? "—" : percent(state.liquidMass), guideKey: "mass" },
            { label: t("leaves"), value: `${leaves.toFixed(0)} °C`, color: "var(--color-amber)", guideKey: "leaves" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="filling" label={t("filling")} options={KEYS.map((key) => ({ key, label: t(`fill.${key}`) }))} value={filling} onChange={setFilling} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={tempC} min={5} max={400} step={1} onChange={setTempC} display={`${tempC} °C`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
