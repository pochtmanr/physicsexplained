"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  outsideLineHeight,
  settledShare,
  shieldedAxisField,
  shieldedSurfaceCharge,
  wallAngle,
} from "@/lib/physics/faraday-cage";

/** Length of the run, and how fast the charge settles, s on screen. */
const DURATION = 6;
const TAU = 1.3;
/** Outside field between neighbouring field lines, in units of the cage's radius. */
const LINE_STEP = 0.34;
/** Top of the graph, in units of the outside field. */
const FIELD_TOP = 2.2;
/** Places on the wall where a sign is drawn, 15° apart. */
const SIGNS = 24;

/**
 * A long metal tube seen end-on in a uniform electric field. Charge gathers
 * on its two sides, the lines inside thin out and vanish, and the lines
 * outside bend to meet the wall head-on. Below, the field along the middle.
 */
export function FaradayCageScene() {
  const t = useTranslations("scenes.faradayCage");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: 470,
    minHeight: 380,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;

  // ---- Layout: the drawing and the graph share their x axis ----
  const drawH = height * 0.62;
  const left = u(30);
  const right = width - u(12);
  const cx = (left + right) / 2;
  const cy = drawH / 2;
  const a = Math.min((right - left) * 0.2, drawH * 0.33);
  const plot = { top: drawH + u(32), bottom: height - u(12) };
  const toX = (x: number) => cx + x * a;
  const toY = (e: number) => plot.bottom - (e / FIELD_TOP) * (plot.bottom - plot.top);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const x = (px - cx) / a;
    if (py >= plot.top) return Math.abs(x) < 1 ? "inside" : "outside";
    if (py > drawH) return null;
    const r = Math.hypot(x, (py - cy) / a);
    if (Math.abs(r - 1) * a <= u(9)) return "charge";
    return r < 1 ? "inside" : "outside";
  });
  const on = (key: string) => activeKey === key;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const settled = settledShare(now, DURATION, TAU);
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      const head = (x: number, y: number, angle: number) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(u(5), 0);
        ctx.lineTo(-u(4), -u(3.5));
        ctx.lineTo(-u(4), u(3.5));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      // ---- Field lines ----
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, drawH);
      ctx.clip();
      ctx.fillStyle = hexToRgba(tokens.cyan, on("inside") ? 0.12 : 0.04);
      ctx.beginPath();
      ctx.arc(cx, cy, a, 0, 2 * Math.PI);
      ctx.fill();

      const edge = Math.max(cx, width - cx) / a;
      const rows = Math.ceil(cy / a / LINE_STEP) + 3;
      const step = Math.max(0.02, u(4) / a);
      for (let k = 0; k < rows; k++) {
        const stream = (k + 0.5) * LINE_STEP;
        ctx.strokeStyle = ctx.fillStyle = on("outside") ? tokens.textBright : tokens.textDim;
        ctx.lineWidth = u(on("outside") ? 1.75 : 1.25);
        // Right half of the upper line; the other three are its mirror images.
        const angle = wallAngle(stream, settled);
        const points: [number, number][] = [];
        const start = angle === null ? 0 : Math.cos(angle);
        if (angle !== null) points.push([start, Math.sin(angle)]);
        for (let x = start; x <= edge + step; x += step) {
          const y = outsideLineHeight(x, stream, settled);
          if (y !== null) points.push([x, y]);
        }
        const arrowAt = (1 + edge) / 2;
        const h0 = outsideLineHeight(arrowAt - 0.05, stream, settled);
        const h1 = outsideLineHeight(arrowAt + 0.05, stream, settled);
        for (const side of [1, -1]) {
          for (const way of [1, -1]) {
            ctx.beginPath();
            points.forEach(([x, y], i) => {
              if (i === 0) ctx.moveTo(toX(side * x), cy - way * y * a);
              else ctx.lineTo(toX(side * x), cy - way * y * a);
            });
            ctx.stroke();
            if (h0 !== null && h1 !== null) {
              // The field points to the right on both sides.
              const slope = Math.atan2(-way * side * (h1 - h0), 0.1);
              head(toX(side * arrowAt), cy - (way * (h0 + h1) * a) / 2, slope);
            }
          }
        }

        // Inside, the same flux per line, so a weaker field means fewer lines.
        const y = settled < 1 ? stream / (1 - settled) : Infinity;
        if (y < 1) {
          const half = Math.sqrt(1 - y * y);
          ctx.strokeStyle = ctx.fillStyle = tokens.cyan;
          ctx.lineWidth = u(on("inside") ? 2.5 : 1.5);
          for (const way of [1, -1]) {
            line(toX(-half), cy - way * y * a, toX(half), cy - way * y * a);
            head(cx, cy - way * y * a, 0);
          }
        }
      }

      // ---- The wall and the charge on it ----
      ctx.strokeStyle = tokens.bg1;
      ctx.lineWidth = u(12);
      ctx.beginPath();
      ctx.arc(cx, cy, a, 0, 2 * Math.PI);
      ctx.stroke();
      ctx.strokeStyle = hexToRgba(tokens.textDim, 0.3);
      ctx.stroke();
      for (let i = 0; i < SIGNS; i++) {
        const angle = (2 * Math.PI * i) / SIGNS;
        const charge = shieldedSurfaceCharge(angle, settled) / 2;
        if (Math.abs(charge) < 0.03) continue;
        const x = cx + a * Math.cos(angle);
        const y = cy - a * Math.sin(angle);
        ctx.strokeStyle = hexToRgba(charge > 0 ? tokens.red : tokens.blue, Math.min(1, 0.15 + Math.abs(charge)));
        ctx.lineWidth = u(on("charge") ? 2.5 : 1.75);
        line(x - u(3.5), y, x + u(3.5), y);
        if (charge > 0) line(x, y - u(3.5), x, y + u(3.5));
      }
      ctx.restore();

      // ---- Graph ----
      ctx.lineWidth = 1;
      for (const e of [0, 1, 2]) {
        ctx.strokeStyle = e === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.35);
        line(left, toY(e), right, toY(e));
        drawLabel(ctx, String(e), left - u(6), toY(e), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      line(left, plot.top, left, plot.bottom);
      ctx.setLineDash([u(2), u(4)]);
      for (const side of [-1, 1]) line(toX(side), cy, toX(side), plot.bottom);
      ctx.setLineDash([]);

      const xl = (left - cx) / a;
      const xr = (right - cx) / a;
      for (const [from, to, key] of [
        [xl, -1, "outside"],
        [-0.9999, 0.9999, "inside"],
        [1, xr, "outside"],
      ] as const) {
        ctx.strokeStyle = key === "inside" ? tokens.cyan : tokens.textDim;
        ctx.lineWidth = u(on(key) ? 3.5 : 2);
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const x = from + ((to - from) * i) / 60;
          const y = toY(shieldedAxisField(x, settled));
          if (i === 0) ctx.moveTo(toX(x), y);
          else ctx.lineTo(toX(x), y);
        }
        ctx.stroke();
      }
      drawLabel(ctx, t("fieldAxis"), left - u(22), drawH + u(16), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });

      if (pointer && pointer.y >= plot.top && pointer.x >= left && pointer.x <= right) {
        const value = shieldedAxisField((pointer.x - cx) / a, settled);
        const y = toY(value);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(left, y, pointer.x, y);
        line(pointer.x, y, pointer.x, plot.bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
        drawLabel(ctx, value.toFixed(2), left - u(2), y, {
          ...small,
          color: tokens.textBright,
          plate: tokens.bg1,
          scale: tokens.scale,
          align: "right",
        });
      }
    },
  });

  const settled = settledShare(playback.time, DURATION, TAU);
  const percent = (v: number) => `${Math.round(100 * v)}%`;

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("slowed")} noteKey="slowed" />
          <SceneReadout
            items={[
              {
                label: t("inside"),
                value: percent(shieldedAxisField(0, settled)),
                color: "var(--color-cyan)",
                guideKey: "inside",
              },
              { label: t("outside"), value: percent(shieldedAxisField(1, settled)), guideKey: "outside" },
              { label: t("charge"), value: percent(settled), guideKey: "charge" },
            ]}
          />
        </ScenePanel>
      </div>
    </div>
  );
}
