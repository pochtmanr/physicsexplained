"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { URN, urnMeanReturn, urnRun, urnSides, urnStepAt } from "@/lib/physics/thermodynamics/dictionary-m4-4";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, ticks, traceIn } from "./m44-kit";

const grouped = (n: number) => n.toLocaleString("en-US");

/**
 * Poincaré recurrence, dictionary figure: the Ehrenfests' numbered balls. At
 * every step one ball, picked by lot, changes sides. All of them come back to
 * the first half again and again, on average once in 2^N steps.
 */
export function EhrenfestUrnScene() {
  const t = useTranslations("scenes.ehrenfestUrn");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62, maxHeight: 420, minHeight: 360, initialWidth: 640, fullView: "fill",
  });
  const [balls, setBalls] = useState(6);
  const run = useMemo(() => urnRun(balls), [balls]);

  // ---- Layout: the two halves above, the count below ----
  const u = (n: number) => n * tokens.scale;
  const boxTop = u(24);
  const boxBottom = boxTop + height * 0.27;
  const middle = width / 2;
  const plot: Plot = {
    left: u(30), right: width - u(16), top: boxBottom + u(34), bottom: height - u(40), x: [0, URN.steps], y: [0, balls * 1.12],
  };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y > boxTop && y < boxBottom) return "balls";
    if (!inPlot(plot, x, y)) return null;
    return y < toY(plot, balls) + u(7) ? "returns" : "scrub";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: URN.duration,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const step = urnStepAt(time);
      const side = urnSides(run, balls, step);
      const home = side.every(Boolean);

      // ---- The halves and the numbered balls ----
      const label = { bounds, font: tokens.fontLabel, color: tokens.textDim, align: "center", direction: "inherit" } as const;
      drawLabel(ctx, t("first"), middle / 2, u(11), label);
      drawLabel(ctx, t("second"), middle * 1.5, u(11), label);
      if (home) {
        ctx.fillStyle = hexToRgba(tokens.mint, 0.18);
        ctx.fillRect(u(4), boxTop, middle - u(4), boxBottom - boxTop);
      }
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      ctx.strokeRect(u(4), boxTop, width - u(8), boxBottom - boxTop);
      ctx.setLineDash([u(4), u(4)]);
      strokeLine(ctx, middle, boxTop, middle, boxBottom);
      ctx.setLineDash([]);
      const columns = 6;
      const gapX = (middle - u(10)) / columns;
      const gapY = (boxBottom - boxTop) / 2;
      const r = Math.min(gapX, gapY) * 0.42;
      for (let i = 0; i < balls; i++) {
        const x = (side[i] ? u(8) : middle + u(4)) + gapX * ((i % columns) + 0.5);
        const y = boxTop + gapY * (Math.floor(i / columns) + 0.5);
        const last = run.moved[step] === i;
        ctx.fillStyle = hexToRgba(tokens.cyan, last ? 0.55 : 0.22);
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(last ? 2.5 : 1.2);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
        drawLabel(ctx, String(i + 1), x, y, { bounds, font: tokens.fontHudSmall, color: tokens.textBright, align: "center" });
      }

      // ---- How many are in the first half, step by step ----
      const values = balls % 2 === 0 ? [0, balls / 2, balls] : [0, balls];
      drawAxes(ctx, tokens, plot, {
        bounds, xTicks: [0, 1000, 2000, 3000, 4000].map((at) => ({ at, text: String(at) })), yTicks: ticks(values),
        title: t("countAxis"), xTitle: t("stepAxis"),
      });
      const trace = (until: number): [number, number][] => {
        // One low and one high value per pixel column is all that can be seen.
        const each = Math.max(1, Math.floor(URN.steps / (plot.right - plot.left)));
        const points: [number, number][] = [];
        for (let s = 0; s <= until; s += each) {
          let lo = balls;
          let hi = 0;
          for (let q = s; q < s + each && q <= until; q++) {
            lo = Math.min(lo, run.inFirst[q]);
            hi = Math.max(hi, run.inFirst[q]);
          }
          points.push([s, lo], [s, hi]);
        }
        return points;
      };
      ctx.lineWidth = u(1);
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.2);
      traceIn(ctx, plot, trace(URN.steps));
      ctx.strokeStyle = tokens.cyan;
      traceIn(ctx, plot, trace(step));
      for (const s of run.returns) {
        if (s > step) break;
        ctx.fillStyle = tokens.mint;
        ctx.beginPath();
        ctx.arc(toX(plot, s), toY(plot, balls), u(activeKey === "returns" ? 4.5 : 3), 0, 2 * Math.PI);
        ctx.fill();
      }
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(1.5);
      strokeLine(ctx, toX(plot, step), plot.top, toX(plot, step), plot.bottom);
      hollowDot(ctx, toX(plot, step), toY(plot, run.inFirst[step]), u(4), tokens.amber, tokens.bg1, u(2));
      if (pointer && inPlot(plot, pointer.x, pointer.y)) {
        const s = Math.round(((pointer.x - plot.left) / (plot.right - plot.left)) * URN.steps);
        drawLabel(ctx, `${s}: ${run.inFirst[s]}`, pointer.x, plot.bottom - u(9), {
          bounds, font: tokens.fontHudSmall, color: tokens.textBright, align: "center", plate: tokens.bg1, scale: tokens.scale,
        });
      }
    },
  });
  const step = urnStepAt(playback.time);
  const seen = run.returns.filter((s) => s <= step);

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { n: balls })}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("step"), value: grouped(step), guideKey: "scrub" },
            { label: t("returns"), value: grouped(seen.length), color: "var(--color-mint)", guideKey: "returns" },
            { label: t("counted"), value: seen.length > 0 ? grouped(Math.round(seen[seen.length - 1] / seen.length)) : "–", guideKey: "counted" },
            { label: t("expected"), value: grouped(urnMeanReturn(balls)), color: "var(--color-amber)", guideKey: "expected" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("balls")} guideKey="balls" value={balls} min={2} max={12} step={1} onChange={setBalls} display={String(balls)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
