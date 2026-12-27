"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { einsteinStokesD, kBFromD } from "@/lib/physics/thermodynamics/brownian";
import {
  ENSEMBLE,
  diffusionFromTracks,
  meanSquareByTime,
  rmsInPlane,
  scaleTracks,
  trackAt,
  unitTracks,
} from "@/lib/physics/thermodynamics/brownian-figures";
import { R_GAS } from "@/lib/physics/thermodynamics/ideal-gas";
import { drawScaleBar } from "./brownian-kit";

const MICRON = 1e-6;
/** Grain seconds per second of the reader. */
const RATE = 10;
/** Half the smaller side of the cloud picture. The scale never changes, so clouds can be compared. */
const HALF_WINDOW = 50 * MICRON;
const { duration: DURATION, every: EVERY, counts: COUNTS } = ENSEMBLE;

/** The next of 1, 2, 5, 10, 20, 50, … at or above x. */
function roundUp(x: number): number {
  const power = 10 ** Math.floor(Math.log10(x));
  return ([1, 2, 5].find((n) => n * power >= x) ?? 10) * power;
}

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.20b — many simulated grains, all displacements drawn from one origin, and
 * the mean of r² against time. The marks made every 30 s give D, and with the
 * radius, the viscosity and the temperature they give back Boltzmann's constant.
 */
export function BrownianEnsembleScene() {
  const t = useTranslations("scenes.brownianEnsemble");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 430,
    minHeight: 420,
    fullView: "fill",
  });
  const [radius, setRadius] = useState<number>(ENSEMBLE.radius.start);
  const [viscosity, setViscosity] = useState<number>(ENSEMBLE.viscosity.start);
  const [temperature, setTemperature] = useState<number>(ENSEMBLE.temperature.start);
  const [size, setSize] = useState(2);
  const [run, setRun] = useState(0);
  const grains = COUNTS[size];

  const D = einsteinStokesD(temperature, viscosity * 1e-3, radius * MICRON);
  const kicks = useMemo(() => unitTracks(grains, run), [grains, run]);
  const tracks = useMemo(() => scaleTracks(kicks, D), [kicks, D]);
  const meanSquare = useMemo(() => meanSquareByTime(tracks), [tracks]);
  /** The two-minute theory line and the measured one both fit. */
  const top = roundUp((Math.max(4 * D * DURATION * 1.2, ...meanSquare) * 1.02) / MICRON ** 2);

  // ---- Layout: cloud and graph side by side, or one above the other ----
  const u = (n: number) => n * tokens.scale;
  const beside = width > u(560);
  const cloud = beside
    ? { left: u(8), right: width * 0.44, top: u(26), bottom: height - u(10) }
    : { left: u(8), right: width - u(8), top: u(26), bottom: u(26) + (height - u(26)) * 0.43 };
  const centre = { x: (cloud.left + cloud.right) / 2, y: (cloud.top + cloud.bottom) / 2 };
  const perMetre = Math.min(cloud.right - cloud.left, cloud.bottom - cloud.top) / 2 / HALF_WINDOW;
  const plot = {
    left: (beside ? cloud.right : 0) + u(44),
    right: width - u(16),
    top: beside ? u(26) : cloud.bottom + u(30),
    bottom: height - u(38),
  };
  const toX = (s: number) => plot.left + (s / DURATION) * (plot.right - plot.left);
  const toY = (squareMicrons: number) => plot.bottom - (squareMicrons / top) * (plot.bottom - plot.top);
  const theory = (s: number) => (4 * D * s) / MICRON ** 2;
  const clock = useRef(0);
  /** Measured ⟨r²⟩ in µm² at time s, on the line between two seconds. */
  const measured = (s: number) => {
    const i = Math.min(Math.floor(s), DURATION - 1);
    return (meanSquare[i] + (s - i) * (meanSquare[i + 1] - meanSquare[i])) / MICRON ** 2;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x > cloud.left && x < cloud.right && y > cloud.top && y < cloud.bottom) {
      const ring = rmsInPlane(D, clock.current) * perMetre;
      return Math.abs(Math.hypot(x - centre.x, y - centre.y) - ring) < u(7) ? "formula" : "grains";
    }
    if (x < plot.left || x > plot.right || y < plot.top || y > plot.bottom) return null;
    const s = ((x - plot.left) / (plot.right - plot.left)) * DURATION;
    if (s <= clock.current && Math.abs(toY(measured(s)) - y) < u(10)) return "measured";
    return Math.abs(toY(theory(s)) - y) < u(10) ? "formula" : "measured";
  });

  const draw = (time: number) => {
    clock.current = time;
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const plate = { ...small, plate: tokens.bg, scale: tokens.scale } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // ---- The cloud ----
    ctx.save();
    ctx.beginPath();
    ctx.rect(cloud.left, cloud.top, cloud.right - cloud.left, cloud.bottom - cloud.top);
    ctx.clip();
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    line(centre.x, cloud.top, centre.x, cloud.bottom);
    line(cloud.left, centre.y, cloud.right, centre.y);
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "grains" ? 1 : grains > 200 ? 0.6 : 0.8);
    const r = u((grains > 200 ? 1.5 : grains > 50 ? 2 : 2.6) + (activeKey === "grains" ? 0.5 : 0));
    for (const track of tracks) {
      const p = trackAt(track, time);
      ctx.beginPath();
      ctx.arc(centre.x + p.x * perMetre, centre.y - p.y * perMetre, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "formula" ? 2.8 : 1.6);
    ctx.setLineDash([u(6), u(4)]);
    ctx.beginPath();
    ctx.arc(centre.x, centre.y, rmsInPlane(D, time) * perMetre, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.strokeRect(cloud.left, cloud.top, cloud.right - cloud.left, cloud.bottom - cloud.top);
    drawScaleBar(ctx, tokens, bounds, 20 * MICRON * perMetre, "20 µm", cloud);
    drawLabel(ctx, t("cloud"), centre.x, u(13), {
      bounds,
      font: tokens.fontLabel,
      color: tokens.textDim,
      align: "center",
      direction: "inherit",
    });

    // ---- Axes of the graph ----
    ctx.lineWidth = 1;
    const ys = niceTicks(0, top, 4);
    for (const v of ys.ticks) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(v), plot.right, toY(v));
      drawLabel(ctx, formatTick(v, ys.step), plot.left - u(6), toY(v), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    for (let s = 0; s <= DURATION; s += EVERY) {
      line(toX(s), plot.bottom, toX(s), plot.bottom + u(4));
      drawLabel(ctx, String(s), toX(s), plot.bottom + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, t("timeAxis"), (plot.left + plot.right) / 2, plot.bottom + u(27), {
      ...small,
      align: "center",
      direction: "inherit",
    });
    drawLabel(ctx, t("squareAxis"), plot.left, plot.top - u(11), { ...small, direction: "inherit" });

    // ---- 4Dt and the scatter to expect of this many grains ----
    const off = 1 / Math.sqrt(grains);
    ctx.fillStyle = hexToRgba(tokens.amber, 0.13);
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    ctx.lineTo(toX(DURATION), toY(theory(DURATION) * (1 + off)));
    ctx.lineTo(toX(DURATION), toY(theory(DURATION) * (1 - off)));
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "formula" ? 3 : 1.8);
    ctx.setLineDash([u(6), u(4)]);
    line(toX(0), toY(0), toX(DURATION), toY(theory(DURATION)));
    ctx.setLineDash([]);

    // ---- What the grains did ----
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "measured" ? 3 : 2);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    for (let s = 1; s <= Math.floor(time); s++) ctx.lineTo(toX(s), toY(measured(s)));
    ctx.lineTo(toX(time), toY(measured(time)));
    ctx.stroke();
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(toX(time), toY(measured(time)), u(4), 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, "4Dt", toX(DURATION * 0.86), toY(theory(DURATION * 0.86) * (1 - off)) + u(12), {
      ...plate,
      color: tokens.amber,
      align: "center",
    });

    // ---- Measurement at the pointer ----
    if (pointer && pointer.x >= plot.left && pointer.x <= plot.right && pointer.y >= plot.top && pointer.y <= plot.bottom) {
      const s = ((pointer.x - plot.left) / (plot.right - plot.left)) * DURATION;
      if (s <= time) {
        const v = measured(s);
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(toX(s), toY(v), toX(s), plot.bottom);
        line(toX(s), toY(v), plot.left, toY(v));
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(toX(s), toY(v), u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawLabel(ctx, v < 10 ? v.toFixed(1) : v.toFixed(0), plot.left - u(2), toY(v), {
          ...plate,
          color: tokens.cyan,
          align: "right",
        });
        drawLabel(ctx, s.toFixed(0), toX(s), plot.bottom + u(12), { ...plate, color: tokens.cyan, align: "center" });
      }
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION, rate: RATE });
  const reading = diffusionFromTracks(tracks, EVERY, playback.time);
  const k = kBFromD(reading.D, temperature, viscosity * 1e-3, radius * MICRON);
  const known = reading.count > 0;
  const withError = (value: number, digits: number, unit: string) =>
    known ? `(${value.toFixed(digits)} ± ${(value * reading.error).toFixed(digits)}) ${unit}` : "—";

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { n: grains })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="run" note={t("speed", { rate: RATE })} noteKey="run" />
          <SceneReadout
            items={[
              {
                label: t("formula"),
                value: `${(D / MICRON ** 2).toFixed(3)} µm²/s`,
                color: "var(--color-amber)",
                guideKey: "formula",
              },
              {
                label: t("measured"),
                value: withError(reading.D / MICRON ** 2, 3, "µm²/s"),
                color: "var(--color-cyan)",
                guideKey: "measured",
              },
              { label: t("count"), value: String(reading.count), guideKey: "count" },
              { label: t("boltzmann"), value: withError(k * 1e23, 2, "× 10⁻²³ J/K"), guideKey: "boltzmann" },
              { label: t("avogadro"), value: withError(R_GAS / k / 1e23, 2, "× 10²³"), guideKey: "avogadro" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("radius")}
            guideKey="radius"
            value={radius}
            min={ENSEMBLE.radius.min}
            max={ENSEMBLE.radius.max}
            step={0.05}
            onChange={setRadius}
            display={`${radius.toFixed(2)} µm`}
          />
          <SceneSlider
            label={t("viscosity")}
            guideKey="viscosity"
            value={viscosity}
            min={ENSEMBLE.viscosity.min}
            max={ENSEMBLE.viscosity.max}
            step={0.1}
            onChange={setViscosity}
            display={`${viscosity.toFixed(1)} mPa·s`}
          />
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={temperature}
            min={ENSEMBLE.temperature.min}
            max={ENSEMBLE.temperature.max}
            step={1}
            onChange={setTemperature}
            display={`${temperature} K`}
          />
          <SceneSlider
            label={t("grains")}
            guideKey="grains"
            value={size}
            min={0}
            max={COUNTS.length - 1}
            step={1}
            onChange={setSize}
            display={String(grains)}
          />
          <LinkedRow guideKey="fresh">
            <Button onClick={() => setRun((n) => n + 1)}>{t("fresh")}</Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
