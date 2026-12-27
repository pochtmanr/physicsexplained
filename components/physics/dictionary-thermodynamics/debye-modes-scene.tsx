"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { significant } from "@/lib/physics/thermodynamics/dictionary-m5-2";
import {
  DEBYE_SOLIDS,
  awakeDensity,
  debyeFrequency,
  debyeMolarHeat,
  debyeRatio,
  debyeSolid,
  modeDensity,
  phononDensity,
  phononsPerAtom,
  type DebyeSolidId,
} from "@/lib/physics/thermodynamics/dictionary-m5-4";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, powerOf10, ticks, traceIn } from "./m44-kit";

/** Ends of the logarithmic temperature slider, K. */
const T_LO = 5;
const T_HI = 2000;
const SPAN = Math.log(T_HI / T_LO);
const THZ = 1e12;
/** The axis runs a little past the cut-off. */
const Y_END = 1.12;
const SHARES = Array.from({ length: 141 }, (_, i) => i / 140);
type View = "awake" | "phonons";

/**
 * Debye temperature and phonon, dictionary figure: the vibrations of a solid
 * sorted by frequency up to the cut-off, with the part that is awake at the
 * chosen temperature, or the number of phonons they hold.
 */
export function DebyeModesScene() {
  const t = useTranslations("scenes.debyeModes");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 390, minHeight: 300, fullView: "fill" });
  const [solid, setSolid] = useState<DebyeSolidId>("copper");
  const [temperature, setTemperature] = useState(60);
  const [view, setView] = useState<View>("awake");
  const { theta } = debyeSolid(solid);
  const reduced = temperature / theta;
  const cutoff = debyeFrequency(theta) / THZ;
  const awake = view === "awake";

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const density = (y: number) => (awake ? awakeDensity(y, reduced) : phononDensity(y, reduced));
  const peak = awake ? 10 : Math.max(...SHARES.map(density)) * 1.15;
  const plot: Plot = { left: u(48), right: width - u(14), top: u(28), bottom: height - u(42), x: [0, Y_END], y: [0, peak] };
  const thermalInside = reduced < Y_END;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    if (thermalInside && Math.abs(x - toX(plot, reduced)) < u(6)) return "thermal";
    if (Math.abs(x - toX(plot, 1)) < u(6)) return "cutoff";
    const share = (x - plot.left) / (plot.right - plot.left) * Y_END;
    if (share > 1) return null;
    const level = plot.y[1] * ((plot.bottom - y) / (plot.bottom - plot.top));
    if (level < density(share)) return awake ? "share" : "phonons";
    return awake && level < modeDensity(share) ? "all" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale } as const;
    const yScale = niceTicks(0, peak, 4);
    const xScale = niceTicks(0, cutoff, 4);
    /** A tick of the phonon axis, whose values can be very small: 0.02 or 5·10⁻⁹. */
    const phononTick = (v: number) => {
      if (v === 0 || yScale.step >= 0.01) return formatTick(v, yScale.step);
      const exponent = Math.floor(Math.log10(v) + 1e-9);
      return `${(v / 10 ** exponent).toFixed(0)}·${powerOf10(exponent)}`;
    };
    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: xScale.ticks.map((v) => ({ at: v / cutoff, text: formatTick(v, xScale.step) })),
      yTicks: awake ? ticks([0, 3, 6, 9]) : yScale.ticks.map((at) => ({ at, text: phononTick(at) })),
      title: t(awake ? "awakeAxis" : "phononAxis"),
      xTitle: t("frequencyAxis"),
    });

    const area = (f: (y: number) => number) => {
      ctx.beginPath();
      ctx.moveTo(toX(plot, 0), plot.bottom);
      for (const y of SHARES) ctx.lineTo(toX(plot, y), toY(plot, f(y)));
      ctx.lineTo(toX(plot, 1), plot.bottom);
      ctx.closePath();
      ctx.fill();
    };

    // ---- All vibrations: y² up to the cut-off ----
    if (awake) {
      ctx.fillStyle = hexToRgba(tokens.textDim, on("all") ? 0.2 : 0.07);
      area(modeDensity);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(on("all") ? 2.5 : 1.5);
      traceIn(ctx, plot, SHARES.map((y) => [y, modeDensity(y)] as const));
    }
    // ---- The part awake, or the phonons ----
    const color = awake ? tokens.cyan : tokens.magenta;
    const lit = on(awake ? "share" : "phonons");
    ctx.fillStyle = hexToRgba(color, lit ? 0.5 : 0.3);
    area(density);
    ctx.strokeStyle = color;
    ctx.lineWidth = u(lit ? 3 : 2);
    traceIn(ctx, plot, SHARES.map((y) => [y, density(y)] as const));

    // ---- The cut-off and the thermal frequency ----
    ctx.strokeStyle = on("cutoff") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(on("cutoff") ? 2.5 : 1.5);
    strokeLine(ctx, toX(plot, 1), plot.top, toX(plot, 1), plot.bottom);
    if (thermalInside) {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("thermal") ? 2.5 : 1.5);
      ctx.setLineDash([u(5), u(4)]);
      strokeLine(ctx, toX(plot, reduced), plot.top, toX(plot, reduced), plot.bottom);
      ctx.setLineDash([]);
    }
    drawLabel(ctx, "ν_D", toX(plot, 1) - u(5), plot.top + u(8), { ...small, color: tokens.textBright, align: "right" });
    if (thermalInside) {
      const flip = reduced > 0.55;
      drawLabel(ctx, "k_BT/h", toX(plot, reduced) + (flip ? -u(5) : u(5)), plot.top + u(28), {
        ...small, color: tokens.amber, align: flip ? "right" : "left",
      });
    }

    // ---- Measurement at the pointer: how much of a vibration here is awake ----
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const y = ((pointer.x - plot.left) / (plot.right - plot.left)) * Y_END;
      if (y > 0 && y <= 1) {
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        strokeLine(ctx, pointer.x, plot.top, pointer.x, plot.bottom);
        ctx.setLineDash([]);
        const each = density(y) / modeDensity(y);
        const text = `${(y * cutoff).toFixed(1)} THz: ${awake ? `${(each * 100).toFixed(0)}%` : `n = ${significant(each, 2)}`}`;
        drawLabel(ctx, text, pointer.x, plot.bottom - u(11), { ...small, color: tokens.textBright, align: "center", plate: tokens.bg1 });
      }
    }
  });

  const share = debyeRatio(reduced);
  return (
    <SceneShell containerRef={containerRef} canvasRef={canvasRef} width={width} height={height} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("share"), value: `${significant(share * 100, 3)}% · ${significant(debyeMolarHeat(temperature, theta), 3)} J/(mol·K)`, color: "var(--color-cyan)", guideKey: "share" },
            { label: t("phonons"), value: significant(phononsPerAtom(reduced), 2), color: "var(--color-magenta)", guideKey: "phonons" },
            { label: "ν_D", value: `${cutoff.toFixed(1)} THz`, guideKey: "cutoff" },
            { label: "k_BT/h", value: `${(reduced * cutoff).toFixed(1)} THz`, color: "var(--color-amber)", guideKey: "thermal" },
            { label: "T/θ_D", value: reduced.toFixed(2), guideKey: "reduced" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("temperature")}
          guideKey="temperature"
          value={Math.log(temperature / T_LO) / SPAN}
          min={0}
          max={1}
          step={0.001}
          onChange={(f) => setTemperature(Math.round(T_LO * Math.exp(f * SPAN)))}
          display={`${temperature} K`}
        />
        <ChoiceRow
          guideKey="solid"
          label={t("solid")}
          value={solid}
          onChange={setSolid}
          options={DEBYE_SOLIDS.map((s) => ({ key: s.id, label: t(`solids.${s.id}`) }))}
        />
        <ChoiceRow
          guideKey="view"
          label={t("view")}
          value={view}
          onChange={setView}
          options={(["awake", "phonons"] as const).map((key) => ({ key, label: t(`views.${key}`) }))}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
