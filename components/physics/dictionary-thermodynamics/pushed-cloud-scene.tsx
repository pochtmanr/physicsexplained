"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover,
  useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { BOLTZMANN_CONSTANT } from "@/lib/physics/constants";
import { rmsAlongAxis } from "@/lib/physics/thermodynamics/brownian-figures";
import {
  PUSH, bell, cloudAt, einsteinD, readCloud, sphereMobility, unitKicks,
} from "@/lib/physics/thermodynamics/dictionary-m5-5";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";

const MICRON = 1e-6;
const { time: TIME, duration: DURATION, bin: BIN, window: WINDOW, grains: GRAINS } = PUSH;
const X_TICKS = [-25, 0, 25, 50].map((at) => ({ at, text: String(at).replace("-", "−") }));
const Y_TICKS = [0, 0.1, 0.2, 0.3].map((at) => ({ at, text: `${Math.round(at * 100)}%` }));
const TOP = 0.34;
const GHOSTS = [15, 30, 45];
const lanes = (() => {
  const rng = createRng(17);
  return Array.from({ length: GRAINS }, () => 0.04 + 0.92 * rng());
})();

/**
 * Einstein relation, dictionary figure: grains in water let go at one place
 * under a steady push. The drift gives the mobility, the widening gives the
 * diffusion coefficient, and their ratio is kT whatever the liquid.
 */
export function PushedCloudScene() {
  const t = useTranslations("scenes.pushedCloud");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 430, minHeight: 350, initialWidth: 640, fullView: "fill",
  });
  const [force, setForce] = useState<number>(PUSH.force.start);
  const [viscosity, setViscosity] = useState<number>(PUSH.viscosity.start);
  const [temperature, setTemperature] = useState<number>(PUSH.temperature.start);
  const kicks = useMemo(unitKicks, []);
  const mobility = sphereMobility(viscosity * 1e-3, PUSH.radius);
  const D = einsteinD(mobility, temperature);
  const newtons = force * 1e-15;

  const u = (n: number) => n * tokens.scale;
  const strip = { top: u(8), bottom: height * 0.3 };
  const plot: Plot = { left: u(40), right: width - u(14), top: height * 0.3 + u(34), bottom: height - u(40), x: WINDOW, y: [0, TOP] };
  const clockRef = useRef(0);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < plot.left || x > plot.right) return null;
    const mean = toX(plot, (mobility * newtons * clockRef.current) / MICRON);
    if (y > strip.top && y < strip.bottom) return Math.abs(x - mean) < u(10) ? "mobility" : "spread";
    if (!inPlot(plot, x, y)) return null;
    return Math.abs(x - mean) < u(10) ? "mobility" : "spread";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (clock) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const time = (clock / DURATION) * TIME;
      clockRef.current = time;
      const places = cloudAt(kicks, time, mobility, newtons, D).map((x) => x / MICRON);
      const mean = (mobility * newtons * time) / MICRON;

      // ---- The grains ----
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "spread" ? 0.9 : 0.55);
      const bins = new Map<number, number>();
      places.forEach((x, i) => {
        const b = Math.round(x / BIN);
        bins.set(b, (bins.get(b) ?? 0) + 1 / GRAINS);
        if (x < WINDOW[0] || x > WINDOW[1]) return;
        ctx.beginPath();
        ctx.arc(toX(plot, x), strip.top + lanes[i] * (strip.bottom - strip.top), u(1.6), 0, 2 * Math.PI);
        ctx.fill();
      });
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.strokeRect(plot.left, strip.top, plot.right - plot.left, strip.bottom - strip.top);

      // ---- Their number along the way ----
      drawAxes(ctx, tokens, plot, { bounds, xTicks: X_TICKS, yTicks: Y_TICKS, title: t("shareAxis"), xTitle: t("placeAxis") });
      ctx.save();
      ctx.beginPath();
      ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
      ctx.clip();
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "spread" ? 0.65 : 0.4);
      for (const [b, share] of bins) {
        const x0 = toX(plot, (b - 0.5) * BIN);
        ctx.fillRect(x0 + 0.5, toY(plot, share), toX(plot, (b + 0.5) * BIN) - x0 - 1, plot.bottom - toY(plot, share));
      }
      const curve = (at: number) => {
        const s = rmsAlongAxis(D, at) / MICRON;
        const m = (mobility * newtons * at) / MICRON;
        ctx.beginPath();
        for (let i = 0; i <= 300; i++) {
          const x = WINDOW[0] + ((WINDOW[1] - WINDOW[0]) * i) / 300;
          ctx.lineTo(toX(plot, x), toY(plot, BIN * bell(x - m, s)));
        }
        ctx.stroke();
      };
      ctx.strokeStyle = hexToRgba(tokens.amber, 0.35);
      ctx.lineWidth = u(1.2);
      for (const g of GHOSTS) if (g < time) curve(g);
      if (time > 1) {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(2);
        curve(time);
      }
      ctx.restore();

      // ---- Start and mean place, through both pictures ----
      ctx.lineWidth = 1;
      ctx.strokeStyle = tokens.textDim;
      ctx.setLineDash([u(3), u(4)]);
      strokeLine(ctx, toX(plot, 0), strip.top, toX(plot, 0), strip.bottom);
      strokeLine(ctx, toX(plot, 0), plot.top, toX(plot, 0), plot.bottom);
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(activeKey === "mobility" || activeKey === "force" ? 3.2 : 2);
      strokeLine(ctx, toX(plot, mean), strip.top, toX(plot, mean), strip.bottom);
      strokeLine(ctx, toX(plot, mean), plot.top, toX(plot, mean), plot.bottom);
      if (pointer && inPlot(plot, pointer.x, pointer.y)) {
        const b = Math.round(fromX(plot, pointer.x) / BIN);
        const label = `${(b * BIN).toFixed(1).replace("-", "−")} µm: ${(100 * (bins.get(b) ?? 0)).toFixed(1)}%`;
        drawLabel(ctx, label, pointer.x, plot.bottom - u(10), {
          bounds, font: tokens.fontHudSmall, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, align: "center",
        });
      }
    },
  });
  const time = (playback.time / DURATION) * TIME;
  const cloud = readCloud(cloudAt(kicks, time, mobility, newtons, D), time);
  const measured = force > 0 && time >= 5 ? cloud.mean / time / newtons : NaN;
  const show = (value: number, digits: number, unit: string) => (Number.isFinite(value) ? `${value.toFixed(digits)} ${unit}` : "—");

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" note={t("speed", { rate: TIME / DURATION })} noteKey="run" />
        <SceneReadout
          items={[
            { label: t("mobility"), value: show(measured / 1e9, 3, "µm/s per fN"), color: "var(--color-magenta)", guideKey: "mobility" },
            { label: t("spread"), value: show(time >= 5 ? cloud.D / MICRON ** 2 : NaN, 3, "µm²/s"), color: "var(--color-cyan)", guideKey: "spread" },
            { label: t("ratio"), value: show((cloud.D / measured) * 1e21, 1, "× 10⁻²¹ J"), guideKey: "ratio" },
            { label: t("thermal"), value: `${(BOLTZMANN_CONSTANT * temperature * 1e21).toFixed(2)} × 10⁻²¹ J`, color: "var(--color-amber)", guideKey: "thermal" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("force")} guideKey="force" value={force} min={PUSH.force.min} max={PUSH.force.max} step={0.25} onChange={setForce}
          display={`${force.toFixed(2)} fN`} />
        <SceneSlider label={t("viscosity")} guideKey="viscosity" value={viscosity} min={PUSH.viscosity.min} max={PUSH.viscosity.max} step={0.1}
          onChange={setViscosity} display={`${viscosity.toFixed(1)} mPa·s`} />
        <SceneSlider label={t("temperature")} guideKey="temperature" value={temperature} min={PUSH.temperature.min} max={PUSH.temperature.max} step={1}
          onChange={setTemperature} display={`${temperature} K`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
