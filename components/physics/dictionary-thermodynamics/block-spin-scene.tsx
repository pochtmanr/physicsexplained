"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { LinkedRow } from "@/components/physics/fluctuations-and-dissipation/noise-kit";
import { paintSpins } from "@/components/physics/the-ising-model/ising-kit";
import { BLOCK_AGREEMENT, BLOCK_FIGURE, blockSequence, neighbourAgreement, type BlockCase } from "@/lib/physics/thermodynamics/dictionary-m7-3";
import { squareCorrelationLength } from "@/lib/physics/thermodynamics/ising-figures";
import { fillDot } from "./m62-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, toX, toY, type Plot } from "./m33-kit";
import { drawAxes } from "./m43-kit";
import { ticks } from "./m53-kit";

const CASES: readonly BlockCase[] = ["below", "critical", "above"];
const COLOR = { below: "cyan", critical: "amber", above: "magenta" } as const;
const { side: SIDE, steps: STEPS, temperature: KELVIN } = BLOCK_FIGURE;

/**
 * Renormalisation group, dictionary figure: a square lattice of spins whose
 * 3 × 3 blocks are replaced by single spins again and again, beside the share
 * of agreeing neighbours after every step.
 */
export function BlockSpinScene() {
  const t = useTranslations("scenes.blockSpin");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pictureRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.56, maxHeight: 420, minHeight: 440, initialWidth: 640, fullView: "fill" });
  const [which, setWhich] = useState<BlockCase>("critical");
  const [step, setStep] = useState(0);
  const [seed, setSeed] = useState(1);
  const lattices = useMemo(() => blockSequence(which, seed), [which, seed]);
  const spins = lattices[step];
  const side = SIDE / 3 ** step;
  const agreement = neighbourAgreement(spins, side);
  const xi = squareCorrelationLength(KELVIN[which]) / 3 ** step;

  const u = (n: number) => n * tokens.scale;
  const beside = width > u(560);
  const size = beside ? Math.min(height - u(16), width * 0.54) : Math.min(width - u(16), height - u(210));
  const picture = { left: beside ? u(8) : (width - size) / 2, top: u(8) };
  const plot: Plot = {
    left: (beside ? picture.left + size : 0) + u(44), right: width - u(16),
    top: (beside ? 0 : picture.top + size) + u(34), bottom: height - u(42),
    x: [-0.15, STEPS + 0.15], y: [0.5, 1.02],
  };
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x >= picture.left && x <= picture.left + size && y >= picture.top && y <= picture.top + size) return "grid";
    return x >= plot.left && y >= plot.top && y <= plot.bottom ? "mean" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const image = (pictureRef.current ??= document.createElement("canvas"));
    paintSpins(image, spins, side, tokens);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(image, picture.left, picture.top, size, size);
    ctx.restore();
    ctx.strokeStyle = activeKey === "grid" || activeKey === "step" ? tokens.textBright : tokens.axes;
    ctx.lineWidth = activeKey === "grid" || activeKey === "step" ? u(2) : 1;
    ctx.strokeRect(picture.left, picture.top, size, size);

    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: ticks(0, STEPS, 1), yTicks: ticks(0.5, 1, 0.25, (v) => `${100 * v}%`), title: "", xTitle: t("xAxis"),
    });
    // The graph may stand beside the picture, so its title starts at the graph, not at the edge of the canvas.
    drawLabel(ctx, t("yAxis"), plot.left - u(34), plot.top - u(14), { bounds, font: tokens.fontHudSmall, color: tokens.textDim, direction: "inherit" });
    for (const c of CASES) {
      const color = tokens[COLOR[c]];
      const chosen = c === which;
      ctx.globalAlpha = chosen ? 1 : 0.5;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(chosen ? (activeKey === "mean" ? 3.2 : 2.4) : 1.4);
      ctx.setLineDash(c === "critical" ? [] : c === "below" ? [u(7), u(3)] : [u(3), u(3)]);
      ctx.beginPath();
      BLOCK_AGREEMENT[c].forEach((v, i) => (i === 0 ? ctx.moveTo(toX(plot, i), toY(plot, v)) : ctx.lineTo(toX(plot, i), toY(plot, v))));
      ctx.stroke();
      ctx.setLineDash([]);
      BLOCK_AGREEMENT[c].forEach((v, i) => fillDot(ctx, toX(plot, i), toY(plot, v), u(chosen && i === step ? 6 : 3), color));
      ctx.globalAlpha = 1;
    }
    // The three lines are far apart at the last step, so their names stand there.
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale, align: "right", direction: "inherit" } as const;
    const gap = Math.max(u(13), Math.min(u(16), (plot.bottom - plot.top) / 7));
    drawLabel(ctx, t("below"), toX(plot, 1.9), toY(plot, 0.976) - u(2), { ...small, color: tokens.cyan });
    drawLabel(ctx, t("critical"), toX(plot, 2.9), toY(plot, 0.88) + gap, { ...small, color: tokens.amber });
    drawLabel(ctx, t("above"), toX(plot, 1.9), toY(plot, 0.66) + u(4), { ...small, color: tokens.magenta });
  });

  const percent = (v: number) => `${(100 * v).toFixed(1)}%`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { side, state: t(which) })}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("grid"), value: `${side} × ${side}`, guideKey: "grid" },
            { label: t("agreement"), value: percent(agreement), color: `var(--color-${COLOR[which]})`, guideKey: "agreement" },
            { label: t("mean"), value: percent(BLOCK_AGREEMENT[which][step]), guideKey: "mean" },
            { label: t("xi"), value: Number.isFinite(xi) ? xi.toFixed(1) : "∞", guideKey: "xi" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("step")} guideKey="step" value={step} min={0} max={STEPS} step={1} onChange={setStep} display={String(step)} />
        <ChoiceRow guideKey="temperature" label={t("temperature")} options={CASES.map((key) => ({ key, label: t(key) }))} value={which} onChange={setWhich} />
        <LinkedRow guideKey="fresh">
          <Button onClick={() => setSeed(seed + 1)}>{t("fresh")}</Button>
        </LinkedRow>
      </SceneControlGroup>
    </SceneShell>
  );
}
