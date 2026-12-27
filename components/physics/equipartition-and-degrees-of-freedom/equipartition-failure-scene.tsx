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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ChoiceRow } from "@/components/physics/dictionary-thermodynamics/m14-choice-row";
import { hollowDot, strokeLine } from "@/components/physics/dictionary-thermodynamics/heat-kit";
import { gammaAt } from "@/lib/physics/thermodynamics/gas-gamma";
import {
  HYDROGEN_BREAKUP_FROM,
  HYDROGEN_TABLE,
  HYDROGEN_THETA_ROT,
  HYDROGEN_THETA_VIB,
  hydrogenShares,
} from "@/lib/physics/thermodynamics/equipartition-figures";

/** Ends of the logarithmic temperature axis, K. */
const T_LO = 20;
const T_HI = 6000;
const TICKS = [20, 50, 100, 200, 500, 1000, 2000, 5000];
const FEW_TICKS = [20, 100, 500, 2000];
/** The vertical axis starts at 1 R and ends at 4 R. */
const C_LO = 1;
const C_HI = 4;
const LEVELS = [
  [1.5, "3/2"],
  [2.5, "5/2"],
  [3.5, "7/2"],
] as const;
const CLASSICAL = 3.5;
const PRESETS = ["50", "100", "300", "1000", "3000"] as const;
const STEPS = 160;
const fraction = (T: number) => Math.log(T / T_LO) / Math.log(T_HI / T_LO);
const temperatureAt = (f: number) => T_LO * Math.pow(T_HI / T_LO, f);
type Part = "translation" | "rotation" | "vibration";

/**
 * FIG.19b: C_V of ordinary hydrogen gas against temperature, from the levels
 * of the rotor and the oscillator in gas-gamma.ts, with published table values
 * as rings and the classical count 7/2 as a line.
 */
export function EquipartitionFailureScene() {
  const t = useTranslations("scenes.equipartitionFailure");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 400, minHeight: 300, fullView: "fill" });
  const [temperature, setTemperature] = useState(300);
  const now = hydrogenShares(temperature);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(34), right: width - u(14), top: u(28), bottom: height - u(42) };
  const toX = (T: number) => plot.left + fraction(T) * (plot.right - plot.left);
  const toT = (x: number) => temperatureAt((x - plot.left) / (plot.right - plot.left));
  const toY = (c: number) => plot.bottom - ((c - C_LO) / (C_HI - C_LO)) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    if (HYDROGEN_TABLE.some((p) => Math.hypot(x - toX(p.T), y - toY(p.cv)) < u(8))) return "table";
    const s = hydrogenShares(toT(x));
    if (Math.abs(y - toY(s.total)) < u(9)) return "cv";
    if (Math.abs(y - toY(CLASSICAL)) < u(9)) return "classical";
    if (Math.abs(x - toX(HYDROGEN_THETA_ROT)) < u(5) || Math.abs(x - toX(HYDROGEN_THETA_VIB)) < u(5)) return "thetas";
    const c = C_LO + ((plot.bottom - y) / (plot.bottom - plot.top)) * (C_HI - C_LO);
    if (c < 1.5) return "translation";
    if (c < 1.5 + s.rotation) return "rotation";
    return c < s.total ? "vibration" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const small = { bounds: { width, height }, color: tokens.textLabel, font: tokens.fontHudSmall, scale: tokens.scale } as const;
    const prose = { ...small, direction: "inherit" } as const;
    const color: Record<Part, string> = { translation: tokens.cyan, rotation: tokens.amber, vibration: tokens.magenta };

    // ---- Axes ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const [c, name] of LEVELS) {
      if (c !== CLASSICAL) strokeLine(ctx, plot.left, toY(c), plot.right, toY(c));
      drawLabel(ctx, name, plot.left - u(6), toY(c), { ...small, align: "right", margin: 2 });
    }
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, plot.left, plot.top, plot.left, plot.bottom);
    strokeLine(ctx, plot.left, plot.bottom, plot.right, plot.bottom);
    for (const T of plot.right - plot.left < u(290) ? FEW_TICKS : TICKS) {
      strokeLine(ctx, toX(T), plot.bottom, toX(T), plot.bottom + u(4));
      drawLabel(ctx, String(T), toX(T), plot.bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, "C_V / R", u(6), plot.top - u(14), small);
    drawLabel(ctx, t("temperatureAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), { ...prose, align: "center" });

    // ---- The three parts under the curve ----
    const samples = Array.from({ length: STEPS + 1 }, (_, i) => {
      const T = temperatureAt(i / STEPS);
      return { T, x: toX(T), s: hydrogenShares(T) };
    });
    const band = (part: Part, low: (i: number) => number, high: (i: number) => number) => {
      ctx.fillStyle = hexToRgba(color[part], on(part) ? 0.36 : 0.13);
      ctx.beginPath();
      samples.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, toY(high(i))) : ctx.lineTo(p.x, toY(high(i)))));
      for (let i = STEPS; i >= 0; i--) ctx.lineTo(samples[i].x, toY(low(i)));
      ctx.closePath();
      ctx.fill();
    };
    const turned = (i: number) => 1.5 + samples[i].s.rotation;
    band("translation", () => C_LO, () => 1.5);
    band("rotation", () => 1.5, turned);
    band("vibration", turned, (i) => samples[i].s.total);

    // ---- The classical count ----
    ctx.strokeStyle = on("classical") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(on("classical") ? 3 : 1.75);
    strokeLine(ctx, plot.left, toY(CLASSICAL), plot.right, toY(CLASSICAL));

    // ---- Characteristic temperatures ----
    ctx.strokeStyle = on("thetas") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(on("thetas") ? 1.75 : 1);
    ctx.setLineDash([u(2), u(4)]);
    for (const theta of [HYDROGEN_THETA_ROT, HYDROGEN_THETA_VIB]) strokeLine(ctx, toX(theta), plot.top, toX(theta), plot.bottom);
    ctx.setLineDash([]);

    // ---- The curve, dashed where the molecules themselves begin to break up ----
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("cv") || on("gamma") ? 3.5 : 2.25);
    for (const hot of [false, true]) {
      ctx.setLineDash(hot ? [u(6), u(4)] : []);
      ctx.beginPath();
      samples
        .filter((p) => (hot ? p.T >= HYDROGEN_BREAKUP_FROM * 0.965 : p.T <= HYDROGEN_BREAKUP_FROM))
        .forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, toY(p.s.total)) : ctx.lineTo(p.x, toY(p.s.total))));
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // ---- Published values ----
    for (const p of HYDROGEN_TABLE) hollowDot(ctx, toX(p.T), toY(p.cv), u(on("table") ? 5 : 3.5), tokens.mint, tokens.bg, u(on("table") ? 2.5 : 1.5));

    // ---- The chosen temperature ----
    const x = toX(temperature);
    const marked = on("temperature") || on("presets");
    ctx.strokeStyle = marked ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(marked ? 1.75 : 1);
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, x, plot.top, x, plot.bottom);
    ctx.setLineDash([]);
    hollowDot(ctx, x, toY(now.total), u(5.5), tokens.textBright, tokens.textBright, u(1));

    // ---- Names ----
    const plate = { plate: tokens.bg } as const;
    drawLabel(ctx, t("classical"), plot.left + u(5), toY(CLASSICAL) - u(12), { ...prose, ...plate, color: tokens.textBright });
    drawLabel(ctx, t("table"), plot.left + u(5), toY(CLASSICAL) + u(13), { ...prose, ...plate, color: tokens.mint });
    drawLabel(ctx, "θ_rot", toX(HYDROGEN_THETA_ROT) + u(3), plot.bottom - u(10), { ...small, ...plate });
    drawLabel(ctx, "θ_vib", toX(HYDROGEN_THETA_VIB) - u(3), plot.bottom - u(10), { ...small, ...plate, align: "right" });
    const name = (part: Part, T: number, c: number) =>
      drawLabel(ctx, t(`parts.${part}`), toX(T), toY(c), { ...prose, ...plate, color: color[part], align: "center" });
    name("translation", 700, 1.25);
    name("rotation", 700, 2);
    name("vibration", 3300, 2.8);

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const T = toT(pointer.x);
      const c = hydrogenShares(T).total;
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, plot.left, toY(c), pointer.x, toY(c));
      strokeLine(ctx, pointer.x, toY(c), pointer.x, plot.bottom);
      ctx.setLineDash([]);
      hollowDot(ctx, pointer.x, toY(c), u(4), tokens.textBright, tokens.bg1, u(2));
      const box = { ...small, color: tokens.textBright, plate: tokens.bg1 } as const;
      drawLabel(ctx, c.toFixed(2), plot.left - u(2), toY(c), { ...box, align: "right", margin: 1 });
      drawLabel(ctx, T.toFixed(0), pointer.x, plot.bottom + u(13), { ...box, align: "center" });
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "C_V", value: `${now.total.toFixed(2)} R`, guideKey: "cv" },
              { label: t("parts.translation"), value: `${now.translation.toFixed(2)} R`, color: "var(--color-cyan)", guideKey: "translation" },
              { label: t("parts.rotation"), value: `${now.rotation.toFixed(2)} R`, color: "var(--color-amber)", guideKey: "rotation" },
              { label: t("parts.vibration"), value: `${now.vibration.toFixed(2)} R`, color: "var(--color-magenta)", guideKey: "vibration" },
              { label: "γ", value: gammaAt("hydrogen", temperature).toFixed(3), guideKey: "gamma" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={fraction(temperature)}
            min={0}
            max={1}
            step={0.001}
            onChange={(f) => setTemperature(Math.round(temperatureAt(f)))}
            display={`${temperature} K`}
          />
          <ChoiceRow
            guideKey="presets"
            label={t("goTo")}
            value={String(temperature) as (typeof PRESETS)[number]}
            onChange={(key) => setTemperature(Number(key))}
            options={PRESETS.map((key) => ({ key, label: `${key} K` }))}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
