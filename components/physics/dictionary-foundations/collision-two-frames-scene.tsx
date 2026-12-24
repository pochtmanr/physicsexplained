"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls,
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import {
  cartsInFrame,
  collisionLoss,
  pairKineticEnergy,
  pairMomentum,
  velocitiesAfter,
  type TwoCarts,
} from "@/lib/physics/relativity/frame-terms";

/** Length of the run and moment of the hit, s. */
const RUN = 3;
const HIT = 1.5;
/** Half the width of a lane, m, and the range of the train's speed, m/s. */
const HALF_LANE = 5.4;
const V_MIN = -1;
const V_MAX = 3;
/** Speed of the first cart on the track, m/s, and its mass, kg. */
const U1 = 2;
const M1 = 1;

type Kind = "stick" | "bounce";

/** One collision of two carts, seen from the track and from a passing train, with its energy in every frame. */
export function CollisionTwoFramesScene() {
  const t = useTranslations("scenes.collisionTwoFrames");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66,
    maxHeight: 460,
    minHeight: 430,
    initialWidth: 680,
    fullView: "fill",
  });
  const [train, setTrain] = useState(1);
  const [m2, setM2] = useState(1);
  const [kind, setKind] = useState<Kind>("stick");

  const carts: TwoCarts = { m1: M1, m2, u1: U1, u2: 0, restitution: kind === "stick" ? 0 : 1 };
  const energies = (frame: number) => {
    const c = cartsInFrame(carts, frame);
    return { before: pairKineticEnergy(c, [c.u1, c.u2]), after: pairKineticEnergy(c, velocitiesAfter(c)) };
  };
  const seen = cartsInFrame(carts, train);
  const now = energies(train);
  const lost = collisionLoss(carts);

  // ---- Layout ---- two lanes, then the graph.
  const u = (n: number) => n * tokens.scale;
  const laneH = Math.max(u(84), height * 0.2);
  const px = width / 2 / HALF_LANE;
  const yMax = Math.max(energies(V_MIN).before, energies(V_MAX).before);
  const yTicks = niceTicks(0, yMax, 4).ticks;
  const plot = makePlot(
    { left: u(40), right: width - u(16), top: 2 * laneH + u(34), bottom: height - u(40) },
    [V_MIN, V_MAX],
    [0, yMax * 1.05],
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < laneH) return "track";
    if (y < 2 * laneH) return "train";
    if (!plot.inside(x, y)) return null;
    const e = energies(plot.xAt(x));
    const toBefore = Math.abs(y - plot.y(e.before));
    const toAfter = Math.abs(y - plot.y(e.after));
    if (Math.min(toBefore, toAfter) < u(9)) return toBefore <= toAfter ? "before" : "after";
    return y > plot.y(e.before) && y < plot.y(e.after) ? "lost" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };

      const lane = (top: number, title: string, frame: number, focus: boolean) => {
        const c = cartsInFrame(carts, frame);
        const after = velocitiesAfter(c);
        const s = time - HIT;
        const v = s < 0 ? [c.u1, c.u2] : after;
        const floor = top + laneH - u(16);
        const x = (metres: number) => width / 2 + metres * px;
        drawLabel(ctx, title, width / 2, top + u(13), {
          bounds,
          color: focus ? tokens.textBright : tokens.textDim,
          font: tokens.fontLabel,
          align: "center",
          direction: "inherit",
        });
        // The track with a post every metre: it slides back in the train's frame.
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = u(focus ? 2 : 1);
        line(ctx, 0, floor, width, floor);
        ctx.lineWidth = 1;
        const shift = -frame * s;
        for (let k = Math.ceil(-HALF_LANE - shift); k + shift <= HALF_LANE; k++) {
          line(ctx, x(k + shift), floor, x(k + shift), floor + u(k === 0 ? 10 : 6));
        }
        const box = (edge: number, side: 1 | -1, mass: number, speed: number, color: string) => {
          const w = 0.62 * px;
          const h = u(11) * Math.sqrt(mass) + u(5);
          const left = side === 1 ? edge : edge - w;
          ctx.fillStyle = hexToRgba(color, 0.85);
          ctx.fillRect(left, floor - u(4) - h, w, h);
          for (const f of [0.25, 0.75]) dot(ctx, left + w * f, floor - u(3), u(3), tokens.bg1, color, u(1.5));
          // Carts that stick move as one: near the edge, where two labels do not fit, one is enough.
          if (side === -1 && s >= 0 && kind === "stick" && edge < u(62)) return;
          // Each label grows away from the other cart, so the two never meet.
          drawLabel(ctx, `${fixed(speed, 1)} m/s`, edge, floor - h - u(14), {
            bounds,
            color,
            font: tokens.fontHudSmall,
            align: side === 1 ? "left" : "right",
          });
        };
        box(x(v[0] * s) - u(1), -1, M1, v[0], tokens.amber);
        box(x(v[1] * s) + u(1), 1, m2, v[1], tokens.mint);
      };
      lane(0, t("trackTitle"), 0, activeKey === "track");
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      line(ctx, 0, laneH, width, laneH);
      lane(laneH, t("trainTitle", { speed: fixed(train, 1) }), train, activeKey === "train");

      // ---- Kinetic energy against the speed of the observer ----
      drawFrame(pen, plot, {
        xTicks: [-1, 0, 1, 2, 3],
        yTicks,
        xTitle: t("frameAxis"),
        yTitle: t("energyAxis"),
        direction: "inherit",
      });
      const curves = [
        { key: "before", f: (V: number) => energies(V).before, color: tokens.cyan },
        { key: "after", f: (V: number) => energies(V).after, color: tokens.magenta },
      ];
      for (const c of curves) {
        const dim = (activeKey === "before" || activeKey === "after") && activeKey !== c.key;
        drawCurve(pen, plot, c.f, {
          color: hexToRgba(c.color, dim ? 0.35 : 1),
          width: u(activeKey === c.key ? 3 : 2),
          // On top of each other when nothing is lost: dashes let both show.
          dash: c.key === "after" && lost === 0 ? [u(7), u(7)] : undefined,
        });
      }
      const at = plot.x(train);
      ctx.strokeStyle = activeKey === "lost" ? tokens.amber : tokens.textBright;
      ctx.lineWidth = u(activeKey === "lost" ? 4 : 2);
      line(ctx, at, plot.y(now.before), at, plot.y(now.after));
      dot(ctx, at, plot.y(now.before), u(4.5), tokens.cyan);
      dot(ctx, at, plot.y(now.after), u(4.5), tokens.magenta);
      if (pointer && plot.inside(pointer.x, pointer.y)) {
        const V = plot.xAt(pointer.x);
        const e = energies(V);
        const nearAfter = Math.abs(pointer.y - plot.y(e.after)) < Math.abs(pointer.y - plot.y(e.before));
        const value = nearAfter ? e.after : e.before;
        drawProbe(pen, plot, V, value, nearAfter ? tokens.magenta : tokens.cyan, `${fixed(V, 1)} m/s`, fixed(value, 1));
      }
    },
  });

  return (
    <FigureShell
      containerRef={containerRef}
      canvasRef={canvasRef}
      width={width}
      height={height}
      aria={t("aria")}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              {
                label: t("momentum"),
                value: `${fixed(pairMomentum(seen, [seen.u1, seen.u2]), 1)} kg·m/s`,
                guideKey: "momentum",
              },
              { label: t("before"), value: `${fixed(now.before, 2)} J`, color: "var(--color-cyan)", guideKey: "before" },
              { label: t("after"), value: `${fixed(now.after, 2)} J`, color: "var(--color-magenta)", guideKey: "after" },
              { label: t("lost"), value: `${fixed(lost, 2)} J`, guideKey: "lost" },
            ]}
          />
        </>
      }
    >
      <SceneSlider
        label={t("train")}
        guideKey="train"
        value={train}
        min={V_MIN}
        max={V_MAX}
        step={0.1}
        onChange={(v) => setTrain(Math.round(v * 10) / 10)}
        display={`${fixed(train, 1)} m/s`}
      />
      <SceneSlider
        label={t("mass")}
        guideKey="mass"
        value={m2}
        min={1}
        max={3}
        step={0.5}
        onChange={setM2}
        display={`${m2.toFixed(1)} kg`}
      />
      <ChoiceRow
        guideKey="kind"
        value={kind}
        onChange={setKind}
        options={[
          { id: "stick", label: t("stick") },
          { id: "bounce", label: t("bounce") },
        ]}
      />
    </FigureShell>
  );
}
