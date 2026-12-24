"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawFocusRing, drawLabel,
  formatTick, hexToRgba, niceTicks, syncCanvas, useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { slideStop, slidingAt } from "@/lib/physics/dry-friction";
import { g_SI } from "@/lib/physics/constants";
import { SceneFrame, dot, drawPlot, inside, makePlot, probe, trace } from "./friction-drag-kit";

/** Track and graph share this length, m: the longest slide the sliders allow fits. */
const TRACK = 9.5;

/** A block sent sliding over a level floor: kinetic friction turns its motion into heat, evenly along the way. */
export function SlidingStopScene() {
  const t = useTranslations("scenes.slidingStop");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const reducedMotion = useReducedMotion();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 420, minHeight: 340, initialWidth: 640, fullView: "fill",
  });
  const [v0, setV0] = useState(4);
  const [mu, setMu] = useState(0.3);
  const [mass, setMass] = useState(10);
  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  const stop = slideStop(v0, mu);
  const start = (mass * v0 * v0) / 2;
  const { ticks, step } = niceTicks(0, start * 1.12, 4);
  const size = u(16) + u(16) * Math.cbrt(mass / 20);
  const floorY = Math.min(height * 0.28, u(130));
  const plot = makePlot(
    { left: u(52), right: width - u(40), top: floorY + u(52), bottom: height - u(40) },
    [0, TRACK], [0, start * 1.12],
  );
  const kineticAt = (x: number) => (x >= stop.distance ? 0 : start * (1 - x / stop.distance));
  const heatAt = (x: number) => start - kineticAt(x);

  const timeRef = useRef(0);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(plot, x, y)) {
      const at = plot.xAt(x);
      if (Math.abs(x - plot.x(stop.distance)) < u(7)) return "distance";
      return Math.abs(y - plot.y(heatAt(at))) < Math.abs(y - plot.y(kineticAt(at))) ? "heat" : "kinetic";
    }
    if (y > floorY + u(6)) return null;
    return x < plot.x(slidingAt(timeRef.current, v0, mass, mu).x) - size / 2 ? "friction" : "mass";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: stop.time,
    draw: (time) => {
      timeRef.current = time;
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;
      const s = slidingAt(time, v0, mass, mu);
      const x = plot.x(s.x);

      ctx.fillStyle = tokens.gridHeavy;
      ctx.fillRect(u(8), floorY, width - u(16), u(2));
      // The strip already rubbed: warm where it has been.
      ctx.fillStyle = hexToRgba(tokens.orange, activeKey === "heat" ? 0.95 : 0.6);
      ctx.fillRect(plot.x(0), floorY, x - plot.x(0), u(activeKey === "heat" ? 5 : 3.5));
      ctx.fillStyle = tokens.cyan;
      ctx.fillRect(x - size / 2, floorY - size, size, size);
      if (activeKey === "mass") drawFocusRing(ctx, x, floorY - size / 2, size * 0.9, tokens.cyan, scale);
      if (s.v > 0.02) {
        drawArrow(ctx, x + size / 2, floorY - size * 0.62, x + size / 2 + u(8) + (s.v / 6) * u(56), floorY - size * 0.62, tokens.cyan, u(activeKey === "speed" ? 3.5 : 2), u(7));
        const f = u(10) + (mu * mass / 16) * u(22);
        drawArrow(ctx, x - size / 2, floorY - u(4), x - size / 2 - f, floorY - u(4), tokens.magenta, u(activeKey === "friction" ? 3.5 : 2), u(7));
      }
      drawLabel(ctx, `v = ${s.v.toFixed(1)} m/s`, x, floorY - size - u(13), { ...small, color: tokens.textBright, align: "center", direction: "ltr" });

      drawPlot(ctx, tokens, plot, {
        xTicks: [0, 2, 4, 6, 8].map((v) => [v, String(v)] as const),
        yTicks: ticks.map((v) => [v, formatTick(v, step)] as const),
        xTitle: t("distanceAxis"), yTitle: t("energyAxis"), bounds,
      });
      for (const [f, color, key] of [[heatAt, tokens.orange, "heat"], [kineticAt, tokens.cyan, "kinetic"]] as const) {
        trace(ctx, plot, f, [0, stop.distance], { color: hexToRgba(color, 0.35), width: u(1.5) });
        trace(ctx, plot, f, [0, Math.max(1e-6, s.x)], { color, width: u(activeKey === key ? 3 : 2) });
        dot(ctx, x, plot.y(f(s.x)), u(4), color);
      }
      ctx.strokeStyle = activeKey === "distance" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(activeKey === "distance" ? 2 : 1);
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      // A short stop would run the line through the axis title.
      ctx.moveTo(plot.x(stop.distance), plot.x(stop.distance) < plot.left + u(80) ? plot.top : floorY + u(8));
      ctx.lineTo(plot.x(stop.distance), plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      if (pointer && inside(plot, pointer.x, pointer.y)) {
        const heat = activeKey === "heat";
        probe(ctx, tokens, plot, pointer.x, heat ? heatAt : kineticAt, { x: (v) => `${v.toFixed(1)} m`, y: (v) => v.toFixed(0) }, heat ? tokens.orange : tokens.cyan, bounds);
      }
    },
  });

  /** Keep the same part of the run when its length changes. */
  const keep = (nextV: number, nextMu: number) => {
    playback.seek((playback.getTime() / stop.time) * slideStop(nextV, nextMu).time);
  };
  const replayIfEnded = () => {
    if (playback.status === "ended" && !reducedMotion) playback.replay();
  };
  const now = slidingAt(playback.time, v0, mass, mu);
  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("friction"), value: `${(mu * mass * g_SI).toFixed(1)} N`, color: "var(--color-magenta)", guideKey: "friction" },
            { label: t("kinetic"), value: `${now.kinetic.toFixed(0)} J`, color: "var(--color-cyan)", guideKey: "kinetic" },
            { label: t("heat"), value: `${now.heat.toFixed(0)} J`, color: "var(--color-orange)", guideKey: "heat" },
            { label: t("distance"), value: `${stop.distance.toFixed(2)} m`, guideKey: "distance" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("speed")} guideKey="speed" value={v0} min={1} max={6} step={0.1}
          onChange={(v) => { keep(v, mu); setV0(v); }} onCommit={replayIfEnded} display={`${v0.toFixed(1)} m/s`} />
        <SceneSlider label={<>μ<sub>k</sub></>} ariaLabel={t("muAria")} guideKey="mu" value={mu} min={0.2} max={0.8} step={0.01}
          onChange={(v) => { keep(v0, v); setMu(v); }} onCommit={replayIfEnded} display={mu.toFixed(2)} />
        <SceneSlider label={t("mass")} guideKey="mass" value={mass} min={1} max={20} step={1}
          onChange={setMass} onCommit={replayIfEnded} display={`${mass} kg`} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
