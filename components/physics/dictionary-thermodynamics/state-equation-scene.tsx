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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import {
  CO2_TABLE,
  CO2_TEMPERATURES,
  co2Pressure,
  idealBar,
  vdwBar,
  type Co2Temperature,
} from "@/lib/physics/thermodynamics/carbon-dioxide-states";

/** Volume of the one mole, L: a logarithmic axis and slider. */
const V_MIN = 0.06;
const V_MAX = 2;
const P_MAX = 150;
const X_TICKS = [0.1, 0.2, 0.5, 1, 2];
const Y_TICKS = [0, 50, 100, 150];

const bar = (p: number) => `${p >= 100 ? p.toFixed(0) : p.toFixed(1)} bar`;
const litre = (v: number) => `${Number(v.toPrecision(2))} L`;

/**
 * Equation of state, FIG.1 of the dictionary article: one mole of carbon
 * dioxide. Fix the temperature and the volume, and the equation gives the
 * pressure. Two equations are drawn beside the reference data of NIST.
 */
export function StateEquationScene() {
  const t = useTranslations("scenes.stateEquation");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 390,
    minHeight: 280,
    initialWidth: 600,
    fullView: "fill",
  });
  const [T, setT] = useState<Co2Temperature>(320);
  const [V, setV] = useState(0.5);

  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(40), right: width - u(14), top: u(28), bottom: height - u(42) };
  const span = Math.log(V_MAX / V_MIN);
  const toX = (v: number) => plot.left + (Math.log(v / V_MIN) / span) * (plot.right - plot.left);
  const toY = (p: number) => plot.bottom - (p / P_MAX) * (plot.bottom - plot.top);
  const values = { ideal: idealBar(T, V), vdw: vdwBar(T, V), reference: co2Pressure(T, V) };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < plot.left || x > plot.right || y < plot.top || y > plot.bottom) return null;
    const v = V_MIN * Math.exp(((x - plot.left) / (plot.right - plot.left)) * span);
    const near = (
      [
        ["reference", co2Pressure(T, v)],
        ["vdw", vdwBar(T, v)],
        ["ideal", idealBar(T, v)],
      ] as const
    ).map(([key, p]) => ({ key, d: Math.abs(toY(p) - y) }));
    const best = near.reduce((a, b) => (b.d < a.d ? b : a));
    if (best.d <= u(9)) return best.key;
    return Math.abs(x - toX(V)) <= u(8) ? "volume" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const v of X_TICKS) {
      ctx.moveTo(toX(v), plot.top);
      ctx.lineTo(toX(v), plot.bottom);
    }
    for (const p of Y_TICKS) {
      ctx.moveTo(plot.left, toY(p));
      ctx.lineTo(plot.right, toY(p));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();

    // The chosen volume.
    ctx.strokeStyle = activeKey === "volume" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(activeKey === "volume" ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(toX(V), plot.top);
    ctx.lineTo(toX(V), plot.bottom);
    ctx.stroke();
    ctx.setLineDash([]);

    const colors = { ideal: tokens.amber, vdw: tokens.magenta, reference: tokens.cyan };
    const fade = (key: keyof typeof colors) =>
      activeKey !== null && activeKey in colors && activeKey !== key ? 0.35 : 1;
    const curve = (key: keyof typeof colors, f: (v: number) => number, w: number, dash: number[]) => {
      ctx.strokeStyle = hexToRgba(colors[key], fade(key));
      ctx.lineWidth = u(activeKey === key ? w + 1.5 : w);
      ctx.setLineDash(dash.map(u));
      ctx.beginPath();
      for (let i = 0; i <= 300; i++) {
        const v = V_MIN * Math.exp((span * i) / 300);
        if (i === 0) ctx.moveTo(toX(v), toY(f(v)));
        else ctx.lineTo(toX(v), toY(f(v)));
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    curve("ideal", (v) => idealBar(T, v), 2, [6, 4]);
    curve("vdw", (v) => vdwBar(T, v), 2, []);
    // The reference: a thin line through points of the table, thinned to stay apart.
    curve("reference", (v) => co2Pressure(T, v), 1, []);
    ctx.fillStyle = hexToRgba(colors.reference, fade("reference"));
    let last: { x: number; y: number } | null = null;
    for (const [v, p] of CO2_TABLE[T]) {
      if (v > V_MAX || v < V_MIN) continue;
      const at = { x: toX(v), y: toY(p) };
      if (last && Math.hypot(at.x - last.x, at.y - last.y) < u(13)) continue;
      last = at;
      ctx.beginPath();
      ctx.arc(at.x, at.y, u(3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    for (const key of ["ideal", "vdw", "reference"] as const) {
      if (values[key] > P_MAX) continue;
      ctx.fillStyle = colors[key];
      ctx.beginPath();
      ctx.arc(toX(V), toY(values[key]), u(5), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === key) drawFocusRing(ctx, toX(V), toY(values[key]), u(9), colors[key], tokens.scale);
    }

    for (const p of Y_TICKS) drawLabel(ctx, String(p), plot.left - u(6), toY(p), { ...small, align: "right" });
    for (const v of X_TICKS) {
      drawLabel(ctx, String(v), toX(v), plot.bottom + u(12), { ...small, align: v === V_MAX ? "right" : "center" });
    }
    drawLabel(ctx, "P (bar)", plot.left, plot.top - u(13), small);
    drawLabel(ctx, t("volumeAxis"), plot.right, plot.bottom + u(29), { ...small, align: "right", direction: "inherit" });

    // Names, in the corner that every curve leaves free.
    (["ideal", "vdw", "reference"] as const).forEach((key, i) => {
      const y = plot.top + u(10 + 16 * i);
      const name = drawLabel(ctx, t(`names.${key}`), plot.right - u(4), y, {
        ...small,
        color: colors[key],
        align: "right",
        direction: "inherit",
        plate: tokens.bg1,
        scale: tokens.scale,
      });
      const x = name.x - u(18);
      ctx.strokeStyle = colors[key];
      ctx.lineWidth = u(key === "reference" ? 1 : 2);
      ctx.setLineDash(key === "ideal" ? [u(5), u(3)] : []);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + u(14), y);
      ctx.stroke();
      ctx.setLineDash([]);
      if (key === "reference") {
        ctx.fillStyle = colors.reference;
        ctx.beginPath();
        ctx.arc(x + u(7), y, u(3), 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Measurement guidelines.
    if (pointer && (activeKey === "ideal" || activeKey === "vdw" || activeKey === "reference")) {
      const v = V_MIN * Math.exp(((pointer.x - plot.left) / (plot.right - plot.left)) * span);
      if (v >= V_MIN && v <= V_MAX) {
        const p = { ideal: idealBar, vdw: vdwBar, reference: (_: number, x: number) => co2Pressure(T, x) }[activeKey](T, v);
        if (p <= P_MAX && p >= 0) {
          ctx.strokeStyle = colors[activeKey];
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          ctx.beginPath();
          ctx.moveTo(plot.left, toY(p));
          ctx.lineTo(toX(v), toY(p));
          ctx.lineTo(toX(v), plot.bottom);
          ctx.stroke();
          ctx.setLineDash([]);
          const plate = { ...small, color: colors[activeKey], plate: tokens.bg1, scale: tokens.scale } as const;
          drawLabel(ctx, bar(p), plot.left + u(4), toY(p) - u(10), plate);
          drawLabel(ctx, litre(v), toX(v), plot.bottom - u(10), { ...plate, align: "center" });
        }
      }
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
              { label: t("names.ideal"), value: bar(values.ideal), color: "var(--color-amber)", guideKey: "ideal" },
              { label: t("names.vdw"), value: bar(values.vdw), color: "var(--color-magenta)", guideKey: "vdw" },
              { label: t("names.reference"), value: bar(values.reference), color: "var(--color-cyan)", guideKey: "reference" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("volume")}
            guideKey="volume"
            value={Math.log10(V)}
            min={Math.log10(V_MIN)}
            max={Math.log10(V_MAX)}
            step={0.001}
            onChange={(v) => setV(Math.min(V_MAX, Math.max(V_MIN, 10 ** v)))}
            display={litre(V)}
          />
          <OptionRow
            guideKey="temperature"
            label={t("temperature")}
            options={CO2_TEMPERATURES.map((k) => ({ key: String(k), label: `${k} K` }))}
            value={String(T)}
            onChange={(k) => setT(Number(k) as Co2Temperature)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
