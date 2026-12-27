"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { powerOfTen } from "@/lib/physics/thermodynamics/boltzmann-figures";
import { GAS_PAIRS, gasMixingGain, speedLead, spinMixingGain } from "@/lib/physics/thermodynamics/dictionary-m4-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawCurve, drawPlate, drawPoint, fromX, tenTo } from "./m43-kit";

type Mode = "gases" | "spins";
/** Place on the axis for "no difference", beyond the end of the logarithmic scale. */
const NONE = -15.6;
const AXIS_ENDS = -13.2;
const placeOf = (difference: number) => (difference === 0 ? NONE : Math.log10(difference));
const spinAt = (degrees: number) => spinMixingGain((degrees * Math.PI) / 180);
const Y_TICKS = [0, 4, 8, 12].map((at) => ({ at, text: String(at) }));
const ANGLE_TICKS = [0, 45, 90, 135, 180].map((at) => ({ at, text: `${at}°` }));

const shareText = (share: number) =>
  share === 0 ? "0" : share >= 1e-4 ? `${Number((share * 100).toPrecision(2))}%` : powerOfTen(share);

/**
 * Gibbs paradox, dictionary figure: the entropy of mixing against how much two
 * gases differ. For kinds of molecule it is all or nothing; for spins that
 * point in two directions it goes to zero smoothly.
 */
export function MixingJumpScene() {
  const t = useTranslations("scenes.mixingJump");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64, maxHeight: 430, minHeight: 340, initialWidth: 640, fullView: "fill",
  });
  const [mode, setMode] = useState<Mode>("gases");
  const [index, setIndex] = useState(4);
  const [angle, setAngle] = useState(90);
  const pair = GAS_PAIRS[index];
  const gain = mode === "gases" ? gasMixingGain(pair.difference) : spinAt(angle);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = {
    left: u(30), right: width - u(16), top: u(78), bottom: height - u(40),
    x: mode === "gases" ? [-17.2, 1.8] : [0, 180], y: [0, 13.5],
  };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < u(50)) return mode === "gases" ? "pair" : "angle";
    return inPlot(plot, x, y) ? "gain" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- The two gases, named or drawn as spins ----
    const middle = u(28);
    [0, 1].forEach((k) => {
      const x = width * (k === 0 ? 0.3 : 0.7);
      const color = k === 0 ? tokens.cyan : tokens.red;
      if (mode === "gases") {
        drawLabel(ctx, k === 0 ? pair.a : pair.b, x, middle, { bounds, font: tokens.fontHudLarge, color, align: "center" });
        return;
      }
      const a = k === 0 ? 0 : (angle * Math.PI) / 180;
      const [dx, dy] = [Math.sin(a) * u(17), -Math.cos(a) * u(17)];
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2.4);
      strokeLine(ctx, x - dx, middle - dy, x + dx, middle + dy);
      for (const turn of [2.6, -2.6]) {
        strokeLine(ctx, x + dx, middle + dy, x + dx + Math.sin(a + turn) * u(9), middle + dy - Math.cos(a + turn) * u(9));
      }
    });
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1);
    strokeLine(ctx, width / 2, u(8), width / 2, u(48));

    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: mode === "gases" ? [{ at: NONE, text: t("none") }, ...[-12, -8, -4, 0].map((at) => ({ at, text: tenTo(at) }))] : ANGLE_TICKS,
      yTicks: Y_TICKS, title: t("gainAxis"), xTitle: t(mode === "gases" ? "differenceAxis" : "angleAxis"),
    });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "gain" ? 3.4 : 2.4);
    if (mode === "gases") {
      const full = toY(plot, gasMixingGain(1));
      strokeLine(ctx, toX(plot, AXIS_ENDS), full, plot.right, full);
      // The axis is broken between "no difference" and the smallest one drawn.
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      strokeLine(ctx, toX(plot, AXIS_ENDS), plot.top, toX(plot, AXIS_ENDS), plot.bottom);
      ctx.setLineDash([]);
      for (const p of GAS_PAIRS) {
        hollowDot(ctx, toX(plot, placeOf(p.difference)), toY(plot, gasMixingGain(p.difference)), u(3.6), tokens.amber, tokens.bg1, u(1.6));
      }
      drawPoint(ctx, tokens, plot, placeOf(pair.difference), gain, tokens.mint, activeKey === "pair");
    } else {
      drawCurve(ctx, plot, 0, 180, spinAt);
      drawPoint(ctx, tokens, plot, angle, gain, tokens.mint, activeKey === "angle");
      if (pointer && inPlot(plot, pointer.x, pointer.y)) {
        const at = fromX(plot, pointer.x);
        drawPlate(ctx, tokens, plot, at, spinAt(at), `${at.toFixed(0)}° · ${spinAt(at).toFixed(1)} J/K`, tokens.amber, bounds);
      }
    }
  });

  const gainItem = { label: t("gain"), value: `${gain.toFixed(2)} J/K`, color: "var(--color-mint)", guideKey: "gain" };
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={
            mode === "gases"
              ? [
                  gainItem,
                  { label: t("difference"), value: shareText(pair.difference), guideKey: "difference" },
                  { label: t("lead"), value: shareText(speedLead(pair.difference)), guideKey: "lead" },
                ]
              : [gainItem, { label: t("overlap"), value: Math.abs(Math.cos((angle * Math.PI) / 360)).toFixed(3), guideKey: "overlap" }]
          }
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="kind" label={t("kind")} options={[{ key: "gases", label: t("gases") }, { key: "spins", label: t("spins") }]} value={mode} onChange={setMode} />
        {mode === "gases" ? (
          <SceneSlider label={t("pair")} guideKey="pair" value={index} min={0} max={GAS_PAIRS.length - 1} step={1} onChange={setIndex} display={t(`pairs.${pair.id}`)} />
        ) : (
          <SceneSlider label={t("angle")} guideKey="angle" value={angle} min={0} max={180} step={1} onChange={setAngle} display={`${angle}°`} />
        )}
      </SceneControlGroup>
    </SceneShell>
  );
}
