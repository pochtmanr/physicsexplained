"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { dot, drawFrame, fixed, line, makePlot, minus } from "@/components/physics/term-plot-kit";
import { galileanBoost } from "@/lib/physics/relativity/galilean";

/** Stretch of track shown, m, and time shown, s. */
const X_RANGE = [-40, 120] as const;
const T_MAX = 3;
/** Marks on both rulers, m. */
const MARK = 20;

/** One event read on two rulers, and the same event on a graph of time against place. */
export function GalileanRulersScene() {
  const t = useTranslations("scenes.galileanRulers");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66,
    maxHeight: 440,
    minHeight: 400,
    initialWidth: 680,
    fullView: "fill",
  });
  const [speed, setSpeed] = useState(20);
  const [time, setTime] = useState(2);
  const [place, setPlace] = useState(90);
  const event = galileanBoost(time, place, speed);
  const origin = speed * time;

  const u = (n: number) => n * tokens.scale;
  const trainY = u(62);
  const trackY = u(100);
  const plot = makePlot(
    { left: u(40), right: width - u(16), top: u(158), bottom: height - u(40) },
    X_RANGE,
    [0, T_MAX],
  );
  const eventX = plot.x(place);
  const eventY = plot.y(time);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < u(80)) return Math.abs(x - eventX) < u(10) && y < u(40) ? "place" : "xTrain";
    if (y < u(130)) return "xTrack";
    if (!plot.inside(x, y)) return null;
    if (Math.hypot(x - eventX, y - eventY) < u(12)) return "place";
    const at = ((plot.bottom - y) / (plot.bottom - plot.top)) * T_MAX;
    if (Math.abs(x - plot.x(speed * at)) < u(9)) return "speed";
    if (y > eventY && Math.abs(x - plot.x(event.x + speed * at)) < u(8)) return "xTrain";
    if (y > eventY && Math.abs(x - eventX) < u(8)) return "xTrack";
    return Math.abs(y - eventY) < u(8) ? "time" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, align: "center" } as const;
    const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
    const onTrain = activeKey === "xTrain";
    const onTrack = activeKey === "xTrack";

    // ---- The two rulers at the moment of the event ----
    drawLabel(ctx, t("rulersTitle"), width / 2, u(12), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      align: "center",
      direction: "inherit",
    });
    const ruler = (y: number, zero: number, up: boolean, color: string, focus: boolean) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(focus ? 3 : 2);
      line(ctx, plot.left, y, plot.right, y);
      ctx.lineWidth = u(1);
      const first = Math.ceil((X_RANGE[0] - zero) / MARK);
      for (let k = first; zero + k * MARK <= X_RANGE[1]; k++) {
        const x = plot.x(zero + k * MARK);
        line(ctx, x, y, x, y + u(up ? -6 : 6));
        drawLabel(ctx, minus(k * MARK), x, y + u(up ? -14 : 14), { ...(up ? plate : small), color });
      }
    };
    // Behind the rulers, so that it never strikes out a number of the upper one.
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "place" ? 3 : 1.5);
    line(ctx, eventX, trainY - u(24), eventX, trackY + u(8));
    ruler(trainY, origin, true, tokens.magenta, onTrain);
    ruler(trackY, 0, false, tokens.cyan, onTrack);
    // Wheels, so that the upper ruler reads as the moving one.
    for (const f of [0.2, 0.8]) {
      dot(ctx, plot.left + (plot.right - plot.left) * f, trainY + u(9), u(5), tokens.bg1, tokens.magenta, u(1.5));
    }
    dot(ctx, eventX, trainY - u(28), u(5), tokens.amber);
    drawLabel(ctx, `${fixed(event.x, 0)} m`, eventX + u(10), trainY - u(28), { ...plate, align: "left", color: tokens.magenta });
    drawLabel(ctx, `${fixed(place, 0)} m`, eventX, trackY + u(29), { ...plate, color: tokens.cyan });

    // ---- Time against place ----
    drawFrame({ ctx, tokens, bounds }, plot, {
      xTicks: [-40, 0, 40, 80, 120],
      yTicks: [0, 1, 2, 3],
      xTitle: t("placeAxis"),
      yTitle: t("timeAxis"),
      direction: "inherit",
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    // Marks of the train's ruler as they move: each keeps one x′.
    for (let mark = -140; mark <= 120; mark += MARK) {
      const axis = mark === 0;
      ctx.strokeStyle = hexToRgba(tokens.magenta, axis ? 1 : 0.28);
      ctx.lineWidth = u(axis ? (activeKey === "speed" ? 3.5 : 2) : 1);
      line(ctx, plot.x(mark), plot.y(0), plot.x(mark + speed * T_MAX), plot.y(T_MAX));
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "time" ? 2.5 : 1);
    ctx.setLineDash([u(5), u(4)]);
    line(ctx, plot.left, eventY, plot.right, eventY);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(onTrack ? 3 : 1.75);
    line(ctx, eventX, eventY, eventX, plot.bottom);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(onTrain ? 3 : 1.75);
    line(ctx, eventX, eventY, plot.x(event.x), plot.bottom);
    ctx.setLineDash([]);
    ctx.restore();
    dot(ctx, plot.x(place), plot.bottom, u(4), tokens.cyan);
    dot(ctx, plot.x(event.x), plot.bottom, u(4), tokens.magenta);
    dot(ctx, eventX, eventY, u(activeKey === "place" ? 8 : 6), tokens.amber);
    drawLabel(ctx, "x′ = 0", plot.x(speed * T_MAX) + u(4), plot.top + u(9), {
      bounds,
      color: tokens.magenta,
      font: tokens.fontHudSmall,
      plate: tokens.bg1,
      scale: tokens.scale,
    });
  }, [tokens, width, height, speed, time, place, activeKey, t]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <FigureShell
      containerRef={containerRef}
      canvasRef={canvasRef}
      width={width}
      height={height}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: "x", value: `${fixed(place, 0)} m`, color: "var(--color-cyan)", guideKey: "xTrack" },
            { label: "x′", value: `${fixed(event.x, 0)} m`, color: "var(--color-magenta)", guideKey: "xTrain" },
            { label: "t = t′", value: `${time.toFixed(1)} s`, guideKey: "time" },
            { label: "vt", value: `${fixed(origin, 0)} m`, guideKey: "shift" },
          ]}
        />
      }
    >
      <SceneSlider
        label={t("speed")}
        guideKey="speed"
        value={speed}
        min={0}
        max={30}
        step={5}
        onChange={setSpeed}
        display={`${speed} m/s`}
      />
      <SceneSlider
        label={t("time")}
        guideKey="time"
        value={time}
        min={0}
        max={T_MAX}
        step={0.2}
        onChange={(v) => setTime(Math.round(v * 10) / 10)}
        display={`${time.toFixed(1)} s`}
      />
      <SceneSlider
        label={t("place")}
        guideKey="place"
        value={place}
        min={50}
        max={110}
        step={5}
        onChange={setPlace}
        display={`${place} m`}
      />
    </FigureShell>
  );
}
