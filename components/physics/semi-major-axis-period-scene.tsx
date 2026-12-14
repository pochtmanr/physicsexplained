"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { orbitPosition } from "@/lib/physics/kepler";
import { energyPerKilogram, farthest, periodYears } from "@/lib/physics/semi-major-axis";

/** Length of the run and of the time axis, years. */
const YEARS = 3;
const SECONDS_PER_YEAR = 4;
const A_MIN = 0.8;
const A_MAX = 1.8;
/** Top of the distance axis, au: just above the farthest point on offer. */
const R_MAX = 3.2;
const HEIGHT = 420;
/** Below this width the orbits sit above the graph instead of beside it. */
const STACK_BELOW = 600;
const CURVE_POINTS = 420;

const ORBITS = [
  { key: "round", e: 0, css: "var(--color-cyan)" },
  { key: "medium", e: 0.4, css: "var(--color-magenta)" },
  { key: "long", e: 0.7, css: "var(--color-mint)" },
] as const;
type OrbitKey = (typeof ORBITS)[number]["key"];
const E_MAX = 0.7;

/**
 * Three planets start together on orbits with the same semi-major axis but
 * different eccentricity. They keep different distances and speeds, and all
 * return to the start at the same moment.
 */
export function SemiMajorAxisPeriodScene() {
  const t = useTranslations("scenes.semiMajorAxisPeriod");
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
  const [a, setA] = useState(1);
  const period = periodYears(a);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.2, Math.max(scale, height / HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout ---- the orbits with three bars under them, and the graph.
  const stacked = width < STACK_BELOW * scale;
  const titleRow = u(26);
  const tickRow = u(24);
  const barRow = u(9);
  const view = stacked
    ? { left: u(8), right: width - u(30), top: u(8), bottom: height * 0.6 }
    : { left: u(10), right: width * 0.54, top: u(8), bottom: height - u(8) };
  const barsH = barRow * ORBITS.length + u(12);
  const pxPerAu = Math.min(
    (view.right - view.left) / (A_MAX * (2 + E_MAX)),
    (view.bottom - view.top - barsH) / (2 * A_MAX),
  );
  // The Sun stands where the largest orbits just fit, and does not move.
  const sun = {
    x: (view.left + view.right + A_MAX * E_MAX * pxPerAu) / 2,
    y: view.top + (view.bottom - view.top - barsH) / 2,
  };
  const barY = (i: number) => sun.y + A_MAX * pxPerAu + u(14) + i * barRow;
  const plot = {
    left: stacked ? u(34) : view.right + u(66),
    right: width - u(18),
    top: (stacked ? view.bottom : 0) + titleRow,
    bottom: height - tickRow,
  };
  const plotW = plot.right - plot.left;
  const plotH = plot.bottom - plot.top;
  const toX = (years: number) => plot.left + (years / YEARS) * plotW;
  const toY = (r: number) => plot.bottom - (r / R_MAX) * plotH;
  const toYears = (px: number) => ((px - plot.left) / plotW) * YEARS;
  const inPlot = (px: number, py: number) =>
    px >= plot.left && px <= plot.right && py >= plot.top - u(6) && py <= plot.bottom;

  const curves = useMemo(
    () =>
      ORBITS.map(({ e }) =>
        Array.from({ length: CURVE_POINTS + 1 }, (_, i) => {
          const years = (i / CURVE_POINTS) * YEARS;
          return { years, r: orbitPosition({ t: years, a, e, T: period }).r };
        }),
      ),
    [a, period],
  );
  const place = (e: number, years: number) => {
    const p = orbitPosition({ t: years, a, e, T: period });
    return { x: sun.x + p.x * pxPerAu, y: sun.y - p.y * pxPerAu, r: p.r };
  };

  const getTimeRef = useRef<() => number>(() => 0);
  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (inPlot(px, py)) {
      const years = toYears(px);
      const near = ORBITS.map(({ key, e }) => ({
        key,
        gap: Math.abs(py - toY(orbitPosition({ t: years, a, e, T: period }).r)),
      })).sort((p, q) => p.gap - q.gap)[0]!;
      if (near.gap <= reach) return near.key;
      const round = Math.round(years / period);
      return round > 0 && Math.abs(px - toX(round * period)) <= u(6) ? "period" : null;
    }
    const now = getTimeRef.current() / SECONDS_PER_YEAR;
    for (const { key, e } of ORBITS) {
      const p = place(e, now);
      if (Math.hypot(px - p.x, py - p.y) <= reach + o(4)) return key;
    }
    if (px < view.right && py >= barY(0) - u(6) && py <= barY(2) + u(6)) return "axis";
    for (const { key, e } of ORBITS) {
      const dx = (px - (sun.x - a * e * pxPerAu)) / (a * pxPerAu);
      const dy = (py - sun.y) / (a * Math.sqrt(1 - e * e) * pxPerAu);
      if (Math.abs(Math.hypot(dx, dy) - 1) * a * pxPerAu <= u(6)) return key;
    }
    return null;
  });
  const focus: OrbitKey | null = ORBITS.find((b) => b.key === activeKey)?.key ?? null;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: YEARS * SECONDS_PER_YEAR,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const now = time / SECONDS_PER_YEAR;
      const bounds = { width, height };
      const colors: Record<OrbitKey, string> = {
        round: tokens.cyan,
        medium: tokens.magenta,
        long: tokens.mint,
      };
      const shade = (key: OrbitKey, alpha = 1) =>
        hexToRgba(colors[key], alpha * (focus && focus !== key ? 0.35 : 1));
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

      // ---- Orbits, with the starting points as rings ----
      for (const { key, e } of ORBITS) {
        ctx.strokeStyle = shade(key, 0.7);
        ctx.lineWidth = u(focus === key ? 2.5 : 1.5);
        ctx.beginPath();
        ctx.ellipse(
          sun.x - a * e * pxPerAu,
          sun.y,
          a * pxPerAu,
          a * Math.sqrt(1 - e * e) * pxPerAu,
          0,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
        const start = place(e, 0);
        ctx.lineWidth = u(1);
        ctx.beginPath();
        ctx.arc(start.x, start.y, o(6.5), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(sun.x, sun.y, o(5), 0, Math.PI * 2);
      ctx.fill();
      for (const { key, e } of ORBITS) {
        const p = place(e, now);
        ctx.fillStyle = shade(key);
        ctx.beginPath();
        ctx.arc(p.x, p.y, o(4), 0, Math.PI * 2);
        ctx.fill();
        if (focus === key) drawFocusRing(ctx, p.x, p.y, o(4) + u(5), colors[key], scale);
      }

      // ---- The three longest diameters, all the same length ----
      const barsOn = activeKey === "axis";
      ORBITS.forEach(({ key, e }, i) => {
        ctx.strokeStyle = shade(key);
        ctx.lineWidth = u(barsOn || focus === key ? 4 : 2.5);
        ctx.beginPath();
        ctx.moveTo(sun.x - farthest(a, e) * pxPerAu, barY(i));
        ctx.lineTo(sun.x + a * (1 - e) * pxPerAu, barY(i));
        ctx.stroke();
      });
      drawLabel(ctx, "2a", sun.x + a * pxPerAu + u(7), barY(1), {
        bounds,
        color: barsOn ? tokens.cyan : tokens.textBright,
        font: tokens.fontHud,
      });

      // ---- Distance against time ----
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const r of [1, 2, 3]) {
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
      for (const r of [0, 1, 2, 3]) {
        drawLabel(ctx, String(r), plot.left - u(7), toY(r), { ...small, align: "right" });
      }
      for (const year of [0, 1, 2, 3]) {
        drawLabel(ctx, String(year), toX(year), plot.bottom + tickRow / 2 + u(1), {
          ...small,
          align: "center",
        });
      }
      drawLabel(ctx, t("graph"), stacked ? u(8) : plot.left - u(16), plot.top - titleRow / 2, {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });

      // Every whole period, when all three are back at the start
      const periodOn = activeKey === "period";
      ctx.strokeStyle = periodOn ? tokens.amber : hexToRgba(tokens.amber, 0.7);
      ctx.lineWidth = u(periodOn ? 2.5 : 1.5);
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      for (let k = 1; k * period <= YEARS + 1e-3; k++) {
        ctx.moveTo(toX(k * period), plot.top);
        ctx.lineTo(toX(k * period), plot.bottom);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      const cursorX = toX(now);
      for (const played of [false, true]) {
        ctx.save();
        ctx.beginPath();
        if (played) ctx.rect(plot.left, plot.top - u(4), cursorX - plot.left, plotH + u(4));
        else ctx.rect(cursorX, plot.top - u(4), plot.right - cursorX, plotH + u(4));
        ctx.clip();
        ORBITS.forEach(({ key }, i) => {
          ctx.strokeStyle = shade(key, played ? 1 : 0.4);
          ctx.lineWidth = u(focus === key ? 3 : 2);
          ctx.beginPath();
          curves[i]!.forEach((p, n) => {
            if (n === 0) ctx.moveTo(toX(p.years), toY(p.r));
            else ctx.lineTo(toX(p.years), toY(p.r));
          });
          ctx.stroke();
        });
        ctx.restore();
      }
      for (const { key, e } of ORBITS) {
        ctx.fillStyle = shade(key);
        ctx.beginPath();
        ctx.arc(cursorX, toY(place(e, now).r), u(3.5), 0, Math.PI * 2);
        ctx.fill();
      }
      if (activeKey === "scrub") {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.moveTo(cursorX, plot.top);
        ctx.lineTo(cursorX, plot.bottom);
        ctx.stroke();
      }

      // Measurement at the pointer
      if (pointer && focus && inPlot(pointer.x, pointer.y)) {
        const years = toYears(pointer.x);
        const { e } = ORBITS.find((b) => b.key === focus)!;
        const { r } = place(e, years);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(plot.left, toY(r));
        ctx.lineTo(pointer.x, toY(r));
        ctx.lineTo(pointer.x, plot.bottom);
        ctx.stroke();
        ctx.setLineDash([]);
        const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
        drawLabel(ctx, r.toFixed(2), plot.left - u(2), toY(r), {
          ...plate,
          color: colors[focus],
          align: "right",
        });
        drawLabel(ctx, years.toFixed(2), pointer.x, plot.bottom + tickRow / 2 + u(1), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    },
  });
  getTimeRef.current = playback.getTime;

  const now = playback.getTime() / SECONDS_PER_YEAR;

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("pace")} noteKey="scrub" />
          <SceneReadout
            items={[
              {
                label: t("period"),
                value: t("years", { value: period.toFixed(2) }),
                color: "var(--color-amber)",
                guideKey: "period",
              },
              {
                label: t("energy"),
                value: `−${Math.abs(energyPerKilogram(a) / 1e6).toFixed(0)} MJ/kg`,
                guideKey: "energy",
              },
              ...ORBITS.map(({ key, e, css }) => ({
                label: t(key),
                value: `r = ${place(e, now).r.toFixed(2)} au`,
                color: css,
                guideKey: key,
              })),
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("axis")}
            guideKey="axis"
            value={a}
            min={A_MIN}
            max={A_MAX}
            step={0.05}
            onChange={setA}
            display={`a = ${a.toFixed(2)} au`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
