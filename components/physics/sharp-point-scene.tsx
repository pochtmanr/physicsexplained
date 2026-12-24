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
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  AIR_BREAKDOWN_FIELD,
  spheroidBreakdownPotential,
  spheroidSurfaceField,
  tipRadius,
} from "@/lib/physics/sharp-conductor";

/** Half the length of the body, m: the radius of the dome in the topic's problem. */
const HALF = 0.15;
/** Top of the graph, and the field at which the arrows are cut off, V/m. */
const TOP = 5e6;
/** Length of an arrow for a field of TOP, in half-lengths of the body. */
const ARROW = 0.5;
const ARROWS = 24;
/** Points along the outline and along the curve. */
const STEPS = 240;

/** Can the air next to the metal no longer stand this field? The margin absorbs rounding at the limit itself. */
const breaksDown = (field: number) => field >= AIR_BREAKDOWN_FIELD * (1 - 1e-6);
const megavolts = (field: number) => (field / 1e6).toFixed(field < 1e7 ? 2 : 1);

/**
 * A charged metal body, a sphere stretched along one axis, held at one
 * potential. Arrows show the field at its surface, the graph the same field
 * along its length. Stretching it makes the field at the tips grow until air
 * breaks down there.
 */
export function SharpPointScene() {
  const t = useTranslations("scenes.sharpPoint");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 400,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;
  const [ratio, setRatio] = useState(3);
  const [kilovolts, setKilovolts] = useState(80);
  const body = { a: HALF, b: HALF / ratio };
  const potential = kilovolts * 1e3;
  const field = (x: number) => spheroidSurfaceField(body, potential, x);
  const tip = field(HALF);
  const middle = field(0);
  const limit = spheroidBreakdownPotential(body);

  // ---- Layout: body beside the graph when there is room, above it when not ----
  const wide = width >= u(560);
  const view = wide
    ? { x: 0, y: 0, w: width * 0.44, h: height }
    : { x: 0, y: 0, w: width, h: height * 0.5 };
  const cx = view.x + view.w / 2;
  const cy = view.y + view.h / 2;
  // Room for the body and for the longest arrow on every side.
  const half = (Math.min(view.w, view.h) - u(12)) / (2 * (1 + ARROW));
  const halfB = half / ratio;
  const plot = {
    left: (wide ? view.w : 0) + u(32),
    right: width - u(16),
    top: (wide ? 0 : view.h) + u(28),
    bottom: height - u(38),
  };
  const toX = (x: number) => (plot.left + plot.right) / 2 + ((x / HALF) * (plot.right - plot.left)) / 2;
  const toY = (e: number) => plot.bottom - (Math.min(e, TOP) / TOP) * (plot.bottom - plot.top);
  const inPlot = (px: number, py: number) =>
    px >= plot.left && px <= plot.right && py >= plot.top - u(4) && py <= plot.bottom;
  const plotX = (px: number) => ((2 * (px - plot.left)) / (plot.right - plot.left) - 1) * HALF;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (inPlot(px, py)) {
      const x = plotX(px);
      const curve = toY(field(x));
      if (Math.abs(py - toY(AIR_BREAKDOWN_FIELD)) <= u(7) && Math.abs(py - curve) > u(9)) return "breakdown";
      return Math.abs(x) > 0.75 * HALF ? "tip" : "middle";
    }
    const x = Math.abs(px - cx) / half;
    const y = Math.abs(py - cy);
    if (x > 1 + ARROW || y > halfB + ARROW * half) return null;
    return x > 0.75 ? "tip" : "middle";
  });
  const probe = pointer && inPlot(pointer.x, pointer.y) ? plotX(pointer.x) : null;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // ---- The body ----
    ctx.beginPath();
    ctx.ellipse(cx, cy, half, halfB, 0, 0, 2 * Math.PI);
    ctx.fillStyle = hexToRgba(tokens.textDim, on("voltage") ? 0.4 : 0.22);
    ctx.fill();
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("voltage") ? 2.5 : 1.5);
    ctx.stroke();

    // Where the air next to the metal cannot stand the field, the outline is thick.
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(4);
    for (let i = 0; i < STEPS; i++) {
      const from = (2 * Math.PI * i) / STEPS;
      const to = (2 * Math.PI * (i + 1)) / STEPS;
      if (!breaksDown(field(HALF * Math.cos((from + to) / 2)))) continue;
      line(
        cx + half * Math.cos(from),
        cy - halfB * Math.sin(from),
        cx + half * Math.cos(to),
        cy - halfB * Math.sin(to),
      );
    }

    // The field at the surface, at right angles to it.
    for (let i = 0; i < ARROWS; i++) {
      const angle = (2 * Math.PI * i) / ARROWS;
      const px = Math.cos(angle);
      const py = Math.sin(angle);
      const e = field(HALF * px);
      const length = (Math.min(e, TOP) / TOP) * ARROW * half;
      if (length < u(2)) continue;
      const nx = px / half;
      const ny = py / halfB;
      const n = Math.hypot(nx, ny);
      const x = cx + half * px;
      const y = cy - halfB * py;
      const key = Math.abs(px) > 0.75 ? "tip" : "middle";
      const dimmed = (on("tip") || on("middle")) && !on(key);
      const color = breaksDown(e) ? tokens.amber : tokens.cyan;
      drawArrow(
        ctx,
        x,
        y,
        x + (nx / n) * length,
        y - (ny / n) * length,
        hexToRgba(color, dimmed ? 0.35 : 1),
        u(on(key) ? 2.25 : 1.5),
        Math.min(u(6), 0.6 * length),
      );
    }

    // The ball that fits the tip, ringed no smaller than can be seen.
    if (on("radius") || on("ratio")) {
      const r = half / (ratio * ratio);
      drawFocusRing(ctx, cx + half - r, cy, Math.max(u(4), r), tokens.magenta, tokens.scale);
    }

    // ---- Graph ----
    ctx.lineWidth = 1;
    for (let e = 0; e <= 5; e++) {
      const y = toY(e * 1e6);
      ctx.strokeStyle = e === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.35);
      line(plot.left, y, plot.right, y);
      drawLabel(ctx, String(e), plot.left - u(6), y, { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    for (const c of [-15, -10, -5, 0, 5, 10, 15]) {
      const x = toX(c / 100);
      line(x, plot.bottom, x, plot.bottom + u(4));
      drawLabel(ctx, c < 0 ? `−${-c}` : String(c), x, plot.bottom + u(12), { ...small, align: "center" });
    }

    const limitY = toY(AIR_BREAKDOWN_FIELD);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("breakdown") || on("limit") ? 2.5 : 1.25);
    ctx.setLineDash([u(5), u(4)]);
    line(plot.left, limitY, plot.right, limitY);
    ctx.setLineDash([]);

    // Fields past the top of the graph leave it through the top.
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top + u(2));
    ctx.clip();
    const drawCurve = (from: number, to: number, key: string) => {
      const dimmed = (on("tip") || on("middle")) && !on(key);
      ctx.strokeStyle = hexToRgba(tokens.cyan, dimmed ? 0.35 : 1);
      ctx.lineWidth = u(on(key) ? 3 : 2);
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const x = from + ((to - from) * i) / STEPS;
        const y = plot.bottom - (Math.min(field(x), 2 * TOP) / TOP) * (plot.bottom - plot.top);
        if (i === 0) ctx.moveTo(toX(x), y);
        else ctx.lineTo(toX(x), y);
      }
      ctx.stroke();
    };
    drawCurve(-HALF, -0.75 * HALF, "tip");
    drawCurve(-0.75 * HALF, 0.75 * HALF, "middle");
    drawCurve(0.75 * HALF, HALF, "tip");
    ctx.restore();

    drawLabel(ctx, t("breakdownLine"), (plot.left + plot.right) / 2, limitY - u(3), {
      ...small,
      color: tokens.amber,
      plate: tokens.bg1,
      scale: tokens.scale,
      align: "center",
      baseline: "bottom",
      direction: "inherit",
    });
    drawLabel(ctx, t("fieldAxis"), plot.left - u(22), plot.top - u(16), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    drawLabel(ctx, t("lengthAxis"), (plot.left + plot.right) / 2, plot.bottom + u(27), {
      ...small,
      align: "center",
      direction: "inherit",
    });

    // ---- Measuring: the same place on the graph and on the body ----
    if (probe !== null) {
      const e = field(probe);
      const x = toX(probe);
      const y = toY(e);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, y, x, y);
      line(x, y, x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.lineWidth = u(2);
      const s = probe / HALF;
      for (const [dx, dy] of [
        [x, y],
        [cx + half * s, cy - halfB * Math.sqrt(Math.max(0, 1 - s * s))],
      ]) {
        ctx.beginPath();
        ctx.arc(dx, dy, u(4), 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
      }
      const plate = { ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, megavolts(e), plot.left - u(2), y, { ...plate, align: "right" });
      const cm = (Math.abs(probe) * 100).toFixed(1);
      drawLabel(ctx, probe < -0.0005 ? `−${cm}` : cm, x, plot.bottom + u(4), {
        ...plate,
        align: "center",
        baseline: "top",
      });
    }
  });

  const radius = tipRadius(body) * 1e3;
  const past = (e: number) => (breaksDown(e) ? "var(--color-amber)" : "var(--color-cyan)");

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
              { label: t("tip"), value: `${megavolts(tip)} MV/m`, color: past(tip), guideKey: "tip" },
              { label: t("middle"), value: `${megavolts(middle)} MV/m`, color: past(middle), guideKey: "middle" },
              { label: t("radius"), value: `${radius.toFixed(radius < 10 ? 1 : 0)} mm`, guideKey: "radius" },
              {
                label: t("limit"),
                value: `${(limit / 1e3).toFixed(limit < 1e5 ? 1 : 0)} kV`,
                color: "var(--color-amber)",
                guideKey: "limit",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("ratio")}
            guideKey="ratio"
            value={ratio}
            min={1}
            max={10}
            step={0.5}
            onChange={setRatio}
            display={`${ratio.toFixed(1)} : 1`}
          />
          <SceneSlider
            label={t("voltage")}
            guideKey="voltage"
            value={kilovolts}
            min={10}
            max={450}
            step={5}
            onChange={setKilovolts}
            display={`${kilovolts} kV`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
