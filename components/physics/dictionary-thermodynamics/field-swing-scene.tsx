"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, syncCanvas, useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { paintSpins } from "@/components/physics/the-ising-model/ising-kit";
import { FIELD_SWEEP, createFieldRun, type FieldRun } from "@/lib/physics/thermodynamics/dictionary-m7-4";
import { hollowDot, strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes } from "./m43-kit";
import { ticks } from "./m53-kit";
import { inRect, pictureAndPlot } from "./m74-kit";

const SEED = 1907;
/** Sweeps per second: a run takes about thirteen seconds. */
const PACE = 240;
const H_TICKS = ticks(-1, 1, 1, (v) => String(v).replace("-", "−"));
const M_TICKS = ticks(-1, 1, 1, (v) => (v > 0 ? "+1" : String(v).replace("-", "−")));
const signed = (v: number) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(2)}`;

/**
 * Ferromagnet, dictionary figure: a lattice of spins in a field that rises,
 * swings back and rises again, and the loop its magnetisation draws.
 */
export function FieldSwingScene() {
  const t = useTranslations("scenes.fieldSwing");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.52, maxHeight: 440, minHeight: 400, initialWidth: 640, fullView: "fill" });
  const [T, setT] = useState(1.5);
  const runRef = useRef<FieldRun | null>(null);
  runRef.current ??= createFieldRun(SEED);
  const owed = useRef(0);

  const u = (n: number) => n * tokens.scale;
  const { picture, plot: area } = pictureAndPlot(width, height, u);
  const plot: Plot = { ...area, x: [-1.6, 1.6], y: [-1.08, 1.08] };
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (inRect(picture, x, y)) return "now";
    if (!inPlot(plot, x, y)) return null;
    if (Math.abs(x - toX(plot, 0)) < u(9)) return "left";
    return Math.abs(y - toY(plot, 0)) < u(9) ? "undo" : "now";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    draw: () => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const run = runRef.current!;
      const bounds = { width, height };
      drawLabel(ctx, t("latticeTitle"), (picture.left + picture.right) / 2, u(13), {
        bounds, font: tokens.fontHudSmall, color: tokens.textDim, align: "center", direction: "inherit",
      });
      const image = (imageRef.current ??= document.createElement("canvas"));
      paintSpins(image, run.state.spins, FIELD_SWEEP.side, tokens);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(image, picture.left, picture.top, picture.right - picture.left, picture.bottom - picture.top);
      ctx.restore();
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.strokeRect(picture.left, picture.top, picture.right - picture.left, picture.bottom - picture.top);

      drawAxes(ctx, tokens, plot, { bounds, xTicks: H_TICKS, yTicks: M_TICKS, title: t("magnetisationAxis"), xTitle: t("fieldAxis") });
      ctx.strokeStyle = tokens.axes;
      strokeLine(ctx, toX(plot, 0), plot.top, toX(plot, 0), plot.bottom);
      strokeLine(ctx, plot.left, toY(plot, 0), plot.right, toY(plot, 0));
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "now" ? 2.8 : 1.8);
      ctx.lineJoin = "round";
      ctx.beginPath();
      for (const s of run.samples) ctx.lineTo(toX(plot, s.field), toY(plot, s.m));
      ctx.stroke();
      const mark = (h: number, m: number, color: string, strong: boolean) =>
        hollowDot(ctx, toX(plot, h), toY(plot, m), u(strong ? 6.5 : 4.5), color, tokens.bg1, u(2.2));
      if (run.remanence !== null) for (const s of [1, -1]) mark(0, s * run.remanence, tokens.amber, activeKey === "left");
      if (run.coercive !== null) for (const s of [1, -1]) mark(s * run.coercive, 0, tokens.magenta, activeKey === "undo");
      const last = run.samples[run.samples.length - 1];
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(toX(plot, last.field), toY(plot, last.m), u(4.5), 0, 2 * Math.PI);
      ctx.fill();
    },
    simulation: {
      step: (dt) => {
        owed.current += Math.min(dt, 0.05) * PACE;
        const whole = Math.floor(owed.current);
        owed.current -= whole;
        runRef.current!.advance(whole, T);
      },
      reset: () => {
        owed.current = 0;
        runRef.current = createFieldRun(SEED);
      },
      isDone: () => runRef.current!.isDone(),
    },
  });
  const run = runRef.current;

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria", { temperature: T.toFixed(1) })}>
      <ScenePanel>
        <SceneControls playback={playback} />
        <SceneReadout
          items={[
            { label: t("field"), value: `${signed(run.field)} J`, guideKey: "field" },
            { label: t("now"), value: signed(run.state.magnetization / run.state.size), color: "var(--color-cyan)", guideKey: "now" },
            { label: t("left"), value: run.remanence === null ? "—" : run.remanence.toFixed(2), color: "var(--color-amber)", guideKey: "left" },
            { label: t("undo"), value: run.coercive === null ? "—" : `${run.coercive.toFixed(2)} J`, color: "var(--color-magenta)", guideKey: "undo" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={1} max={4} step={0.1} onChange={(v) => setT(Math.round(v * 10) / 10)}
          onCommit={() => { if (playback.status === "ended") playback.replay(); }} display={`${T.toFixed(1)} J/k`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
