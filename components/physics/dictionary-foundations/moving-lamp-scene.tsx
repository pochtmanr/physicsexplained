"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls, SceneReadout, SceneSlider, drawArrow, drawFocusRing, drawLabel, hexToRgba, useSceneHover, useScenePlayback,
} from "@/components/physics/_shared";
import { Choices, TermFigureCards, openCanvas, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { dot, line } from "@/components/physics/term-plot-kit";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { sourceRace } from "@/lib/physics/relativity/foundation-term-figures";

/** Track in metres, speed of a puck over the ice, seconds the slower signal takes on the screen. */
const TRACK = 300;
const PUCK = 30;
const RUN = 4.5;

/** Two sources send a signal at the same place and moment, one at rest and one moving after it. Pucks gain the speed of the source; light does not. */
export function MovingLampScene() {
  const t = useTranslations("scenes.movingLamp");
  const figure = useTermFigure({ ratio: 0.46, maxHeight: 320, minHeight: 250 });
  const { containerRef, canvasRef, tokens, width, height, u } = figure;
  const [sent, setSent] = useState<"light" | "puck">("light");
  const [source, setSource] = useState(0.5);
  const light = sent === "light";
  const race = sourceRace(TRACK, light ? SPEED_OF_LIGHT : PUCK, source, !light);
  const show = (s: number) => (light ? `${(s * 1e6).toFixed(3)} µs` : `${s.toFixed(1)} s`);

  const left = u(44);
  const right = width - u(44);
  const X = (m: number) => left + (m / TRACK) * (right - left);
  const lanes = [height * 0.33, height * 0.75];
  const places = (s: number) => {
    const time = (Math.min(s, RUN) / RUN) * race.fromRest;
    return {
      time,
      rest: Math.min(TRACK, (time / race.fromRest) * TRACK),
      moving: Math.min(TRACK, time * race.movingSpeed),
      source: (time / race.fromRest) * TRACK * source,
    };
  };

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN,
    draw: (s) => {
      const pen = openCanvas(figure);
      if (!pen) return;
      const { ctx, bounds } = pen;
      const at = places(s);
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(activeKey === "fromRest" || activeKey === "fromMoving" ? 3 : 2);
      line(ctx, X(TRACK), u(30), X(TRACK), height - u(24));
      drawLabel(ctx, t("detector"), X(TRACK), u(16), { ...small, align: "right", direction: "inherit" });
      const lane = (y: number, title: string, sourceX: number, signalX: number, color: string, on: boolean) => {
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = 1;
        line(ctx, left, y + u(14), right, y + u(14));
        drawLabel(ctx, title, left - u(14), y - u(30), { bounds, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit", plate: tokens.bg1, scale: tokens.scale });
        ctx.strokeStyle = hexToRgba(color, 0.45);
        ctx.lineWidth = u(on ? 3 : 1.5);
        line(ctx, X(0), y, X(signalX), y);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.rect(X(sourceX) - u(11), y - u(9), u(22), u(18));
        ctx.fill();
        ctx.stroke();
        dot(ctx, X(signalX), y, u(5.5), color);
        if (on) drawFocusRing(ctx, X(signalX), y, u(11), color, tokens.scale);
      };
      lane(lanes[0], t("restLane"), 0, at.rest, tokens.amber, activeKey === "fromRest");
      lane(lanes[1], t("movingLane"), at.source, at.moving, tokens.cyan, activeKey === "fromMoving");
      const y = lanes[1] - u(17);
      const from = X(at.source);
      drawArrow(ctx, from - u(8), y, from + u(8 + 34 * source), y, tokens.magenta, u(activeKey === "source" ? 3 : 2), u(6));
      for (const m of [0, 100, 200, 300]) {
        drawLabel(ctx, m === TRACK ? `${m} m` : `${m}`, X(m), height - u(10), { ...small, align: "center" });
      }
    },
  });
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const at = places(playback.getTime());
    if (Math.abs(y - lanes[1]) < u(22) && Math.abs(x - X(at.source)) < u(14)) return "source";
    if (Math.abs(y - lanes[0]) < u(18)) return "fromRest";
    if (Math.abs(y - lanes[1]) < u(18)) return "fromMoving";
    return null;
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="time" note={light ? t("noteLight") : t("notePuck")} noteKey="time" />
          <SceneReadout
            items={[
              { label: t("fromRest"), value: show(race.fromRest), color: "var(--color-amber)", guideKey: "fromRest" },
              { label: t("fromMoving"), value: show(race.fromMoving), color: "var(--color-cyan)", guideKey: "fromMoving" },
            ]}
          />
        </>
      }
    >
      <Choices
        guideKey="sent"
        label={t("sent")}
        value={sent}
        onChange={setSent}
        options={[{ value: "light", label: t("light") }, { value: "puck", label: t("puck") }]}
      />
      <SceneSlider
        label={t("source")}
        guideKey="source"
        value={source}
        min={0}
        max={0.9}
        step={0.05}
        onChange={setSource}
        display={light ? `${source.toFixed(2)} c` : `${(source * PUCK).toFixed(1)} m/s`}
      />
    </TermFigureCards>
  );
}
