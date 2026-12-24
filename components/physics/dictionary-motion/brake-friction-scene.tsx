"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { GALTON_MEANS, GALTON_START, MPH, brakeCoefficient, brakeStop, brakingAt } from "@/lib/physics/dry-friction";
import { SceneFrame, dot, drawPlot, inside, makePlot, probe, trace } from "./friction-drag-kit";

const KMH = 1 / 3.6;
const SPEED_MAX = 100;
/** Length of both tracks, m: the longest stop the sliders allow fits. */
const TRACK = 1050;
const RATE = 5;
const muAt = (kmh: number) => brakeCoefficient(kmh * KMH);

/** Brake blocks on a train: kinetic friction measured against speed in 1878, and what its fall does to a stop. */
export function BrakeFrictionScene() {
  const t = useTranslations("scenes.brakeFriction");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const reducedMotion = useReducedMotion();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66, maxHeight: 440, minHeight: 390, initialWidth: 640, fullView: "fill",
  });
  const [kmh, setKmh] = useState(96);
  const [clamp, setClamp] = useState(0.5);
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const v0 = kmh * KMH;
  const real = brakeStop(v0, clamp, true);
  const ideal = brakeStop(v0, clamp, false);

  const railY = [u(50), u(94)] as const;
  const carW = u(30);
  const roadL = u(14) + carW;
  const roadX = (m: number) => roadL + (m / TRACK) * (width - roadL - u(50));
  const plot = makePlot(
    { left: u(48), right: width - u(18), top: u(156), bottom: height - u(40) }, [0, SPEED_MAX], [0, 0.4],
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(plot, x, y)) return Math.abs(y - plot.y(GALTON_START)) < u(8) && plot.xAt(x) > 15 ? "constant" : "measured";
    if (y > railY[1] + u(12)) return null;
    return y < (railY[0] + railY[1]) / 2 ? "constant" : "measured";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: real.time,
    rate: RATE,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;
      const rows = [
        { key: "constant", color: tokens.amber, falling: false, stop: ideal },
        { key: "measured", color: tokens.magenta, falling: true, stop: real },
      ] as const;
      rows.forEach(({ key, color, falling, stop }, i) => {
        const y = railY[i];
        const on = activeKey === key;
        const s = brakingAt(time, v0, clamp, falling);
        drawLabel(ctx, t(key), u(10), y - u(24), { ...small, color });
        ctx.fillStyle = tokens.gridHeavy;
        ctx.fillRect(u(8), y, width - u(16), u(1.5));
        ctx.fillStyle = hexToRgba(color, 0.7);
        ctx.fillRect(roadX(0), y, roadX(s.x) - roadX(0), u(on ? 5 : 3));
        const x = roadX(s.x);
        ctx.fillStyle = color;
        ctx.fillRect(x - carW, y - u(14), carW, u(10));
        for (const wx of [x - carW * 0.78, x - carW * 0.22]) dot(ctx, wx, y - u(3.5), u(3.5), color);
        ctx.strokeStyle = tokens.textDim;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(roadX(stop.distance), y - u(14));
        ctx.lineTo(roadX(stop.distance), y + u(5));
        ctx.stroke();
        if (s.v === 0) {
          drawLabel(ctx, `${stop.distance.toFixed(0)} m`, x + u(6), y - u(9), { ...small, color: tokens.textBright, direction: "ltr" });
        }
      });

      drawPlot(ctx, tokens, plot, {
        xTicks: [0, 20, 40, 60, 80, 100].map((v) => [v, String(v)] as const),
        yTicks: [0, 0.1, 0.2, 0.3, 0.4].map((v) => [v, v.toFixed(1)] as const),
        xTitle: t("speedAxis"), yTitle: t("muAxis"), bounds,
      });
      trace(ctx, plot, () => GALTON_START, [0, SPEED_MAX], { color: tokens.amber, width: u(activeKey === "constant" ? 3 : 1.5), dash: [u(5), u(4)] });
      trace(ctx, plot, muAt, [0, SPEED_MAX], { color: tokens.magenta, width: u(activeKey === "measured" ? 3 : 2) });
      for (const [mph, mu] of GALTON_MEANS) dot(ctx, plot.x((mph * MPH) / KMH), plot.y(mu), u(3.5), tokens.magenta, tokens.bg1);
      const nowKmh = brakingAt(time, v0, clamp, true).v / KMH;
      dot(ctx, plot.x(nowKmh), plot.y(muAt(nowKmh)), u(5), tokens.textBright);
      if (pointer && inside(plot, pointer.x, pointer.y)) {
        probe(ctx, tokens, plot, pointer.x, muAt, { x: (v) => `${v.toFixed(0)} km/h`, y: (v) => v.toFixed(2) }, tokens.magenta, bounds);
      }
    },
  });

  const keep = (v: number, c: number) => playback.seek((playback.getTime() / real.time) * brakeStop(v * KMH, c, true).time);
  const replayIfEnded = () => {
    if (playback.status === "ended" && !reducedMotion) playback.replay();
  };
  const now = brakingAt(playback.time, v0, clamp, true);
  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" note={t("rate")} />
        <SceneReadout
          items={[
            { label: t("now"), value: `${(now.v / KMH).toFixed(0)} km/h`, guideKey: "scrub" },
            { label: <>μ<sub>k</sub></>, value: brakeCoefficient(now.v).toFixed(2), color: "var(--color-magenta)", guideKey: "measured" },
            { label: t("stopMeasured"), value: `${real.distance.toFixed(0)} m`, color: "var(--color-magenta)", guideKey: "measured" },
            { label: t("stopConstant"), value: `${ideal.distance.toFixed(0)} m`, color: "var(--color-amber)", guideKey: "constant" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("speed")} guideKey="speed" value={kmh} min={20} max={SPEED_MAX} step={1}
          onChange={(v) => { keep(v, clamp); setKmh(v); }} onCommit={replayIfEnded} display={`${kmh} km/h`} />
        <SceneSlider label={t("clamp")} guideKey="clamp" value={clamp} min={0.3} max={0.6} step={0.01}
          onChange={(v) => { keep(kmh, v); setClamp(v); }} onCommit={replayIfEnded} display={`${(clamp * 100).toFixed(0)}%`} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
