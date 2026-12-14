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
import { focalState, orbitShape, type FocalOrbit, type FocalState } from "@/lib/physics/focus-reflection";

/** Distances in million km and periods in days, from NASA's fact sheets. */
const BODIES = {
  earth: { nearest: 147.095, farthest: 152.1, period: 365.256 },
  mars: { nearest: 206.65, farthest: 249.261, period: 686.98 },
  mercury: { nearest: 46.0, farthest: 69.818, period: 87.969 },
  pluto: { nearest: 4434.987, farthest: 7304.326, period: 90560 },
  // Perihelion 0.587 AU and semi-major axis 17.94 AU; period 76.1 years.
  halley: { nearest: 86, farthest: 5280, period: 76.1 * 365.25 },
} as const satisfies Record<string, FocalOrbit>;
type Body = keyof typeof BODIES;
const BODY_KEYS = Object.keys(BODIES) as Body[];

const DAYS_PER_YEAR = 365.25;
/** Periods longer than this are shown in years. */
const YEARS_FROM = 1000;
/** Every orbit is played in this many seconds. */
const RUN = 10;
const HEIGHT = 420;
/** Below this width the orbit sits above the graph instead of beside it. */
const STACK_BELOW = 520;
const SAMPLES = 400;

const FOCI = ["sun", "empty"] as const;
type Focus = (typeof FOCI)[number];
type Graph = "distance" | "turning";

const valueOf = (s: FocalState, focus: Focus, graph: Graph) =>
  graph === "distance"
    ? focus === "sun"
      ? s.fromSun
      : s.fromEmpty
    : focus === "sun"
      ? s.turnSun
      : s.turnEmpty;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * One trip round the Sun, true to shape, with the Sun at one focus and
 * nothing at the other, beside a graph of the distance from both (or of the
 * rate of turning seen from both) against time.
 */
export function FocusOrbitScene() {
  const t = useTranslations("scenes.focusOrbit");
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
  const [body, setBody] = useState<Body>("mars");
  const [graph, setGraph] = useState<Graph>("distance");

  const orbit: FocalOrbit = BODIES[body];
  const { a, e } = orbitShape(orbit);
  const inYears = orbit.period > YEARS_FROM;
  const period = inYears ? orbit.period / DAYS_PER_YEAR : orbit.period;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout ----
  const stacked = width < STACK_BELOW * scale;
  const titleRow = u(26);
  const tickRow = u(24);
  const view = stacked
    ? { left: u(20), right: width - u(20), top: u(14), bottom: height * 0.5 }
    : { left: u(16), right: width * 0.42, top: u(14), bottom: height - u(14) };
  const plot = {
    left: stacked ? u(50) : view.right + u(72),
    right: width - u(20),
    top: (stacked ? view.bottom + u(8) : 0) + titleRow,
    bottom: height - tickRow,
  };
  const plotW = plot.right - plot.left;
  const plotH = plot.bottom - plot.top;

  // Orbit: centred in its view, in units of a.
  const centre = { x: (view.left + view.right) / 2, y: (view.top + view.bottom) / 2 };
  const pxPerA = Math.min(
    (view.right - view.left) / 2,
    (view.bottom - view.top) / 2 / Math.sqrt(1 - e * e),
  );
  const toPx = (x: number) => centre.x + x * pxPerA;
  const toPy = (y: number) => centre.y - y * pxPerA;
  const sunX = toPx(e);
  const emptyX = toPx(-e);

  // Graph: the axis starts at zero, so a nearly round orbit looks flat.
  const yMax = valueOf(focalState(orbit, graph === "distance" ? 0.5 : 0), "sun", graph) * 1.12;
  const toX = (fraction: number) => plot.left + fraction * plotW;
  const toY = (value: number) => plot.bottom - (value / yMax) * plotH;
  const inPlot = (px: number, py: number) =>
    px >= plot.left && px <= plot.right && py >= plot.top - u(6) && py <= plot.bottom;

  const getTimeRef = useRef<() => number>(() => 0);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(10);
    if (inPlot(px, py)) {
      const at = focalState(orbit, (px - plot.left) / plotW);
      const near = FOCI.map((key) => ({
        key,
        gap: Math.abs(py - toY(valueOf(at, key, graph))),
      })).sort((p, q) => p.gap - q.gap)[0]!;
      return near.gap <= reach ? near.key : "graph";
    }
    if (px > view.right + u(10) && !stacked) return null;
    if (py > view.bottom + u(6)) return null;
    const now = focalState(orbit, getTimeRef.current() / RUN);
    if (Math.hypot(px - toPx(now.x), py - toPy(now.y)) <= reach) return "time";
    if (Math.hypot(px - sunX, py - centre.y) <= reach) return "sun";
    if (Math.hypot(px - emptyX, py - centre.y) <= reach) return "empty";
    if (Math.abs(py - centre.y) <= u(6) && px > emptyX && px < sunX) return "gap";
    return "sum";
  });
  const focusKey = FOCI.find((key) => key === activeKey) ?? null;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const colors: Record<Focus, string> = { sun: tokens.amber, empty: tokens.cyan };
      const fade = (key: Focus) => (focusKey && focusKey !== key ? 0.35 : 1);
      const now = focalState(orbit, time / RUN);
      const planet = { x: toPx(now.x), y: toPy(now.y) };

      // ---- The orbit ----
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(toPx(-1), centre.y);
      ctx.lineTo(toPx(1), centre.y);
      ctx.stroke();
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.ellipse(centre.x, centre.y, pxPerA, pxPerA * Math.sqrt(1 - e * e), 0, 0, Math.PI * 2);
      ctx.stroke();

      // Lines from the planet to both foci
      for (const key of FOCI) {
        const on = activeKey === key || activeKey === "sum";
        ctx.strokeStyle = hexToRgba(colors[key], fade(key));
        ctx.lineWidth = u(on ? 3 : 1.75);
        ctx.setLineDash(key === "empty" ? [u(5), u(4)] : []);
        ctx.beginPath();
        ctx.moveTo(planet.x, planet.y);
        ctx.lineTo(key === "sun" ? sunX : emptyX, centre.y);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      if (activeKey === "gap") {
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(3);
        ctx.beginPath();
        ctx.moveTo(emptyX, centre.y);
        ctx.lineTo(sunX, centre.y);
        ctx.stroke();
      }

      // The Sun, and a ring where nothing is
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(sunX, centre.y, o(4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(emptyX, centre.y, o(4.5), 0, Math.PI * 2);
      ctx.stroke();
      if (focusKey) {
        drawFocusRing(
          ctx,
          focusKey === "sun" ? sunX : emptyX,
          centre.y,
          o(4.5) + u(6),
          colors[focusKey],
          scale,
        );
      }

      // Names below the foci. Close foci: the names point away from each other.
      const apart = sunX - emptyX > u(150);
      const name = {
        bounds,
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale,
        baseline: "top",
        direction: "inherit",
      } as const;
      const nameY = centre.y + o(4.5) + u(7);
      drawLabel(ctx, t("sunName"), sunX + (apart ? 0 : u(2)), nameY, {
        ...name,
        color: tokens.amber,
        align: apart ? "center" : "left",
      });
      drawLabel(ctx, t("emptyName"), emptyX - (apart ? 0 : u(2)), nameY, {
        ...name,
        color: tokens.cyan,
        align: apart ? "center" : "right",
      });

      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(planet.x, planet.y, o(5), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === "time" || activeKey === "scrub" || activeKey === "body") {
        drawFocusRing(ctx, planet.x, planet.y, o(5) + u(5), tokens.textBright, scale);
      }

      // ---- The graph ----
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const yAxis = niceTicks(0, yMax, plotH > u(220) ? 5 : 3);
      const xAxis = niceTicks(0, period, plotW > u(300) ? 5 : 4);
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const tick of yAxis.ticks) {
        if (tick === 0) continue;
        ctx.moveTo(plot.left, toY(tick));
        ctx.lineTo(plot.right, toY(tick));
      }
      ctx.stroke();
      ctx.strokeStyle = activeKey === "graph" ? tokens.cyan : tokens.axes;
      ctx.lineWidth = activeKey === "graph" ? u(2) : 1;
      ctx.beginPath();
      ctx.moveTo(plot.left, plot.top);
      ctx.lineTo(plot.left, plot.bottom);
      ctx.lineTo(plot.right, plot.bottom);
      for (const tick of xAxis.ticks) {
        ctx.moveTo(toX(tick / period), plot.bottom);
        ctx.lineTo(toX(tick / period), plot.bottom + u(4));
      }
      ctx.stroke();
      for (const tick of yAxis.ticks) {
        drawLabel(ctx, formatTick(tick, yAxis.step), plot.left - u(6), toY(tick), {
          ...small,
          align: "right",
        });
      }
      for (const tick of xAxis.ticks) {
        drawLabel(
          ctx,
          formatTick(tick, xAxis.step),
          toX(tick / period),
          plot.bottom + tickRow * 0.6,
          { ...small, align: "center" },
        );
      }

      // Steady turning would be a level line at 1.
      if (graph === "turning") {
        ctx.strokeStyle = tokens.textLabel;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(2), u(4)]);
        ctx.beginPath();
        ctx.moveTo(plot.left, toY(1));
        ctx.lineTo(plot.right, toY(1));
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Steps get closer towards the nearest point, where the curves are steep.
      const curve = Array.from({ length: SAMPLES + 1 }, (_, i) => {
        const s = i / SAMPLES;
        const fraction = s - Math.sin(2 * Math.PI * s) / (2 * Math.PI);
        return { fraction, state: focalState(orbit, fraction) };
      });
      for (const key of ["empty", "sun"] as const) {
        ctx.strokeStyle = hexToRgba(colors[key], fade(key));
        ctx.lineWidth = u(focusKey === key || activeKey === "sum" ? 3 : 2);
        ctx.setLineDash(key === "empty" ? [u(5), u(4)] : []);
        ctx.beginPath();
        curve.forEach(({ fraction, state }, i) => {
          const y = toY(valueOf(state, key, graph));
          if (i === 0) ctx.moveTo(toX(fraction), y);
          else ctx.lineTo(toX(fraction), y);
        });
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Now
      const cursorX = toX(time / RUN);
      const cursorOn = activeKey === "scrub" || activeKey === "time";
      ctx.strokeStyle = cursorOn ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(cursorOn ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(cursorX, plot.top);
      ctx.lineTo(cursorX, plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const key of ["empty", "sun"] as const) {
        ctx.fillStyle = hexToRgba(colors[key], fade(key));
        ctx.beginPath();
        ctx.arc(cursorX, toY(valueOf(now, key, graph)), u(4), 0, Math.PI * 2);
        ctx.fill();
      }

      drawLabel(
        ctx,
        t(`${graph}.${inYears ? "years" : "days"}`),
        stacked ? u(8) : plot.left - u(40),
        plot.top - titleRow / 2 - u(2),
        { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" },
      );

      // Measurement at the pointer
      if (pointer && focusKey && inPlot(pointer.x, pointer.y)) {
        const fraction = (pointer.x - plot.left) / plotW;
        const value = valueOf(focalState(orbit, fraction), focusKey, graph);
        const y = toY(value);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(plot.left, y);
        ctx.lineTo(pointer.x, y);
        ctx.lineTo(pointer.x, plot.bottom);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = colors[focusKey];
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
        drawLabel(ctx, format(value), plot.left - u(2), y, {
          ...plate,
          color: colors[focusKey],
          align: "right",
        });
        drawLabel(
          ctx,
          (fraction * period).toFixed(period < 100 ? 1 : 0),
          pointer.x,
          plot.bottom + tickRow * 0.6,
          { ...plate, color: tokens.textBright, align: "center" },
        );
      }
    },
  });
  getTimeRef.current = playback.getTime;

  const digits = a < 1000 ? 1 : 0;
  function format(value: number): string {
    return graph === "distance" ? value.toFixed(digits) : `×${value.toFixed(value < 10 ? 3 : 1)}`;
  }
  const millions = (value: number) => t("millionKm", { value: value.toFixed(digits) });

  const fraction = playback.getTime() / RUN;
  const now = focalState(orbit, fraction);
  const shown = (focus: Focus) => {
    const value = valueOf(now, focus, graph);
    return graph === "distance" ? millions(value) : format(value);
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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              {
                label: t("sun"),
                value: <bdi>{shown("sun")}</bdi>,
                color: "var(--color-amber)",
                guideKey: "sun",
              },
              {
                label: t("empty"),
                value: <bdi>{shown("empty")}</bdi>,
                color: "var(--color-cyan)",
                guideKey: "empty",
              },
              { label: t("sum"), value: <bdi>{millions(2 * a)}</bdi>, guideKey: "sum" },
              { label: t("gap"), value: <bdi>{millions(2 * a * e)}</bdi>, guideKey: "gap" },
              {
                label: t("time"),
                value: (
                  <bdi>
                    {t(inYears ? "yearsValue" : "daysValue", {
                      value: (fraction * period).toFixed(inYears ? 1 : 0),
                    })}
                  </bdi>
                ),
                guideKey: "time",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="body">
            {BODY_KEYS.map((key) => (
              <Button key={key} active={body === key} aria-pressed={body === key} onClick={() => setBody(key)}>
                {t(`bodies.${key}`)}
              </Button>
            ))}
          </LinkedRow>
          <LinkedRow guideKey="graph">
            {(["distance", "turning"] as const).map((key) => (
              <Button key={key} active={graph === key} aria-pressed={graph === key} onClick={() => setGraph(key)}>
                {t(`graphs.${key}`)}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
