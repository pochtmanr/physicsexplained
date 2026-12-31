"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, mixHex, syncCanvas, useSceneHover, useScenePlayback,
  useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  BODIES, COLD_START, entropyLeft, evenOut, startTemperatures, workLeft, type StartPattern,
} from "@/lib/physics/thermodynamics/dictionary-m8b-2";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { polyline } from "./m24-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";
import { inRect } from "./m74-kit";

const RUN = 10;
const MINUTES = 90;
const FRAMES = 270;
const HOT_MAX = 900;
const PATTERNS: readonly StartPattern[] = ["one", "half", "alternate"];
const P_TICKS = ticks(0, 100, 50, (v) => `${v}%`);

/**
 * Heat death, dictionary figure: six equal bodies in an isolated box. Their
 * energy never changes, the work engines could draw from their differences
 * falls to nothing, and their entropy climbs to its highest value.
 */
export function LastDifferencesScene() {
  const t = useTranslations("scenes.lastDifferences");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.5, maxHeight: 400, minHeight: 380, initialWidth: 640, fullView: "fill" });
  const [pattern, setPattern] = useState<StartPattern>("half");
  const [hot, setHot] = useState(600);

  const frames = useMemo(() => {
    const step = (MINUTES * 60) / FRAMES;
    let temps = startTemperatures(pattern, hot);
    return Array.from({ length: FRAMES + 1 }, (_, i) => {
      if (i > 0) temps = evenOut(temps, step);
      return { minutes: (i * MINUTES) / FRAMES, temps, work: workLeft(temps), rest: entropyLeft(temps) };
    });
  }, [pattern, hot]);
  const start = frames[0];

  const u = (n: number) => n * tokens.scale;
  const beside = width > u(520);
  const box = beside
    ? { left: u(12), right: width * 0.44, top: u(30), bottom: height - u(38) }
    : { left: u(12), right: width - u(12), top: u(28), bottom: height * 0.42 };
  const plot: Plot = beside
    ? { left: box.right + u(52), right: width - u(16), top: u(30), bottom: height - u(38), x: [0, MINUTES], y: [0, 108] }
    : { left: u(44), right: width - u(16), top: box.bottom + u(32), bottom: height - u(38), x: [0, MINUTES], y: [0, 108] };
  const share = (i: number) => ({ work: (100 * frames[i].work) / start.work, entropy: 100 * (1 - frames[i].rest / start.rest) });
  const frameAt = (minutes: number) => Math.min(FRAMES, Math.max(0, Math.round((minutes / MINUTES) * FRAMES)));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inRect(box, x, y)) return "range";
    if (!inPlot(plot, x, y)) return null;
    const s = share(frameAt(fromX(plot, x)));
    if (Math.abs(toY(plot, s.work) - y) < u(9)) return "work";
    if (Math.abs(toY(plot, s.entropy) - y) < u(9)) return "entropy";
    return Math.abs(toY(plot, 100) - y) < u(7) ? "energy" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN,
    draw: (clock) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = frameAt((clock / RUN) * MINUTES);
      const { temps } = frames[now];

      // ---- Six bodies in a closed ring: three above, three below ----
      drawLabel(ctx, t("boxTitle"), (box.left + box.right) / 2, u(13), { bounds, font: tokens.fontHudSmall, color: tokens.textDim, align: "center", direction: "inherit" });
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(activeKey === "energy" ? 5 : 3);
      ctx.strokeRect(box.left, box.top, box.right - box.left, box.bottom - box.top);
      const [cw, ch] = [(box.right - box.left) / 3, (box.bottom - box.top) / 2];
      const centre = (i: number) => {
        const column = i < 3 ? i : BODIES - 1 - i;
        return [box.left + (column + 0.5) * cw, box.top + (i < 3 ? 0.5 : 1.5) * ch] as const;
      };
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = u(4);
      for (let i = 0; i < BODIES; i++) {
        const [a, b] = [centre(i), centre((i + 1) % BODIES)];
        strokeLine(ctx, a[0], a[1], b[0], b[1]);
      }
      const [w, h] = [Math.min(cw * 0.76, u(110)), Math.min(ch * 0.66, u(90))];
      temps.forEach((T, i) => {
        const [x, y] = centre(i);
        const warm = Math.min(1, Math.max(0, (T - COLD_START) / (HOT_MAX - COLD_START)));
        ctx.fillStyle = tokens.bg;
        ctx.fillRect(x - w / 2, y - h / 2, w, h);
        ctx.fillStyle = mixHex(tokens.blue, tokens.red, warm, 0.25 + 0.4 * warm);
        ctx.fillRect(x - w / 2, y - h / 2, w, h);
        ctx.strokeStyle = activeKey === "range" ? tokens.textBright : tokens.textDim;
        ctx.lineWidth = u(1.2);
        ctx.strokeRect(x - w / 2, y - h / 2, w, h);
        drawLabel(ctx, `${T.toFixed(0)} K`, x, y, { bounds, font: tokens.fontHud, color: tokens.textBright, align: "center" });
      });

      // ---- Energy, work and entropy ----
      drawAxes(ctx, tokens, plot, { bounds, xTicks: ticks(0, MINUTES, 30), yTicks: P_TICKS, title: t("shareAxis"), xTitle: t("timeAxis") });
      const curve = (f: (i: number) => number, color: string, on: boolean, dash: number[] = []) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = u(on ? 3.2 : 2);
        ctx.setLineDash(dash);
        polyline(ctx, frames.map((_, i) => [toX(plot, frames[i].minutes), toY(plot, f(i))]));
        ctx.stroke();
        ctx.setLineDash([]);
      };
      curve(() => 100, tokens.textDim, activeKey === "energy", [u(3), u(3)]);
      curve((i) => share(i).work, tokens.cyan, activeKey === "work");
      curve((i) => share(i).entropy, tokens.magenta, activeKey === "entropy", [u(8), u(4)]);
      const s = share(now);
      const x = toX(plot, frames[now].minutes);
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = 1;
      strokeLine(ctx, x, plot.top, x, plot.bottom);
      for (const [y, color] of [[s.work, tokens.cyan], [s.entropy, tokens.magenta]] as const) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, toY(plot, y), u(4.5), 0, Math.PI * 2);
        ctx.fill();
      }
      const taken: { x: number; y: number; width: number; height: number }[] = [];
      const opts = { bounds, font: tokens.fontHudSmall, scale: tokens.scale, direction: "inherit" as const, plate: tokens.bg };
      const right = { x: plot.right, align: "right" as const };
      placeLabel(ctx, t("entropyCurve"), [{ ...right, y: toY(plot, 82) }], { ...opts, color: tokens.magenta }, taken);
      placeLabel(ctx, t("energyCurve"), [{ ...right, y: toY(plot, 100) - u(9) }, { ...right, y: toY(plot, 60) }], { ...opts, color: tokens.textDim }, taken);
      placeLabel(ctx, t("workCurve"), [{ ...right, y: toY(plot, 17) }], { ...opts, color: tokens.cyan }, taken);
      if (pointer && inPlot(plot, pointer.x, pointer.y) && (activeKey === "work" || activeKey === "entropy")) {
        const i = frameAt(fromX(plot, pointer.x));
        drawPlate(ctx, tokens, plot, frames[i].minutes, share(i)[activeKey], `${frames[i].minutes.toFixed(0)} min, ${share(i)[activeKey].toFixed(0)}%`, activeKey === "work" ? tokens.cyan : tokens.magenta, bounds);
      }
    },
  });

  const now = frames[frameAt((playback.time / RUN) * MINUTES)];
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" note={t("pace")} noteKey="run" />
        <SceneReadout
          items={[
            { label: t("range"), value: `${Math.min(...now.temps).toFixed(0)}–${Math.max(...now.temps).toFixed(0)} K`, guideKey: "range" },
            { label: t("energy"), value: t("unchanged"), guideKey: "energy" },
            { label: t("work"), value: `${(now.work / 1000).toFixed(1)} kJ`, color: "var(--color-cyan)", guideKey: "work" },
            { label: t("entropy"), value: `${(start.rest - now.rest).toFixed(0)} J/K`, color: "var(--color-magenta)", guideKey: "entropy" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="pattern" label={t("pattern")} options={PATTERNS.map((key) => ({ key, label: t(`patterns.${key}`) }))} value={pattern} onChange={setPattern} />
        <SceneSlider label={t("hot")} guideKey="hot" value={hot} min={350} max={HOT_MAX} step={50} onChange={setHot} display={`${hot} K`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
