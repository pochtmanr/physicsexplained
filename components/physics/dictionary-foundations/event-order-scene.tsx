"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawFocusRing, drawLabel, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { Hint, TermFigureCards, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { toSegment } from "@/components/physics/dictionary-motion/picture-and-graph";
import { dot, fixed } from "@/components/physics/term-plot-kit";
import { boostEvent, separation, simultaneousSpeed } from "@/lib/physics/relativity/foundation-term-figures";
import { gamma } from "@/lib/physics/relativity/types";
import { clipped, drawPlane, labelPlane, makePlane, ray } from "./plane-kit";

const half = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Math.round(v * 2) / 2));

/** Two events on one spacetime diagram: which comes first in the frame of the diagram and in a moving one. */
export function EventOrderScene() {
  const t = useTranslations("scenes.eventOrder");
  const figure = useTermFigure({ ratio: 0.72, maxHeight: 440, minHeight: 300 });
  const { canvasRef, tokens, width, height, u } = figure;
  const [x, setX] = useState(3);
  const [time, setTime] = useState(1);
  const [beta, setBeta] = useState(0.6);
  const B = { x, t: time };
  const moved = boostEvent(B, beta);
  const kind = separation(B);
  const same = simultaneousSpeed(B);
  const order = (v: number) => (Math.abs(v) < 5e-3 ? t("together") : v > 0 ? t("aFirst") : t("bFirst"));
  const plane = makePlane(width, height, tokens.scale, 5, -3, 5);
  const { X, Y } = plane;
  // Where the line of equal t′ through B meets the ct′ axis.
  const g = gamma(beta);
  const foot = { x: g * beta * moved.t, t: g * moved.t };

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (!plane.inside(px, py)) return null;
    if (Math.hypot(px - X(x), py - Y(time)) < u(12)) return "event";
    const nearLine = (from: { x: number; t: number }, dx: number, dt: number) =>
      toSegment(px, py, X(from.x - 20 * dx), Y(from.t - 20 * dt), X(from.x + 20 * dx), Y(from.t + 20 * dt)) < u(7);
    if (nearLine(B, 1, beta)) return "now";
    if (nearLine({ x: 0, t: 0 }, 1, beta) || nearLine({ x: 0, t: 0 }, beta, 1)) return "axes";
    const p = plane.at(px, py);
    return Math.abs(p.t) < Math.abs(p.x) ? "kind" : null;
  });

  useDrawing(figure, (pen) => {
    const { ctx, bounds } = pen;
    clipped(ctx, plane, () => {
      ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "kind" ? 0.16 : 0.07);
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(X(0), Y(0));
        ctx.lineTo(X(side * 9), Y(9));
        ctx.lineTo(X(side * 9), Y(-9));
        ctx.fill();
      }
    });
    const ticks = { x: [-4, -3, -2, -1, 0, 1, 2, 3, 4], t: [-2, -1, 0, 1, 2, 3, 4] };
    drawPlane(pen, plane, ticks);
    clipped(ctx, plane, () => {
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(activeKey === "axes" ? 3.2 : 2);
      ray(ctx, plane, { x: 0, t: 0 }, 1, beta);
      ray(ctx, plane, { x: 0, t: 0 }, beta, 1);
      ctx.lineWidth = u(activeKey === "now" || activeKey === "inMoving" ? 3 : 1.6);
      ctx.setLineDash([u(6), u(4)]);
      ray(ctx, plane, B, 1, beta);
      ctx.setLineDash([]);
      // The same event against the time axis of the diagram
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "inRest" ? 3 : 1.2);
      ctx.setLineDash([u(2), u(4)]);
      ctx.beginPath();
      ctx.moveTo(X(x), Y(time));
      ctx.lineTo(X(0), Y(time));
      ctx.stroke();
      ctx.setLineDash([]);
      dot(ctx, X(foot.x), Y(foot.t), u(4), tokens.bg1, tokens.magenta, u(2));
      dot(ctx, X(0), Y(time), u(4), tokens.bg1, tokens.cyan, u(2));
    });
    // Names first, so that the numbers can keep clear of them; the names of the axes give way to B.
    const nameA = { x: X(0) - u(17), y: Y(0) + u(20) };
    const nameB = { x: X(x) + u(14), y: Y(time) - u(13) };
    const clear = (p: { x: number; y: number }) => Math.abs(p.x - nameB.x) > u(24) || Math.abs(p.y - nameB.y) > u(18);
    const axisNames = [
      { text: "x′", x: X(4.6), y: Y(4.6 * beta) },
      { text: "ct′", x: X(4.5 * beta), y: Y(4.5) },
    ].filter((p) => Math.abs(beta) > 0.04 && clear(p));
    labelPlane(pen, plane, ticks, [nameA, nameB, ...axisNames]);
    dot(ctx, X(0), Y(0), u(5.5), tokens.textBright);
    dot(ctx, X(x), Y(time), u(6), tokens.mint);
    if (activeKey === "event") drawFocusRing(ctx, X(x), Y(time), u(11), tokens.mint, tokens.scale);
    const name = { bounds, font: tokens.fontHudLarge, plate: tokens.bg1, scale: tokens.scale } as const;
    drawLabel(ctx, "A", X(0) - u(12), Y(0) + u(20), { ...name, color: tokens.textBright, align: "right" });
    drawLabel(ctx, "B", X(x) + u(10), Y(time) - u(13), { ...name, color: tokens.mint });
    const axis = { bounds, font: tokens.fontLabel, color: tokens.magenta, plate: tokens.bg1, scale: tokens.scale } as const;
    for (const p of axisNames) drawLabel(ctx, p.text, p.x, p.y, { ...axis, align: "center" });
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      onPoint={(px, py) => {
        const p = plane.at(px, py);
        setX(half(p.x, -4, 4));
        setTime(half(p.t, 0, 4));
      }}
      panel={
        <SceneReadout
          items={[
            { label: t("inRest"), value: `${fixed(time, 2)} s · ${order(time)}`, color: "var(--color-cyan)", guideKey: "inRest" },
            { label: t("inMoving"), value: `${fixed(moved.t, 2)} s · ${order(moved.t)}`, color: "var(--color-magenta)", guideKey: "inMoving" },
            { label: t("kind"), value: t(kind), color: "var(--color-amber)", guideKey: "kind" },
            { label: t("same"), value: x === 0 && time === 0 ? t("every") : same === null ? t("none") : `${fixed(same, 2)} c`, guideKey: "same" },
          ]}
        />
      }
    >
      <SceneSlider label="v/c" ariaLabel={t("speed")} guideKey="speed" value={beta} min={-0.8} max={0.8} step={0.05} onChange={setBeta} display={fixed(beta, 2)} />
      <SceneSlider label={t("place")} guideKey="event" value={x} min={-4} max={4} step={0.5} onChange={setX} display={`${fixed(x, 1)} ls`} />
      <SceneSlider label={t("moment")} guideKey="event" value={time} min={0} max={4} step={0.5} onChange={setTime} display={`${fixed(time, 1)} s`} />
      <Hint>{t("hint")}</Hint>
    </TermFigureCards>
  );
}
