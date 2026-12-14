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
  PLANET_ORBITS,
  earthCentred,
  lineOfSight,
  loopDays,
  outerPlanetModel,
  retrogradeDays,
  sunCentred,
  type Point,
} from "@/lib/physics/epicycle";

const RUN_SECONDS = 18;
/** The run is this many times the retrograde stretch, with the opposition in the middle. */
const WINDOW = 3;
const PLANETS = ["mars", "jupiter", "saturn"] as const;
const ORIGIN: Point = { x: 0, y: 0 };
const A_MIN = 1.2;
const A_MAX = 10;

const degrees = (rad: number) => (rad * 180) / Math.PI;
/** An angle in degrees as text, with a true minus sign and no "−0". */
const signed = (value: number, digits: number) => {
  const text = value.toFixed(digits);
  return (Number(text) === 0 ? text.replace("-", "") : text.replace("-", "−")) + "°";
};

/**
 * One outer planet in two models at the same moment: riding an epicycle round
 * the Earth, and circling the Sun like the Earth does. The two lines of sight
 * stay parallel, so the sky looks the same in both.
 */
export function EpicycleEquivalenceScene() {
  const t = useTranslations("scenes.epicycleEquivalence");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.82,
    maxHeight: 560,
    minHeight: 390,
    initialWidth: 600,
    fullView: "fill",
  });
  const [a, setA] = useState<number>(PLANET_ORBITS.mars.a);
  const playbackRef = useRef<ScenePlayback | null>(null);
  const { props: planetLink } = useFigureLinkTarget("planet", "scene");

  const model = outerPlanetModel(a);
  const loop = loopDays(model);
  const back = retrogradeDays(model);
  const span = WINDOW * back;
  /** Days from the opposition at a moment of the run. */
  const dayAt = (seconds: number) => (seconds / RUN_SECONDS - 0.5) * span;
  const earthView = (day: number) => degrees(lineOfSight(ORIGIN, earthCentred(a, day).planet));
  const sunView = (day: number) => {
    const { earth, planet } = sunCentred(a, day);
    return degrees(lineOfSight(earth, planet));
  };
  const isBack = (day: number) => Math.abs(day) < back / 2;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout: names, two panels of equal size, then the graph ----
  const nameY = u(12);
  const legendY = u(30);
  const panelTop = u(42);
  const panelW = width / 2;
  const graphTitleH = u(24);
  const tickRow = u(24);
  const graphBlock = Math.max(u(140), (height - panelTop) * 0.4);
  const panelH = height - panelTop - graphBlock;
  const cy = panelTop + panelH / 2;
  const centres = [panelW / 2, panelW * 1.5];
  const reach = Math.min(panelW, panelH) / 2 - u(8);
  const o = (n: number) => n * Math.min(2.2, Math.max(scale, reach / 140));
  /** Pixels per AU, the same in both panels. */
  const AU = reach / (a + 1);
  // The opposition is drawn straight up.
  const place = (panel: 0 | 1, p: Point) => ({ x: centres[panel] - AU * p.y, y: cy - AU * p.x });

  const graphX = u(46);
  const graphW = width - graphX - u(20);
  const graphTop = panelTop + panelH + graphTitleH;
  const graphH = height - tickRow - graphTop;
  let limit = 0;
  for (let i = 0; i <= 40; i++) {
    limit = Math.max(limit, Math.abs(sunView((i / 40 - 0.5) * span)));
  }
  limit *= 1.15;
  const toGraph = (day: number, deg: number) => ({
    x: graphX + (day / span + 0.5) * graphW,
    y: graphTop + graphH / 2 - (deg / limit) * (graphH / 2),
  });

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (py < panelTop + panelH) {
      const panel = px < panelW ? 0 : 1;
      const now = dayAt(playbackRef.current?.getTime() ?? 0);
      const planet = panel === 0 ? earthCentred(a, now).planet : sunCentred(a, now).planet;
      const at = place(panel, planet);
      if (Math.hypot(px - at.x, py - at.y) <= u(16)) return "planet";
      if (Math.abs(Math.hypot(px - centres[panel], py - cy) - AU * a) <= u(8)) return "orbit";
      return panel === 0 ? "earthView" : "sunView";
    }
    if (px < graphX || px > graphX + graphW || py > graphTop + graphH) return null;
    const day = ((px - graphX) / graphW - 0.5) * span;
    if (Math.abs(py - toGraph(day, sunView(day)).y) <= u(9)) return "earthView";
    return isBack(day) ? "retrograde" : "motion";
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
      const geo = earthCentred(a, day);
      const helio = sunCentred(a, day);
      const accent = isBack(day) ? tokens.magenta : tokens.cyan;

      const circle = (at: Point, r: number, color: string, w: number) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.arc(at.x, at.y, r, 0, Math.PI * 2);
        ctx.stroke();
      };
      const dot = (at: Point, r: number, color: string) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(at.x, at.y, r, 0, Math.PI * 2);
        ctx.fill();
      };
      /** Path of the planet so far, for the panel's own frame. */
      const trail = (panel: 0 | 1, where: (d: number) => Point) => {
        const from = -span / 2;
        ctx.lineWidth = u(2);
        const edges = [from, -back / 2, back / 2, span / 2];
        for (let part = 0; part < 3; part++) {
          const end = Math.min(edges[part + 1], day);
          if (end <= edges[part]) continue;
          ctx.strokeStyle = part === 1 ? tokens.magenta : tokens.cyan;
          ctx.beginPath();
          for (let i = 0; i <= 60; i++) {
            const p = place(panel, where(edges[part] + ((end - edges[part]) * i) / 60));
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
      };
      /** From the Earth through the planet and on to the edge of the panel. */
      const sight = (panel: 0 | 1, from: Point, to: Point, focused: boolean) => {
        const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
        const far = (panelW + panelH) / length;
        ctx.save();
        ctx.beginPath();
        ctx.rect(panel * panelW + u(2), panelTop, panelW - u(4), panelH);
        ctx.clip();
        ctx.strokeStyle = accent;
        ctx.lineWidth = u(focused ? 3 : 1.75);
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
        ctx.setLineDash([u(4), u(4)]);
        ctx.lineWidth = u(focused ? 2 : 1);
        ctx.beginPath();
        ctx.moveTo(to.x, to.y);
        ctx.lineTo(to.x + (to.x - from.x) * far, to.y + (to.y - from.y) * far);
        ctx.stroke();
        ctx.restore();
      };

      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(panelW, panelTop);
      ctx.lineTo(panelW, panelTop + panelH);
      ctx.stroke();

      const orbitFocused = activeKey === "orbit";
      const orbitColor = orbitFocused ? tokens.textBright : tokens.axes;
      const orbitWidth = u(orbitFocused ? 2 : 1);

      // ---- Left: the Earth at rest, the planet on an epicycle ----
      {
        const earth = place(0, ORIGIN);
        const sun = place(0, geo.sun);
        const centre = place(0, geo.centre);
        const planet = place(0, geo.planet);
        circle(earth, AU, hexToRgba(tokens.amber, 0.45), 1);
        circle(earth, AU * a, orbitColor, orbitWidth);
        circle(centre, AU, tokens.textDim, u(1.25));
        // The arm of the epicycle and the direction of the Sun are parallel.
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.moveTo(earth.x, earth.y);
        ctx.lineTo(sun.x, sun.y);
        ctx.moveTo(centre.x, centre.y);
        ctx.lineTo(planet.x, planet.y);
        ctx.stroke();
        trail(0, (d) => earthCentred(a, d).planet);
        sight(0, earth, planet, activeKey === "earthView");
        dot(sun, o(5), tokens.amber);
        dot(earth, o(4.5), tokens.blue);
        dot(planet, o(4.5), accent);
        if (activeKey === "planet") {
          drawFocusRing(ctx, planet.x, planet.y, o(4.5) + u(5), accent, scale);
        }
      }

      // ---- Right: the Sun at rest, the Earth and the planet circling it ----
      {
        const sun = place(1, ORIGIN);
        const earth = place(1, helio.earth);
        const planet = place(1, helio.planet);
        circle(sun, AU, hexToRgba(tokens.blue, 0.6), 1);
        circle(sun, AU * a, orbitColor, orbitWidth);
        trail(1, (d) => sunCentred(a, d).planet);
        sight(1, earth, planet, activeKey === "sunView");
        dot(sun, o(5), tokens.amber);
        dot(earth, o(4.5), tokens.blue);
        dot(planet, o(4.5), accent);
        if (activeKey === "planet") {
          drawFocusRing(ctx, planet.x, planet.y, o(4.5) + u(5), accent, scale);
        }
      }

      drawLabel(ctx, t("earthCentred"), centres[0], nameY, {
        bounds,
        color: activeKey === "earthView" ? tokens.textBright : tokens.textDim,
        align: "center",
        font: tokens.fontLabel,
      });
      drawLabel(ctx, t("sunCentred"), centres[1], nameY, {
        bounds,
        color: activeKey === "sunView" ? tokens.textBright : tokens.textDim,
        align: "center",
        font: tokens.fontLabel,
      });
      // One colour key for both panels.
      const names: [string, string][] = [
        [t("sun"), tokens.amber],
        [t("earth"), tokens.blue],
        [t("planetName"), accent],
      ];
      ctx.font = tokens.fontHudSmall;
      const widths = names.map(([name]) => ctx.measureText(name).width + u(12));
      const gap = u(16);
      let keyX = (width - widths.reduce((sum, w) => sum + w, 0) - 2 * gap) / 2;
      names.forEach(([name, color], i) => {
        dot({ x: keyX + u(4), y: legendY }, u(4), color);
        drawLabel(ctx, name, keyX + u(12), legendY, {
          bounds,
          color: tokens.textLabel,
          font: tokens.fontHudSmall,
        });
        keyX += widths[i] + gap;
      });

      // ---- Direction among the stars against time ----
      const left = toGraph(-back / 2, 0).x;
      ctx.fillStyle = hexToRgba(tokens.magenta, activeKey === "retrograde" ? 0.32 : 0.16);
      ctx.fillRect(left, graphTop, toGraph(back / 2, 0).x - left, graphH);
      const { ticks: degTicks, step: degStep } = niceTicks(-limit, limit, graphH > u(110) ? 5 : 3);
      const { ticks: dayTicks, step: dayStep } = niceTicks(-span / 2, span / 2, graphW > u(380) ? 8 : 4);
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const tick of degTicks) {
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

      // Two curves, one on the other: the Earth-centred one is the wide pale
      // band, the Sun-centred one the thin line inside it.
      const curve = (f: (d: number) => number, color: string, w: number, from: number, to: number) => {
        if (to <= from) return;
        ctx.strokeStyle = color;
        ctx.lineWidth = w;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const d = from + ((to - from) * i) / 120;
          const p = toGraph(d, f(d));
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      };
      const bandAlpha = activeKey === "earthView" ? 0.65 : 0.35;
      curve(earthView, hexToRgba(tokens.cyan, bandAlpha), u(8), -span / 2, day);
      curve(sunView, hexToRgba(tokens.textDim, 0.4), u(1), -span / 2, span / 2);
      curve(sunView, tokens.textBright, u(activeKey === "sunView" ? 2.5 : 1.5), -span / 2, day);

      const here = toGraph(day, sunView(day));
      const scrubFocused = activeKey === "scrub" || activeKey === "day";
      ctx.strokeStyle = scrubFocused ? tokens.cyan : tokens.axes;
      ctx.lineWidth = scrubFocused ? u(1.5) : 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(here.x, graphTop);
      ctx.lineTo(here.x, graphTop + graphH);
      ctx.stroke();
      ctx.setLineDash([]);
      dot(here, u(4), accent);

      drawLabel(ctx, t("graphTitle"), graphX, graphTop - graphTitleH / 2, {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
      });
      for (const tick of degTicks) {
        drawLabel(ctx, formatTick(tick, degStep).replace("-", "−") + "°", graphX - u(6), toGraph(0, tick).y, {
          bounds,
          color: tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
      }
      const tickY = graphTop + graphH + tickRow / 2 + u(1);
      const unit = drawLabel(ctx, t("days"), graphX + graphW + u(14), tickY, {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
      for (const tick of dayTicks) {
        const { x } = toGraph(tick, 0);
        if (x > unit.x - u(18)) continue;
        drawLabel(ctx, formatTick(tick, dayStep).replace("-", "−"), x, tickY, {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }

      if (
        pointer &&
        pointer.x >= graphX &&
        pointer.x <= graphX + graphW &&
        pointer.y >= graphTop &&
        pointer.y <= graphTop + graphH
      ) {
        const at = ((pointer.x - graphX) / graphW - 0.5) * span;
        const value = sunView(at);
        const p = toGraph(at, value);
        const color = isBack(at) ? tokens.magenta : tokens.cyan;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(graphX, p.y);
        ctx.lineTo(p.x, p.y);
        ctx.lineTo(p.x, graphTop + graphH);
        ctx.stroke();
        ctx.setLineDash([]);
        dot(p, u(5), tokens.bg1);
        circle(p, u(5), color, u(2));
        const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale };
        drawLabel(ctx, signed(value, 1), graphX - u(4), p.y, { ...plate, color, align: "right" });
        drawLabel(ctx, at.toFixed(0).replace("-", "−"), p.x, graphTop + graphH - u(3), {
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
  const backwards = isBack(day);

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
                label: t("day"),
                value: day.toFixed(0).replace(/^-0$/, "0").replace("-", "−"),
                guideKey: "day",
              },
              {
                label: t("earthCentred"),
                value: signed(earthView(day), 2),
                color: "var(--color-cyan)",
                guideKey: "earthView",
              },
              { label: t("sunCentred"), value: signed(sunView(day), 2), guideKey: "sunView" },
              {
                label: t("motion"),
                value: backwards ? t("retrograde") : t("direct"),
                color: backwards ? "var(--color-magenta)" : "var(--color-cyan)",
                guideKey: "motion",
              },
              {
                label: t("backDays"),
                value: `${back.toFixed(0)} / ${loop.toFixed(0)}`,
                color: "var(--color-magenta)",
                guideKey: "retrograde",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div
            role="group"
            aria-label={t("planetName")}
            className="figure-link flex flex-wrap items-center gap-2"
            {...planetLink}
          >
            {PLANETS.map((p) => (
              <Button key={p} active={a === PLANET_ORBITS[p].a} onClick={() => setA(PLANET_ORBITS[p].a)}>
                {t(p)}
              </Button>
            ))}
          </div>
          <SceneSlider
            label={t("orbit")}
            guideKey="orbit"
            value={a}
            min={A_MIN}
            max={A_MAX}
            step={0.05}
            onChange={setA}
            display={`${a.toFixed(2)} AU`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
