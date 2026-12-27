"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { CARBON_G_PER_MOL, burnCarbon, type BurnStep } from "@/lib/physics/thermodynamics/dictionary-m2-1";
import { signed, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";

const STEPS: readonly BurnStep[] = ["direct", "first", "second"];
const G_MAX = 24;
/** Depth of the axis, J: a little below the deepest level. */
const H_LOW = -850_000;

/**
 * Dictionary figure (enthalpy): enthalpy levels of carbon and oxygen, carbon
 * monoxide and carbon dioxide. Burning in one step or in two ends on the same
 * level, so the heats of the two steps add up.
 */
export function EnthalpyLevelsScene() {
  const t = useTranslations("scenes.enthalpyLevels");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 390, minHeight: 290, initialWidth: 600, fullView: "fill" });
  const [step, setStep] = useState<BurnStep>("direct");
  const [grams, setGrams] = useState(12);
  const burn = burnCarbon(step, grams);
  const middle = burnCarbon("first", grams).dH;
  const last = burnCarbon("direct", grams).dH;
  const color = { direct: tokens.amber, first: tokens.cyan, second: tokens.magenta } as const;

  const u = (n: number) => n * tokens.scale;
  const gx = u(42);
  const gw = width - gx - u(10);
  const gy = u(42);
  const gh = height - gy - u(18);
  const yOf = (J: number) => gy + (J / H_LOW) * gh;
  const x = { direct: gx + gw * 0.25, first: gx + gw * 0.72, second: gx + gw * 0.72 } as const;
  const ends = { direct: [0, last], first: [0, middle], second: [middle, last] } as const;

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const s = STEPS.find((k) => Math.abs(px - x[k]) < u(22) && py > yOf(ends[k][0]) && py < yOf(ends[k][1]));
    return s ?? null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const small = { bounds: { width, height }, color: tokens.textLabel, font: tokens.fontHudSmall, scale: tokens.scale } as const;

    drawLabel(ctx, "H (kJ)", u(6), u(11), small);
    ctx.lineWidth = 1;
    for (const kJ of [0, -200, -400, -600, -800]) {
      ctx.strokeStyle = tokens.grid;
      strokeLine(ctx, gx, yOf(kJ * 1000), gx + gw, yOf(kJ * 1000));
      drawLabel(ctx, signed(kJ, 0), gx - u(6), yOf(kJ * 1000), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, gx, gy, gx, gy + gh);

    // ---- Levels ----
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(2.5);
    strokeLine(ctx, gx, yOf(0), gx + gw, yOf(0));
    strokeLine(ctx, gx + gw * 0.47, yOf(middle), gx + gw, yOf(middle));
    strokeLine(ctx, gx, yOf(last), gx + gw, yOf(last));

    // ---- Arrows ----
    for (const s of STEPS) {
      const [a, b] = ends[s];
      const on = s === step || s === activeKey;
      const length = yOf(b) - yOf(a);
      if (length < u(3)) continue;
      ctx.globalAlpha = on ? 1 : 0.4;
      drawArrow(ctx, x[s], yOf(a) + u(1), x[s], yOf(b) - u(1), color[s], u(on ? 4 : 2), Math.min(u(10), length * 0.6));
      ctx.globalAlpha = 1;
      if (length > u(30)) {
        drawLabel(ctx, signed(burnCarbon(s, grams).dH / 1000, 0), x[s] + u(s === "direct" ? -9 : 9), yOf(a) + length * 0.5, {
          ...small, color: color[s], align: s === "direct" ? "right" : "left", plate: tokens.bg,
        });
      }
    }
    // ---- Names of the levels ----
    const name = (text: string, px: number, y: number) =>
      drawLabel(ctx, text, px, y, { ...small, color: tokens.textBright, align: "center", plate: tokens.bg });
    name("C + O₂", gx + gw * 0.48, yOf(0) - u(12));
    if (yOf(middle) - yOf(0) > u(9)) name("CO + ½O₂", gx + gw * 0.47, yOf(middle));
    name("CO₂", gx + gw * 0.48, yOf(last) + u(12));
    if (activeKey === "work") {
      ctx.fillStyle = hexToRgba(tokens.textBright, 0.9);
      ctx.fillRect(x[step] - u(7), yOf(ends[step][1]) - u(2), u(14), u(4));
    }
  });

  const kJ = (J: number, digits: number) => `${signed(Math.abs(J) < 0.5 ? 0 : J / 1000, digits)} kJ`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "ΔH", value: kJ(burn.dH, 1), color: `var(--color-${step === "direct" ? "amber" : step === "first" ? "cyan" : "magenta"})`, guideKey: "change" },
              { label: "P·ΔV", value: kJ(burn.work, 2), guideKey: "work" },
              { label: "ΔU", value: kJ(burn.dU, 1), guideKey: "internal" },
              { label: t("amount"), value: `${(grams / CARBON_G_PER_MOL).toFixed(2)} mol`, guideKey: "amount" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow guideKey="route" label={t("route")} value={step} onChange={setStep} options={STEPS.map((key) => ({ key, label: t(key) }))} />
          <SceneSlider label={t("carbon")} guideKey="carbon" value={grams} min={1} max={G_MAX} step={1} onChange={setGrams} display={`${grams} g`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
