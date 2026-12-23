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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  FULL_ENTROPY,
  coolingCycle,
  ratioForEntropy,
  effectiveField,
  spinEntropy,
} from "@/lib/physics/thermodynamics/magnetic-cooling";

/** Ends of the logarithmic temperature axis, K. */
const T_LO = 0.01;
const T_HI = 10;
const T_TICKS = [0.01, 0.1, 1, 10];
const S_HI = 1.6;
const S_TICKS = [0, 0.5, 1, 1.5];
const STEPS = 160;
const atFraction = (f: number) => T_LO * Math.pow(T_HI / T_LO, f);
const fraction = (T: number) => Math.log(T / T_LO) / Math.log(T_HI / T_LO);
const kelvin = (T: number) => (T < 0.9995 ? `${(T * 1000).toFixed(0)} mK` : `${T.toFixed(2)} K`);

/**
 * Entropy of the spins in chrome alum against temperature, without a field and
 * with one, and the two steps of magnetic cooling drawn between the curves.
 */
export function MagneticCoolingEntropyScene() {
  const t = useTranslations("scenes.magneticCoolingEntropy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 420,
    minHeight: 320,
    fullView: "fill",
  });
  const [field, setField] = useState(2);
  const [bath, setBath] = useState(1.3);
  const cycle = coolingCycle(bath, field);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(40), right: width - u(14), top: u(28), bottom: height - u(42) };
  const toX = (T: number) => plot.left + fraction(T) * (plot.right - plot.left);
  const toT = (x: number) => atFraction((x - plot.left) / (plot.right - plot.left));
  const toY = (s: number) => plot.bottom - (s / S_HI) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const start = { x: toX(bath), y: toY(cycle.startEntropy) };
  const aligned = { x: toX(bath), y: toY(cycle.alignedEntropy) };
  const end = { x: toX(cycle.finalTemperature), y: aligned.y };
  /** Which of the two curves is nearer to a point. */
  const nearest = (x: number, y: number) => {
    const T = toT(x);
    return Math.abs(y - toY(spinEntropy(0, T))) <= Math.abs(y - toY(spinEntropy(field, T))) ? "zeroField" : "withField";
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - start.x, y - start.y) < u(10)) return "bath";
    if (Math.hypot(x - end.x, y - end.y) < u(10)) return "final";
    if (Math.abs(x - start.x) < u(8) && y > start.y && y < aligned.y) return "removed";
    if (Math.abs(y - aligned.y) < u(8) && x > end.x && x < aligned.x) return "final";
    return inPlot(x, y) ? nearest(x, y) : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const s of S_TICKS) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(s), plot.right, toY(s));
      drawLabel(ctx, s.toFixed(1), plot.left - u(6), toY(s), { ...small, align: "right" });
    }
    for (const T of T_TICKS) {
      ctx.strokeStyle = tokens.grid;
      line(toX(T), plot.top, toX(T), plot.bottom);
      drawLabel(ctx, String(T), toX(T), plot.bottom + u(13), { ...small, align: "center" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    drawLabel(ctx, t("entropyAxis"), u(6), plot.top - u(14), prose);
    drawLabel(ctx, t("temperatureAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), {
      ...prose,
      align: "center",
    });

    // ---- The ceiling: every direction equally likely ----
    ctx.strokeStyle = on("ceiling") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(on("ceiling") ? 1.75 : 1);
    ctx.setLineDash([u(2), u(4)]);
    line(plot.left, toY(FULL_ENTROPY), plot.right, toY(FULL_ENTROPY));
    ctx.setLineDash([]);
    drawLabel(ctx, "ln 4", plot.left + u(5), toY(FULL_ENTROPY) + u(11), {
      ...small,
      color: on("ceiling") ? tokens.textBright : tokens.textLabel,
    });

    // ---- The two curves ----
    const curve = (B: number, key: string, color: string) => {
      const other = key === "zeroField" ? "withField" : "zeroField";
      ctx.strokeStyle = on(other) ? hexToRgba(color, 0.35) : color;
      ctx.lineWidth = u(on(key) || (key === "withField" && on("field")) ? 3 : 2);
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const T = atFraction(i / STEPS);
        const y = toY(spinEntropy(B, T));
        if (i === 0) ctx.moveTo(toX(T), y);
        else ctx.lineTo(toX(T), y);
      }
      ctx.stroke();
    };
    curve(0, "zeroField", tokens.amber);
    curve(field, "withField", tokens.magenta);

    // ---- The two steps ----
    const step = (key: string) => u(on(key) ? 3.5 : 2.5);
    if (aligned.y - start.y > u(10)) {
      drawArrow(ctx, start.x, start.y, aligned.x, aligned.y, tokens.cyan, step("removed"), u(9));
    }
    if (aligned.x - end.x > u(10)) {
      drawArrow(ctx, aligned.x, aligned.y, end.x, end.y, tokens.cyan, step("final"), u(9));
    }
    // The final temperature, read down to the axis.
    ctx.strokeStyle = on("final") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(3)]);
    line(end.x, end.y, end.x, plot.bottom);
    ctx.setLineDash([]);
    for (const [p, key] of [[start, "bath"], [aligned, "removed"], [end, "final"]] as const) {
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(p.x, p.y, u(4), 0, Math.PI * 2);
      ctx.fill();
      if (on(key)) drawFocusRing(ctx, p.x, p.y, u(10), tokens.cyan, tokens.scale);
    }

    // ---- Names ----
    const plate = { plate: tokens.bg, scale: tokens.scale } as const;
    const name = { ...small, ...plate, font: tokens.fontLabel } as const;
    drawLabel(ctx, "B = 0", toX(effectiveField(0) / ratioForEntropy(0.6)) - u(8), toY(0.6), {
      ...name,
      color: tokens.amber,
      align: "right",
    });
    drawLabel(ctx, `B = ${field.toFixed(1)} T`, toX(effectiveField(field) / ratioForEntropy(0.15)) + u(8), toY(0.15), {
      ...name,
      color: tokens.magenta,
    });
    if (aligned.y - start.y > u(40)) {
      drawLabel(ctx, "1", start.x + u(8), start.y + (aligned.y - start.y) * 0.4, { ...name, color: tokens.cyan });
    }
    if (aligned.x - end.x > u(60)) {
      drawLabel(ctx, "2", (aligned.x + end.x) / 2, aligned.y - u(14), {
        ...name,
        color: tokens.cyan,
        align: "center",
      });
    }

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y) && (on("zeroField") || on("withField"))) {
      const zero = on("zeroField");
      const T = toT(pointer.x);
      const value = spinEntropy(zero ? 0 : field, T);
      const color = zero ? tokens.amber : tokens.magenta;
      const y = toY(value);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, y, pointer.x, y);
      line(pointer.x, y, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const box = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, value.toFixed(2), plot.left - u(2), y, { ...box, color, align: "right" });
      drawLabel(ctx, kelvin(T), pointer.x, plot.bottom + u(13), { ...box, color: tokens.textBright, align: "center" });
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              {
                label: t("final"),
                value: kelvin(cycle.finalTemperature),
                color: "var(--color-cyan)",
                guideKey: "final",
              },
              {
                label: t("removed"),
                value: `${(100 * (1 - cycle.alignedEntropy / cycle.startEntropy)).toFixed(0)}%`,
                guideKey: "removed",
              },
              { label: t("heat"), value: `${cycle.heatToBath.toFixed(1)} J/mol`, guideKey: "heat" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("field")}
            guideKey="field"
            value={field}
            min={0.2}
            max={4}
            step={0.1}
            onChange={setField}
            display={`${field.toFixed(1)} T`}
          />
          <SceneSlider
            label={t("bath")}
            guideKey="bath"
            value={bath}
            min={1}
            max={4.2}
            step={0.1}
            onChange={setBath}
            display={`${bath.toFixed(1)} K`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
