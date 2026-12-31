"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback,
  useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  FLASK_A, FLASK_DT, clockThreshold, settledSwing, stepFlask, type FlaskState,
} from "@/lib/physics/thermodynamics/dictionary-m8b-2";
import { LinkedRow, hollowDot } from "./heat-kit";
import { polyline } from "./m24-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";
import { inRect, pictureAndPlot } from "./m74-kit";

const START: FlaskState = { x: 1.6, y: 2.2 };
const PACE = 3;
const REST = 60;
const WINDOW = 40;
const TOP = 6;
const KICK = 1.5;

const newRun = () => ({ now: START, time: 0, changed: 0, log: [{ time: 0, ...START }] });

/**
 * Dissipative structure, dictionary figure: the Brusselator in a stirred
 * flask. Above a threshold of supply the two amounts swing in a loop that
 * does not depend on where they started, and that a disturbance cannot change.
 */
export function FlaskClockScene() {
  const t = useTranslations("scenes.flaskClock");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.5, maxHeight: 420, minHeight: 410, initialWidth: 640, fullView: "fill" });
  const [supply, setSupply] = useState(2.6);
  const run = useRef<ReturnType<typeof newRun> | null>(null);
  run.current ??= newRun();
  const threshold = clockThreshold(FLASK_A);
  const swing = useMemo(() => settledSwing(supply), [supply]);

  const u = (n: number) => n * tokens.scale;
  const { picture, plot: area } = pictureAndPlot(width, height, u);
  // The loop has axes of its own, so its square gives up room for their numbers.
  const loop: Plot = { left: picture.left + u(22), right: picture.right, top: picture.top + u(4), bottom: picture.bottom - u(26), x: [0, TOP], y: [0, TOP] };
  const from = Math.max(0, run.current.time - WINDOW);
  const plot: Plot = { ...area, x: [from, from + WINDOW], y: [0, TOP] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inRect(loop, x, y)) return "state";
    return inPlot(plot, x, y) ? "peak" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    rate: PACE,
    simulation: {
      reset: () => {
        run.current = newRun();
      },
      isDone: () => run.current!.time >= run.current!.changed + REST,
      step: (dt) => {
        const r = run.current!;
        const steps = Math.min(20, Math.max(1, Math.round(dt / FLASK_DT)));
        for (let i = 0; i < steps; i++) {
          r.now = stepFlask(r.now, supply, FLASK_DT);
          r.time += FLASK_DT;
          r.log.push({ time: r.time, ...r.now });
        }
      },
    },
    draw: () => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const r = run.current!;
      const bounds = { width, height };
      const start = Math.max(0, r.time - WINDOW);
      const now: Plot = { ...plot, x: [start, start + WINDOW] };
      const seen = r.log.filter((p) => p.time >= start);
      const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale, direction: "inherit" as const };

      // ---- Y against X: the loop ----
      const numbers = ticks(0, TOP, 2);
      drawAxes(ctx, tokens, loop, { bounds, xTicks: numbers, yTicks: numbers, title: "", xTitle: "" });
      drawLabel(ctx, t("loopTitle"), (loop.left + loop.right) / 2, u(13), { ...small, color: tokens.textDim, align: "center" });
      ctx.strokeStyle = hexToRgba(tokens.mint, 0.4);
      ctx.lineWidth = u(1.4);
      const drawn = r.log.slice(-Math.round(60 / FLASK_DT));
      polyline(ctx, drawn.map((p) => [toX(loop, Math.min(TOP, p.x)), toY(loop, Math.min(TOP, p.y))]));
      ctx.stroke();
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(activeKey === "state" ? 3.2 : 2.2);
      polyline(ctx, r.log.slice(-Math.round(8 / FLASK_DT)).map((p) => [toX(loop, Math.min(TOP, p.x)), toY(loop, Math.min(TOP, p.y))]));
      ctx.stroke();
      hollowDot(ctx, toX(loop, FLASK_A), toY(loop, Math.min(TOP, supply / FLASK_A)), u(4), tokens.textLabel, tokens.bg1, u(1.6));
      dot(ctx, toX(loop, Math.min(TOP, r.now.x)), toY(loop, Math.min(TOP, r.now.y)), u(5), tokens.textBright);

      // ---- Both amounts against time ----
      const first = Math.ceil(start / 10) * 10;
      drawAxes(ctx, tokens, now, {
        bounds, xTicks: [0, 10, 20, 30, 40].map((v) => first + v).filter((v) => v <= start + WINDOW).map((v) => ({ at: v, text: String(v) })),
        yTicks: numbers, title: t("amountAxis"), xTitle: t("timeAxis"),
      });
      for (const [key, color, dash] of [["x", tokens.amber, []], ["y", tokens.blue, [u(6), u(3)]]] as const) {
        ctx.strokeStyle = color;
        ctx.lineWidth = u(key === "x" && activeKey === "peak" ? 3 : 2);
        ctx.setLineDash([...dash]);
        polyline(ctx, seen.map((p) => [toX(now, p.time), toY(now, Math.min(TOP, p[key]))]));
        ctx.stroke();
      }
      ctx.setLineDash([]);
      const taken: { x: number; y: number; width: number; height: number }[] = [];
      placeLabel(ctx, "X", [{ x: now.right, y: toY(now, 5.6), align: "right" }], { ...small, plate: tokens.bg, color: tokens.amber }, taken);
      placeLabel(ctx, "Y", [{ x: now.right - u(24), y: toY(now, 5.6), align: "right" }], { ...small, plate: tokens.bg, color: tokens.blue }, taken);
      if (pointer && inPlot(now, pointer.x, pointer.y)) {
        const point = seen.find((p) => p.time >= fromX(now, pointer.x));
        if (point) drawPlate(ctx, tokens, now, point.time, Math.min(TOP, point.x), `${point.time.toFixed(1)}: X = ${point.x.toFixed(2)}`, tokens.amber, bounds);
      }
    },
  });

  const resume = () => {
    run.current!.changed = run.current!.time;
    if (playback.status === "ended") playback.play();
  };
  const kick = () => {
    const r = run.current!;
    r.now = { ...r.now, x: r.now.x + KICK };
    r.log.push({ time: r.time, ...r.now });
    r.changed = r.time;
    playback.play();
  };
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} note={t("pace")} noteKey="pace" />
        <SceneReadout
          items={[
            { label: t("state"), value: t(swing.period === null ? "states.settles" : "states.swings"), color: "var(--color-mint)", guideKey: "state" },
            { label: t("threshold"), value: threshold.toFixed(2), guideKey: "threshold" },
            { label: t("peak"), value: swing.period === null ? t("none") : swing.high.toFixed(2), color: "var(--color-amber)", guideKey: "peak" },
            { label: t("period"), value: swing.period === null ? t("none") : swing.period.toFixed(2), guideKey: "period" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("supply")} guideKey="supply" value={supply} min={1} max={3.4} step={0.1} display={supply.toFixed(1)}
          onChange={(v) => {
            setSupply(Number(v.toFixed(1)));
            run.current!.changed = run.current!.time;
          }}
          onCommit={resume}
        />
        <LinkedRow guideKey="kick">
          <Button onClick={kick}>{t("kick")}</Button>
        </LinkedRow>
      </SceneControlGroup>
    </SceneShell>
  );
}
