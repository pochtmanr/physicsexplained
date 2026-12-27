"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, mixHex, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import {
  GAS_RANGE, gasProduct, moveGas, solveGas, type Answer, type GasKey, type GasState,
} from "@/lib/physics/thermodynamics/dictionary-m5-1";
import { SceneShell, drawGuides, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";
import { traceIn } from "./m44-kit";
import { gasDots } from "./m51-kit";
import { vesselWidth } from "./m24-kit";

const ANSWERS: readonly Answer[] = ["P", "V", "T"];
const STEP: Record<GasKey, number> = { P: 0.1, V: 0.5, T: 5, n: 0.05 };
const TEXT: Record<GasKey, (v: number) => string> = {
  P: (v) => `${v.toFixed(2)} bar`,
  V: (v) => `${v.toFixed(1)} L`,
  T: (v) => `${v.toFixed(0)} K`,
  n: (v) => `${v.toFixed(2)} mol`,
};
const START: GasState = { P: 1, T: 300, n: 1, V: solveGas({ P: 1, T: 300, n: 1, V: 0 }, "V") };
/** Dots for the largest amount. */
const DOTS = gasDots(60);

/**
 * Ideal gas law, dictionary figure: choose three quantities and the fourth
 * answers. On the graph PV is the area of the rectangle under the dot.
 */
export function GasLawRectangleScene() {
  const t = useTranslations("scenes.gasLawRectangle");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 400, minHeight: 300, initialWidth: 640, fullView: "fill",
  });
  const [answer, setAnswer] = useState<Answer>("P");
  const [state, setState] = useState<GasState>(START);

  const u = (n: number) => n * tokens.scale;
  const vessel = vesselWidth(width, tokens.scale);
  const plot: Plot = {
    left: vessel + u(44), right: width - u(14), top: u(30), bottom: height - u(40), x: [0, 52], y: [0, 6.3],
  };
  const boxLeft = u(8);
  const lid = plot.bottom - (state.V / GAS_RANGE.V[1]) * (plot.bottom - plot.top - u(16));
  const pressureAt = (V: number) => solveGas({ ...state, V }, "P");
  const litresAt = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * plot.x[1];

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= boxLeft && x <= boxLeft + vessel) return Math.abs(y - lid) < u(12) ? "V" : y > lid ? "n" : null;
    if (!inPlot(plot, x, y)) return null;
    if (Math.abs(y - toY(plot, pressureAt(litresAt(x)))) < u(9)) return "T";
    return x < toX(plot, state.V) && y > toY(plot, state.P) ? "product" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawPlotFrame(ctx, tokens, plot, {
      bounds, xTicks: [0, 10, 20, 30, 40, 50], yTicks: [0, 1, 2, 3, 4, 5, 6], title: "", xTitle: t("volumeAxis"),
    });
    drawLabel(ctx, t("pressureAxis"), plot.right, plot.top - u(14), {
      bounds, font: tokens.fontHudSmall, color: tokens.textDim, align: "right", direction: "inherit",
    });
    const X = toX(plot, state.V);
    const Y = toY(plot, state.P);
    ctx.fillStyle = hexToRgba(tokens.mint, activeKey === "product" ? 0.4 : 0.2);
    ctx.fillRect(plot.left, Y, X - plot.left, plot.bottom - Y);
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(1);
    ctx.strokeRect(plot.left, Y, X - plot.left, plot.bottom - Y);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "T" ? 3.6 : 2.2);
    traceIn(ctx, plot, Array.from({ length: 101 }, (_, i) => {
      const V = 2 + i * 0.5;
      return [V, pressureAt(V)] as const;
    }));
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(X, Y, u(activeKey === "P" ? 7 : 5), 0, Math.PI * 2);
    ctx.fill();

    // The vessel: a piston at the height of the volume, dots for the amount.
    const warm = (state.T - GAS_RANGE.T[0]) / (GAS_RANGE.T[1] - GAS_RANGE.T[0]);
    ctx.fillStyle = mixHex(tokens.blue, tokens.red, warm, 0.25);
    ctx.fillRect(boxLeft, lid, vessel, plot.bottom - lid);
    ctx.fillStyle = tokens.textBright;
    for (const d of DOTS.slice(0, Math.round((state.n / GAS_RANGE.n[1]) * DOTS.length))) {
      ctx.beginPath();
      ctx.arc(boxLeft + u(4) + d.x * (vessel - u(8)), lid + u(4) + d.y * (plot.bottom - lid - u(8)), u(activeKey === "n" ? 2.4 : 1.6), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(boxLeft, plot.top);
    ctx.lineTo(boxLeft, plot.bottom);
    ctx.lineTo(boxLeft + vessel, plot.bottom);
    ctx.lineTo(boxLeft + vessel, plot.top);
    ctx.stroke();
    ctx.fillStyle = activeKey === "V" ? tokens.textBright : tokens.textDim;
    ctx.fillRect(boxLeft, lid - u(6), vessel, u(6));

    if (pointer && activeKey === "T") {
      const V = litresAt(pointer.x);
      const P = pressureAt(V);
      if (P <= plot.y[1]) drawGuides(ctx, tokens, plot, { x: V, y: P, xText: TEXT.V(V), yText: TEXT.P(P) }, tokens.amber, bounds);
    }
  });

  const label = (key: GasKey) => t(`names.${key}`);
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            ...ANSWERS.map((key) => ({
              label: label(key), value: TEXT[key](state[key]), guideKey: key,
              ...(key === answer ? { color: "var(--color-cyan)" } : {}),
            })),
            { label: "PV = nRT", value: `${gasProduct(state).toFixed(0)} J`, color: "var(--color-mint)", guideKey: "product" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <OptionRow guideKey="answer" label={t("answer")} options={ANSWERS.map((key) => ({ key, label: label(key) }))} value={answer} onChange={setAnswer} />
        {(["P", "V", "T", "n"] as const).filter((key) => key !== answer).map((key) => (
          <SceneSlider
            key={key}
            label={label(key)}
            guideKey={key}
            value={state[key]}
            min={GAS_RANGE[key][0]}
            max={GAS_RANGE[key][1]}
            step={STEP[key]}
            onChange={(v) => setState((s) => moveGas(s, key, v, answer))}
            display={TEXT[key](state[key])}
          />
        ))}
      </SceneControlGroup>
    </SceneShell>
  );
}
