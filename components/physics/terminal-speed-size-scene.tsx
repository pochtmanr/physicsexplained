"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  WATER_DENSITY,
  ballDropToFraction,
  ballTerminalSpeed,
  reynoldsNumber,
  spreadAnimalSpeed,
  squareLawBallSpeed,
  stokesTerminalSpeed,
  waterBallDiameter,
} from "@/lib/physics/terminal-fall";

/** Axis ranges in powers of ten: diameter in m, speed in m/s. */
const LOG_D = [-5, 0.5] as const;
const LOG_V = [-3, 3] as const;
const D_TICKS: readonly [number, string][] = [
  [-5, "10 µm"],
  [-4, "0.1 mm"],
  [-3, "1 mm"],
  [-2, "1 cm"],
  [-1, "10 cm"],
  [0, "1 m"],
];
const V_TICKS: readonly [number, string][] = [
  [-3, "1 mm/s"],
  [-2, "1 cm/s"],
  [-1, "0.1"],
  [0, "1 m/s"],
  [1, "10"],
  [2, "100"],
  [3, "1000"],
];

/** Measured drops: diameter and speed. */
const DROPS = [
  [0.5e-3, 2],
  [3e-3, 8],
  [5e-3, 9],
] as const;
/** Animals spread flat, placed at the ball of water that weighs as much. */
const ANIMALS = [
  { key: "mouse", mass: 0.02, side: "below" },
  { key: "cat", mass: 4, side: "below" },
  { key: "person", mass: 90, side: "right" },
] as const;

const round = (n: number) => String(Number(n.toPrecision(2)));
/** A length with two significant figures and a fitting unit. */
function formatLength(m: number): string {
  if (m < 0.9995e-3) return `${round(m * 1e6)} µm`;
  if (m < 0.9995e-2) return `${round(m * 1e3)} mm`;
  if (m < 0.9995) return `${round(m * 100)} cm`;
  return `${round(m)} m`;
}
function formatSpeed(v: number): string {
  if (v < 0.9995e-2) return `${round(v * 1e3)} mm/s`;
  if (v < 0.9995) return `${round(v * 100)} cm/s`;
  return `${v < 10 ? v.toFixed(1) : v.toFixed(0)} m/s`;
}
/** Two significant figures, in full up to a million. */
function formatCount(n: number): string {
  const rounded = Number(n.toPrecision(2));
  return rounded >= 1e6 ? `${rounded / 1e6}×10⁶` : String(rounded);
}

/**
 * Terminal speed of a ball in air against its size, on log axes. Tiny balls
 * follow Stokes (size squared), large ones the square root of the size.
 */
export function TerminalSpeedSizeScene() {
  const t = useTranslations("scenes.terminalSpeedSize");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 420,
    minHeight: 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const [logSize, setLogSize] = useState(-4);
  const [density, setDensity] = useState(WATER_DENSITY);

  const size = 10 ** logSize;
  const speed = ballTerminalSpeed(size, density);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const left = u(52);
  const right = width - u(14);
  const top = u(34);
  const bottom = height - u(46);
  const toX = (d: number) =>
    left + ((Math.log10(d) - LOG_D[0]) / (LOG_D[1] - LOG_D[0])) * (right - left);
  const toY = (v: number) =>
    bottom - ((Math.log10(v) - LOG_V[0]) / (LOG_V[1] - LOG_V[0])) * (bottom - top);
  const sizeAt = (x: number) => 10 ** (LOG_D[0] + ((x - left) / (right - left)) * (LOG_D[1] - LOG_D[0]));

  const inPlot = (x: number, y: number) => x >= left && x <= right && y >= top && y <= bottom;
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    if (Math.hypot(x - toX(size), y - toY(speed)) <= u(10)) return "speed";
    const near = (d: number, v: number) => Math.hypot(x - toX(d), y - toY(v)) <= u(10);
    if (DROPS.some(([d, v]) => near(d, v))) return "drops";
    if (ANIMALS.some((a) => near(waterBallDiameter(a.mass), spreadAnimalSpeed(a.mass)))) return "animals";
    const d = sizeAt(x);
    const onLine = (v: number) => Math.abs(y - toY(v)) <= u(7);
    if (onLine(ballTerminalSpeed(d, density))) return "curve";
    if (onLine(stokesTerminalSpeed(d, density))) return "stokes";
    if (onLine(squareLawBallSpeed(d, density))) return "root";
    return "curve";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

    // ---- Axes, one line for every power of ten ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.beginPath();
    for (const [e] of D_TICKS) {
      ctx.moveTo(toX(10 ** e), top);
      ctx.lineTo(toX(10 ** e), bottom);
    }
    for (const [e] of V_TICKS) {
      ctx.moveTo(left, toY(10 ** e));
      ctx.lineTo(right, toY(10 ** e));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    for (const [e, text] of D_TICKS) {
      drawLabel(ctx, text, toX(10 ** e), bottom + u(13), { ...small, align: "center" });
    }
    for (const [e, text] of V_TICKS) {
      drawLabel(ctx, text, left - u(6), toY(10 ** e), { ...small, align: "right" });
    }
    const title = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    drawLabel(ctx, t("speedAxis"), u(6), u(13), title);
    drawLabel(ctx, t("sizeAxis"), (left + right) / 2, bottom + u(33), { ...title, align: "center" });

    // ---- The two laws and the real curve ----
    const line = (f: (d: number) => number, color: string, w: number, dash: number[]) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.setLineDash(dash);
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const d = 10 ** (LOG_D[0] + (i / 120) * (LOG_D[1] - LOG_D[0]));
        if (i === 0) ctx.moveTo(toX(d), toY(f(d)));
        else ctx.lineTo(toX(d), toY(f(d)));
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, top, right - left, bottom - top);
    ctx.clip();
    const dash = [u(5), u(4)];
    const on = (key: string) => activeKey === key;
    line((d) => stokesTerminalSpeed(d, density), tokens.amber, u(on("stokes") ? 3 : 1.5), dash);
    line((d) => squareLawBallSpeed(d, density), tokens.magenta, u(on("root") ? 3 : 1.5), dash);
    line((d) => ballTerminalSpeed(d, density), tokens.cyan, u(on("curve") || on("density") ? 3.5 : 2.5), []);
    ctx.restore();

    // Each law is named on the side where the real curve has left it.
    const high = 25; // m/s
    const stokesX = toX(1e-3 * Math.sqrt(high / stokesTerminalSpeed(1e-3, density)));
    drawLabel(ctx, "v ∝ d²", stokesX - u(9), toY(high), {
      ...small,
      color: tokens.amber,
      align: "right",
    });
    // Clear of its rising line at the far end of the words.
    const rootY = toY(squareLawBallSpeed(sizeAt(left + u(56)), density));
    drawLabel(ctx, "v ∝ √d", left + u(8), rootY - u(11), {
      ...small,
      color: tokens.magenta,
    });

    // ---- Real things, only when the ball has the density of water ----
    const real = density === WATER_DENSITY ? 1 : 0.3;
    const mark = (d: number, v: number, filled: boolean) => {
      ctx.lineWidth = u(1.5);
      ctx.strokeStyle = hexToRgba(tokens.textBright, real);
      ctx.fillStyle = filled ? hexToRgba(tokens.textBright, real) : tokens.bg1;
      ctx.beginPath();
      ctx.arc(toX(d), toY(v), u(3.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    };
    const name = {
      bounds,
      color: hexToRgba(tokens.textBright, real),
      font: tokens.fontHudSmall,
      direction: "inherit",
    } as const;
    for (const [d, v] of DROPS) {
      mark(d, v, true);
      if (on("drops")) drawFocusRing(ctx, toX(d), toY(v), u(8), tokens.cyan, scale);
    }
    // Right of the smallest drop and below the other two.
    drawLabel(ctx, t("raindrops"), toX(DROPS[0][0]) + u(9), toY(DROPS[0][1]) + u(1), name);
    for (const a of ANIMALS) {
      const d = waterBallDiameter(a.mass);
      const v = spreadAnimalSpeed(a.mass);
      mark(d, v, false);
      if (on("animals")) drawFocusRing(ctx, toX(d), toY(v), u(8), tokens.cyan, scale);
      if (a.side === "right") drawLabel(ctx, t(a.key), toX(d) + u(8), toY(v) + u(3), name);
      else drawLabel(ctx, t(a.key), toX(d), toY(v) + u(13), { ...name, align: "center" });
    }

    // ---- The chosen ball ----
    const bx = toX(size);
    const by = toY(speed);
    ctx.strokeStyle = hexToRgba(tokens.textBright, 0.7);
    ctx.lineWidth = on("size") || on("speed") ? u(1.5) : 1;
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(left, by);
    ctx.lineTo(bx, by);
    ctx.lineTo(bx, bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(bx, by, u(5.5), 0, Math.PI * 2);
    ctx.fill();
    if (on("size") || on("speed")) drawFocusRing(ctx, bx, by, u(11), tokens.cyan, scale);

    // ---- Reading the curve at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const d = sizeAt(pointer.x);
      const v = ballTerminalSpeed(d, density);
      const y = toY(v);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(pointer.x, y);
      ctx.lineTo(pointer.x, bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
      drawLabel(ctx, formatSpeed(v), left - u(2), y, { ...plate, color: tokens.cyan, align: "right" });
      drawLabel(ctx, formatLength(d), pointer.x, bottom + u(13), {
        ...plate,
        color: tokens.textBright,
        align: "center",
      });
    }
    // toX, toY and the plot edges follow from width, height and tokens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, speed, density, width, height, tokens, activeKey, pointer, t]);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              {
                label: t("speed"),
                value: formatSpeed(speed),
                color: "var(--color-cyan)",
                guideKey: "speed",
              },
              {
                label: t("twice"),
                value: `× ${(ballTerminalSpeed(2 * size, density) / speed).toFixed(1)}`,
                guideKey: "twice",
              },
              {
                label: t("drop"),
                value: formatLength(ballDropToFraction(size, density, 0.95)),
                guideKey: "drop",
              },
              {
                label: t("reynolds"),
                value: formatCount(reynoldsNumber(speed, size)),
                guideKey: "reynolds",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("size")}
            guideKey="size"
            value={logSize}
            min={LOG_D[0]}
            max={0}
            step={0.05}
            onChange={setLogSize}
            display={formatLength(size)}
          />
          <SceneSlider
            label={t("density")}
            guideKey="density"
            value={density}
            min={500}
            max={8000}
            step={500}
            onChange={setDensity}
            display={`${density} kg/m³`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
