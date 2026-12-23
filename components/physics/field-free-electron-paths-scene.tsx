"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { drawFieldMark, drawLegend } from "@/components/physics/aharonov-bohm-kit";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  AB_PATH_HEIGHT,
  abPathIntegral,
  abPathPoint,
  abVectorPotential,
  type AbPath,
} from "@/lib/physics/electromagnetism/aharonov-bohm";

const DURATION = 6;
const STEPS = 120;
/** Rings of arrows around the coil, in units of X, and the arrows on each. */
const RINGS = [0.27, 0.42, 0.72];
const ARROWS = 12;
const TICKS = [-1, -0.5, 0, 0.5, 1];
const Y_MAX = 1.1;

/** Two decimals, a true minus sign, no "−0.00". */
const signed = (v: number) => (Number(v.toFixed(2)) || 0).toFixed(2).replace("-", "−");

/**
 * ∫A·dℓ added up along the two ways round a coil. A different choice of
 * potential changes both sums by the same amount; their difference at the end
 * is always the flux.
 */
export function FieldFreeElectronPathsScene() {
  const t = useTranslations("scenes.abPaths");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68,
    maxHeight: 470,
    minHeight: 420,
    initialWidth: 640,
    fullView: "fill",
  });
  const [gauge, setGauge] = useState(0);

  // ---- Layout: the paths above, the sums below ----
  const u = (n: number) => n * tokens.scale;
  const drawing = { top: u(4), bottom: height * 0.48 };
  const plot = { left: u(40), right: width - u(16), top: height * 0.48 + u(36), bottom: height - u(42) };
  const cx = width / 2;
  const cy = (drawing.top + drawing.bottom) / 2;
  const unit = Math.min(width / 2 - u(36), ((drawing.bottom - drawing.top) / 2 - u(24)) / AB_PATH_HEIGHT);
  const coil = Math.max(u(11), unit * 0.12);
  const at = (p: { x: number; y: number }) => ({ x: cx + p.x * unit, y: cy - p.y * unit });
  const toX = (p: number) => plot.left + p * (plot.right - plot.left);
  const toY = (v: number) => plot.bottom - ((v + Y_MAX) / (2 * Y_MAX)) * (plot.bottom - plot.top);
  const difference = (p: number) => abPathIntegral(p, 1, gauge) - abPathIntegral(p, 2, gauge);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y > plot.top - u(6) && y < plot.bottom + u(6) && x >= plot.left && x <= plot.right) {
      const p = (x - plot.left) / (plot.right - plot.left);
      const gaps: [string, number][] = [
        ["path1", Math.abs(y - toY(abPathIntegral(p, 1, gauge)))],
        ["path2", Math.abs(y - toY(abPathIntegral(p, 2, gauge)))],
        ["difference", Math.abs(y - toY(difference(p)))],
      ];
      return gaps.sort((a, b) => a[1] - b[1])[0][0];
    }
    if (y > drawing.bottom) return null;
    const px = (x - cx) / unit;
    const py = (cy - y) / unit;
    // Distance from the half-ellipses, near enough for a hit test.
    const level = Math.hypot(px, py / AB_PATH_HEIGHT);
    if (Math.abs(level - 1) < 0.16) return py >= 0 ? "path1" : "path2";
    return level < 1 ? "gauge" : null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const progress = time / DURATION;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const colors = { 1: tokens.amber, 2: tokens.magenta } as const;

    // ---- A around the coil ----
    const arrows = hexToRgba(tokens.cyan, on("gauge") ? 1 : 0.55);
    for (const r of RINGS) {
      for (let i = 0; i < ARROWS; i++) {
        const angle = ((i + 0.5) / ARROWS) * 2 * Math.PI;
        const p = { x: r * Math.cos(angle), y: r * Math.sin(angle) };
        if (Math.abs(p.y) > AB_PATH_HEIGHT + 0.05) continue;
        const a = abVectorPotential(p.x, p.y, gauge);
        const size = Math.hypot(a.x, a.y);
        const length = Math.min(u(26), size * unit * 0.35);
        if (length < u(3)) continue;
        const mid = at(p);
        const dx = ((a.x / size) * length) / 2;
        const dy = ((-a.y / size) * length) / 2;
        drawArrow(ctx, mid.x - dx, mid.y - dy, mid.x + dx, mid.y + dy, arrows, u(1.25), Math.min(u(5), length * 0.6));
      }
    }

    // ---- The coil, field into the page ----
    ctx.fillStyle = tokens.bg1;
    ctx.beginPath();
    ctx.arc(cx, cy, coil, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    ctx.stroke();
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(1.5);
    drawFieldMark(ctx, cx, cy, coil * 0.4);

    // ---- The two paths ----
    const trace = (path: AbPath, until: number) => {
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const p = at(abPathPoint((until * i) / STEPS, path));
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    };
    for (const path of [1, 2] as const) {
      const active = on(`path${path}`) || on("difference");
      ctx.strokeStyle = hexToRgba(colors[path], 0.45);
      ctx.lineWidth = u(1.25);
      ctx.setLineDash([u(4), u(3)]);
      trace(path, 1);
      ctx.setLineDash([]);
      ctx.strokeStyle = colors[path];
      ctx.lineWidth = u(active ? 3 : 2);
      if (progress > 0) trace(path, progress);
      const now = at(abPathPoint(progress, path));
      ctx.fillStyle = colors[path];
      ctx.beginPath();
      ctx.arc(now.x, now.y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = tokens.textBright;
    for (const x of [-1, 1]) {
      const p = at({ x, y: 0 });
      ctx.beginPath();
      ctx.arc(p.x, p.y, u(3), 0, Math.PI * 2);
      ctx.fill();
      // Outside the ellipse, clear of the lower path.
      drawLabel(ctx, t(x < 0 ? "start" : "end"), p.x - x * u(4), p.y + u(30), {
        ...prose,
        align: x < 0 ? "right" : "left",
      });
    }
    const crest = AB_PATH_HEIGHT * unit + u(12);
    drawLabel(ctx, t("path1"), cx, cy - crest, { ...prose, color: tokens.amber, align: "center" });
    drawLabel(ctx, t("path2"), cx, cy + crest, { ...prose, color: tokens.magenta, align: "center" });

    // ---- The sums ----
    ctx.lineWidth = 1;
    for (const v of TICKS) {
      ctx.strokeStyle = v === 0 ? tokens.axes : tokens.grid;
      line(plot.left, toY(v), plot.right, toY(v));
      drawLabel(ctx, String(v).replace("-", "−"), plot.left - u(6), toY(v), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    for (const p of [0, 0.5, 1]) {
      drawLabel(ctx, `${p * 100}%`, toX(p), plot.bottom + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, t("progressAxis"), (plot.left + plot.right) / 2, plot.bottom + u(30), { ...prose, align: "center" });
    const series = [
      ["path1", tokens.amber, (p: number) => abPathIntegral(p, 1, gauge)],
      ["path2", tokens.magenta, (p: number) => abPathIntegral(p, 2, gauge)],
      ["difference", tokens.mint, difference],
    ] as const;
    const focused = series.some(([key]) => on(key));
    for (const [key, color, value] of series) {
      const full = !focused || on(key);
      for (const [until, alpha] of [[1, 0.25], [progress, full ? 1 : 0.35]]) {
        if (until <= 0) continue;
        ctx.strokeStyle = hexToRgba(color, alpha);
        ctx.lineWidth = u(on(key) ? 3 : 2);
        ctx.beginPath();
        for (let i = 0; i <= STEPS; i++) {
          const p = (until * i) / STEPS;
          if (i === 0) ctx.moveTo(toX(p), toY(value(p)));
          else ctx.lineTo(toX(p), toY(value(p)));
        }
        ctx.stroke();
      }
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(toX(progress), toY(value(progress)), u(3.5), 0, Math.PI * 2);
      ctx.fill();
    }
    drawLegend(
      ctx,
      series.map(([key, color]) => ({ text: t(key), color })),
      width / 2,
      plot.top - u(14),
      tokens,
      bounds,
    );

    // ---- Measurement at the pointer ----
    const pointed = series.find(([key]) => on(key));
    if (pointer && pointed && pointer.y > plot.top && pointer.x >= plot.left && pointer.x <= plot.right) {
      const value = pointed[2]((pointer.x - plot.left) / (plot.right - plot.left));
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, toY(value), pointer.x, toY(value));
      line(pointer.x, toY(value), pointer.x, plot.bottom);
      ctx.setLineDash([]);
      drawLabel(ctx, signed(value), plot.left - u(2), toY(value), {
        ...small,
        color: pointed[1],
        plate: tokens.bg1,
        scale: tokens.scale,
        align: "right",
      });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const progress = playback.time / DURATION;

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
          <SceneControls playback={playback} scrub scrubKey="progress" />
          <SceneReadout
            items={[
              {
                label: t("path1"),
                value: `${signed(abPathIntegral(progress, 1, gauge))} Φ`,
                color: "var(--color-amber)",
                guideKey: "path1",
              },
              {
                label: t("path2"),
                value: `${signed(abPathIntegral(progress, 2, gauge))} Φ`,
                color: "var(--color-magenta)",
                guideKey: "path2",
              },
              {
                label: t("difference"),
                value: `${signed(difference(progress))} Φ`,
                color: "var(--color-mint)",
                guideKey: "difference",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("gauge")}
            guideKey="gauge"
            value={gauge}
            min={-0.5}
            max={0.5}
            step={0.05}
            onChange={setGauge}
            display={`${signed(gauge)} Φ`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
