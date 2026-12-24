"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawLabel, useSceneHover } from "@/components/physics/_shared";
import { Choices, TermFigureCards, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { toSegment } from "@/components/physics/dictionary-motion/picture-and-graph";
import { dot, line } from "@/components/physics/term-plot-kit";
import { lyingClock, standingClockTick } from "@/lib/physics/relativity/foundation-term-figures";

/** Shown range, in mirror distances: x from −0.4, time from 0. */
const SPAN = 6;
const START = -0.4;

/** Spacetime diagram of one tick of a light clock that lies along its motion, against the tick of a standing one. */
export function LyingLightClockScene() {
  const t = useTranslations("scenes.lyingLightClock");
  const figure = useTermFigure({ ratio: 0.8, maxHeight: 440, minHeight: 320 });
  const { canvasRef, tokens, width, height, u } = figure;
  const [beta, setBeta] = useState(0.6);
  const [mirrors, setMirrors] = useState<"short" | "full">("short");
  const clock = lyingClock(beta, mirrors === "short");
  const standing = standingClockTick(beta);

  // One scale on both axes, so that light runs at 45°.
  const k = Math.min(width - u(60), height - u(66)) / SPAN;
  const left = (width - k * SPAN + u(20)) / 2;
  const bottom = height - u(36);
  const X = (x: number) => left + (x - START) * k;
  const Y = (ct: number) => bottom - ct * k;
  const turn = { x: clock.out, t: clock.out };
  const end = { x: beta * clock.total, t: clock.total };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const near = (a: { x: number; t: number }, b: { x: number; t: number }) =>
      toSegment(x, y, X(a.x), Y(a.t), X(b.x), Y(b.t)) < u(8);
    if (near({ x: 0, t: 0 }, turn)) return "out";
    if (near(turn, end)) return "back";
    if (Math.abs(y - Y(standing)) < u(7) && x > left) return "standing";
    if (Math.abs(y - Y(clock.total)) < u(7) && x > left) return "lying";
    if (near({ x: 0, t: 0 }, { x: beta * SPAN, t: SPAN }) || near({ x: clock.length, t: 0 }, { x: clock.length + beta * SPAN, t: SPAN })) return "length";
    return null;
  });

  useDrawing(figure, ({ ctx, bounds }) => {
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (let n = 1; n <= 5; n++) {
      line(ctx, X(START), Y(n), X(START + SPAN), Y(n));
      line(ctx, X(n), Y(0), X(n), Y(SPAN));
      drawLabel(ctx, `${n}`, X(START) - u(6), Y(n), { ...small, align: "right" });
      drawLabel(ctx, `${n}`, X(n), bottom + u(11), { ...small, align: "center" });
    }
    ctx.strokeStyle = tokens.axes;
    line(ctx, X(START), Y(0), X(START + SPAN), Y(0));
    line(ctx, X(START), Y(0), X(START), Y(SPAN));
    drawLabel(ctx, t("timeAxis"), X(START), Y(SPAN) - u(13), { ...small, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit" });
    drawLabel(ctx, t("spaceAxis"), X(START + SPAN / 2), bottom + u(26), { ...small, align: "center", direction: "inherit" });

    // The two ticks, as levels of time
    const level = (ct: number, color: string, on: boolean, dash: number[]) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? 3 : 1.5);
      ctx.setLineDash(dash);
      line(ctx, X(START), Y(ct), X(START + SPAN), Y(ct));
      ctx.setLineDash([]);
    };
    level(standing, tokens.magenta, activeKey === "standing", [u(6), u(4)]);
    if (Math.abs(standing - clock.total) > 1e-6) level(clock.total, tokens.textDim, activeKey === "lying", [u(2), u(4)]);

    // Mirrors, then light
    ctx.save();
    ctx.beginPath();
    ctx.rect(X(START), Y(SPAN), k * SPAN, k * SPAN);
    ctx.clip();
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "length" ? 3.2 : 2);
    for (const x0 of [0, clock.length]) line(ctx, X(x0), Y(0), X(x0 + beta * SPAN), Y(SPAN));
    ctx.lineWidth = u(activeKey === "length" ? 4 : 3);
    line(ctx, X(0), Y(0), X(clock.length), Y(0));
    ctx.restore();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "out" ? 4 : 2.5);
    line(ctx, X(0), Y(0), X(turn.x), Y(turn.t));
    ctx.lineWidth = u(activeKey === "back" ? 4 : 2.5);
    line(ctx, X(turn.x), Y(turn.t), X(end.x), Y(end.t));
    dot(ctx, X(0), Y(0), u(4), tokens.amber);
    dot(ctx, X(turn.x), Y(turn.t), u(4), tokens.amber);
    dot(ctx, X(end.x), Y(end.t), u(5), tokens.bg1, tokens.amber, u(2.5));
    // At high speed the light turns back where the label would stand, so it moves above the level, behind the clock.
    const behind = beta > 0.7;
    drawLabel(ctx, t("standingLabel"), behind ? X(START) + u(4) : X(START + SPAN) - u(4), Y(standing) + u(behind ? -11 : 11), {
      ...small, color: tokens.magenta, align: behind ? "left" : "right", direction: "inherit", plate: tokens.bg1, scale: tokens.scale,
    });
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("length"), value: clock.length.toFixed(2), color: "var(--color-cyan)", guideKey: "length" },
            { label: t("out"), value: clock.out.toFixed(2), color: "var(--color-amber)", guideKey: "out" },
            { label: t("back"), value: clock.back.toFixed(2), color: "var(--color-amber)", guideKey: "back" },
            { label: t("lying"), value: clock.total.toFixed(2), guideKey: "lying" },
            { label: t("standing"), value: standing.toFixed(2), color: "var(--color-magenta)", guideKey: "standing" },
          ]}
        />
      }
    >
      <Choices
        guideKey="mirrors"
        label={t("mirrors")}
        value={mirrors}
        onChange={setMirrors}
        options={[{ value: "short", label: t("short") }, { value: "full", label: t("full") }]}
      />
      <SceneSlider label="v/c" ariaLabel={t("speed")} guideKey="speed" value={beta} min={0} max={0.8} step={0.05} onChange={setBeta} display={beta.toFixed(2)} />
    </TermFigureCards>
  );
}
