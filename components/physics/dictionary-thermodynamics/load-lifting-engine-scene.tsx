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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LIFTER, liftingCycle, liftingState } from "@/lib/physics/thermodynamics/dictionary-m3-1";
import { dot, drawHead, pvFrame } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { strokeLine } from "./heat-kit";
import { drawGas } from "./m24-kit";

const LEG_SECONDS = 3;
const DURATION = 4 * LEG_SECONDS;
const V_MAX = 0.0027;
const P_MAX = 240_000;
const LIFT = { min: 5, max: 15 };
const MASS_MAX = 100;
const STEPS = ["step1", "step2", "step3", "step4"] as const;

/**
 * Dictionary figure (heat engine): air under a piston lifts loads one after
 * another. A flame heats it under the load, cold water cools it without the
 * load. The loop on the P–V plane is a rectangle of area m·g·h.
 */
export function LoadLiftingEngineScene() {
  const t = useTranslations("scenes.loadLiftingEngine");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 390, minHeight: 300, initialWidth: 600, fullView: "fill" });
  const [mass, setMass] = useState(50);
  const [lift, setLift] = useState(10);
  const cycle = liftingCycle(mass, lift / 100);
  const at = (time: number) => {
    const s = Math.min(time / LEG_SECONDS, 3.9999);
    const leg = Math.floor(s);
    return { leg, state: liftingState(cycle, leg, time >= DURATION ? 1 : s - leg) };
  };

  // ---- Layout: the cylinder with its shelf, then the graph ----
  const u = (n: number) => n * tokens.scale;
  const cylW = Math.min(width * 0.2, u(170));
  const shelfW = Math.min(width * 0.12, u(90));
  const cyl = { left: u(10), top: u(12), base: height - u(48) };
  const blockMax = u(44);
  const perMetre = (cyl.base - cyl.top - blockMax - u(12)) / (LIFTER.rest + LIFT.max / 100);
  const yOf = (metres: number) => cyl.base - metres * perMetre;
  const gx = cyl.left + cylW + shelfW + u(48);
  const frame = pvFrame({ left: gx, top: u(28), width: width - gx - u(14), height: height - u(28) - u(30) }, V_MAX, P_MAX);
  const blockH = u(8) + (mass / MASS_MAX) * (blockMax - u(8));

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x < gx - u(44)) {
      if (y > cyl.base) return at(playback.getTime()).leg < 2 ? "heatIn" : "heatOut";
      return x < cyl.left + cylW ? "gas" : "work";
    }
    const c = cycle.corners;
    const V = frame.V(x);
    const P = frame.P(y);
    return V > c[0].V && V < c[2].V && P > c[0].P && P < c[2].P ? "work" : null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, scale: tokens.scale } as const;
    const { leg, state } = at(time);
    const heating = leg < 2;
    const pistonY = yOf(state.V / LIFTER.area);
    const topY = yOf(LIFTER.rest + lift / 100);

    // ---- Gas, piston, walls ----
    drawGas(ctx, tokens, { x: cyl.left, y: pistonY, w: cylW, h: cyl.base - pistonY }, (state.T - LIFTER.room) / 900);
    ctx.fillStyle = tokens.textDim;
    ctx.fillRect(cyl.left, pistonY - u(6), cylW, u(6));
    ctx.strokeStyle = activeKey === "gas" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(cyl.left, cyl.top);
    ctx.lineTo(cyl.left, cyl.base);
    ctx.lineTo(cyl.left + cylW, cyl.base);
    ctx.lineTo(cyl.left + cylW, cyl.top);
    ctx.stroke();
    // Stops, below the resting piston and above the raised one
    ctx.lineWidth = u(3);
    for (const y of [yOf(LIFTER.rest) + u(1.5), topY - u(8)]) {
      strokeLine(ctx, cyl.left, y, cyl.left + u(6), y);
      strokeLine(ctx, cyl.left + cylW - u(6), y, cyl.left + cylW, y);
    }

    // ---- The load: on the piston while the gas is heated, then on the shelf ----
    const shelfX = cyl.left + cylW + u(3);
    ctx.fillStyle = tokens.textDim;
    ctx.fillRect(shelfX, topY - u(6), shelfW, u(3));
    if (mass > 0) {
      const w = Math.min(shelfW * 0.8, cylW * 0.6);
      const x = heating ? cyl.left + (cylW - w) / 2 : shelfX + (shelfW - w) / 2;
      const y = heating ? pistonY - u(6) - blockH : topY - u(6) - blockH;
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "work" || activeKey === "mass" ? 0.95 : 0.7);
      ctx.fillRect(x, y, w, blockH);
    }

    // ---- What touches the bottom ----
    const color = heating ? tokens.red : tokens.blue;
    const strong = activeKey === (heating ? "heatIn" : "heatOut");
    const bodyTop = cyl.base + u(18);
    ctx.fillStyle = hexToRgba(color, strong ? 0.5 : 0.28);
    ctx.fillRect(cyl.left, bodyTop, cylW, u(22));
    ctx.strokeStyle = color;
    ctx.lineWidth = u(strong ? 2 : 1);
    ctx.strokeRect(cyl.left, bodyTop, cylW, u(22));
    drawLabel(ctx, t(heating ? "flame" : "bath"), cyl.left + cylW / 2, bodyTop + u(11), { ...small, color: tokens.textBright, align: "center", direction: "inherit" });
    for (const f of [0.25, 0.5, 0.75]) drawHead(ctx, cyl.left + f * cylW, cyl.base + u(10), heating ? -Math.PI / 2 : Math.PI / 2, u(9), color);

    // ---- Graph ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const V of [1, 2]) strokeLine(ctx, frame.x(V / 1000), frame.top, frame.x(V / 1000), frame.y(0));
    for (const P of [100, 200]) strokeLine(ctx, frame.left, frame.y(P * 1000), frame.left + frame.width, frame.y(P * 1000));
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, frame.left, frame.top, frame.left, frame.y(0));
    strokeLine(ctx, frame.left, frame.y(0), frame.left + frame.width, frame.y(0));
    const p = cycle.corners.map((c) => ({ x: frame.x(c.V), y: frame.y(c.P) }));
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "work" ? 0.42 : 0.22);
    ctx.fillRect(p[1].x, p[1].y, p[2].x - p[1].x, p[0].y - p[1].y);
    p.forEach((a, i) => {
      const b = p[(i + 1) % 4];
      ctx.strokeStyle = i < 2 ? tokens.red : tokens.blue;
      ctx.lineWidth = u(i === leg ? 4 : 2);
      strokeLine(ctx, a.x, a.y, b.x, b.y);
    });
    if (mass > 0) {
      drawHead(ctx, (p[1].x + p[2].x) / 2, p[1].y, 0, u(11), tokens.red);
      drawHead(ctx, (p[0].x + p[3].x) / 2, p[0].y, Math.PI, u(11), tokens.blue);
    }
    dot(ctx, frame.x(state.V), frame.y(state.P), u(5.5), tokens.textBright);
    for (const P of [0, 100, 200]) drawLabel(ctx, String(P), frame.left - u(6), frame.y(P * 1000), { ...small, align: "right" });
    const name = drawLabel(ctx, "V (L)", frame.left + frame.width, frame.y(0) + u(14), { ...small, align: "right" });
    for (const V of [0, 1, 2]) {
      if (frame.x(V / 1000) + u(6) < name.x) drawLabel(ctx, String(V), frame.x(V / 1000), frame.y(0) + u(14), { ...small, align: "center" });
    }
    drawLabel(ctx, "P (kPa)", frame.left, frame.top - u(14), small);
  };
  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const now = at(playback.time);

  const J = (v: number) => `${v.toFixed(0)} J`;
  const percent = (v: number) => `${(v * 100).toFixed(1)} %`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("step"), value: <span dir="auto">{t(STEPS[now.leg])}</span>, guideKey: "step" },
              { label: t("gas"), value: `${now.state.T.toFixed(0)} K`, guideKey: "gas" },
              { label: t("heatIn"), value: J(cycle.heatIn), color: "var(--color-red)", guideKey: "heatIn" },
              { label: t("work"), value: J(cycle.work), color: "var(--color-cyan)", guideKey: "work" },
              { label: t("heatOut"), value: J(cycle.heatOut), color: "var(--color-blue)", guideKey: "heatOut" },
              { label: t("efficiency"), value: percent(cycle.efficiency), guideKey: "efficiency" },
              { label: t("limit"), value: percent(cycle.limit), guideKey: "limit" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("mass")} guideKey="mass" value={mass} min={0} max={MASS_MAX} step={5} onChange={setMass} display={`${mass} kg`} />
          <SceneSlider label={t("lift")} guideKey="lift" value={lift} min={LIFT.min} max={LIFT.max} step={1} onChange={setLift} display={`${lift} cm`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
