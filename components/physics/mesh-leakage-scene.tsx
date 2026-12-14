"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LONG_WAVE, SHORT_WAVE, holeSpacing, sheetLoss } from "@/lib/physics/faraday-cage";

/** Wavelengths in mm, longest first. */
const WAVES = [
  ["fm", 2998],
  ["phone", 333],
  ["oven", 122.4],
  ["wifi", 54.5],
  ["fiveG", 11.5],
  ["light", 0.00055],
] as const;
/** Share of the sheet that is open. */
const OPEN = 0.5;
/** Width of the piece of sheet that is drawn, mm. */
const PIECE = 120;
/** Ends of the wavelength axis, powers of ten in mm, and its labelled ticks. */
const X_MIN = -4;
const X_MAX = 4;
const X_TICKS = [
  [-3, "1 µm"],
  [0, "1 mm"],
  [3, "1 m"],
] as const;
/** Bottom of the graph, dB. */
const FLOOR = 100;

/** Two significant figures. */
function wavelengthLabel(mm: number): string {
  const two = (v: number) => String(Number(v.toPrecision(2)));
  if (mm < 1e-3) return `${two(mm * 1e6)} nm`;
  if (mm < 1) return `${two(mm * 1e3)} µm`;
  if (mm < 10) return `${two(mm)} mm`;
  if (mm < 1000) return `${two(mm / 10)} cm`;
  return `${two(mm / 1000)} m`;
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
 * How much of a radio wave gets through a metal sheet with round holes. On
 * top, the sheet and the wave to the same scale. Below, the power that gets
 * through against wavelength, on logarithmic axes.
 */
export function MeshLeakageScene() {
  const t = useTranslations("scenes.meshLeakage");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68,
    maxHeight: 440,
    minHeight: 370,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;
  const [wave, setWave] = useState<(typeof WAVES)[number][0]>("oven");
  const [hole, setHole] = useState(1.5);
  const [thickness, setThickness] = useState(0.5);
  const wavelength = WAVES.find(([key]) => key === wave)![1];
  const lossAt = (mm: number) => sheetLoss(mm, { hole, thickness, open: OPEN });
  const loss = lossAt(wavelength);

  // ---- Layout ----
  const left = u(38);
  const right = width - u(12);
  const sheet = { top: u(30), bottom: u(30) + height * 0.22 };
  const perMm = (right - left) / PIECE;
  const plot = { top: sheet.bottom + u(36), bottom: height - u(44) };
  const toX = (mm: number) => left + ((Math.log10(mm) - X_MIN) / (X_MAX - X_MIN)) * (right - left);
  const toMm = (x: number) => 10 ** (X_MIN + ((x - left) / (right - left)) * (X_MAX - X_MIN));
  const toY = (dB: number) => plot.top + (Math.min(dB, FLOOR) / FLOOR) * (plot.bottom - plot.top);
  const gap = { from: toX(hole * SHORT_WAVE), to: toX(hole * LONG_WAVE) };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < left || x > right) return null;
    if (y >= sheet.top && y <= sheet.bottom) return "hole";
    if (y < plot.top || y > plot.bottom) return null;
    if (Math.abs(x - toX(wavelength)) <= u(9)) return "wave";
    return x > gap.from && x < gap.to ? "gap" : "through";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // ---- The sheet, 12 cm of it, with its holes and the wave to scale ----
    drawLabel(ctx, t("sheetTitle"), left - u(32), u(16), prose);
    const sheetH = sheet.bottom - sheet.top;
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, sheet.top, right - left, sheetH);
    ctx.clip();
    const r = (hole / 2) * perMm;
    const dx = holeSpacing(hole, OPEN) * perMm;
    const dy = (dx * Math.sqrt(3)) / 2;
    ctx.fillStyle = hexToRgba(tokens.textDim, on("hole") ? 0.6 : 0.4);
    ctx.beginPath();
    ctx.rect(left, sheet.top, right - left, sheetH);
    for (let row = 0; row * dy <= sheetH + r; row++) {
      const y = sheet.top + r * 1.2 + row * dy;
      for (let x = left + r * 1.2 + (row % 2) * (dx / 2) - dx; x <= right + r; x += dx) {
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, 2 * Math.PI);
      }
    }
    ctx.fill("evenodd");

    const mid = (sheet.top + sheet.bottom) / 2;
    const swing = sheetH * 0.36;
    if (wavelength * perMm < u(6)) {
      // Too short to draw wave by wave
      ctx.fillStyle = hexToRgba(tokens.amber, 0.45);
      ctx.fillRect(left, mid - swing, right - left, 2 * swing);
    } else {
      for (const [color, lineWidth] of [
        [tokens.bg1, u(6)],
        [tokens.amber, u(on("wave") ? 3.5 : 2.5)],
      ] as const) {
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        for (let x = left; x <= right; x += 1) {
          const y = mid - swing * Math.sin((2 * Math.PI * (x - left)) / perMm / wavelength);
          if (x === left) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    ctx.restore();

    // ---- Graph ----
    drawLabel(ctx, t("powerAxis"), left - u(32), plot.top - u(18), prose);
    for (let dB = 0; dB <= FLOOR; dB += 20) {
      ctx.strokeStyle = dB === FLOOR ? tokens.axes : hexToRgba(tokens.axes, 0.35);
      ctx.lineWidth = 1;
      line(left, toY(dB), right, toY(dB));
      if (dB % 40 === 0) {
        drawLabel(ctx, dB === 0 ? "0" : `−${dB}`, left - u(6), toY(dB), { ...small, align: "right" });
      }
    }
    ctx.strokeStyle = tokens.axes;
    line(left, plot.top, left, plot.bottom);
    for (const [power, label] of X_TICKS) {
      const x = toX(10 ** power);
      line(x, plot.bottom, x, plot.bottom + u(4));
      drawLabel(ctx, label, x, plot.bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, t("waveAxis"), (left + right) / 2, plot.bottom + u(32), { ...prose, align: "center" });

    ctx.fillStyle = hexToRgba(tokens.textDim, on("gap") ? 0.28 : 0.14);
    ctx.fillRect(gap.from, plot.top, gap.to - gap.from, plot.bottom - plot.top);
    drawLabel(ctx, "?", (gap.from + gap.to) / 2, (plot.top + plot.bottom) / 2, {
      bounds,
      color: on("gap") ? tokens.textBright : tokens.textDim,
      font: tokens.fontHudLarge,
      align: "center",
    });

    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("through") ? 3.5 : 2);
    const open = toY(-10 * Math.log10(OPEN));
    line(left, open, gap.from, open);
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const x = gap.to + ((right - gap.to) * i) / 80;
      const y = toY(sheetLoss(toMm(x) * (i === 0 ? 1.0001 : 1), { hole, thickness, open: OPEN }) ?? 0);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const dot = (x: number, y: number, radius: number, color: string, filled: boolean) => {
      ctx.fillStyle = filled ? color : tokens.bg1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
    };
    for (const [key, mm] of WAVES) {
      if (key === wave) continue;
      const dB = sheetLoss(mm, { hole, thickness, open: OPEN });
      if (dB !== null) dot(toX(mm), toY(dB), u(3), tokens.textDim, false);
    }
    const x = toX(wavelength);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("wave") ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line(x, plot.top, x, plot.bottom);
    ctx.setLineDash([]);
    if (loss !== null) dot(x, toY(loss), u(4.5), tokens.amber, true);

    // Measurement at the pointer
    if (pointer && pointer.x >= left && pointer.x <= right && pointer.y >= plot.top && pointer.y <= plot.bottom) {
      const mm = toMm(pointer.x);
      const dB = sheetLoss(mm, { hole, thickness, open: OPEN });
      const plate = { ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale } as const;
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(pointer.x, dB === null ? plot.top : toY(dB), pointer.x, plot.bottom);
      if (dB !== null) line(left, toY(dB), pointer.x, toY(dB));
      ctx.setLineDash([]);
      if (dB !== null) {
        dot(pointer.x, toY(dB), u(4), tokens.cyan, false);
        drawLabel(ctx, `−${dB.toFixed(0)}`, left - u(2), toY(dB), { ...plate, align: "right" });
      }
      drawLabel(ctx, wavelengthLabel(mm), pointer.x, plot.bottom + u(13), { ...plate, align: "center" });
    }
  }, [tokens, width, height, wave, wavelength, hole, thickness, loss, activeKey, pointer, t]);

  const parts = loss === null ? 0 : 10 ** (loss / 10);
  const through =
    loss === null
      ? t("noRule")
      : parts < 10
        ? `${Math.round(100 / parts)}%`
        : t("oneIn", { n: Number(parts.toPrecision(2)).toLocaleString("en-US") });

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
                label: t("wavelength"),
                value: wavelengthLabel(wavelength),
                color: "var(--color-amber)",
                guideKey: "wave",
              },
              { label: t("through"), value: through, color: "var(--color-cyan)", guideKey: "through" },
              { label: t("loss"), value: loss === null ? "?" : `${loss.toFixed(0)} dB`, guideKey: "loss" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="wave">
            {WAVES.map(([key]) => (
              <Button key={key} active={wave === key} onClick={() => setWave(key)}>
                {t(key)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("hole")}
            guideKey="hole"
            value={hole}
            min={1}
            max={30}
            step={0.5}
            onChange={setHole}
            display={`${hole} mm`}
          />
          <SceneSlider
            label={t("thickness")}
            guideKey="thickness"
            value={thickness}
            min={0.1}
            max={1}
            step={0.1}
            onChange={setThickness}
            display={`${thickness.toFixed(1)} mm`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
