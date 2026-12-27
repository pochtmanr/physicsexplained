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
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, drawPvAxes, drawHead, placeLabel, pvFrame, strokePath } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { GAS_N, GAS_T, START, gasState } from "@/lib/physics/thermodynamics/pv-paths";
import { isothermalCurve } from "@/lib/physics/thermodynamics/pv-plot";
import { outsidePressure, roundTrip } from "@/lib/physics/thermodynamics/round-trip";

const V_MAX = 0.03;
const P_MAX = 320_000;
const V_END = 0.025;

/**
 * Dictionary, reversible process — one mole of gas at 300 K goes from 10 L to
 * 25 L and back. The outside pressure is drawn both ways; the loop between
 * them is the work the surroundings lose. More steps shrink it, but friction
 * keeps it open.
 */
export function RoundTripCostScene() {
  const t = useTranslations("scenes.roundTripCost");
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
  const [steps, setSteps] = useState(3);
  const [friction, setFriction] = useState(0);
  const trip = roundTrip(GAS_N, GAS_T, START.V, V_END, steps, friction * 1000);

  const u = (n: number) => n * tokens.scale;
  const frame = pvFrame(
    { left: u(40), top: u(28), width: width - u(40) - u(14), height: height - u(28) - u(28) },
    V_MAX,
    P_MAX,
  );
  const out = outsidePressure(GAS_N, GAS_T, START.V, V_END, steps, friction * 1000);
  const back = outsidePressure(GAS_N, GAS_T, V_END, START.V, steps, friction * 1000);
  const levelAt = (path: typeof out, V: number) => {
    for (let i = 0; i < path.length; i += 2) {
      if ((V - path[i].V) * (V - path[i + 1].V) <= 0) return path[i].P;
    }
    return path[0].P;
  };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const V = frame.V(x);
    if (V < START.V || V > V_END) return null;
    const yOut = frame.y(levelAt(out, V));
    const yBack = frame.y(levelAt(back, V));
    if (Math.abs(y - yOut) < u(7)) return "got";
    if (Math.abs(y - yBack) < u(7)) return "paid";
    return y > yBack && y < yOut ? "lost" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawPvAxes(ctx, tokens, frame, bounds);

    // The loop: out along one staircase, back along the other.
    ctx.beginPath();
    [...out, ...back].forEach((p, i) => (i === 0 ? ctx.moveTo(frame.x(p.V), frame.y(p.P)) : ctx.lineTo(frame.x(p.V), frame.y(p.P))));
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.magenta, activeKey === "lost" || activeKey === "entropy" ? 0.42 : 0.22);
    ctx.fill();

    ctx.strokeStyle = hexToRgba(tokens.textBright, 0.7);
    ctx.lineWidth = u(1.25);
    ctx.setLineDash([u(4), u(4)]);
    strokePath(ctx, frame, isothermalCurve(START, V_END, 80));
    ctx.setLineDash([]);

    ctx.lineJoin = "round";
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "got" ? 4 : 2.25);
    strokePath(ctx, frame, out);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "paid" ? 4 : 2.25);
    strokePath(ctx, frame, back);

    // Arrows on the step nearest the middle of each way.
    const middle = (path: typeof out) => {
      const i = Math.floor(steps / 2) * 2;
      return { x: frame.x((path[i].V + path[i + 1].V) / 2), y: frame.y(path[i].P) };
    };
    const a = middle(out);
    const b = middle(back);
    drawHead(ctx, a.x, a.y, 0, u(11), tokens.cyan);
    drawHead(ctx, b.x, b.y, Math.PI, u(11), tokens.amber);
    const end = gasState(GAS_T, V_END);
    dot(ctx, frame.x(START.V), frame.y(START.P), u(5), tokens.textBright);
    dot(ctx, frame.x(end.V), frame.y(end.P), u(5), tokens.textBright);

    const label = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale, direction: "inherit" as const };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    placeLabel(ctx, t("out"), [{ x: a.x, y: a.y + u(18), align: "center" }], { ...label, color: tokens.cyan }, taken);
    placeLabel(ctx, t("back"), [{ x: b.x, y: b.y - u(18), align: "center" }], { ...label, color: tokens.amber }, taken);
  });

  const J = (v: number) => `${v.toFixed(0)} J`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("got"), value: J(trip.got), color: "var(--color-cyan)", guideKey: "got" },
              { label: t("paid"), value: J(trip.paid), color: "var(--color-amber)", guideKey: "paid" },
              { label: t("lost"), value: J(trip.lost), color: "var(--color-magenta)", guideKey: "lost" },
              { label: t("entropy"), value: `${trip.entropy.toFixed(2)} J/K`, guideKey: "entropy" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("steps")}
            guideKey="steps"
            value={steps}
            min={1}
            max={50}
            step={1}
            onChange={setSteps}
            display={String(steps)}
          />
          <SceneSlider
            label={t("friction")}
            guideKey="friction"
            value={friction}
            min={0}
            max={40}
            step={5}
            onChange={setFriction}
            display={`${friction} kPa`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
