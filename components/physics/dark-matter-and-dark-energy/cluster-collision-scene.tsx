"use client";

import { useRef, useState } from "react";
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
  drawFocusRing,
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
import {
  CLOUDS,
  CRASH_END,
  CRASH_START,
  crashAt,
  mapTop,
  massMap,
  smallPeak,
} from "@/lib/physics/dark-matter";

/** Million years of the crash in one second of the film. */
const RATE = 40;
const DURATION = (CRASH_END - CRASH_START) / RATE;
/** Dark matter for each unit of ordinary matter in the universe (Planck 2018). */
const COSMIC = 5.4;
const RATIO_MAX = 8;
/** Widest stretch that has to fit: the whole run with both clusters, kpc. */
const SPAN = 1900;
const CENTRE = -130;
/** Least height of sky that has to fit, kpc. */
const SKY = 640;
/** Outline levels of the mass map, as shares of the largest value in the run. */
const LEVELS = [0.07, 0.12, 0.18, 0.25, 0.33, 0.42, 0.52];
const CURVES = ["gas", "dark", "total"] as const;

/** Places of the drawn galaxies in their cluster, in units of its width. */
const galaxies = (count: number, seed: number) =>
  Array.from({ length: count }, (_, i) => {
    // Golden-angle spiral, denser in the middle, so the cluster looks even but not gridded.
    const r = Math.sqrt(-2 * Math.log(1 - (i + 0.5) / (count + 2)));
    const a = i * 2.39996 + seed;
    return [r * Math.cos(a), r * Math.sin(a)] as const;
  });
const BIG_GALAXIES = galaxies(38, 0.4);
const SMALL_GALAXIES = galaxies(14, 1.7);

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Two clusters of galaxies pass through each other, as in the Bullet Cluster.
 * Galaxies and dark matter sail on, the gas is braked, and the map of all the
 * mass peaks on whichever holds most of it. Below, the mass along the middle
 * line, on the same horizontal scale.
 */
export function ClusterCollisionScene() {
  const t = useTranslations("scenes.clusterCollision");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: 460,
    minHeight: 360,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;

  const [ratio, setRatio] = useState(COSMIC);

  // ---- Layout: sky above, graph below, one horizontal scale ----
  const left = u(34);
  const right = width - u(10);
  const skyHeight = Math.min((right - left) * 0.46, height * 0.5);
  const perKpc = Math.min((right - left) / SPAN, skyHeight / SKY);
  const midX = (left + right) / 2;
  const midY = skyHeight / 2;
  const toX = (kpc: number) => midX + (kpc - CENTRE) * perKpc;
  const toKpc = (x: number) => CENTRE + (x - midX) / perKpc;
  const top = skyHeight + u(32);
  const bottom = height - u(44);
  const most = mapTop(ratio) * 1.04;
  const toY = (m: number) => bottom - (m / most) * (bottom - top);
  const colors = { gas: tokens.red, dark: tokens.blue, total: tokens.mint } as const;
  const shownCurves = CURVES.filter((key) => key !== "dark" || ratio > 0);

  const stateAt = (time: number) => crashAt(CRASH_START + time * RATE);
  const inGraph = (x: number, y: number) => x >= left && x <= right && y >= top - u(4) && y <= bottom;
  const nearest = (x: number, y: number, time: number) => {
    const map = massMap(toKpc(x), 0, stateAt(time), ratio);
    const gap = (key: (typeof CURVES)[number]) => Math.abs(y - toY(map[key]));
    const key = shownCurves.reduce((a, b) => (gap(b) < gap(a) ? b : a));
    return { key, value: map[key] };
  };

  const getTimeRef = useRef<() => number>(() => 0);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const time = getTimeRef.current();
    if (inGraph(x, y)) {
      const { key } = nearest(x, y, time);
      return key === "total" ? "map" : key;
    }
    if (y > skyHeight) return null;
    const s = stateAt(time);
    const from = (kpc: number) => Math.hypot(x - toX(kpc), y - midY) / perKpc;
    const near = Math.min(from(s.big), from(s.small));
    const nearGas = Math.min(from(s.bigGas), from(s.smallGas));
    if (near <= 60) return "galaxies";
    if (nearGas <= 90) return "gas";
    return near <= 260 ? "map" : null;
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
      const s = stateAt(now);
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };

      // ---- Sky ----
      ctx.save();
      ctx.beginPath();
      ctx.rect(left, 0, right - left, skyHeight);
      ctx.clip();
      const cloud = (kpc: number, sigma: number, color: string, alpha: number) => {
        const x = toX(kpc);
        const r = 2.4 * sigma * perKpc;
        const glow = ctx.createRadialGradient(x, midY, 0, x, midY, r);
        for (const stop of [0, 0.2, 0.4, 0.6, 0.8, 1]) {
          const fade = Math.exp(-((2.4 * stop) ** 2) / 2) * (1 - stop ** 4);
          glow.addColorStop(stop, hexToRgba(color, alpha * fade));
        }
        ctx.fillStyle = glow;
        ctx.fillRect(x - r, midY - r, 2 * r, 2 * r);
      };
      const darkAlpha = 0.6 * Math.min(1, Math.sqrt(ratio / COSMIC)) * (on("gas") ? 0.4 : 1);
      if (ratio > 0) {
        cloud(s.big, CLOUDS.big.rest, tokens.blue, darkAlpha);
        cloud(s.small, CLOUDS.small.rest, tokens.blue, darkAlpha);
      }
      const gasAlpha = on("dark") ? 0.25 : 0.6;
      cloud(s.bigGas, CLOUDS.big.gas, tokens.red, gasAlpha);
      cloud(s.smallGas, CLOUDS.small.gas, tokens.red, gasAlpha);

      ctx.fillStyle = tokens.textBright;
      for (const [set, kpc, sigma] of [
        [BIG_GALAXIES, s.big, CLOUDS.big.rest],
        [SMALL_GALAXIES, s.small, CLOUDS.small.rest],
      ] as const) {
        for (const [dx, dy] of set) {
          ctx.beginPath();
          ctx.arc(toX(kpc + dx * sigma), midY + dy * sigma * perKpc, u(on("galaxies") ? 2.2 : 1.5), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Outlines of equal mass per area, by marching squares
      const cell = Math.max(u(7), (right - left) / 110);
      const cols = Math.ceil((right - left) / cell);
      const rows = Math.ceil(skyHeight / cell);
      const grid: number[][] = [];
      for (let j = 0; j <= rows; j++) {
        const y = (j * cell - midY) / perKpc;
        grid.push(
          Array.from({ length: cols + 1 }, (_, i) => massMap(toKpc(left + i * cell), y, s, ratio).total / mapTop(ratio)),
        );
      }
      ctx.strokeStyle = hexToRgba(tokens.mint, on("map") ? 1 : 0.8);
      ctx.lineWidth = u(on("map") ? 2 : 1.1);
      ctx.beginPath();
      for (const level of LEVELS) {
        for (let j = 0; j < rows; j++) {
          for (let i = 0; i < cols; i++) {
            const corners = [grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]];
            const x = left + i * cell;
            const y = j * cell;
            const places = [
              [x, y],
              [x + cell, y],
              [x + cell, y + cell],
              [x, y + cell],
            ];
            const cuts: [number, number][] = [];
            for (let k = 0; k < 4; k++) {
              const a = corners[k];
              const b = corners[(k + 1) % 4];
              if (a < level === b < level) continue;
              const f = (level - a) / (b - a);
              const [p, q] = [places[k], places[(k + 1) % 4]];
              cuts.push([p[0] + f * (q[0] - p[0]), p[1] + f * (q[1] - p[1])]);
            }
            for (let k = 0; k + 1 < cuts.length; k += 2) {
              ctx.moveTo(...cuts[k]);
              ctx.lineTo(...cuts[k + 1]);
            }
          }
        }
      }
      ctx.stroke();
      if (on("galaxies")) drawFocusRing(ctx, toX(s.small), midY, u(14), tokens.textBright, tokens.scale);
      ctx.restore();
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.5);
      ctx.lineWidth = 1;
      ctx.strokeRect(left + 0.5, 0.5, right - left - 1, skyHeight - 1);

      // ---- Graph ----
      const { ticks, step } = niceTicks(0, most, 4);
      for (const m of ticks) {
        ctx.strokeStyle = m === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.3);
        line(left, toY(m), right, toY(m));
        drawLabel(ctx, formatTick(m, step), left - u(6), toY(m), { ...small, align: "right", margin: 0 });
      }
      ctx.strokeStyle = tokens.axes;
      line(left, top, left, bottom);
      const from = Math.ceil(toKpc(left) / 500) * 500;
      for (let kpc = from; toX(kpc) <= right; kpc += 500) {
        line(toX(kpc), bottom, toX(kpc), bottom + u(4));
        drawLabel(ctx, String(kpc).replace("-", "−"), toX(kpc), bottom + u(13), { ...small, align: "center" });
      }
      const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
      drawLabel(ctx, t("massAxis"), u(4), skyHeight + u(16), prose);
      drawLabel(ctx, t("placeAxis"), (left + right) / 2, bottom + u(32), { ...prose, align: "center" });

      const isOn = (key: (typeof CURVES)[number]) => on(key === "total" ? "map" : key);
      const focused = CURVES.some(isOn);
      for (const key of shownCurves) {
        ctx.strokeStyle = hexToRgba(colors[key], focused && !isOn(key) ? 0.35 : 1);
        ctx.lineWidth = u(isOn(key) ? 3 : 2);
        ctx.setLineDash(key === "dark" ? [u(6), u(4)] : []);
        ctx.beginPath();
        for (let x = left; x <= right; x += 2) {
          const y = toY(massMap(toKpc(x), 0, s, ratio)[key]);
          if (x === left) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // The small cluster's galaxies and gas, carried down into the graph
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(2), u(4)]);
      ctx.strokeStyle = tokens.textDim;
      line(toX(s.small), skyHeight, toX(s.small), skyHeight + u(6));
      line(toX(s.small), top, toX(s.small), bottom);
      ctx.strokeStyle = tokens.red;
      line(toX(s.smallGas), skyHeight, toX(s.smallGas), skyHeight + u(6));
      line(toX(s.smallGas), top, toX(s.smallGas), bottom);
      ctx.setLineDash([]);

      // Measurement at the pointer
      if (pointer && inGraph(pointer.x, pointer.y)) {
        const hit = nearest(pointer.x, pointer.y, now);
        const y = toY(hit.value);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(left, y, pointer.x, y);
        line(pointer.x, y, pointer.x, bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = colors[hit.key];
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, hit.value.toFixed(1), left - u(2), y, { ...plate, color: colors[hit.key], align: "right" });
        drawLabel(ctx, toKpc(pointer.x).toFixed(0).replace("-", "−"), pointer.x, bottom + u(13), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    },
  });
  getTimeRef.current = playback.getTime;

  const shown = stateAt(playback.time);
  const lag = (kpc: number) => `${Math.max(0, shown.small - kpc).toFixed(0)} kpc`;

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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              {
                label: t("time"),
                value: `${shown.time.toFixed(0).replace("-0", "0").replace("-", "−")} Myr`,
                guideKey: "time",
              },
              { label: t("gas"), value: lag(shown.smallGas), color: "var(--color-red)", guideKey: "gas" },
              { label: t("map"), value: lag(smallPeak(shown, ratio)), color: "var(--color-mint)", guideKey: "map" },
              {
                label: t("dark"),
                value: `${((100 * ratio) / (1 + ratio)).toFixed(0)}%`,
                color: "var(--color-blue)",
                guideKey: "dark",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="ratio">
            <Button active={ratio === 0} onClick={() => setRatio(0)}>
              {t("none")}
            </Button>
            <Button active={ratio === COSMIC} onClick={() => setRatio(COSMIC)}>
              {t("cosmic")}
            </Button>
          </LinkedRow>
          <SceneSlider
            label={t("ratio")}
            guideKey="ratio"
            value={ratio}
            min={0}
            max={RATIO_MAX}
            step={0.1}
            onChange={setRatio}
            display={`${ratio.toFixed(1)} ×`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
