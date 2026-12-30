"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useScenePlayback,
  useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { KICKS, kickNoise, kickedGrains, meanSquareAt, settledTemperature } from "@/lib/physics/thermodynamics/dictionary-m6-3";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";

const { duration: LENGTH, perTime: PER_TIME, liquid: LIQUID, max: MAX } = KICKS;
const PACE = 1.5;
const TIME_TICKS = ticks(0, LENGTH, 4);
const V_TICKS = [-3, 0, 3].map((at) => ({ at, text: String(at).replace("-", "−") }));
const K_TICKS = ticks(0, 1200, 300);

/**
 * Fluctuation–dissipation theorem, dictionary figure: shoved grains with a drag
 * and random kicks that the reader sets apart. The temperature they settle at
 * is the ratio of the two, so only one pairing belongs to a liquid at 300 K.
 */
export function KicksAndDragScene() {
  const t = useTranslations("scenes.kicksAndDrag");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66, maxHeight: 450, minHeight: 380, initialWidth: 640, fullView: "fill",
  });
  const [drag, setDrag] = useState(1);
  const [kicks, setKicks] = useState(1);
  const noise = useMemo(kickNoise, []);
  const { one, meanSquare } = useMemo(() => kickedGrains(noise, drag, kicks), [noise, drag, kicks]);
  const settled = settledTemperature(drag, kicks);

  const u = (n: number) => n * tokens.scale;
  const frame = { left: u(42), right: width - u(14), x: [0, LENGTH] as const };
  const room = height - u(28 + 34 + 38);
  const track: Plot = { ...frame, top: u(28), bottom: u(28) + room * 0.42, y: [-4, 4] };
  const crowd: Plot = { ...frame, top: track.bottom + u(34), bottom: height - u(38), y: [0, 1350] };
  const kelvinAt = (time: number) => LIQUID * meanSquareAt(time, drag, kicks);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(track, x, y)) return "one";
    if (!inPlot(crowd, x, y)) return null;
    return Math.abs(y - toY(crowd, kelvinAt(fromX(crowd, x)))) < u(9) ? "settled" : "now";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: LENGTH / PACE,
    draw: (clock) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = clock * PACE;
      const line = (p: Plot, values: readonly number[], factor: number) => {
        const f = Math.min(now * PER_TIME, values.length - 1);
        const i = Math.min(Math.floor(f), values.length - 2);
        ctx.beginPath();
        for (let k = 0; k <= i; k++) ctx.lineTo(toX(p, k / PER_TIME), toY(p, factor * values[k]));
        ctx.lineTo(toX(p, f / PER_TIME), toY(p, factor * (values[i] + (f - i) * (values[i + 1] - values[i]))));
        ctx.stroke();
      };
      const clip = (p: Plot, paint: () => void) => {
        ctx.save();
        ctx.beginPath();
        ctx.rect(p.left, p.top, p.right - p.left, p.bottom - p.top);
        ctx.clip();
        paint();
        ctx.restore();
      };

      drawAxes(ctx, tokens, track, { bounds, xTicks: [], yTicks: V_TICKS, title: t("speedAxis"), xTitle: "" });
      clip(track, () => {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(activeKey === "one" ? 2.6 : 1.6);
        line(track, one, 1);
      });

      drawAxes(ctx, tokens, crowd, { bounds, xTicks: TIME_TICKS, yTicks: K_TICKS, title: t("heatAxis"), xTitle: t("timeAxis") });
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(activeKey === "liquid" ? 3 : 1.5);
      ctx.setLineDash([u(5), u(4)]);
      strokeLine(ctx, crowd.left, toY(crowd, LIQUID), crowd.right, toY(crowd, LIQUID));
      ctx.setLineDash([]);
      clip(crowd, () => {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(activeKey === "settled" ? 3.4 : 2);
        ctx.beginPath();
        for (let i = 0; i <= 200; i++) ctx.lineTo(toX(crowd, (i / 200) * LENGTH), Math.max(crowd.top - u(20), toY(crowd, kelvinAt((i / 200) * LENGTH))));
        ctx.stroke();
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = u(activeKey === "now" ? 3 : 1.8);
        line(crowd, meanSquare, LIQUID);
      });
      if (pointer && inPlot(crowd, pointer.x, pointer.y)) {
        const time = fromX(crowd, pointer.x);
        const y = toY(crowd, kelvinAt(time));
        if (y >= crowd.top) hollowDot(ctx, toX(crowd, time), y, u(4), tokens.amber, tokens.bg1, u(2));
        drawLabel(ctx, `${Math.round(kelvinAt(time))} K`, toX(crowd, time), Math.max(crowd.top + u(8), y - u(14)), {
          bounds, font: tokens.fontHudSmall, color: tokens.amber, plate: tokens.bg1, scale: tokens.scale, align: "center",
        });
      }
    },
  });
  const at = Math.min(meanSquare.length - 1, Math.floor(playback.time * PACE * PER_TIME));
  const times = (v: number) => `${v.toFixed(2)} ×`;

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" />
        <SceneReadout
          items={[
            { label: t("now"), value: `${Math.round(LIQUID * meanSquare[at])} K`, color: "var(--color-magenta)", guideKey: "now" },
            {
              label: t("settled"), value: settled === null ? t("never") : `${Math.round(settled)} K`,
              color: "var(--color-amber)", guideKey: "settled",
            },
            { label: t("liquid"), value: `${LIQUID} K`, color: "var(--color-mint)", guideKey: "liquid" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("drag")} guideKey="drag" value={drag} min={0} max={MAX} step={0.25} onChange={setDrag} display={times(drag)} />
        <SceneSlider label={t("kicks")} guideKey="kicks" value={kicks} min={0} max={MAX} step={0.25} onChange={setKicks} display={times(kicks)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
