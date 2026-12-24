"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls,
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
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import {
  FOUCAULT_1850,
  armTime,
  flashPosition,
  imageShift,
  type LightTheory,
} from "@/lib/physics/relativity/frame-terms";

/** Nanoseconds shown, and how many of them pass in one second of the figure. */
const RUN_NS = 36;
const NS_PER_S = 8;
/** Top speed of the mirror, turns a second, and top of the shift scale, mm. */
const TURNS_MAX = 800;
const MM_MAX = 0.8;
type Path = "air" | "water";

/** Foucault's test of 1850: a flash through air and one through water, and where their images fall. */
export function AirOrWaterScene() {
  const t = useTranslations("scenes.airOrWater");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: 500,
    minHeight: 470,
    initialWidth: 680,
    fullView: "fill",
  });
  const [turns, setTurns] = useState(500);
  const [theory, setTheory] = useState<LightTheory>("waves");
  const time = { air: armTime("air", theory), water: armTime("water", theory) };
  const shift = (path: Path, n: number) => imageShift(n, time[path]) * 1000;

  // ---- Layout ---- the two arms, the eyepiece, the graph.
  const u = (n: number) => n * tokens.scale;
  const armsH = height * 0.33;
  const eyeTop = armsH + u(24);
  const eyeH = u(48);
  const plot = makePlot(
    { left: u(42), right: width - u(16), top: eyeTop + eyeH + u(36), bottom: height - u(40) },
    [0, TURNS_MAX],
    [0, MM_MAX],
  );
  const eyeX = (mm: number) => plot.left + u(20) + (mm / MM_MAX) * (plot.right - plot.left - u(30));
  const hub = { x: width * 0.13, y: armsH * 0.55 };
  const far = { air: { x: width * 0.93, y: armsH * 0.24 }, water: { x: width * 0.93, y: armsH * 0.86 } };
  const on = (path: Path, metres: number) => {
    const f = metres / FOUCAULT_1850.arm;
    return { x: hub.x + (far[path].x - hub.x) * f, y: hub.y + (far[path].y - hub.y) * f };
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < armsH) {
      if (Math.hypot(x - hub.x, y - hub.y) < u(20)) return "turns";
      return y < hub.y ? "air" : "water";
    }
    if (y > eyeTop && y < eyeTop + eyeH) {
      const toAir = Math.abs(x - eyeX(shift("air", turns)));
      const toWater = Math.abs(x - eyeX(shift("water", turns)));
      return Math.min(toAir, toWater) < u(9) ? (toAir < toWater ? "air" : "water") : "eyepiece";
    }
    if (!plot.inside(x, y)) return null;
    const toAir = Math.abs(y - plot.y(shift("air", plot.xAt(x))));
    const toWater = Math.abs(y - plot.y(shift("water", plot.xAt(x))));
    return Math.min(toAir, toWater) < u(9) ? (toAir < toWater ? "air" : "water") : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN_NS / NS_PER_S,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      const s = now * NS_PER_S * 1e-9;
      const color = { air: tokens.amber, water: tokens.mint };
      const title = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;

      // ---- The two arms ----
      const lead = (FOUCAULT_1850.arm - FOUCAULT_1850.water) / 2;
      const a = on("water", lead);
      const b = on("water", FOUCAULT_1850.arm - lead);
      ctx.strokeStyle = hexToRgba(tokens.blue, activeKey === "water" ? 0.55 : 0.32);
      ctx.lineWidth = u(16);
      line(ctx, a.x, a.y, b.x, b.y);
      for (const path of ["air", "water"] as const) {
        ctx.strokeStyle = hexToRgba(color[path], activeKey === path ? 1 : 0.55);
        ctx.lineWidth = u(activeKey === path ? 2.5 : 1.25);
        line(ctx, hub.x, hub.y, far[path].x, far[path].y);
        const angle = Math.atan2(far[path].y - hub.y, far[path].x - hub.x);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(3.5);
        const nx = Math.sin(angle) * u(13);
        const ny = Math.cos(angle) * u(13);
        line(ctx, far[path].x + nx, far[path].y - ny, far[path].x - nx, far[path].y + ny);
        const p = on(path, flashPosition(path, theory, s));
        if (s < time[path]) {
          ctx.save();
          ctx.shadowColor = color[path];
          ctx.shadowBlur = u(10);
          dot(ctx, p.x, p.y, u(5), color[path]);
          ctx.restore();
        }
        const mid = on(path, 2);
        drawLabel(ctx, t(path), mid.x, mid.y + u(path === "air" ? -14 : 20), { ...title, color: color[path], align: "center" });
      }
      // The mirror; its turn is drawn far larger than it is.
      const turn = 0.9 + (s / 30e-9) * (turns / TURNS_MAX) * 0.5;
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(activeKey === "turns" ? 6 : 4);
      line(
        ctx,
        hub.x - Math.cos(turn) * u(15),
        hub.y - Math.sin(turn) * u(15),
        hub.x + Math.cos(turn) * u(15),
        hub.y + Math.sin(turn) * u(15),
      );
      drawLabel(ctx, t("mirror"), hub.x, hub.y + u(28), { ...title, color: tokens.magenta, align: "center" });

      // ---- The eyepiece: a bright band across the middle, a dim one above and below ----
      drawLabel(ctx, t("eyepieceTitle"), plot.left, eyeTop - u(9), title);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = activeKey === "eyepiece" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(activeKey === "eyepiece" ? 2 : 1);
      ctx.beginPath();
      ctx.rect(plot.left, eyeTop, plot.right - plot.left, eyeH);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      line(ctx, eyeX(0), eyeTop, eyeX(0), eyeTop + eyeH);
      ctx.setLineDash([]);
      const third = eyeH / 3;
      const xAir = eyeX(shift("air", turns));
      const xWater = eyeX(shift("water", turns));
      ctx.lineWidth = u(activeKey === "air" ? 5 : 3);
      ctx.strokeStyle = tokens.amber;
      line(ctx, xAir, eyeTop + third, xAir, eyeTop + 2 * third);
      ctx.lineWidth = u(activeKey === "water" ? 5 : 3);
      ctx.strokeStyle = tokens.mint;
      line(ctx, xWater, eyeTop + u(2), xWater, eyeTop + third);
      line(ctx, xWater, eyeTop + 2 * third, xWater, eyeTop + eyeH - u(2));

      // ---- Shift against the speed of the mirror ----
      drawFrame(pen, plot, {
        xTicks: [0, 200, 400, 600, 800],
        yTicks: [0, 0.2, 0.4, 0.6, 0.8],
        yText: (v) => v.toFixed(1),
        xTitle: t("turnsAxis"),
        yTitle: t("shiftAxis"),
        direction: "inherit",
      });
      for (const path of ["air", "water"] as const) {
        const dim = (activeKey === "air" || activeKey === "water") && activeKey !== path;
        drawCurve(pen, plot, (n) => shift(path, n), {
          color: hexToRgba(color[path], dim ? 0.35 : 1),
          width: u(activeKey === path ? 3 : 2),
          samples: 1,
        });
        dot(ctx, plot.x(turns), plot.y(shift(path, turns)), u(4.5), color[path]);
      }
      if (pointer && plot.inside(pointer.x, pointer.y)) {
        const n = plot.xAt(pointer.x);
        const water = Math.abs(pointer.y - plot.y(shift("water", n))) < Math.abs(pointer.y - plot.y(shift("air", n)));
        const mm = shift(water ? "water" : "air", n);
        drawProbe(pen, plot, n, mm, water ? tokens.mint : tokens.amber, n.toFixed(0), mm.toFixed(2));
      }
    },
  });

  const ns = (path: Path) => `${(time[path] * 1e9).toFixed(1)} ns`;
  const mm = (path: Path) => `${shift(path, turns).toFixed(2)} mm`;
  return (
    <FigureShell
      containerRef={containerRef}
      canvasRef={canvasRef}
      width={width}
      height={height}
      aria={t("aria")}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("rate")} noteKey="rate" />
          <SceneReadout
            items={[
              { label: t("air"), value: `${ns("air")}, ${mm("air")}`, color: "var(--color-amber)", guideKey: "air" },
              { label: t("water"), value: `${ns("water")}, ${mm("water")}`, color: "var(--color-mint)", guideKey: "water" },
              { label: t("gap"), value: `${Math.abs(shift("water", turns) - shift("air", turns)).toFixed(2)} mm`, guideKey: "gap" },
            ]}
          />
        </>
      }
    >
      <SceneSlider
        label={t("turns")}
        guideKey="turns"
        value={turns}
        min={0}
        max={TURNS_MAX}
        step={50}
        onChange={setTurns}
        display={`${turns} /s`}
      />
      <ChoiceRow
        guideKey="theory"
        value={theory}
        onChange={setTheory}
        options={[
          { id: "waves", label: t("waves") },
          { id: "particles", label: t("particles") },
        ]}
      />
    </FigureShell>
  );
}
