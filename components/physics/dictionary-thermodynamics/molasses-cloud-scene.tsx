"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback,
  useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { drawHead } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { dopplerTemperature } from "@/lib/physics/thermodynamics/cold-frontier";
import { cloudTemperature, molassesCloud, stepMolasses } from "@/lib/physics/thermodynamics/dictionary-m8b-2";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { polyline } from "./m24-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";
import { inRect, pictureAndPlot } from "./m74-kit";

const ATOMS = 200;
const START_KELVIN = 0.01;
const START_RADIUS = 0.8e-3;
/** Half the width of the drawn region, m. */
const REACH = 4e-3;
const RUN_MS = 10;
/** Milliseconds of the experiment per second of the figure. */
const PACE = 0.8;
const DT = 2e-6;
const Y_TICKS = ["100 µK", "1 mK", "10 mK", "100 mK", "1 K"].map((text, i) => ({ at: 2 + i, text }));
const microLog = (kelvin: number) => Math.log10(kelvin * 1e6);

const kelvinText = (kelvin: number) => {
  const micro = kelvin * 1e6;
  if (micro < 1000) return `${micro.toFixed(0)} µK`;
  return `${Number((micro / 1000).toPrecision(2))} mK`;
};

function newRun() {
  const rng = createRng(1985);
  const atoms = molassesCloud(rng, ATOMS, START_KELVIN, START_RADIUS);
  return { rng, atoms, ms: 0, photons: 0, log: [[0, cloudTemperature(atoms)]] as [number, number][] };
}

/**
 * Laser cooling, dictionary figure: a cloud of rubidium atoms where crossed
 * beams meet, with its temperature against time. The push of the light is the
 * one of FIG.29; every photon also gives two random kicks.
 */
export function MolassesCloudScene() {
  const t = useTranslations("scenes.molassesCloud");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.5, maxHeight: 420, minHeight: 400, initialWidth: 640, fullView: "fill" });
  const [tuning, setTuning] = useState(-0.5);
  const [beams, setBeams] = useState<"on" | "off">("on");
  const run = useRef<ReturnType<typeof newRun> | null>(null);
  run.current ??= newRun();

  const u = (n: number) => n * tokens.scale;
  const { picture, plot: area } = pictureAndPlot(width, height, u);
  const plot: Plot = { ...area, left: area.left + u(10), x: [0, RUN_MS], y: [1.8, 6] };
  const floor = dopplerTemperature(tuning);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inRect(picture, x, y)) return "speed";
    if (!inPlot(plot, x, y)) return null;
    return floor !== null && Math.abs(y - toY(plot, microLog(floor))) < u(7) ? "floor" : "temperature";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    rate: PACE,
    simulation: {
      reset: () => {
        run.current = newRun();
      },
      isDone: () => run.current!.ms >= RUN_MS,
      step: (ms) => {
        const r = run.current!;
        const steps = Math.min(40, Math.max(1, Math.round((ms * 1e-3) / DT)));
        for (let i = 0; i < steps; i++) r.photons += stepMolasses(r.atoms, tuning, beams === "on", DT, r.rng);
        r.ms = Math.min(RUN_MS, r.ms + steps * DT * 1e3);
        r.log.push([r.ms, cloudTemperature(r.atoms)]);
      },
    },
    draw: () => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const r = run.current!;
      const bounds = { width, height };
      const [cx, cy] = [(picture.left + picture.right) / 2, (picture.top + picture.bottom) / 2];
      const half = (picture.right - picture.left) / 2;

      // ---- The cloud where the beams cross ----
      drawLabel(ctx, t("cloudTitle"), cx, u(13), { bounds, font: tokens.fontHudSmall, color: tokens.textDim, align: "center", direction: "inherit" });
      ctx.save();
      ctx.beginPath();
      ctx.rect(picture.left, picture.top, 2 * half, 2 * half);
      ctx.clip();
      if (beams === "on") {
        ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "tuning" || activeKey === "beams" ? 0.22 : 0.1);
        ctx.fillRect(picture.left, cy - half * 0.62, 2 * half, half * 1.24);
        ctx.fillRect(cx - half * 0.62, picture.top, half * 1.24, 2 * half);
      }
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.6);
      ctx.fillStyle = tokens.textBright;
      ctx.lineWidth = u(activeKey === "speed" ? 2 : 1.2);
      for (const a of r.atoms) {
        const [x, y] = [cx + (a.x / REACH) * half, cy + (a.y / REACH) * half];
        // A stroke as long as the atom goes in 0.4 ms.
        const f = (half / REACH) * 4e-4;
        strokeLine(ctx, x, y, x - a.vx * f, y - a.vy * f);
        ctx.fillRect(x - u(1.2), y - u(1.2), u(2.4), u(2.4));
      }
      ctx.restore();
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.strokeRect(picture.left, picture.top, 2 * half, 2 * half);
      if (beams === "on") {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(2);
        for (let i = 0; i < 4; i++) {
          const [dx, dy] = [Math.round(Math.cos((i * Math.PI) / 2)), Math.round(Math.sin((i * Math.PI) / 2))];
          strokeLine(ctx, cx + dx * half * 0.97, cy + dy * half * 0.97, cx + dx * half * 0.8, cy + dy * half * 0.8);
          drawHead(ctx, cx + dx * half * 0.8, cy + dy * half * 0.8, Math.atan2(-dy, -dx), u(8), tokens.amber);
        }
      }

      // ---- Temperature against time ----
      drawAxes(ctx, tokens, plot, { bounds, xTicks: ticks(0, RUN_MS, 2), yTicks: Y_TICKS, title: t("temperatureAxis"), xTitle: t("timeAxis") });
      if (floor !== null) {
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = u(activeKey === "floor" ? 2.6 : 1.4);
        ctx.setLineDash([u(5), u(4)]);
        const y = toY(plot, microLog(floor));
        strokeLine(ctx, plot.left, y, plot.right, y);
        ctx.setLineDash([]);
        drawLabel(ctx, t("floorLine"), plot.right - u(2), y - u(11), {
          bounds, font: tokens.fontHudSmall, color: tokens.magenta, align: "right", plate: tokens.bg, scale: tokens.scale, direction: "inherit",
        });
      }
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "temperature" ? 3 : 2);
      polyline(ctx, r.log.map(([ms, K]) => [toX(plot, ms), toY(plot, Math.min(6, microLog(K)))]));
      ctx.stroke();
      if (pointer && inPlot(plot, pointer.x, pointer.y) && fromX(plot, pointer.x) <= r.ms) {
        const at = fromX(plot, pointer.x);
        const [ms, K] = r.log.find((p) => p[0] >= at) ?? r.log[r.log.length - 1];
        drawPlate(ctx, tokens, plot, ms, Math.min(6, microLog(K)), `${ms.toFixed(1)} ms, ${kelvinText(K)}`, tokens.cyan, bounds);
      }
    },
  });

  const r = run.current;
  // The mean of the last 0.3 ms: 200 atoms alone scatter by several percent.
  const late = r.log.filter(([ms]) => ms >= r.ms - 0.3);
  const kelvin = late.reduce((s, [, K]) => s + K, 0) / late.length;
  const speed = Math.sqrt(r.atoms.reduce((s, a) => s + a.vx * a.vx + a.vy * a.vy, 0) / r.atoms.length);
  const again = () => {
    if (playback.status === "ended") playback.replay();
  };
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} note={t("pace")} noteKey="pace" />
        <SceneReadout
          items={[
            { label: t("temperature"), value: kelvinText(kelvin), color: "var(--color-cyan)", guideKey: "temperature" },
            { label: t("floor"), value: floor === null || beams === "off" ? t("none") : kelvinText(floor), color: "var(--color-magenta)", guideKey: "floor" },
            { label: t("speed"), value: speed < 1 ? `${(speed * 100).toFixed(0)} cm/s` : `${speed.toFixed(1)} m/s`, guideKey: "speed" },
            { label: t("photons"), value: Math.round(r.photons).toLocaleString("en-US"), guideKey: "photons" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("tuning")} guideKey="tuning" value={tuning} min={-2} max={1} step={0.1}
          onChange={(v) => setTuning(Number(v.toFixed(1)))} onCommit={again}
          display={t("linewidths", { value: `${tuning > 0 ? "+" : ""}${tuning.toFixed(1).replace("-", "−")}` })}
        />
        <ChoiceRow
          guideKey="beams" label={t("beams")} value={beams}
          options={[{ key: "on", label: t("on") }, { key: "off", label: t("off") }]}
          onChange={(v) => {
            setBeams(v);
            again();
          }}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
