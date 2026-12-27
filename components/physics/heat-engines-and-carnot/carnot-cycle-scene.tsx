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
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  clamp,
  dot,
  drawHead,
  drawPvAxes,
  drawStateGuides,
  placeLabel,
  pvFrame,
  signedJoules,
  strokePath,
} from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  carnotCycleStates,
  carnotEfficiency,
  carnotHeats,
  type CarnotParams,
} from "@/lib/physics/thermodynamics/carnot";
import { amountForHeat, carnotLegs, carnotStateAt } from "@/lib/physics/thermodynamics/carnot-theorem";

const LEG_SECONDS = 3;
const DURATION = 4 * LEG_SECONDS;
const SAMPLES = 40;
/** Fixed axes: every setting of the sliders fits on them. */
const V_MAX = 0.05;
const P_MAX = 360_000;
const V_START = 0.005;
const GAMMA = 5 / 3;
/** Takes in 1000 J on the hot leg at 600 K while the volume doubles. */
const AMOUNT = amountForHeat(1000, 600, 2);
const LEG_KEYS = ["leg1", "leg2", "leg3", "leg4"] as const;

/**
 * FIG.09a — the Carnot cycle of a monatomic ideal gas on fixed PV axes. The
 * state walks once round the loop; heat crosses on the two isotherms only.
 */
export function CarnotCycleScene() {
  const t = useTranslations("scenes.carnotCycle");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 300,
    initialWidth: 600,
    fullView: "fill",
  });
  const [tHot, setTHot] = useState(600);
  const [tCold, setTCold] = useState(300);
  const [ratio, setRatio] = useState(2);

  const params: CarnotParams = {
    nMoles: AMOUNT,
    gamma: GAMMA,
    tHot,
    tCold,
    vStart: V_START,
    expansionRatio: ratio,
  };
  const corners = carnotCycleStates(params).map((s) => ({ V: s.v, P: s.p }));
  const paths = [0, 1, 2, 3].map((leg) =>
    Array.from({ length: SAMPLES + 1 }, (_, i) => {
      const s = carnotStateAt(params, leg, i / SAMPLES);
      return { V: s.v, P: s.p };
    }),
  );
  const legs = carnotLegs(params);
  const heats = carnotHeats(params);

  const u = (n: number) => n * tokens.scale;
  const frame = pvFrame(
    { left: u(40), top: u(28), width: width - u(40) - u(14), height: height - u(28) - u(28) },
    V_MAX,
    P_MAX,
  );

  const at = (time: number) => {
    const leg = Math.min(3, Math.floor(time / LEG_SECONDS));
    const f = Math.min(1, time / LEG_SECONDS - leg);
    return { leg, f, state: carnotStateAt(params, leg, f) };
  };

  const hover = useSceneHover(canvasRef, (x, y) => {
    let best = u(9);
    let hit = -1;
    paths.forEach((path, leg) => {
      for (const p of path) {
        const d = Math.hypot(x - frame.x(p.V), y - frame.y(p.P));
        if (d < best) {
          best = d;
          hit = leg;
        }
      }
    });
    if (hit === 0) return "heatIn";
    if (hit === 2) return "heatOut";
    if (hit > 0) return "legs";
    // Inside the loop: even–odd rule over the closed outline.
    const outline = paths.flat();
    let inside = false;
    outline.forEach((a, i) => {
      const b = outline[(i + 1) % outline.length];
      const ax = frame.x(a.V);
      const ay = frame.y(a.P);
      const bx = frame.x(b.V);
      const by = frame.y(b.P);
      if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax)) inside = !inside;
    });
    return inside ? "work" : null;
  });
  const { activeKey, pointer } = hover;

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (...keys: string[]) => activeKey !== null && keys.includes(activeKey);
    drawPvAxes(ctx, tokens, frame, bounds);
    const { leg, f, state } = at(time);

    ctx.beginPath();
    paths.flat().forEach((p, i) => (i === 0 ? ctx.moveTo(frame.x(p.V), frame.y(p.P)) : ctx.lineTo(frame.x(p.V), frame.y(p.P))));
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.cyan, on("work", "efficiency") ? 0.4 : 0.2);
    ctx.fill();

    // Isotherms are solid, adiabats dashed.
    ctx.lineJoin = "round";
    paths.forEach((path, i) => {
      const strong =
        i === leg || on("legs") || (i === 0 && on("heatIn", "hot", "ratio")) || (i === 2 && on("heatOut", "cold"));
      ctx.strokeStyle = i === 0 ? tokens.red : i === 2 ? tokens.blue : tokens.textDim;
      ctx.lineWidth = u(strong ? 4 : 2.2);
      ctx.setLineDash(i % 2 === 1 ? [u(6), u(4)] : []);
      strokePath(ctx, frame, path);
    });
    ctx.setLineDash([]);

    // Heat arrows on the isotherms: in from above, out towards the volume axis.
    const midHot = paths[0][SAMPLES / 2];
    const midCold = paths[2][SAMPLES / 2];
    const hx = frame.x(midHot.V);
    const hy = frame.y(midHot.P);
    const cx = frame.x(midCold.V);
    const cy = frame.y(midCold.P);
    const drop = clamp(frame.y(0) - cy - u(3), u(11), u(22));
    drawArrow(ctx, hx + u(20), hy - u(20), hx + u(4), hy - u(4), tokens.amber, u(on("heatIn") ? 4 : 2.5), u(9));
    drawArrow(ctx, cx, cy + u(2), cx, cy + drop, tokens.amber, u(on("heatOut") ? 4 : 2.5), u(8));

    for (const p of corners) dot(ctx, frame.x(p.V), frame.y(p.P), u(4), tokens.textBright);

    // The gas.
    const gx = frame.x(state.v);
    const gy = frame.y(state.p);
    dot(ctx, gx, gy, u(6.5), tokens.textBright);
    if (time < DURATION) {
      const ahead = carnotStateAt(params, leg, Math.min(1, f + 0.02));
      const back = carnotStateAt(params, leg, Math.max(0, f - 0.02));
      const angle = Math.atan2(frame.y(ahead.p) - frame.y(back.p), frame.x(ahead.v) - frame.x(back.v));
      drawHead(ctx, gx + Math.cos(angle) * u(12), gy + Math.sin(angle) * u(12), angle, u(10), tokens.textBright);
    }
    if (on("gas")) drawFocusRing(ctx, gx, gy, u(14), tokens.textBright, tokens.scale);

    const label = { bounds, font: tokens.fontLabel, color: tokens.textBright, scale: tokens.scale, plate: tokens.bg };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const [c1, c2, c3, c4] = corners.map((p) => ({ x: frame.x(p.V), y: frame.y(p.P) }));
    const end = frame.left + frame.width;
    placeLabel(ctx, `1 · ${tHot} K`, [{ x: c1.x + u(8), y: Math.max(u(35), c1.y - u(22)) }], label, taken);
    placeLabel(
      ctx,
      `3 · ${tCold} K`,
      [
        { x: c3.x + u(8), y: c3.y - u(4) },
        { x: end, y: c3.y - u(16), align: "right" },
      ],
      label,
      taken,
    );
    placeLabel(
      ctx,
      `${Math.round(heats.qHot)} J`,
      [
        { x: hx + u(23), y: hy - u(22) },
        { x: hx + u(23), y: hy - u(7) },
      ],
      { ...label, color: tokens.amber },
      taken,
    );
    placeLabel(
      ctx,
      `${Math.round(heats.qCold)} J`,
      [
        ...(cx - u(66) > frame.left ? [{ x: cx - u(7), y: cy + drop * 0.62, align: "right" as const }] : []),
        { x: cx + u(7), y: cy + drop * 0.62 },
        { x: cx + u(7), y: cy + drop + u(6) },
        { x: end, y: c3.y - u(34), align: "right" },
      ],
      { ...label, color: tokens.amber },
      taken,
    );
    placeLabel(ctx, "2", [{ x: c2.x + u(8), y: c2.y - u(6) }], label, taken);
    placeLabel(ctx, "4", [{ x: c4.x - u(8), y: c4.y + u(4), align: "right" }], label, taken);
    drawStateGuides(ctx, tokens, frame, pointer, bounds, AMOUNT);
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const now = at(playback.time);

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
              ...legs.map((leg, i) => ({
                label: t(LEG_KEYS[i]),
                value: `Q ${signedJoules(leg.Q)}, W ${signedJoules(leg.W)}`,
                color: i === now.leg ? "var(--color-amber)" : undefined,
                guideKey: "legs",
              })),
              { label: t("gas"), value: `${Math.round(now.state.t)} K`, guideKey: "gas" },
              { label: t("heatIn"), value: `${Math.round(heats.qHot)} J`, guideKey: "heatIn" },
              { label: t("heatOut"), value: `${Math.round(heats.qCold)} J`, guideKey: "heatOut" },
              { label: t("work"), value: `${Math.round(heats.work)} J`, color: "var(--color-cyan)", guideKey: "work" },
              { label: t("efficiency"), value: `${(heats.efficiency * 100).toFixed(1)} %`, guideKey: "efficiency" },
              { label: t("limit"), value: `${(carnotEfficiency(tHot, tCold) * 100).toFixed(1)} %`, guideKey: "limit" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("hot")} guideKey="hot" value={tHot} min={400} max={700} step={10} onChange={setTHot} display={`${tHot} K`} />
          <SceneSlider label={t("cold")} guideKey="cold" value={tCold} min={280} max={380} step={10} onChange={setTCold} display={`${tCold} K`} />
          <SceneSlider label={t("ratio")} guideKey="ratio" value={ratio} min={1.2} max={2.5} step={0.1} onChange={setRatio} display={`× ${ratio.toFixed(1)}`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
