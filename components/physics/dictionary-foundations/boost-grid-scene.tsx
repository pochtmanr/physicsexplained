"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawFocusRing, drawLabel, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { Choices, Hint, TermFigureCards, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { dot, fixed } from "@/components/physics/term-plot-kit";
import { boostEvent, eventInterval, shiftEvent } from "@/lib/physics/relativity/foundation-term-figures";
import { clipped, drawPlane, labelPlane, makePlane, ray } from "./plane-kit";

const half = (v: number, limit: number) => Math.min(limit, Math.max(-limit, Math.round(v * 2) / 2));

/** The coordinate grid of a moving frame drawn over the grid of the first, by the rule of Galileo or of Lorentz. */
export function BoostGridScene() {
  const t = useTranslations("scenes.boostGrid");
  const figure = useTermFigure({ ratio: 0.72, maxHeight: 440, minHeight: 300 });
  const { canvasRef, tokens, width, height, u } = figure;
  const [rule, setRule] = useState<"lorentz" | "galileo">("lorentz");
  const [beta, setBeta] = useState(0.6);
  const [event, setEvent] = useState({ x: 2, t: 2 });
  const lorentz = rule === "lorentz";
  const seen = lorentz ? boostEvent(event, beta) : shiftEvent(event, beta);
  const plane = makePlane(width, height, tokens.scale, 5, -3.5, 3.5);
  const { X, Y } = plane;

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (!plane.inside(px, py)) return null;
    if (Math.hypot(px - X(event.x), py - Y(event.t)) < u(12)) return "event";
    const p = plane.at(px, py);
    if (Math.abs(Math.abs(p.t) - Math.abs(p.x)) * plane.k < u(8)) return "light";
    const q = lorentz ? boostEvent(p, beta) : shiftEvent(p, beta);
    const off = (v: number) => Math.abs(v - Math.round(v));
    if (off(q.t) < 0.12) return "sameTime";
    return off(q.x) < 0.12 ? "samePlace" : null;
  });

  useDrawing(figure, (pen) => {
    const { ctx, bounds } = pen;
    const ticks = { x: [-4, -3, -2, -1, 0, 1, 2, 3, 4], t: [-3, -2, -1, 0, 1, 2, 3] };
    drawPlane(pen, plane, ticks);
    clipped(ctx, plane, () => {
      if (activeKey === "light") {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(3);
        ray(ctx, plane, { x: 0, t: 0 }, 1, 1);
        ray(ctx, plane, { x: 0, t: 0 }, 1, -1);
      }
      // Lines of the moving frame. The rule for going back is the same with −v.
      const back = (e: { x: number; t: number }) => (lorentz ? boostEvent(e, -beta) : shiftEvent(e, -beta));
      const strong = (n: number, key: string) => {
        ctx.strokeStyle = hexToRgba(tokens.magenta, n === 0 || activeKey === key ? 1 : 0.5);
        ctx.lineWidth = u(n === 0 ? 2.4 : activeKey === key ? 2 : 1.1);
      };
      for (let n = -8; n <= 8; n++) {
        strong(n, "samePlace");
        ray(ctx, plane, back({ x: n, t: 0 }), beta, 1);
        strong(n, "sameTime");
        ray(ctx, plane, back({ x: 0, t: n }), 1, lorentz ? beta : 0);
      }
    });
    labelPlane(pen, plane, ticks, [
      { x: X(event.x), y: Y(event.t) },
      ...(Math.abs(beta) > 0.04 ? [{ x: X(4.6), y: Y(4.6 * beta) }, { x: X(3.2 * beta), y: Y(3.2) }] : []),
    ]);
    dot(ctx, X(event.x), Y(event.t), u(6), tokens.mint);
    if (activeKey === "event" || activeKey === "inRest" || activeKey === "inMoving") {
      drawFocusRing(ctx, X(event.x), Y(event.t), u(11), tokens.mint, tokens.scale);
    }
    const name = { bounds, font: tokens.fontLabel, color: tokens.magenta, plate: tokens.bg1, scale: tokens.scale, align: "center" as const };
    if (Math.abs(beta) > 0.04) {
      if (lorentz) drawLabel(ctx, "x′", X(4.6), Y(4.6 * beta), name);
      drawLabel(ctx, "ct′", X(3.2 * beta), Y(3.2), name);
    }
  });

  const pair = (e: { x: number; t: number }) => `(${fixed(e.x, 2)}, ${fixed(e.t, 2)})`;
  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      onPoint={(px, py) => {
        const p = plane.at(px, py);
        setEvent({ x: half(p.x, 4), t: half(p.t, 3) });
      }}
      panel={
        <SceneReadout
          items={[
            { label: "(x, ct)", value: pair(event), color: "var(--color-cyan)", guideKey: "inRest" },
            { label: "(x′, ct′)", value: pair(seen), color: "var(--color-magenta)", guideKey: "inMoving" },
            { label: "(ct)² − x²", value: fixed(eventInterval(event), 2), guideKey: "interval" },
            { label: "(ct′)² − x′²", value: fixed(eventInterval(seen), 2), guideKey: "interval" },
          ]}
        />
      }
    >
      <Choices
        guideKey="rule"
        label={t("rule")}
        value={rule}
        onChange={setRule}
        options={[{ value: "lorentz", label: t("lorentz") }, { value: "galileo", label: t("galileo") }]}
      />
      <SceneSlider label="v/c" ariaLabel={t("speed")} guideKey="speed" value={beta} min={-0.8} max={0.8} step={0.05} onChange={setBeta} display={fixed(beta, 2)} />
      <SceneSlider label="x" ariaLabel={t("place")} guideKey="event" value={event.x} min={-4} max={4} step={0.5} onChange={(x) => setEvent({ ...event, x })} display={fixed(event.x, 1)} />
      <SceneSlider label="ct" ariaLabel={t("moment")} guideKey="event" value={event.t} min={-3} max={3} step={0.5} onChange={(v) => setEvent({ ...event, t: v })} display={fixed(event.t, 1)} />
      <Hint>{t("hint")}</Hint>
    </TermFigureCards>
  );
}
