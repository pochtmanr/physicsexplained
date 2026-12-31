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
import { ChoiceRow } from "@/components/physics/the-clausius-clapeyron-relation/choice-row";
import {
  THROTTLE_GASES,
  throttleGas,
  throttleState,
  type ThrottleGas,
} from "@/lib/physics/thermodynamics/cold-frontier";

/** Ends of the logarithmic temperature axis, K. */
const T_LOW = 3;
const T_HIGH = 1000;
const T_TICKS = [10, 100, 1000];
/** Cooling for one bar of pressure drop, K. Below zero the gas warms. */
const Y_LOW = -0.25;
const Y_HIGH = 1.5;
const Y_TICKS = [0, 0.5, 1, 1.5];
const STEPS = 140;

const signed = (v: number) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(2)}`;

/**
 * FIG.29b — how much a gas cools when it is throttled through one bar, against
 * the temperature it starts from: the van der Waals formula for nitrogen,
 * hydrogen and helium, with the measured inversion temperatures.
 */
export function JouleThomsonInversionScene() {
  const t = useTranslations("scenes.jouleThomsonInversion");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 430,
    minHeight: 350,
    fullView: "fill",
  });
  const [gas, setGas] = useState<ThrottleGas>("H₂");
  const [logT, setLogT] = useState(Math.log10(300));

  const boiling = throttleGas(gas).boilingPoint;
  // At the end of the slider the gas is at its boiling point, not colder.
  const start = Math.max(boiling, Number(Math.pow(10, logT).toPrecision(3)));
  const state = throttleState(gas, start);
  const cooling = (g: ThrottleGas, T: number) => -throttleState(g, T).changePerBar;

  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(42), right: width - u(16), top: u(32), bottom: height - u(42) };
  const span = Math.log(T_HIGH / T_LOW);
  const toX = (T: number) => plot.left + (Math.log(T / T_LOW) / span) * (plot.right - plot.left);
  const toT = (x: number) => T_LOW * Math.exp(((x - plot.left) / (plot.right - plot.left)) * span);
  const toY = (v: number) => plot.bottom - ((v - Y_LOW) / (Y_HIGH - Y_LOW)) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const mark = { x: toX(start), y: toY(cooling(gas, start)) };
  const zero = toY(0);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - mark.x, y - mark.y) < u(10)) return "change";
    if (Math.hypot(x - toX(state.measuredInversion), y - zero) < u(9)) return "measured";
    if (Math.hypot(x - toX(state.vdwInversion), y - zero) < u(9)) return "model";
    if (!inPlot(x, y)) return null;
    const T = toT(x);
    if (T >= boiling && Math.abs(y - toY(cooling(gas, T))) < u(9)) return "gas";
    return y > zero ? "result" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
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

    // ---- Where the gas warms ----
    ctx.fillStyle = hexToRgba(tokens.red, on("result") ? 0.18 : 0.1);
    ctx.fillRect(plot.left, zero, plot.right - plot.left, plot.bottom - zero);

    // ---- Axes ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const v of Y_TICKS) {
      line(plot.left, toY(v), plot.right, toY(v));
      drawLabel(ctx, v.toFixed(1), plot.left - u(6), toY(v), { ...small, align: "right" });
    }
    for (const T of T_TICKS) {
      line(toX(T), plot.top, toX(T), plot.bottom);
      drawLabel(ctx, String(T), toX(T), plot.bottom + u(13), { ...small, align: "center" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, zero, plot.right, zero);
    drawLabel(ctx, t("coolingAxis"), u(6), plot.top - u(18), prose);
    drawLabel(ctx, t("temperatureAxis"), (plot.left + plot.right) / 2, plot.bottom + u(30), {
      ...prose,
      align: "center",
    });
    drawLabel(ctx, t("warmsHere"), plot.left + u(6), (zero + plot.bottom) / 2, { ...prose, color: tokens.textDim });

    // ---- The three gases, each from its boiling point up ----
    for (const g of THROTTLE_GASES) {
      const mine = g === gas;
      const from = throttleGas(g).boilingPoint;
      ctx.strokeStyle = mine ? tokens.cyan : hexToRgba(tokens.textDim, 0.45);
      ctx.lineWidth = u(mine ? (on("gas") ? 3 : 2) : 1.25);
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const T = from * Math.pow(T_HIGH / from, i / STEPS);
        const y = toY(cooling(g, T));
        if (i === 0) ctx.moveTo(toX(T), y);
        else ctx.lineTo(toX(T), y);
      }
      ctx.stroke();
      drawLabel(ctx, g, toX(from), toY(cooling(g, from)) - u(10), {
        ...small,
        color: mine ? tokens.cyan : tokens.textLabel,
        font: tokens.fontLabel,
        align: "center",
      });
    }

    // ---- Where it turns: the formula and the measurement ----
    const model = toX(state.vdwInversion);
    const measured = toX(state.measuredInversion);
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(model, zero, u(3), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("measured") ? 3 : 2);
    ctx.beginPath();
    ctx.arc(measured, zero, u(6), 0, Math.PI * 2);
    ctx.stroke();
    if (on("measured")) drawFocusRing(ctx, measured, zero, u(11), tokens.amber, tokens.scale);
    if (on("model")) drawFocusRing(ctx, model, zero, u(9), tokens.cyan, tokens.scale);

    // ---- The gas in front of the valve ----
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(on("start") ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line(mark.x, plot.top, mark.x, plot.bottom);
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(mark.x, mark.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (on("change")) drawFocusRing(ctx, mark.x, mark.y, u(10), tokens.magenta, tokens.scale);

    // ---- Measurement at the pointer ----
    if (pointer && on("gas") && inPlot(pointer.x, pointer.y)) {
      const T = Math.max(boiling, toT(pointer.x));
      const v = cooling(gas, T);
      const y = toY(v);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, y, pointer.x, y);
      line(pointer.x, y, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      const read = { ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, v.toFixed(2).replace("-", "−"), plot.left - u(2), y, { ...read, align: "right" });
      drawLabel(ctx, `${T.toFixed(0)} K`, pointer.x, plot.bottom + u(13), { ...read, align: "center" });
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
              { label: t("change"), value: `${signed(state.changePerBar)} K/bar`, color: "var(--color-magenta)", guideKey: "change" },
              { label: t("model"), value: `${state.vdwInversion.toFixed(0)} K`, color: "var(--color-cyan)", guideKey: "model" },
              { label: t("measured"), value: `${state.measuredInversion} K`, color: "var(--color-amber)", guideKey: "measured" },
              {
                label: t("result"),
                value: (
                  <span dir="auto">
                    {t(state.modelCools !== state.cools ? "disagree" : state.cools ? "cools" : "warms")}
                  </span>
                ),
                guideKey: "result",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="gas"
            value={gas}
            options={THROTTLE_GASES.map((g) => ({ id: g, label: t(g === "N₂" ? "nitrogen" : g === "H₂" ? "hydrogen" : "helium") }))}
            onChange={(next: ThrottleGas) => {
              setGas(next);
              setLogT((v) => Math.max(v, Math.log10(throttleGas(next).boilingPoint)));
            }}
          />
          <SceneSlider
            label={t("start")}
            guideKey="start"
            value={logT}
            min={Math.log10(boiling)}
            max={3}
            step={0.005}
            onChange={setLogT}
            display={`${start < 10 ? start.toFixed(1) : start.toFixed(0)} K`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
