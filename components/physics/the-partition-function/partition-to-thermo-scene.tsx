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
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ChoiceRow } from "@/components/physics/dictionary-thermodynamics/m14-choice-row";
import { hollowDot, signed, strokeLine } from "@/components/physics/dictionary-thermodynamics/heat-kit";
import { thermoFromZ, type ThermoKey, type ThermoModelId } from "@/lib/physics/thermodynamics/partition-figures";

interface PanelSpec {
  key: ThermoKey;
  color: "mint" | "cyan" | "amber" | "magenta" | "blue";
}
const PANELS: readonly PanelSpec[] = [
  { key: "Z", color: "mint" },
  { key: "F", color: "cyan" },
  { key: "E", color: "amber" },
  { key: "S", color: "blue" },
  { key: "C", color: "magenta" },
];
const NAMES: Record<ThermoKey, string> = { Z: "Z", F: "F", E: "⟨E⟩", S: "S", C: "C_V" };

interface ModelSpec {
  /** Ends and step of the temperature axis and slider. */
  x: { min: number; max: number; step: number; start: number };
  axis: string;
  show: (x: number) => string;
  /** Ends of the five vertical axes. */
  y: Record<ThermoKey, readonly [number, number]>;
  units: Record<ThermoKey, string>;
  digits: Record<ThermoKey, number>;
}
const REDUCED = {
  units: { Z: "", F: "ε", E: "ε", S: "k_B", C: "k_B" },
  digits: { Z: 2, F: 2, E: 2, S: 2, C: 2 },
  axis: "k_BT/ε",
  show: (x: number) => `k_BT = ${x.toFixed(2)} ε`,
} as const;
const MODELS: Record<ThermoModelId, ModelSpec> = {
  twoLevel: {
    ...REDUCED,
    x: { min: 0.05, max: 3, step: 0.01, start: 0.42 },
    y: { Z: [1, 2], F: [-1.8, 0], E: [0, 0.5], S: [0, 0.8], C: [0, 0.5] },
  },
  oscillator: {
    ...REDUCED,
    x: { min: 0.05, max: 3, step: 0.01, start: 1 },
    y: { Z: [1, 4], F: [-4, 0], E: [0, 3], S: [0, 2.5], C: [0, 1.2] },
  },
  argon: {
    x: { min: 100, max: 600, step: 1, start: 298 },
    axis: "T (K)",
    show: (x) => `${x.toFixed(0)} K`,
    y: { Z: [0, 8], F: [-100, 0], E: [0, 8], S: [130, 170], C: [0, 20] },
    units: { Z: "10⁷", F: "kJ/mol", E: "kJ/mol", S: "J/(mol·K)", C: "J/(mol·K)" },
    digits: { Z: 2, F: 1, E: 2, S: 1, C: 2 },
  },
};
const MODEL_IDS = ["twoLevel", "oscillator", "argon"] as const;
const STEPS = 120;

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  axis: boolean;
}

/**
 * FIG.21c: the partition function on top, and four graphs taken from it by
 * differentiating ln Z numerically. Nothing else goes in. Three systems.
 */
export function PartitionToThermoScene() {
  const t = useTranslations("scenes.partitionToThermo");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.62, maxHeight: 460, minHeight: 450, fullView: "fill" });
  const [model, setModel] = useState<ThermoModelId>("twoLevel");
  const [xs, setXs] = useState<Record<ThermoModelId, number>>({
    twoLevel: MODELS.twoLevel.x.start,
    oscillator: MODELS.oscillator.x.start,
    argon: MODELS.argon.x.start,
  });
  const spec = MODELS[model];
  const x = xs[model];
  const now = thermoFromZ(model, x);
  const zName = model === "argon" ? "Z^(1/N)" : "Z";

  // ---- Layout: Z first, then two rows of two ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(620);
  const zWidth = wide ? width * 0.36 : width;
  const zHeight = wide ? height : height * 0.31;
  const gridX = wide ? zWidth : 0;
  const gridY = wide ? 0 : zHeight;
  const cellW = (width - gridX) / 2;
  // The lower row also carries the name of the axis.
  const cellH = (height - gridY - u(16)) / 2;
  const boxes: Record<ThermoKey, Box> = {
    Z: { x: 0, y: 0, w: zWidth, h: zHeight, axis: true },
    F: { x: gridX, y: gridY, w: cellW, h: cellH, axis: false },
    E: { x: gridX + cellW, y: gridY, w: cellW, h: cellH, axis: false },
    S: { x: gridX, y: gridY + cellH, w: cellW, h: cellH + u(16), axis: true },
    C: { x: gridX + cellW, y: gridY + cellH, w: cellW, h: cellH + u(16), axis: true },
  };
  const frame = (key: ThermoKey) => {
    const b = boxes[key];
    const plot = { left: b.x + u(40), right: b.x + b.w - u(10), top: b.y + u(26), bottom: b.y + b.h - u(b.axis ? 38 : 22) };
    const [lo, hi] = spec.y[key];
    return {
      ...plot,
      toX: (v: number) => plot.left + ((v - spec.x.min) / (spec.x.max - spec.x.min)) * (plot.right - plot.left),
      toY: (v: number) => plot.bottom - ((v - lo) / (hi - lo)) * (plot.bottom - plot.top),
    };
  };
  const panelAt = (px: number, py: number) =>
    PANELS.find(({ key }) => {
      const b = boxes[key];
      return px >= b.x && px < b.x + b.w && py >= b.y && py < b.y + b.h;
    })?.key ?? null;

  const { activeKey, pointer } = useSceneHover(canvasRef, panelAt);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const small = { bounds: { width, height }, color: tokens.textLabel, font: tokens.fontHudSmall, scale: tokens.scale } as const;
    const samples = Array.from({ length: STEPS + 1 }, (_, i) => {
      const at = spec.x.min + (i / STEPS) * (spec.x.max - spec.x.min);
      return { at, v: thermoFromZ(model, at) };
    });
    const xTicks = model === "argon" ? [100, 300, 500] : [1, 2, 3];
    const hovered = pointer ? panelAt(pointer.x, pointer.y) : null;

    for (const { key, color } of PANELS) {
      const p = frame(key);
      const [lo, hi] = spec.y[key];
      const active = activeKey === key;
      const c = tokens[color];

      // ---- Axes ----
      ctx.lineWidth = 1;
      const y = niceTicks(lo, hi, Math.max(2, (p.bottom - p.top) / u(40)));
      for (const v of y.ticks) {
        ctx.strokeStyle = tokens.grid;
        strokeLine(ctx, p.left, p.toY(v), p.right, p.toY(v));
        drawLabel(ctx, formatTick(v, y.step).replace("-", "−"), p.left - u(4), p.toY(v), { ...small, align: "right", margin: 1 });
      }
      ctx.strokeStyle = tokens.axes;
      strokeLine(ctx, p.left, p.top, p.left, p.bottom);
      strokeLine(ctx, p.left, p.bottom, p.right, p.bottom);
      for (const v of xTicks) {
        strokeLine(ctx, p.toX(v), p.bottom, p.toX(v), p.bottom + u(3));
        drawLabel(ctx, String(v), p.toX(v), p.bottom + u(12), { ...small, align: "center" });
      }
      if (boxes[key].axis) drawLabel(ctx, spec.axis, p.right, p.bottom + u(27), { ...small, align: "right" });
      const unit = spec.units[key];
      const name = key === "Z" ? zName : NAMES[key];
      drawLabel(ctx, unit ? `${name} (${unit})` : name, boxes[key].x + u(6), boxes[key].y + u(11), { ...small, color: c });

      // ---- The curve ----
      ctx.strokeStyle = hexToRgba(c, activeKey && PANELS.some((q) => q.key === activeKey) && !active && key !== "Z" ? 0.45 : 1);
      ctx.lineWidth = u(active ? 3 : 2);
      ctx.beginPath();
      samples.forEach((s, i) => (i === 0 ? ctx.moveTo(p.toX(s.at), p.toY(s.v[key])) : ctx.lineTo(p.toX(s.at), p.toY(s.v[key]))));
      ctx.stroke();

      // ---- The chosen temperature ----
      const marked = activeKey === "temperature";
      ctx.strokeStyle = marked ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(marked ? 1.5 : 1);
      ctx.setLineDash([u(3), u(3)]);
      strokeLine(ctx, p.toX(x), p.top, p.toX(x), p.bottom);
      ctx.setLineDash([]);

      // S is the falling slope of F, and C_V the slope of ⟨E⟩: show the tangent.
      if ((key === "F" && activeKey === "S") || (key === "E" && activeKey === "C")) {
        const d = (spec.x.max - spec.x.min) * 1e-3;
        const slope = (thermoFromZ(model, x + d)[key] - thermoFromZ(model, x - d)[key]) / (2 * d);
        const reach = (spec.x.max - spec.x.min) * 0.2;
        ctx.save();
        ctx.beginPath();
        ctx.rect(p.left, p.top, p.right - p.left, p.bottom - p.top);
        ctx.clip();
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(2);
        strokeLine(ctx, p.toX(x - reach), p.toY(now[key] - reach * slope), p.toX(x + reach), p.toY(now[key] + reach * slope));
        ctx.restore();
      }
      hollowDot(ctx, p.toX(x), p.toY(now[key]), u(active ? 5.5 : 4), c, c, u(1));

      // ---- Measurement at the pointer ----
      if (hovered === key && pointer && pointer.x >= p.left && pointer.x <= p.right && pointer.y >= p.top && pointer.y <= p.bottom) {
        const at = spec.x.min + ((pointer.x - p.left) / (p.right - p.left)) * (spec.x.max - spec.x.min);
        const v = thermoFromZ(model, at)[key];
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        strokeLine(ctx, p.left, p.toY(v), pointer.x, p.toY(v));
        strokeLine(ctx, pointer.x, p.toY(v), pointer.x, p.bottom);
        ctx.setLineDash([]);
        hollowDot(ctx, pointer.x, p.toY(v), u(4), tokens.textBright, tokens.bg1, u(2));
        const plate = { ...small, color: tokens.textBright, plate: tokens.bg1 } as const;
        drawLabel(ctx, signed(v, spec.digits[key]), p.left - u(2), p.toY(v), { ...plate, align: "right", margin: 1 });
        drawLabel(ctx, at.toFixed(model === "argon" ? 0 : 2), pointer.x, p.bottom + u(12), { ...plate, align: "center" });
      }
    }
  });

  const value = (key: ThermoKey) => {
    const text = signed(now[key], spec.digits[key]);
    const unit = spec.units[key];
    return unit ? `${text}${unit === "10⁷" ? " × " : " "}${unit}` : text;
  };

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={PANELS.map(({ key, color }) => ({
              label: key === "Z" ? zName : NAMES[key],
              value: value(key),
              color: `var(--color-${color})`,
              guideKey: key,
            }))}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="model"
            label={t("model")}
            value={model}
            onChange={setModel}
            options={MODEL_IDS.map((key) => ({ key, label: t(`models.${key}`) }))}
          />
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={x}
            min={spec.x.min}
            max={spec.x.max}
            step={spec.x.step}
            onChange={(v) => setXs((all) => ({ ...all, [model]: v }))}
            display={spec.show(x)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
