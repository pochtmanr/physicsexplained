"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ANOMALY_DATA, anomalyValue, compare, type Particle } from "@/lib/physics/magnetic-anomaly";

const PARTICLES: readonly Particle[] = ["muon", "electron"];
/** Axis of each particle: its ends, ticks and decimals, in units of the last digits. */
const AXIS = {
  muon: { lo: -260, hi: 180, ticks: [-200, -100, 0, 100], digits: 0 },
  electron: { lo: -0.2, hi: 2.1, ticks: [0, 0.5, 1, 1.5, 2], digits: 1 },
} as const;
const THEORIES = {
  muon: ["theory2020", "theory2025"],
  electron: ["caesium", "rubidium"],
} as const;

/**
 * Measured and predicted values of a = (g − 2)/2 with their uncertainties, for
 * the muon and for the electron, and the gap between them.
 */
export function MagneticMomentTestScene() {
  const t = useTranslations("scenes.magneticMomentTest");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 420,
    minHeight: 380,
    fullView: "fill",
  });
  const [particle, setParticle] = useState<Particle>("muon");
  const [theory, setTheory] = useState<Record<Particle, string>>({ muon: "theory2025", electron: "rubidium" });

  const { base, exponent, values, reference } = ANOMALY_DATA[particle];
  const axis = AXIS[particle];
  const measured = anomalyValue(particle, reference);
  const predicted = anomalyValue(particle, theory[particle]);
  const gap = compare(measured, predicted);

  // ---- Layout: one row per value, its name above its bar ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(14), right: width - u(14), top: u(8), bottom: height - u(44) };
  const row = (plot.bottom - plot.top) / values.length;
  const toX = (v: number) => plot.left + ((v - axis.lo) / (axis.hi - axis.lo)) * (plot.right - plot.left);
  const barY = (i: number) => plot.top + row * (i + 0.5) + u(9);
  const keyOf = (id: string) => (id === reference ? "measured" : id === predicted.id ? "predicted" : "values");

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < plot.top || y > plot.bottom || x < plot.left || x > plot.right) return null;
    return keyOf(values[Math.min(values.length - 1, Math.floor((y - plot.top) / row))].id);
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

    // ---- Axis ----
    ctx.lineWidth = 1;
    for (const tick of axis.ticks) {
      ctx.strokeStyle = tokens.grid;
      line(toX(tick), plot.top, toX(tick), plot.bottom);
      drawLabel(ctx, tick.toFixed(axis.digits).replace("-", "−"), toX(tick), plot.bottom + u(13), {
        ...small,
        align: "center",
      });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    drawLabel(ctx, t(`axis.${particle}`), (plot.left + plot.right) / 2, plot.bottom + u(31), {
      ...prose,
      align: "center",
    });

    // ---- Bands of one standard uncertainty for the two values compared ----
    for (const [v, color, key] of [[measured, tokens.cyan, "measured"], [predicted, tokens.amber, "predicted"]] as const) {
      const x0 = Math.max(plot.left, toX(v.value - v.error));
      const x1 = Math.min(plot.right, toX(v.value + v.error));
      ctx.fillStyle = hexToRgba(color, on(key) || on("sigma") ? 0.28 : 0.13);
      ctx.fillRect(x0, plot.top, x1 - x0, plot.bottom - plot.top);
      ctx.strokeStyle = hexToRgba(color, 0.7);
      ctx.lineWidth = 1;
      line(toX(v.value), plot.top, toX(v.value), plot.bottom);
    }

    // ---- The values ----
    values.forEach((v, i) => {
      const color = v.kind === "predicted" ? tokens.amber : tokens.cyan;
      const compared = v.id === reference || v.id === predicted.id;
      const y = barY(i);
      const [x0, x, x1] = [v.value - v.error, v.value, v.value + v.error].map(toX);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(compared ? 3 : 1.75);
      line(x0, y, x1, y);
      line(x0, y - u(4), x0, y + u(4));
      line(x1, y - u(4), x1, y + u(4));
      ctx.beginPath();
      if (v.kind === "predicted") ctx.rect(x - u(4), y - u(4), u(8), u(8));
      else ctx.arc(x, y, u(4.5), 0, Math.PI * 2);
      ctx.fillStyle = compared ? color : tokens.bg;
      ctx.fill();
      ctx.lineWidth = u(1.75);
      ctx.stroke();
      if (compared && on(keyOf(v.id))) drawFocusRing(ctx, x, y, u(10), color, tokens.scale);
      // Names sit on the empty side: left of the middle for values on the right, and the reverse.
      const right = x < (plot.left + plot.right) / 2;
      drawLabel(ctx, t(`values.${v.id}`), right ? plot.right - u(2) : plot.left + u(2), y - u(14), {
        ...prose,
        color: compared ? tokens.textBright : tokens.textDim,
        align: right ? "right" : "left",
        plate: hexToRgba(tokens.bg, 0.75),
        scale: tokens.scale,
      });
    });

    // ---- The gap between the two, measured under the last row ----
    if (on("difference")) {
      const y = plot.bottom - u(4);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(2);
      line(toX(measured.value), y, toX(predicted.value), y);
    }

    // ---- The value at the pointer ----
    if (pointer && pointer.y >= plot.top && pointer.y <= plot.bottom) {
      const i = Math.min(values.length - 1, Math.floor((pointer.y - plot.top) / row));
      const v = values[i];
      const digits = particle === "muon" ? 1 : 2;
      const text = `${v.value.toFixed(digits).replace("-", "−")} ± ${v.error.toFixed(digits)}`;
      drawLabel(ctx, text, toX(v.value), barY(i) - u(14), {
        ...small,
        color: v.kind === "predicted" ? tokens.amber : tokens.cyan,
        align: "center",
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
  });

  /** A value written in full, 0.001 165 920 715. */
  const full = (offset: number) => {
    const digits = particle === "muon" ? 12 : 14;
    const value = ((base + offset) * Math.pow(10, exponent)).toFixed(digits);
    return `${value.slice(0, 2)}${value.slice(2).replace(/(\d{3})(?=\d)/g, "$1 ")}`;
  };
  const { props: particleLink } = useFigureLinkTarget("particle", "scene");
  const { props: theoryLink } = useFigureLinkTarget("theory", "scene");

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
              { label: t("measured"), value: full(measured.value), color: "var(--color-cyan)", guideKey: "measured" },
              { label: t("predicted"), value: full(predicted.value), color: "var(--color-amber)", guideKey: "predicted" },
              {
                label: t("difference"),
                value: `${gap.difference.toFixed(particle === "muon" ? 0 : 2).replace("-", "−")} × 10${particle === "muon" ? "⁻¹¹" : "⁻¹²"}`,
                guideKey: "difference",
              },
              { label: t("sigma"), value: `${gap.sigma.toFixed(1)} σ`, guideKey: "sigma" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...particleLink}>
            {PARTICLES.map((key) => (
              <Button key={key} active={particle === key} aria-pressed={particle === key} onClick={() => setParticle(key)}>
                {t(`particles.${key}`)}
              </Button>
            ))}
          </div>
          <div className="figure-link flex flex-wrap items-center gap-2" {...theoryLink}>
            {THEORIES[particle].map((id) => (
              <Button
                key={id}
                active={theory[particle] === id}
                aria-pressed={theory[particle] === id}
                onClick={() => setTheory((now) => ({ ...now, [particle]: id }))}
              >
                {t(`values.${id}`)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
