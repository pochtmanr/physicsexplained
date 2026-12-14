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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { orbitPosition } from "@/lib/physics/kepler";
import { farthest, nearest, timeAverage } from "@/lib/physics/semi-major-axis";

/** The orbit drawn has a = 1 au, and so a period of one year. */
const A = 1;
const E_MAX = 0.9;
const MONTHS = 12;
/** Dots on the orbit, one every half month. */
const DOTS = 24;
const HEIGHT = 420;
const STACK_BELOW = 560;

const at = (share: number, e: number) => orbitPosition({ t: share, a: A, e, T: 1 });

/**
 * One orbit with dots at equal steps of time, and its distance from the Sun
 * over a year. The semi-major axis is halfway between the nearest and the
 * farthest distance; the average over time lies higher.
 */
export function SemiMajorAxisAverageScene() {
  const t = useTranslations("scenes.semiMajorAxisAverage");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: HEIGHT,
    minHeight: HEIGHT,
    initialWidth: 640,
    fullView: "fill",
  });
  const [e, setE] = useState(0.5);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.2, Math.max(scale, height / HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout ---- the orbit with a bar under it, and the graph with its key.
  const stacked = width < STACK_BELOW * scale;
  const titleRow = u(24);
  const keyRow = u(19);
  const tickRow = u(24);
  const view = stacked
    ? { left: u(16), right: width - u(16), top: u(12), bottom: height * 0.5 }
    : { left: u(16), right: width * 0.46, top: u(12), bottom: height - u(8) };
  const barSpace = u(22);
  const half = Math.min(
    (view.right - view.left) / 2,
    (view.bottom - view.top - barSpace) / 2,
  );
  const centre = {
    x: (view.left + view.right) / 2,
    y: view.top + (view.bottom - view.top - barSpace) / 2,
  };
  const sunX = centre.x + e * half;
  const barY = centre.y + half + u(14);
  const plot = {
    left: stacked ? u(42) : view.right + u(56),
    right: width - u(18),
    top: (stacked ? view.bottom + u(2) : 0) + titleRow + 2 * keyRow + u(4),
    bottom: height - tickRow,
  };
  const plotW = plot.right - plot.left;
  const plotH = plot.bottom - plot.top;
  const toX = (share: number) => plot.left + share * plotW;
  const toY = (r: number) => plot.bottom - (r / 2) * plotH;
  const place = (share: number) => {
    const p = at(share, e);
    return { x: sunX + (p.x / A) * half, y: centre.y - (p.y / A) * half, r: p.r };
  };
  const mean = timeAverage(A, e);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (px >= plot.left && px <= plot.right && py >= plot.top - u(4) && py <= plot.bottom) {
      const gaps = [
        { key: "curve", gap: Math.abs(py - toY(at((px - plot.left) / plotW, e).r)) },
        { key: "axis", gap: Math.abs(py - toY(A)) },
        { key: "mean", gap: Math.abs(py - toY(mean)) },
      ].sort((p, q) => p.gap - q.gap);
      return gaps[0]!.gap <= reach ? gaps[0]!.key : null;
    }
    if (Math.abs(py - barY) <= reach && Math.abs(px - centre.x) <= half) {
      return px < sunX ? "farthest" : "nearest";
    }
    const onOrbit = Math.hypot(
      (px - centre.x) / half,
      (py - centre.y) / (half * Math.sqrt(1 - e * e)),
    );
    return Math.abs(onOrbit - 1) * half <= reach ? "curve" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const curveOn = activeKey === "curve" || activeKey === "eccentricity";

    // ---- The orbit ----
    ctx.strokeStyle = hexToRgba(tokens.cyan, 0.5);
    ctx.lineWidth = u(curveOn ? 2.5 : 1.5);
    ctx.beginPath();
    ctx.ellipse(centre.x, centre.y, half, half * Math.sqrt(1 - e * e), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = tokens.cyan;
    for (let i = 0; i < DOTS; i++) {
      const p = place(i / DOTS);
      ctx.beginPath();
      ctx.arc(p.x, p.y, o(3), 0, Math.PI * 2);
      ctx.fill();
    }

    // The longest diameter, split where the Sun stands
    for (const [key, from, to, color] of [
      ["farthest", centre.x - half, sunX, tokens.mint],
      ["nearest", sunX, centre.x + half, tokens.red],
    ] as const) {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(activeKey === key ? 5 : 3);
      ctx.beginPath();
      ctx.moveTo(from, barY);
      ctx.lineTo(to, barY);
      ctx.stroke();
    }
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.7);
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(sunX, centre.y);
    ctx.lineTo(sunX, barY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(sunX, centre.y, o(5), 0, Math.PI * 2);
    ctx.fill();

    // ---- The graph ----
    const rTicks = plotH > u(150) ? [0, 0.5, 1, 1.5, 2] : [0, 1, 2];
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.beginPath();
    for (const r of rTicks) {
      ctx.moveTo(plot.left, toY(r));
      ctx.lineTo(plot.right, toY(r));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();
    for (const r of rTicks) {
      drawLabel(ctx, String(r), plot.left - u(7), toY(r), { ...small, align: "right" });
    }
    for (const month of [0, 3, 6, 9, 12]) {
      drawLabel(ctx, String(month), toX(month / MONTHS), plot.bottom + tickRow / 2 + u(1), {
        ...small,
        align: "center",
      });
    }

    // Nearest and farthest, while they are pointed at
    for (const [key, r, color] of [
      ["nearest", nearest(A, e), tokens.red],
      ["farthest", farthest(A, e), tokens.mint],
    ] as const) {
      if (activeKey !== key) continue;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(plot.left, toY(r));
      ctx.lineTo(plot.right, toY(r));
      ctx.stroke();
    }

    const lines = [
      { key: "axis", r: A, color: tokens.amber, dash: [] as number[] },
      { key: "mean", r: mean, color: tokens.magenta, dash: [u(6), u(4)] },
    ];
    for (const line of lines) {
      ctx.strokeStyle = line.color;
      ctx.lineWidth = u(activeKey === line.key ? 3 : 2);
      ctx.setLineDash(line.dash);
      ctx.beginPath();
      ctx.moveTo(plot.left, toY(line.r));
      ctx.lineTo(plot.right, toY(line.r));
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(curveOn ? 3 : 2);
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const y = toY(at(i / 200, e).r);
      if (i === 0) ctx.moveTo(toX(0), y);
      else ctx.lineTo(toX(i / 200), y);
    }
    ctx.stroke();

    // Measurement at the pointer, with the same moment marked on the orbit
    if (pointer && activeKey === "curve" && pointer.x >= plot.left && pointer.y >= plot.top - u(4)) {
      const share = Math.min(1, (pointer.x - plot.left) / plotW);
      const p = place(share);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plot.left, toY(p.r));
      ctx.lineTo(pointer.x, toY(p.r));
      ctx.lineTo(pointer.x, plot.bottom);
      ctx.moveTo(sunX, centre.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(2);
      for (const [x, y] of [[pointer.x, toY(p.r)], [p.x, p.y]] as const) {
        ctx.beginPath();
        ctx.arc(x, y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
      drawLabel(ctx, p.r.toFixed(2), plot.left - u(2), toY(p.r), {
        ...plate,
        color: tokens.cyan,
        align: "right",
      });
      drawLabel(ctx, (share * MONTHS).toFixed(1), pointer.x, plot.bottom + tickRow / 2 + u(1), {
        ...plate,
        color: tokens.textBright,
        align: "center",
      });
    }

    // Title and key
    const textX = stacked ? u(8) : plot.left - u(24);
    const firstRow = plot.top - u(4) - 2 * keyRow;
    drawLabel(ctx, t("graph"), textX, firstRow - titleRow / 2, {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    lines.forEach((line, i) => {
      const y = firstRow + (i + 0.5) * keyRow;
      ctx.strokeStyle = line.color;
      ctx.lineWidth = u(2.5);
      ctx.setLineDash(line.dash);
      ctx.beginPath();
      ctx.moveTo(textX, y);
      ctx.lineTo(textX + u(18), y);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, t(line.key), textX + u(25), y, {
        bounds,
        color: line.color,
        font: tokens.fontHudSmall,
        direction: "inherit",
      });
    });
  });

  const au = (r: number) => `${r.toFixed(3)} au`;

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
              { label: t("nearest"), value: au(nearest(A, e)), color: "var(--color-red)", guideKey: "nearest" },
              { label: t("farthest"), value: au(farthest(A, e)), color: "var(--color-mint)", guideKey: "farthest" },
              {
                label: t("axis"),
                value: au((nearest(A, e) + farthest(A, e)) / 2),
                color: "var(--color-amber)",
                guideKey: "axis",
              },
              { label: t("mean"), value: au(mean), color: "var(--color-magenta)", guideKey: "mean" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("eccentricity")}
            guideKey="eccentricity"
            value={e}
            min={0}
            max={E_MAX}
            step={0.01}
            onChange={setE}
            display={`e = ${e.toFixed(2)}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
