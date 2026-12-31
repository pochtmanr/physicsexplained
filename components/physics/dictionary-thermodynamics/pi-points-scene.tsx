"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { PI_POINTS, piError, piEstimate, piRun } from "@/lib/physics/thermodynamics/dictionary-m7-4";
import { LinkedRow, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";
import { inRect, pictureAndPlot } from "./m74-kit";

const DURATION = 12;
const DECADES = Math.log10(PI_POINTS);
const N_TICKS = [1, 2, 3, 4].map((k) => ({ at: k, text: (10 ** k).toLocaleString("en-US") }));
const PI_TICKS = ticks(2.5, 4, 0.5, (v) => v.toFixed(1));
/** The number of points grows tenfold every three seconds, so that the first ones can be followed. */
const pointsAt = (clock: number) => Math.round(10 ** ((clock / DURATION) * DECADES));

/**
 * Monte Carlo method, dictionary figure: random points in a square, the share
 * inside a quarter circle as an estimate of π, and its slow approach.
 */
export function PiPointsScene() {
  const t = useTranslations("scenes.piPoints");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.52, maxHeight: 440, minHeight: 400, initialWidth: 640, fullView: "fill" });
  const [seed, setSeed] = useState(1946);
  const run = useMemo(() => piRun(seed), [seed]);

  const u = (n: number) => n * tokens.scale;
  const { picture, plot: area } = pictureAndPlot(width, height, u);
  const plot: Plot = { ...area, x: [0.7, DECADES + 0.15], y: [2.35, 4.05] };
  const side = picture.right - picture.left;
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inRect(picture, x, y)) return Math.hypot(x - picture.left, picture.bottom - y) < side ? "inside" : "points";
    if (!inPlot(plot, x, y)) return null;
    const n = Math.round(10 ** fromX(plot, x));
    if (Math.abs(y - toY(plot, piEstimate(run, Math.min(n, PI_POINTS)))) < u(8)) return "estimate";
    return Math.abs(y - toY(plot, Math.PI)) < toY(plot, Math.PI) - toY(plot, Math.PI + piError(n)) ? "error" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (clock) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const shown = pointsAt(clock);

      // ---- The square and its quarter circle ----
      drawLabel(ctx, t("squareTitle"), (picture.left + picture.right) / 2, u(13), {
        bounds, font: tokens.fontHudSmall, color: tokens.textDim, align: "center", direction: "inherit",
      });
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "inside" ? 0.18 : 0.08);
      ctx.beginPath();
      ctx.moveTo(picture.left, picture.bottom);
      ctx.arc(picture.left, picture.bottom, side, -Math.PI / 2, 0);
      ctx.closePath();
      ctx.fill();
      // Points shrink as they multiply.
      const r = u(shown < 100 ? 2.4 : shown < 1000 ? 1.6 : 0.9);
      for (let i = 0; i < shown; i++) {
        ctx.fillStyle = run.inside[i + 1] > run.inside[i] ? tokens.cyan : tokens.magenta;
        ctx.fillRect(picture.left + run.x[i] * side - r, picture.bottom - run.y[i] * side - r, 2 * r, 2 * r);
      }
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.strokeRect(picture.left, picture.top, side, side);

      // ---- The estimate against the number of points ----
      drawAxes(ctx, tokens, plot, { bounds, xTicks: N_TICKS, yTicks: PI_TICKS, title: t("estimateAxis"), xTitle: t("numberAxis") });
      ctx.save();
      ctx.beginPath();
      ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
      ctx.clip();
      ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "error" ? 0.35 : 0.17);
      ctx.beginPath();
      for (const s of [1, -1]) {
        for (let k = 0; k <= 60; k++) {
          const f = s > 0 ? k / 60 : 1 - k / 60;
          const x = plot.x[0] + f * (plot.x[1] - plot.x[0]);
          ctx.lineTo(toX(plot, x), toY(plot, Math.PI + s * piError(10 ** x)));
        }
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(5), u(4)]);
      strokeLine(ctx, plot.left, toY(plot, Math.PI), plot.right, toY(plot, Math.PI));
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "estimate" ? 2.8 : 1.8);
      ctx.lineJoin = "round";
      ctx.beginPath();
      const end = Math.log10(shown);
      for (let k = 0; k <= 400; k++) {
        const x = plot.x[0] + (k / 400) * (end - plot.x[0]);
        if (end <= plot.x[0]) break;
        const n = Math.max(1, Math.round(10 ** x));
        ctx.lineTo(toX(plot, Math.log10(n)), toY(plot, piEstimate(run, n)));
      }
      ctx.stroke();
      ctx.restore();
      if (pointer && inPlot(plot, pointer.x, pointer.y)) {
        const n = Math.min(PI_POINTS, Math.max(1, Math.round(10 ** fromX(plot, pointer.x))));
        if (n <= shown) {
          drawLabel(ctx, `${n.toLocaleString("en-US")}: ${piEstimate(run, n).toFixed(3)}`, plot.right, plot.top + u(8), {
            bounds, font: tokens.fontHudSmall, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale, align: "right",
          });
        }
      }
    },
  });
  const n = pointsAt(playback.time);

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" />
        <SceneReadout
          items={[
            { label: t("points"), value: n.toLocaleString("en-US"), guideKey: "points" },
            { label: t("inside"), value: run.inside[n].toLocaleString("en-US"), color: "var(--color-cyan)", guideKey: "inside" },
            { label: t("estimate"), value: piEstimate(run, n).toFixed(3), color: "var(--color-cyan)", guideKey: "estimate" },
            { label: t("error"), value: `± ${piError(n).toFixed(3)}`, color: "var(--color-amber)", guideKey: "error" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <LinkedRow guideKey="fresh">
          <Button
            onClick={() => {
              setSeed((s) => s + 1);
              playback.replay();
            }}
          >
            {t("fresh")}
          </Button>
        </LinkedRow>
      </SceneControlGroup>
    </SceneShell>
  );
}
