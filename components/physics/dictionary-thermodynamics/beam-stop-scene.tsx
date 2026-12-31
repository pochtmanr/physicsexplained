"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback,
  useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { g_SI } from "@/lib/physics/constants";
import { dot, drawHead } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  COOLING_LINES, flightInFixedLight, flightInFollowingLight, stopInLight, type CoolingAtom,
} from "@/lib/physics/thermodynamics/dictionary-m8b-2";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { polyline } from "./m24-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";

const LENGTH = 1.5;
const RUN = 6;
const ATOMS: readonly CoolingAtom[] = ["Rb", "Na", "Cs"];

/**
 * Laser cooling, dictionary figure: an atom that flies against a laser beam.
 * Light of one fixed colour loses hold of it after a small loss of speed;
 * light that is kept on the atom's line brings it to rest.
 */
export function BeamStopScene() {
  const t = useTranslations("scenes.beamStop");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 420, minHeight: 330, initialWidth: 620, fullView: "fill" });
  const [atom, setAtom] = useState<CoolingAtom>("Rb");
  const [speed, setSpeed] = useState(300);
  const [intensity, setIntensity] = useState(1);

  const line = COOLING_LINES[atom];
  const stop = stopInLight(line, intensity, speed);
  const fixed = useMemo(() => flightInFixedLight(COOLING_LINES[atom], intensity, speed, LENGTH), [atom, intensity, speed]);
  const total = Math.max(fixed[fixed.length - 1].t, Math.min(stop.seconds, (2 * LENGTH) / speed));
  const end = fixed[fixed.length - 1].v;

  const u = (n: number) => n * tokens.scale;
  const lane = u(34);
  const plot: Plot = { left: u(40), right: width - u(20), top: u(16) + 2 * lane + u(34), bottom: height - u(40), x: [0, LENGTH], y: [0, 420] };
  const laneY = [u(10) + lane * 0.74, u(10) + lane * 1.74];

  /** Speed at a place, by the two ways; null once the atom has stopped before it. */
  const followAt = (x: number) => (x > stop.metres ? null : Math.sqrt(Math.max(0, speed ** 2 - 2 * stop.deceleration * x)));
  const fixedAt = (x: number) => (fixed.find((p) => p.x >= x) ?? fixed[fixed.length - 1]).v;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.abs(y - laneY[0]) < u(12)) return "distance";
    if (Math.abs(y - laneY[1]) < u(12)) return "fixed";
    if (!inPlot(plot, x, y)) return null;
    const at = fromX(plot, x);
    if (Math.abs(toY(plot, fixedAt(at)) - y) < u(9)) return "fixed";
    const v = followAt(at);
    return v !== null && Math.abs(toY(plot, v) - y) < u(12) ? "distance" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN,
    draw: (clock) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = (clock / RUN) * total;
      const follow = flightInFollowingLight(line, intensity, speed, now);
      const plain = fixed.find((p) => p.t >= now) ?? fixed[fixed.length - 1];

      // ---- Two flights along the same bench ----
      const lanes = [
        { y: laneY[0], at: follow, color: tokens.cyan, text: t("follows"), on: activeKey === "distance" },
        { y: laneY[1], at: plain, color: tokens.amber, text: t("fixedLane"), on: activeKey === "fixed" },
      ];
      for (const { y, at, color, text, on } of lanes) {
        ctx.fillStyle = hexToRgba(tokens.red, on ? 0.28 : 0.15);
        ctx.fillRect(plot.left, y - u(3), plot.right - plot.left, u(6));
        ctx.strokeStyle = tokens.red;
        for (let i = 1; i <= 4; i++) drawHead(ctx, plot.left + (i / 4) * (plot.right - plot.left) - u(6), y, Math.PI, u(7), hexToRgba(tokens.red, 0.8));
        if (at.x <= LENGTH) dot(ctx, toX(plot, at.x), y, u(on ? 6 : 5), color);
        drawLabel(ctx, text, plot.left, y - u(14), { bounds, font: tokens.fontHudSmall, color, direction: "inherit" });
      }

      // ---- Speed against distance ----
      drawAxes(ctx, tokens, plot, { bounds, xTicks: ticks(0, LENGTH, 0.5), yTicks: ticks(0, 400, 100), title: t("speedAxis"), xTitle: t("distanceAxis") });
      const curve = (points: [number, number][], color: string, key: string, dash: number[]) => {
        ctx.strokeStyle = activeKey && ["distance", "fixed"].includes(activeKey) && activeKey !== key ? hexToRgba(color, 0.35) : color;
        ctx.lineWidth = u(activeKey === key ? 3 : 2);
        ctx.setLineDash(dash);
        polyline(ctx, points);
        ctx.stroke();
        ctx.setLineDash([]);
      };
      curve(fixed.filter((p) => p.x <= LENGTH).map((p) => [toX(plot, p.x), toY(plot, p.v)]), tokens.amber, "fixed", [u(7), u(4)]);
      const reach = Math.min(LENGTH, stop.metres);
      const slowing: [number, number][] = Array.from({ length: 121 }, (_, i) => {
        const x = reach * (1 - (1 - i / 120) ** 2);
        return [toX(plot, x), toY(plot, followAt(Math.min(x, stop.metres)) ?? 0)];
      });
      curve(slowing, tokens.cyan, "distance", []);
      if (follow.x <= LENGTH) hollowDot(ctx, toX(plot, follow.x), toY(plot, follow.v), u(5), tokens.cyan, tokens.bg1, u(2.5));
      if (plain.x <= LENGTH) hollowDot(ctx, toX(plot, plain.x), toY(plot, plain.v), u(5), tokens.amber, tokens.bg1, u(2.5));
      if (activeKey === "distance" && stop.metres <= LENGTH) {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        strokeLine(ctx, toX(plot, stop.metres), plot.bottom - u(8), toX(plot, stop.metres), plot.bottom + u(4));
      }
      if (pointer && inPlot(plot, pointer.x, pointer.y)) {
        const at = fromX(plot, pointer.x);
        const v = activeKey === "fixed" ? fixedAt(at) : followAt(at);
        if (v !== null) drawPlate(ctx, tokens, plot, at, v, `${at.toFixed(2)} m, ${v.toFixed(0)} m/s`, activeKey === "fixed" ? tokens.amber : tokens.cyan, bounds);
      }
    },
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="run" note={t("pace", { value: ((total * 1000) / RUN).toFixed(2) })} noteKey="run" />
        <SceneReadout
          items={[
            { label: t("distance"), value: stop.metres < 1 ? `${(stop.metres * 100).toFixed(0)} cm` : `${stop.metres.toFixed(2)} m`, color: "var(--color-cyan)", guideKey: "distance" },
            { label: t("time"), value: `${(stop.seconds * 1000).toFixed(2)} ms`, guideKey: "time" },
            { label: t("photons"), value: (Math.round(stop.photons / 100) * 100).toLocaleString("en-US"), guideKey: "photons" },
            { label: t("deceleration"), value: `${(Math.round(stop.deceleration / g_SI / 100) * 100).toLocaleString("en-US")} g`, guideKey: "deceleration" },
            { label: t("fixed"), value: `${end.toFixed(0)} m/s`, color: "var(--color-amber)", guideKey: "fixed" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="atom" label={t("atom")} options={ATOMS.map((key) => ({ key, label: t(`atoms.${key}`) }))} value={atom} onChange={setAtom} />
        <SceneSlider label={t("speed")} guideKey="speed" value={speed} min={100} max={400} step={10} onChange={setSpeed} display={`${speed} m/s`} />
        <SceneSlider label={t("intensity")} guideKey="intensity" value={intensity} min={0.2} max={5} step={0.2} onChange={(v) => setIntensity(Number(v.toFixed(1)))} display={t("times", { value: intensity.toFixed(1) })} />
      </SceneControlGroup>
    </SceneShell>
  );
}
