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
import { anomalousBand, electronLag, lorentzResponse } from "@/lib/physics/anomalous-dispersion";

/** f = ω_p²/ω₀², the same for every width. */
const STRENGTH = 0.02;
/** Frequency axis, in units of the line's own frequency. */
const X = { lo: 0.6, hi: 1.4, ticks: [0.6, 0.8, 1, 1.2, 1.4] };
/** Fixed value axes, so a wider line is seen to be a weaker one. */
const PLOTS = {
  n: { lo: 0.88, hi: 1.13, ticks: [0.9, 1, 1.1], digits: 1 },
  kappa: { lo: 0, hi: 0.22, ticks: [0, 0.1, 0.2], digits: 1 },
} as const;
type PlotKey = keyof typeof PLOTS;

/** A velocity in units of c; the group velocity passes through infinity. */
function inC(index: number): string {
  const v = 1 / index;
  if (Math.abs(v) > 50) return "±∞";
  return `${v.toFixed(2).replace("-", "−")} c`;
}

/** Index and absorption across one Lorentz line, with a colour to move through it. */
export function AnomalousDispersionScene() {
  const t = useTranslations("scenes.anomalousDispersion");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.85,
    maxHeight: 480,
    minHeight: 360,
    initialWidth: 640,
    fullView: "fill",
  });
  const [x, setX] = useState(0.8);
  const [lineWidth, setLineWidth] = useState(0.1);

  const line = { strength: STRENGTH, width: lineWidth };
  const now = lorentzResponse(x, line);
  const band = anomalousBand(line);

  // ---- Layout: title row, then a plot, twice; tick row and axis name last ----
  const u = (n: number) => n * tokens.scale;
  const left = u(44);
  const right = width - u(14);
  const zoneRow = u(24);
  const titleRow = u(24);
  const foot = u(44);
  const plotH = (height - zoneRow - titleRow * 2 - u(6) - foot) / 2;
  const tops: Record<PlotKey, number> = {
    n: zoneRow + titleRow,
    kappa: zoneRow + titleRow * 2 + plotH + u(6),
  };
  const bottom = tops.kappa + plotH;
  const toX = (v: number) => left + ((v - X.lo) / (X.hi - X.lo)) * (right - left);
  const toY = (key: PlotKey, v: number) =>
    tops[key] + plotH - ((v - PLOTS[key].lo) / (PLOTS[key].hi - PLOTS[key].lo)) * plotH;
  const plotAt = (px: number, py: number): PlotKey | null => {
    if (px < left || px > right) return null;
    if (py >= tops.n && py <= tops.n + plotH) return "n";
    return py >= tops.kappa && py <= bottom ? "kappa" : null;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) =>
    py < zoneRow ? "band" : plotAt(px, py),
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const color: Record<PlotKey, string> = { n: tokens.cyan, kappa: tokens.magenta };
    const stroke = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- The band where the index falls ----
    const bandOn = activeKey === "band" || activeKey === "width";
    const from = toX(band.from);
    const to = toX(band.to);
    ctx.fillStyle = hexToRgba(tokens.amber, bandOn ? 0.28 : 0.13);
    ctx.fillRect(from, zoneRow, to - from, bottom - zoneRow);
    drawLabel(ctx, t("anomalous"), (from + to) / 2, zoneRow / 2, {
      ...prose,
      align: "center",
      color: tokens.amber,
    });
    drawLabel(ctx, t("normal"), (left + toX(0.86)) / 2, zoneRow / 2, { ...prose, align: "center" });
    drawLabel(ctx, t("normal"), (toX(1.14) + right) / 2, zoneRow / 2, { ...prose, align: "center" });

    for (const key of ["n", "kappa"] as const) {
      const plot = PLOTS[key];
      const top = tops[key];
      const focused = activeKey === key;
      drawLabel(ctx, t(`${key}Axis`), left, top - titleRow / 2, {
        ...prose,
        color: focused ? tokens.textBright : tokens.textDim,
        plate: tokens.bg,
        scale: tokens.scale,
      });
      ctx.lineWidth = 1;
      for (const tick of X.ticks) {
        ctx.strokeStyle = tokens.grid;
        stroke(toX(tick), top, toX(tick), top + plotH);
      }
      for (const tick of plot.ticks) {
        const y = toY(key, tick);
        ctx.strokeStyle = tick === 1 ? tokens.axes : tokens.grid;
        if (tick === 1) ctx.setLineDash([u(2), u(3)]);
        stroke(left, y, right, y);
        ctx.setLineDash([]);
        drawLabel(ctx, tick.toFixed(plot.digits), left - u(6), y, { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      stroke(left, top, left, top + plotH);
      stroke(left, top + plotH, right, top + plotH);

      ctx.strokeStyle = color[key];
      ctx.lineWidth = u(focused ? 3 : 2);
      ctx.beginPath();
      for (let i = 0; i <= 320; i++) {
        const v = X.lo + (i / 320) * (X.hi - X.lo);
        const px = toX(v);
        const py = toY(key, lorentzResponse(v, line)[key]);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    for (const tick of X.ticks)
      drawLabel(ctx, tick.toFixed(1), toX(tick), bottom + u(13), { ...small, align: "center" });
    drawLabel(ctx, t("frequencyAxis"), (left + right) / 2, bottom + u(31), { ...prose, align: "center" });

    // ---- The chosen colour ----
    const strong = activeKey === "frequency";
    ctx.strokeStyle = strong ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(strong ? 2 : 1.25);
    stroke(toX(x), tops.n, toX(x), tops.n + plotH);
    stroke(toX(x), tops.kappa, toX(x), bottom);
    for (const key of ["n", "kappa"] as const) {
      const y = toY(key, now[key]);
      ctx.fillStyle = color[key];
      ctx.beginPath();
      ctx.arc(toX(x), y, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === key) drawFocusRing(ctx, toX(x), y, u(9), color[key], tokens.scale);
    }

    // ---- Reading at the pointer ----
    const key = pointer ? plotAt(pointer.x, pointer.y) : null;
    if (pointer && key) {
      const v = X.lo + ((pointer.x - left) / (right - left)) * (X.hi - X.lo);
      const value = lorentzResponse(v, line)[key];
      const y = toY(key, value);
      ctx.strokeStyle = color[key];
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      stroke(left, y, pointer.x, y);
      stroke(pointer.x, y, pointer.x, bottom);
      ctx.setLineDash([]);
      const plate = { ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, value.toFixed(3), left - u(2), y, { ...plate, align: "right" });
      drawLabel(ctx, v.toFixed(2), pointer.x, bottom + u(13), { ...plate, align: "center" });
    }
  });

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
              { label: "n", value: now.n.toFixed(3), color: "var(--color-cyan)", guideKey: "n" },
              { label: "κ", value: now.kappa.toFixed(3), color: "var(--color-magenta)", guideKey: "kappa" },
              { label: t("phase"), value: inC(now.n), guideKey: "phase" },
              { label: t("group"), value: inC(now.groupIndex), color: "var(--color-amber)", guideKey: "group" },
              { label: t("lag"), value: `${electronLag(x, lineWidth).toFixed(0)}°`, guideKey: "lag" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("frequency")}
            guideKey="frequency"
            value={x}
            min={X.lo}
            max={X.hi}
            step={0.005}
            onChange={setX}
            display={`${x.toFixed(3)} ω₀`}
          />
          <SceneSlider
            label={t("width")}
            guideKey="width"
            value={lineWidth}
            min={0.05}
            max={0.25}
            step={0.005}
            onChange={setLineWidth}
            display={`${lineWidth.toFixed(3)} ω₀`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
