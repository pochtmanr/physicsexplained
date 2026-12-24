"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, drawLabel, formatTick,
  hexToRgba, niceTicks, syncCanvas, useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  LIQUIDS, MARK_GAP, ballFallSpeed, sphereReynolds, stokesFallSpeed, viscosityFromFall, type LiquidId,
} from "@/lib/physics/fluid-drag";
import { formatPow } from "@/lib/physics/format-pow";
import { GuideRow, SceneFrame, dot, drawPlot, inside, makePlot, probe, trace } from "./friction-drag-kit";

const D_MAX = 5;
/** Seconds on screen for the fall between the marks. */
const SHOWN = 5;
const LIQUID_IDS = Object.keys(LIQUIDS) as LiquidId[];
const METRE = 1e-3;

/** A falling-ball viscometer: time a steel ball between two marks, and Stokes' law gives the viscosity. */
export function FallingBallScene() {
  const t = useTranslations("scenes.fallingBall");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const reducedMotion = useReducedMotion();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 430, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [liquid, setLiquid] = useState<LiquidId>("glycerol");
  const [mm, setMm] = useState(2);
  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  const speed = ballFallSpeed(mm * METRE, liquid);
  const time = MARK_GAP / speed;
  const reynolds = sphereReynolds(speed, mm * METRE, LIQUIDS[liquid].density, LIQUIDS[liquid].viscosity);
  // Speeds in mm/s, on a scale that holds the largest ball.
  const real = (d: number) => (d <= 0 ? 0 : ballFallSpeed(d * METRE, liquid) * 1e3);
  const stokes = (d: number) => stokesFallSpeed(d * METRE, liquid) * 1e3;
  const top = stokes(D_MAX) * 1.05;
  const { ticks, step } = niceTicks(0, top, 5);
  const tube = { x: width * 0.15, half: Math.min(width * 0.075, u(44)), top: u(20), bottom: height - u(14) };
  const markA = tube.top + (tube.bottom - tube.top) * 0.2;
  const markB = tube.top + (tube.bottom - tube.top) * 0.88;
  const plot = makePlot(
    { left: width * 0.3 + u(44), right: width - u(16), top: u(38), bottom: height - u(42) }, [0, D_MAX], [0, top],
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(plot, x, y)) {
      const d = plot.xAt(x);
      return Math.abs(y - plot.y(stokes(d))) < Math.abs(y - plot.y(real(d))) ? "stokes" : "speed";
    }
    if (Math.abs(x - tube.x) > tube.half + u(10)) return null;
    return Math.min(Math.abs(y - markA), Math.abs(y - markB)) < u(9) ? "time" : "liquid";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: time,
    rate: time / SHOWN,
    draw: (now) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;
      ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "liquid" ? 0.3 : 0.16);
      ctx.fillRect(tube.x - tube.half, tube.top + u(12), tube.half * 2, tube.bottom - tube.top - u(12));
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(tube.x - tube.half, tube.top);
      ctx.lineTo(tube.x - tube.half, tube.bottom);
      ctx.lineTo(tube.x + tube.half, tube.bottom);
      ctx.lineTo(tube.x + tube.half, tube.top);
      ctx.stroke();
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(activeKey === "time" ? 3 : 1.5);
      ctx.beginPath();
      for (const y of [markA, markB]) {
        ctx.moveTo(tube.x - tube.half - u(5), y);
        ctx.lineTo(tube.x + tube.half + u(5), y);
      }
      ctx.stroke();
      const y = markA + (markB - markA) * Math.min(1, now / time);
      const r = u(3) + u(2.2) * mm;
      dot(ctx, tube.x, y, r, tokens.cyan);
      if (activeKey === "size") drawFocusRing(ctx, tube.x, y, r + u(4), tokens.cyan, scale);

      drawPlot(ctx, tokens, plot, {
        xTicks: [0, 1, 2, 3, 4, 5].map((v) => [v, String(v)] as const),
        yTicks: ticks.map((v) => [v, formatTick(v, step)] as const),
        xTitle: t("sizeAxis"), yTitle: t("speedAxis"), bounds,
      });
      trace(ctx, plot, stokes, [0, D_MAX], { color: tokens.amber, width: u(activeKey === "stokes" ? 3 : 1.5), dash: [u(6), u(4)] });
      trace(ctx, plot, real, [0, D_MAX], { color: tokens.cyan, width: u(activeKey === "speed" ? 3 : 2) });
      dot(ctx, plot.x(mm), plot.y(speed * 1e3), u(5), tokens.textBright);
      drawLabel(ctx, `Re = ${formatPow(reynolds, 2)}`, plot.left + u(10), plot.top + u(12), { ...small, direction: "ltr" });
      if (pointer && inside(plot, pointer.x, pointer.y)) {
        const s = activeKey === "stokes";
        probe(ctx, tokens, plot, pointer.x, s ? stokes : real, { x: (v) => `${v.toFixed(1)} mm`, y: (v) => formatPow(v, 2) }, s ? tokens.amber : tokens.cyan, bounds);
      }
    },
  });

  const change = (nextMm: number, nextLiquid: LiquidId) => {
    playback.seek((playback.getTime() / time) * (MARK_GAP / ballFallSpeed(nextMm * METRE, nextLiquid)));
    setMm(nextMm);
    setLiquid(nextLiquid);
  };
  const replayIfEnded = () => {
    if (playback.status === "ended" && !reducedMotion) playback.replay();
  };
  const read = viscosityFromFall(speed, mm * METRE, liquid);
  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("time"), value: `${time.toPrecision(3)} s`, color: "var(--color-mint)", guideKey: "time" },
            { label: t("speed"), value: `${formatPow(speed * 1e3, 3)} mm/s`, color: "var(--color-cyan)", guideKey: "speed" },
            { label: t("computed"), value: `${read.toPrecision(3)} Pa·s`, color: "var(--color-amber)", guideKey: "computed" },
            { label: t("true"), value: `${LIQUIDS[liquid].viscosity.toPrecision(3)} Pa·s`, guideKey: "computed" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <GuideRow guideKey="liquid">
          {LIQUID_IDS.map((id) => (
            <Button key={id} active={liquid === id} aria-pressed={liquid === id}
              onClick={() => { change(mm, id); replayIfEnded(); }}>{t(id)}</Button>
          ))}
        </GuideRow>
        <SceneSlider label={t("size")} guideKey="size" value={mm} min={0.5} max={D_MAX} step={0.1}
          onChange={(v) => change(v, liquid)} onCommit={replayIfEnded} display={`${mm.toFixed(1)} mm`} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
