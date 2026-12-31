"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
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
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  DEMAG_BATH,
  DEMAG_ENDS,
  demagRun,
  simpleDemagTemperature,
  spinLevels,
  spinTilt,
} from "@/lib/physics/thermodynamics/cold-frontier";
import {
  FULL_ENTROPY,
  effectiveField,
  isolatedTemperature,
  ratioForEntropy,
  spinEntropy,
} from "@/lib/physics/thermodynamics/magnetic-cooling";

/** Ends of the logarithmic temperature axis, K. */
const T_LO = 0.01;
const T_HI = 10;
const T_TICKS = [0.01, 0.1, 1, 10];
const S_HI = 1.6;
const S_TICKS = [0, 0.5, 1, 1.5];
const CURVE_STEPS = 140;
const SPINS = 24;
const COLUMNS = 12;
const MAX_FIELD = 4;

const kelvin = (T: number) => {
  if (T === 0) return "0 K";
  return T < 0.9995 ? `${(T * 1000).toFixed(T < 0.0995 ? 1 : 0)} mK` : `${T.toFixed(2)} K`;
};

/**
 * FIG.29c — magnetic cooling of chrome alum. The spins of the salt between a
 * helium bath and an open link, and the same run on the graph of entropy
 * against temperature: down at the bath's temperature, then across at
 * constant entropy.
 */
export function AdiabaticDemagnetisationScene() {
  const t = useTranslations("scenes.adiabaticDemagnetisation");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: 500,
    minHeight: 420,
    fullView: "fill",
  });
  const [high, setHigh] = useState(2);
  const [lowChoice, setLow] = useState(0);
  const low = Math.min(lowChoice, high);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const block = { left: Math.max(u(12), width / 2 - u(230)), right: Math.min(width - u(12), width / 2 + u(230)) };
  const bathTop = u(6);
  const bathBottom = u(26);
  const saltTop = u(42);
  const saltBottom = u(102);
  const plot = { left: u(40), right: width - u(14), top: u(140), bottom: height - u(42) };
  const decades = Math.log(T_HI / T_LO);
  const toX = (T: number) => plot.left + (Math.log(T / T_LO) / decades) * (plot.right - plot.left);
  const atFraction = (f: number) => T_LO * Math.exp(f * decades);
  const toY = (s: number) => plot.bottom - (s / S_HI) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const floor = isolatedTemperature(DEMAG_BATH, high, 0);
  const startEntropy = spinEntropy(0, DEMAG_BATH);
  const alignedEntropy = spinEntropy(high, DEMAG_BATH);
  const last = isolatedTemperature(DEMAG_BATH, high, low);

  const timeRef = useRef<() => number>(() => 0);
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < saltBottom + u(4)) {
      if (y < bathBottom) return "bath";
      return y > saltTop && x > block.left && x < block.right ? "spins" : null;
    }
    const s = demagRun(timeRef.current(), high, low);
    if (Math.hypot(x - toX(s.temperature), y - toY(s.entropy)) < u(12)) return "temperature";
    if (Math.abs(x - toX(floor)) < u(6) && y > plot.top && y < plot.bottom) return "floor";
    if (Math.abs(x - toX(DEMAG_BATH)) < u(8) && y > toY(startEntropy) && y < toY(alignedEntropy)) return "removed";
    return inPlot(x, y) ? "entropy" : null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const now = demagRun(time, high, low);
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { ...small, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- The bath, the link and the salt ----
    const mid = (block.left + block.right) / 2;
    const linked = now.phase === "magnetise";
    ctx.fillStyle = hexToRgba(tokens.blue, on("bath") ? 0.35 : 0.2);
    ctx.fillRect(block.left, bathTop, block.right - block.left, bathBottom - bathTop);
    drawLabel(ctx, t("bath"), block.left + u(8), (bathTop + bathBottom) / 2, { ...prose, color: tokens.textBright });
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(3);
    if (linked) line(mid, bathBottom, mid, saltTop);
    else line(mid, bathBottom, mid + u(12), bathBottom + u(9));
    drawLabel(ctx, t(linked ? "linkClosed" : "linkOpen"), mid + u(18), (bathBottom + saltTop) / 2, prose);
    ctx.strokeStyle = on("spins") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(on("spins") ? 2 : 1);
    ctx.strokeRect(block.left, saltTop, block.right - block.left, saltBottom - saltTop);

    // The field: vertical lines, stronger with B.
    ctx.strokeStyle = hexToRgba(tokens.magenta, 0.55 * (now.field / MAX_FIELD));
    ctx.lineWidth = u(on("high") || on("low") ? 3 : 2);
    const cell = (block.right - block.left) / COLUMNS;
    for (let i = 1; i < COLUMNS; i++) line(block.left + i * cell, saltTop + u(3), block.left + i * cell, saltBottom - u(3));

    const half = Math.min(u(10), cell * 0.42);
    spinLevels(effectiveField(now.field) / now.temperature, SPINS).forEach((m, i) => {
      const cx = block.left + ((i % COLUMNS) + 0.5) * cell;
      const cy = saltTop + (i < COLUMNS ? 0.27 : 0.73) * (saltBottom - saltTop);
      const tilt = spinTilt(m) * (i % 2 === 0 ? 1 : -1);
      const dx = Math.sin(tilt) * half;
      const dy = -Math.cos(tilt) * half;
      drawArrow(ctx, cx - dx, cy - dy, cx + dx, cy + dy, tokens.cyan, u(1.5), u(5));
    });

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
    drawLabel(ctx, t("entropyAxis"), u(6), plot.top - u(15), prose);
    drawLabel(ctx, t("temperatureAxis"), (plot.left + plot.right) / 2, plot.bottom + u(30), { ...prose, align: "center" });

    // The most entropy the spins can have.
    ctx.strokeStyle = tokens.textDim;
    ctx.setLineDash([u(2), u(4)]);
    line(plot.left, toY(FULL_ENTROPY), plot.right, toY(FULL_ENTROPY));
    // The coldest this run could end: field all the way off.
    ctx.strokeStyle = on("floor") ? tokens.textBright : tokens.amber;
    ctx.lineWidth = u(on("floor") ? 2 : 1);
    line(toX(floor), toY(alignedEntropy), toX(floor), plot.bottom);
    ctx.setLineDash([]);

    // ---- The curve without a field, and the one for the field now ----
    const curve = (B: number, color: string, w: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(w);
      ctx.beginPath();
      for (let i = 0; i <= CURVE_STEPS; i++) {
        const T = atFraction(i / CURVE_STEPS);
        const y = toY(spinEntropy(B, T));
        if (i === 0) ctx.moveTo(toX(T), y);
        else ctx.lineTo(toX(T), y);
      }
      ctx.stroke();
    };
    curve(0, tokens.amber, on("entropy") ? 3 : 2);
    curve(now.field, tokens.magenta, on("high") || on("low") ? 3 : 2);

    // ---- The way so far ----
    const x0 = toX(DEMAG_BATH);
    const from = toY(startEntropy);
    const here = { x: toX(now.temperature), y: toY(now.entropy) };
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("removed") ? 4 : 2.5);
    line(x0, from, x0, linked ? here.y : toY(alignedEntropy));
    if (now.phase === "lower") line(x0, toY(alignedEntropy), here.x, here.y);
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(here.x, here.y, u(5.5), 0, Math.PI * 2);
    ctx.fill();
    if (on("temperature")) drawFocusRing(ctx, here.x, here.y, u(11), tokens.cyan, tokens.scale);

    // ---- Names of the curves, on the cold side of one and the warm side of the other ----
    const name = { ...small, font: tokens.fontLabel, plate: tokens.bg, scale: tokens.scale } as const;
    drawLabel(ctx, "B = 0", toX(effectiveField(0) / ratioForEntropy(1.05)) - u(8), toY(1.05), {
      ...name,
      color: tokens.amber,
      align: "right",
    });
    drawLabel(ctx, `B = ${now.field.toFixed(1)} T`, toX(effectiveField(now.field) / ratioForEntropy(0.12)) + u(10), toY(0.12), {
      ...name,
      color: tokens.magenta,
    });
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DEMAG_ENDS.lower });
  timeRef.current = playback.getTime;
  const now = demagRun(playback.time, high, low);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="step" note={t(`steps.${now.phase}`)} noteKey="step" />
          <SceneReadout
            items={[
              { label: t("fieldNow"), value: `${now.field.toFixed(2)} T`, color: "var(--color-magenta)", guideKey: "fieldNow" },
              { label: t("temperature"), value: kelvin(now.temperature), color: "var(--color-cyan)", guideKey: "temperature" },
              { label: t("entropy"), value: `${now.entropy.toFixed(2)} R`, guideKey: "entropy" },
              { label: t("removed"), value: `${(100 * (1 - alignedEntropy / startEntropy)).toFixed(0)}%`, guideKey: "removed" },
              { label: t("end"), value: kelvin(last), color: "var(--color-cyan)", guideKey: "end" },
              { label: t("simple"), value: kelvin(simpleDemagTemperature(high, low)), guideKey: "simple" },
              { label: t("floor"), value: kelvin(floor), color: "var(--color-amber)", guideKey: "floor" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("high")}
            guideKey="high"
            value={high}
            min={0.5}
            max={MAX_FIELD}
            step={0.1}
            onChange={setHigh}
            display={`${high.toFixed(1)} T`}
          />
          <SceneSlider
            label={t("low")}
            guideKey="low"
            value={low}
            min={0}
            max={0.5}
            step={0.01}
            onChange={setLow}
            display={`${low.toFixed(2)} T`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
