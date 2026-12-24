"use client";

import { useEffect, useRef, useState } from "react";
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
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { g_SI } from "@/lib/physics/constants";
import { massFromPeriod, seatPeriod, stepOscillator } from "@/lib/physics/dictionary-forces";
import { drawAxes, drawCurve, drawGuidelines, drawPoint, drawSpring, drawingAndGraph, graphOn } from "./force-graph";

type Place = "ground" | "orbit";
const PLACES: readonly Place[] = ["ground", "orbit"];
const MASS_RANGE = [0, 120] as const;
const PERIOD_RANGE = [0, 2.6] as const;
/** The seat is let go this far from its middle position, m, and the run lasts this long, s. */
const AMPLITUDE = 0.1;
const RUN_TIME = 12;

/** A seat between springs, whose period gives the mass of the person in it, on the ground and in orbit alike. */
export function InertialBalanceScene() {
  const t = useTranslations("scenes.inertialBalance");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.15 : 0.5,
    maxHeight: tall ? 440 : 340,
    minHeight: tall ? 360 : 260,
    initialWidth: 640,
    fullView: "fill",
  });
  const [mass, setMass] = useState(70);
  const [place, setPlace] = useState<Place>("ground");

  const period = seatPeriod(mass);
  const omega = (2 * Math.PI) / period;
  const state = useRef({ x: AMPLITUDE, v: 0, elapsed: 0 });

  const u = (n: number) => n * tokens.scale;
  const layout = drawingAndGraph(width, height, tokens.scale);
  useEffect(() => setTall(layout.stacked), [layout.stacked]);
  const d = layout.drawing;
  const g = graphOn(layout.graph, MASS_RANGE, PERIOD_RANGE);

  // The seat rides on a rail; a tenth of a metre is a sixth of the drawing.
  const midX = d.x + d.w / 2;
  const railY = d.y + d.h * 0.66;
  const pxPerMetre = (d.w * 0.16) / AMPLITUDE;
  const seatW = d.w * 0.24;
  const personH = Math.min(d.h * 0.42, d.w * 0.4);
  const weightLen = (mass / MASS_RANGE[1]) * d.h * 0.27;

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (g.inside(px, py)) {
      if (Math.hypot(px - g.px(mass), py - g.py(period)) < u(11)) return "period";
      return Math.abs(py - g.py(seatPeriod(g.xAt(px)))) < u(9) ? "period" : null;
    }
    const sx = midX + state.current.x * pxPerMetre;
    if (py > railY + u(6) && Math.abs(px - sx) < u(14)) return "scale";
    if (Math.abs(px - sx) < seatW / 2 && py > railY - personH - u(10) && py <= railY) return "mass";
    return null;
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    simulation: {
      step: (dt) => {
        const next = stepOscillator(state.current, omega, dt);
        state.current = { ...next, elapsed: state.current.elapsed + dt };
      },
      reset: () => {
        state.current = { x: AMPLITUDE, v: 0, elapsed: 0 };
      },
      isDone: () => state.current.elapsed >= RUN_TIME,
    },
    draw: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const sx = midX + state.current.x * pxPerMetre;
      const onMass = key === "mass" || key === "found";
      const onPeriod = key === "period";

      // ── Walls, rail and the two springs.
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(3);
      ctx.beginPath();
      for (const wall of [d.x + u(2), d.x + d.w - u(2)]) {
        ctx.moveTo(wall, railY - u(34));
        ctx.lineTo(wall, railY + u(4));
      }
      ctx.stroke();
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(d.x, railY + u(4));
      ctx.lineTo(d.x + d.w, railY + u(4));
      ctx.stroke();
      drawSpring(ctx, d.x + u(3), sx - seatW / 2, railY - u(10), u(7), tokens.textDim, u(1.3), 7);
      drawSpring(ctx, d.x + d.w - u(3), sx + seatW / 2, railY - u(10), u(7), tokens.textDim, u(1.3), 7);

      // The middle position, which the seat keeps passing.
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(midX, railY - personH - u(14));
      ctx.lineTo(midX, railY + u(4));
      ctx.stroke();
      ctx.setLineDash([]);

      // ── Seat and person; the body is drawn wider for a larger mass.
      ctx.fillStyle = tokens.bg;
      ctx.fillRect(sx - seatW / 2, railY - u(16), seatW, u(16));
      ctx.fillStyle = hexToRgba(tokens.textDim, 0.25);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.2);
      ctx.beginPath();
      ctx.roundRect(sx - seatW / 2, railY - u(16), seatW, u(16), u(3));
      ctx.fill();
      ctx.stroke();
      const head = personH * 0.16;
      const bodyW = seatW * (0.3 + 0.4 * (mass / MASS_RANGE[1]));
      const bodyTop = railY - personH + 2 * head + u(2);
      ctx.fillStyle = hexToRgba(tokens.cyan, onMass ? 0.5 : 0.28);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(onMass ? 2.5 : 1.3);
      ctx.beginPath();
      ctx.roundRect(sx - bodyW / 2, bodyTop, bodyW, railY - u(16) - bodyTop, Math.min(bodyW / 3, u(12)));
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(sx, railY - personH + head, head, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // The weight, on the ground only: what a bathroom scale would have to carry.
      if (place === "ground") {
        drawArrow(ctx, sx, railY + u(8), sx, railY + u(8) + weightLen, tokens.amber, u(key === "scale" ? 3.5 : 2.5), Math.min(u(9), weightLen * 0.7));
        drawLabel(ctx, "W", sx + u(8), railY + u(8) + weightLen * 0.6, {
          bounds,
          color: tokens.amber,
          font: tokens.fontLabel,
        });
      }
      drawLabel(ctx, t(place), midX, d.y + u(8), {
        bounds,
        color: tokens.textDim,
        align: "center",
        font: tokens.fontLabel,
        direction: "inherit",
      });

      // ── The period against the mass.
      drawAxes(ctx, tokens, bounds, g, { x: t("massAxis"), y: t("periodAxis") });
      drawCurve(ctx, g, (m) => seatPeriod(m), { color: tokens.magenta, width: u(onPeriod ? 3 : 2.2) });
      const px = g.px(mass);
      const py = g.py(period);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(onMass ? 2 : 1);
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(g.x, py);
      ctx.lineTo(px, py);
      ctx.lineTo(px, g.y + g.h);
      ctx.stroke();
      ctx.setLineDash([]);
      drawPoint(ctx, px, py, u(5), tokens.textBright);
      if (onPeriod) drawFocusRing(ctx, px, py, u(11), tokens.magenta, tokens.scale);

      const p = hover.pointer;
      if (p && g.inside(p.x, p.y)) {
        const m = g.xAt(p.x);
        const T = seatPeriod(m);
        drawGuidelines(ctx, tokens, bounds, g, { x: m, y: T, xText: `${m.toFixed(0)} kg`, yText: `${T.toFixed(2)} s`, color: tokens.magenta });
      }
    },
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              { label: t("period"), value: `${period.toFixed(3)} s`, color: "var(--color-magenta)", guideKey: "period" },
              { label: t("found"), value: `${massFromPeriod(period).toFixed(0)} kg`, color: "var(--color-cyan)", guideKey: "found" },
              { label: t("scale"), value: `${(place === "ground" ? mass * g_SI : 0).toFixed(0)} N`, color: "var(--color-amber)", guideKey: "scale" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow guideKey="place" value={place} onChange={setPlace} options={PLACES.map((id) => ({ id, label: t(id) }))} />
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={mass}
            min={40}
            max={120}
            step={1}
            onChange={setMass}
            onCommit={() => {
              if (playback.status === "ended") playback.replay();
            }}
            display={`${mass} kg`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
