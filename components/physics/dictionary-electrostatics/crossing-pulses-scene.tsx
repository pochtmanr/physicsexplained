"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls, SceneReadout, SceneSlider, drawArrow, drawLabel, syncCanvas,
  useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot, minus } from "@/components/physics/term-plot-kit";
import { PULSES, PULSE_RUN, pulsePair } from "@/lib/physics/charge-and-balance";

/** Two pulses run through each other: each on its own above, the string itself below. Heights in cm, distances in m. */
export function CrossingPulsesScene() {
  const t = useTranslations("scenes.crossingPulses");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72, maxHeight: 450, minHeight: 390, initialWidth: 640, fullView: "fill",
  });
  const [h1, setH1] = useState(2);
  const [h2, setH2] = useState(1);
  const [place, setPlace] = useState(0);

  const u = (n: number) => n * tokens.scale;
  const left = u(40);
  const right = width - u(16);
  // One vertical scale for both graphs: the lower one is as much taller as its range.
  const free = height - u(34 + 58 + 42);
  const upper = makePlot({ left, right, top: u(34), bottom: u(34) + free * 0.36 }, [-PULSES.half, PULSES.half], [-2.3, 2.3]);
  const lower = makePlot(
    { left, right, top: upper.bottom + u(58), bottom: height - u(42) }, [-PULSES.half, PULSES.half], [-4.1, 4.1],
  );
  const nowRef = useRef(0);
  const both = (x: number, s: number) => pulsePair(h1, h2, x, s);
  const total = (x: number, s: number) => {
    const [a, b] = both(x, s);
    return a + b;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (upper.inside(x, y)) {
      const [a, b] = both(upper.xAt(x), nowRef.current);
      const da = Math.abs(y - upper.y(a));
      const db = Math.abs(y - upper.y(b));
      if (Math.min(da, db) > u(12)) return Math.abs(x - upper.x(place)) < u(8) ? "place" : null;
      return da <= db ? "first" : "second";
    }
    return lower.inside(x, y) ? "sum" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: PULSE_RUN,
    draw: (now) => {
      nowRef.current = now;
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      drawFrame(pen, upper, {
        xTicks: [-4, -2, 0, 2, 4], yTicks: [-2, 0, 2], xNumbers: false, yTitle: t("separateAxis"), direction: "inherit",
      });
      drawFrame(pen, lower, {
        xTicks: [-4, -2, 0, 2, 4], yTicks: [-4, -2, 0, 2, 4], xTitle: t("placeAxis"), yTitle: t("sumAxis"), direction: "inherit",
      });
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(activeKey === "place" ? 2 : 1);
      ctx.setLineDash([u(4), u(4)]);
      line(ctx, upper.x(place), upper.top, upper.x(place), lower.bottom);
      ctx.setLineDash([]);
      const curve = (plot: typeof upper, f: (x: number) => number, color: string, key: string, base: number) =>
        drawCurve(pen, plot, f, { color, width: u(activeKey === key ? base + 1.5 : base) });
      curve(upper, (x) => both(x, now)[0], tokens.cyan, "first", 1.75);
      curve(upper, (x) => both(x, now)[1], tokens.amber, "second", 1.75);
      curve(lower, (x) => total(x, now), tokens.magenta, "sum", 2.5);

      // Which way each pulse runs.
      const centre = PULSES.start - PULSES.speed * now;
      ([[-centre, 1, h1, tokens.cyan], [centre, -1, h2, tokens.amber]] as const).forEach(([x, way, h, color]) => {
        const y = upper.y(h >= 0 ? -0.9 : 0.9);
        drawArrow(ctx, upper.x(x) - way * u(12), y, upper.x(x) + way * u(12), y, color, u(1.75), u(6));
      });

      const [a, b] = both(place, now);
      dot(ctx, upper.x(place), upper.y(a), u(4), tokens.cyan, tokens.bg1);
      dot(ctx, upper.x(place), upper.y(b), u(4), tokens.amber, tokens.bg1);
      dot(ctx, lower.x(place), lower.y(a + b), u(5), tokens.magenta, tokens.bg1);
      if (now > 0 && Math.abs(now - PULSE_RUN / 2) < 0.12 && h1 === -h2 && h1 !== 0) {
        drawLabel(ctx, t("flat"), lower.x(0), lower.y(2), {
          bounds, color: tokens.textBright, font: tokens.fontHud, align: "center", plate: tokens.bg1, scale: tokens.scale, direction: "inherit",
        });
      }
      if (pointer && lower.inside(pointer.x, pointer.y)) {
        const x = lower.xAt(pointer.x);
        drawProbe(pen, lower, x, total(x, now), tokens.magenta, fixed(x, 1), fixed(total(x, now), 2));
      } else if (pointer && upper.inside(pointer.x, pointer.y) && (activeKey === "first" || activeKey === "second")) {
        const x = upper.xAt(pointer.x);
        const i = activeKey === "first" ? 0 : 1;
        drawProbe(pen, upper, x, both(x, now)[i], i ? tokens.amber : tokens.cyan, fixed(x, 1), fixed(both(x, now)[i], 2));
      }
    },
  });

  const [a, b] = both(place, Math.min(playback.time, PULSE_RUN));
  const cm = (v: number) => `${fixed(v, 2)} cm`;
  return (
    <FigureShell
      {...{ containerRef, canvasRef, width, height }}
      aria={t("aria")}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("first"), value: cm(a), color: "var(--color-cyan)", guideKey: "first" },
              { label: t("second"), value: cm(b), color: "var(--color-amber)", guideKey: "second" },
              { label: t("sum"), value: cm(a + b), color: "var(--color-magenta)", guideKey: "sum" },
            ]}
          />
        </>
      }
    >
      <SceneSlider label={t("heightFirst")} guideKey="heights" value={h1} min={-2} max={2} step={0.5}
        onChange={setH1} display={`${minus(h1)} cm`} />
      <SceneSlider label={t("heightSecond")} guideKey="heights" value={h2} min={-2} max={2} step={0.5}
        onChange={setH2} display={`${minus(h2)} cm`} />
      <SceneSlider label={t("place")} guideKey="place" value={place} min={-4} max={4} step={0.5}
        onChange={setPlace} display={`${minus(place)} m`} />
    </FigureShell>
  );
}
