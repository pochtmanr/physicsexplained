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
  type ScenePlayback,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  epicycleState,
  loopDays,
  planetModel,
  retrogradeDays,
  retrogradeIntervals,
  type EpicycleModel,
  type Point,
} from "@/lib/physics/epicycle";

/** Length of one run in seconds on screen; a run covers years of sky time. */
const RUN_SECONDS = 30;
/** A run shows one trip round the deferent, but no fewer and no more loops than this. */
const LOOPS_MIN = 5;
const LOOPS_MAX = 12;
const PLANETS = ["venus", "mars", "jupiter", "saturn"] as const;
type Planet = (typeof PLANETS)[number];
/** The run starts with the planet straight up, at its farthest. */
const START = Math.PI / 2;

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/**
 * A planet on an epicycle, drawn beside the graph of its distance from the
 * Earth. Both circles turn the same way, so the planet runs backwards in the
 * sky when it is nearest.
 */
export function EpicycleScene() {
  const t = useTranslations("scenes.epicycle");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.2,
    maxHeight: 580,
    minHeight: 440,
    initialWidth: 600,
    // The graph goes below the circles or beside them, so any shape works.
    fullView: "fill",
  });
  const [model, setModel] = useState<EpicycleModel>(() => planetModel("mars"));
  const [planet, setPlanet] = useState<Planet | null>("mars");
  const playbackRef = useRef<ScenePlayback | null>(null);
  const { props: planetLink } = useFigureLinkTarget("planet", "scene");

  const loop = loopDays(model);
  const span = loop * clamp(model.loopsPerTrip, LOOPS_MIN, LOOPS_MAX);
  const daysPerSecond = span / RUN_SECONDS;
  const intervals = retrogradeIntervals(model, span);
  const backDays = retrogradeDays(model);

  // Text and hairlines use `u`, drawn objects `o` (docs/figure-full-view.md).
  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ----
  const beside = width >= 560 && width > height * 1.35;
  const skyW = beside ? Math.min(width * 0.52, height) : width;
  const skyH = beside ? height : height * 0.64;
  const cx = skyW / 2;
  const cy = skyH / 2;
  const skyR = Math.min(skyW, skyH) / 2 - u(8);
  const o = (n: number) => n * clamp(skyR / 175, scale, 2.2);
  /** Pixels per deferent radius: the farthest point stays inside the star circle. */
  const R = (skyR - o(16)) / (1 + model.ratio);
  const toSky = (p: Point) => ({
    x: cx + R * (p.x * Math.cos(START) - p.y * Math.sin(START)),
    y: cy - R * (p.x * Math.sin(START) + p.y * Math.cos(START)),
  });

  const graphX = (beside ? skyW + u(10) : 0) + u(40);
  const graphW = width - graphX - u(18);
  const titleRow = u(24);
  const tickRow = u(24);
  const graphTitleY = beside ? Math.max(u(8), height * 0.12) : skyH;
  const graphTop = graphTitleY + titleRow;
  const graphH = height - tickRow - graphTop - (beside ? Math.max(0, height * 0.12 - u(8)) : 0);
  const dMax = (1 + model.ratio) * 1.06;
  const toGraph = (day: number, d: number) => ({
    x: graphX + (day / span) * graphW,
    y: graphTop + graphH - (d / dMax) * graphH,
  });
  const dayAt = (seconds: number) => (seconds / RUN_SECONDS) * span;

  const near = (v: number) => Math.abs(v) <= u(9);
  const hover = useSceneHover(canvasRef, (px, py) => {
    const now = epicycleState(model, dayAt(playbackRef.current?.getTime() ?? 0));
    if (px >= graphX && px <= graphX + graphW && py >= graphTitleY && py <= graphTop + graphH) {
      const day = ((px - graphX) / graphW) * span;
      const onCurve = near(py - toGraph(day, epicycleState(model, day).distance).y);
      if (!onCurve && intervals.some((s) => day >= s.from && day <= s.to)) return "retrograde";
      return "distance";
    }
    const body = toSky(now.planet);
    if (Math.hypot(px - body.x, py - body.y) <= o(6) + u(9)) return "distance";
    const centre = toSky(now.centre);
    if (near(Math.hypot(px - centre.x, py - centre.y) - R * model.ratio)) return "ratio";
    const fromEarth = Math.hypot(px - cx, py - cy);
    if (near(fromEarth - skyR)) return "motion";
    if (near(fromEarth - R)) return "loops";
    return null;
  });
  const { activeKey, pointer } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN_SECONDS,
    draw: (seconds) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const day = dayAt(seconds);
      const now = epicycleState(model, day);
      const body = toSky(now.planet);
      const centre = toSky(now.centre);

      // ---- The star circle, marked every 30° like the zodiac ----
      const starsFocused = activeKey === "motion";
      ctx.strokeStyle = starsFocused ? tokens.textDim : tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, skyR, 0, Math.PI * 2);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.moveTo(cx + skyR * Math.cos(a), cy + skyR * Math.sin(a));
        ctx.lineTo(cx + (skyR - u(5)) * Math.cos(a), cy + (skyR - u(5)) * Math.sin(a));
      }
      ctx.stroke();

      // ---- Trail: cyan forwards, magenta backwards; faint where still to come ----
      const trail = (from: number, to: number, back: boolean) => {
        if (to <= from) return;
        const steps = Math.max(2, Math.ceil(((to - from) / loop) * 90));
        const path = (a: number, b: number, alpha: number) => {
          if (b <= a) return;
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const p = toSky(epicycleState(model, a + ((b - a) * i) / steps).planet);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        };
        const dim = activeKey === "retrograde" && !back ? 0.4 : 1;
        ctx.strokeStyle = back ? tokens.magenta : tokens.cyan;
        ctx.lineWidth = u(back ? (activeKey === "retrograde" ? 3.5 : 2.5) : 1.5);
        path(from, Math.min(to, day), dim);
        path(Math.max(from, day), to, 0.22 * dim);
        ctx.globalAlpha = 1;
      };
      let mark = 0;
      for (const s of intervals) {
        trail(mark, s.from, false);
        trail(s.from, s.to, true);
        mark = s.to;
      }
      trail(mark, span, false);

      // ---- Deferent, epicycle and its arm ----
      const deferentFocused = activeKey === "loops";
      ctx.strokeStyle = deferentFocused ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(deferentFocused ? 2 : 1);
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      const epicycleFocused = activeKey === "ratio";
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(epicycleFocused ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.arc(centre.x, centre.y, R * model.ratio, 0, Math.PI * 2);
      ctx.moveTo(centre.x, centre.y);
      ctx.lineTo(body.x, body.y);
      ctx.stroke();
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(centre.x, centre.y, o(2.5), 0, Math.PI * 2);
      ctx.fill();

      // ---- Line of sight: solid to the planet, dashed on to the stars ----
      const accent = now.retrograde ? tokens.magenta : tokens.cyan;
      const length = Math.hypot(body.x - cx, body.y - cy) || 1;
      const star = {
        x: cx + ((body.x - cx) / length) * skyR,
        y: cy + ((body.y - cy) / length) * skyR,
      };
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(activeKey === "distance" ? 2.5 : 1.25);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(body.x, body.y);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      ctx.moveTo(body.x, body.y);
      ctx.lineTo(star.x, star.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(star.x, star.y, o(starsFocused ? 5 : 3.5), 0, Math.PI * 2);
      ctx.fill();

      // ---- Earth and planet ----
      ctx.fillStyle = tokens.blue;
      ctx.beginPath();
      ctx.arc(cx, cy, o(6), 0, Math.PI * 2);
      ctx.fill();
      if (playback.status === "playing") {
        ctx.shadowColor = hexToRgba(accent, 0.6);
        ctx.shadowBlur = u(12);
      }
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(body.x, body.y, o(6), 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      if (activeKey === "distance" || activeKey === "planet") {
        drawFocusRing(ctx, body.x, body.y, o(6) + u(5), accent, scale);
      }

      // Names. The corners outside the star circle are always free.
      const corner = (text: string, x: number, y: number, color: string, right = false) =>
        drawLabel(ctx, text, x, y, {
          bounds,
          color,
          align: right ? "right" : "left",
          font: tokens.fontHudSmall,
        });
      const bottom = skyH - u(9);
      corner(t("deferent"), u(4), u(10), deferentFocused ? tokens.textBright : tokens.textLabel);
      corner(t("epicycle"), u(4), u(25), tokens.amber);
      corner(t("direct"), skyW - u(4), u(10), tokens.cyan, true);
      corner(t("retrograde"), skyW - u(4), u(25), tokens.magenta, true);
      corner(t("earth"), u(4), bottom, tokens.blue);
      corner(t("stars"), skyW - u(4), bottom, tokens.textLabel, true);

      // ---- Distance against time ----
      for (const s of intervals) {
        const from = toGraph(s.from, 0).x;
        ctx.fillStyle = hexToRgba(tokens.magenta, activeKey === "retrograde" ? 0.32 : 0.16);
        ctx.fillRect(from, graphTop, toGraph(s.to, 0).x - from, graphH);
      }
      const { ticks: dTicks, step: dStep } = niceTicks(0, dMax, graphH > u(110) ? 4 : 2);
      const { ticks: dayTicks, step: dayStep } = niceTicks(0, span, graphW > u(380) ? 6 : 4);
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const tick of dTicks) {
        const { y } = toGraph(0, tick);
        ctx.moveTo(graphX, y);
        ctx.lineTo(graphX + graphW, y);
      }
      for (const tick of dayTicks) {
        const { x } = toGraph(tick, 0);
        ctx.moveTo(x, graphTop);
        ctx.lineTo(x, graphTop + graphH);
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(graphX, graphTop);
      ctx.lineTo(graphX, graphTop + graphH);
      ctx.lineTo(graphX + graphW, graphTop + graphH);
      ctx.stroke();

      const curve = (from: number, to: number, alpha: number) => {
        if (to <= from) return;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        const steps = Math.max(2, Math.ceil(((to - from) / span) * 480));
        for (let i = 0; i <= steps; i++) {
          const at = from + ((to - from) * i) / steps;
          const p = toGraph(at, epicycleState(model, at).distance);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      };
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "distance" ? 3 : 2);
      curve(0, day, 1);
      curve(day, span, 0.35);

      const here = toGraph(day, now.distance);
      const scrubFocused = activeKey === "scrub" || activeKey === "day";
      ctx.strokeStyle = scrubFocused ? tokens.cyan : tokens.axes;
      ctx.lineWidth = scrubFocused ? u(1.5) : 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(here.x, graphTop);
      ctx.lineTo(here.x, graphTop + graphH);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(here.x, here.y, u(4), 0, Math.PI * 2);
      ctx.fill();

      drawLabel(ctx, t("graphTitle"), graphX, graphTitleY + titleRow / 2, {
        bounds,
        color: activeKey === "distance" ? tokens.textBright : tokens.textDim,
        font: tokens.fontLabel,
      });
      for (const tick of dTicks) {
        drawLabel(ctx, formatTick(tick, dStep), graphX - u(6), toGraph(0, tick).y, {
          bounds,
          color: tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
      }
      const tickY = graphTop + graphH + tickRow / 2 + u(1);
      // The unit stands at the right end; a number that would touch it is left out.
      const unit = drawLabel(ctx, t("days"), graphX + graphW + u(12), tickY, {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
      for (const tick of dayTicks) {
        const { x } = toGraph(tick, 0);
        if (x > unit.x - u(20)) continue;
        drawLabel(ctx, formatTick(tick, dayStep), x, tickY, {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }

      // Measurement guidelines under the pointer.
      if (
        pointer &&
        pointer.x >= graphX &&
        pointer.x <= graphX + graphW &&
        pointer.y >= graphTitleY &&
        pointer.y <= graphTop + graphH
      ) {
        const at = ((pointer.x - graphX) / graphW) * span;
        const state = epicycleState(model, at);
        const p = toGraph(at, state.distance);
        const color = state.retrograde ? tokens.magenta : tokens.cyan;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(graphX, p.y);
        ctx.lineTo(p.x, p.y);
        ctx.lineTo(p.x, graphTop + graphH);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale };
        drawLabel(ctx, state.distance.toFixed(2), graphX - u(4), p.y, {
          ...plate,
          color,
          align: "right",
        });
        drawLabel(ctx, at.toFixed(0), p.x, graphTop + graphH - u(3), {
          ...plate,
          color: tokens.textBright,
          align: "center",
          baseline: "bottom",
        });
      }
    },
  });
  playbackRef.current = playback;

  const day = dayAt(playback.time);
  const now = epicycleState(model, day);
  const change = (next: Partial<EpicycleModel>) => {
    setModel((m) => ({ ...m, ...next }));
    setPlanet(null);
  };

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
          <SceneControls
            playback={playback}
            scrub
            scrubKey="scrub"
            note={t("speed", { days: Math.round(daysPerSecond) })}
            noteKey="speed"
          />
          <SceneReadout
            items={[
              { label: t("day"), value: day.toFixed(0), guideKey: "day" },
              {
                label: t("distance"),
                value: `${now.distance.toFixed(2)} R`,
                color: "var(--color-cyan)",
                guideKey: "distance",
              },
              {
                label: t("motion"),
                value: now.retrograde ? t("retrograde") : t("direct"),
                color: now.retrograde ? "var(--color-magenta)" : "var(--color-cyan)",
                guideKey: "motion",
              },
              {
                label: t("backDays"),
                value: `${backDays.toFixed(0)} / ${loop.toFixed(0)}`,
                color: "var(--color-magenta)",
                guideKey: "retrograde",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div
            role="group"
            aria-label={t("planet")}
            className="figure-link flex flex-wrap items-center gap-2"
            {...planetLink}
          >
            {PLANETS.map((p) => (
              <Button
                key={p}
                active={planet === p}
                onClick={() => {
                  setModel(planetModel(p));
                  setPlanet(p);
                }}
              >
                {t(p)}
              </Button>
            ))}
          </div>
          <SceneSlider
            label={t("ratio")}
            guideKey="ratio"
            value={model.ratio}
            min={0.05}
            max={0.9}
            step={0.01}
            onChange={(ratio) => change({ ratio })}
            display={model.ratio.toFixed(2)}
          />
          <SceneSlider
            label={t("loops")}
            guideKey="loops"
            value={model.loopsPerTrip}
            min={0.5}
            max={30}
            step={0.1}
            onChange={(loopsPerTrip) => change({ loopsPerTrip })}
            display={model.loopsPerTrip.toFixed(2)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
