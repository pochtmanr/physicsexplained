"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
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
  drawArrow,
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
import { drawDot, drawMeasurement, type PlotView } from "@/components/physics/kinetic-energy-plot";
import { peakHeight, range, timeOfFlight, trajectory, type Vec2 } from "@/lib/physics/projectile";
import {
  DRAG_BALLS,
  bestDragAngle,
  descentAngle,
  dragFlight,
  dragRange,
  dragToWeight,
  stateAtTime,
  vacuumState,
  type DragBallKey,
} from "@/lib/physics/projectile-drag";

const BALL_KEYS = Object.keys(DRAG_BALLS) as DragBallKey[];
/** Lengths an axis can have, m. */
const AXES = [25, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400];
const axisFor = (needed: number) => AXES.find((a) => a >= needed) ?? needed;
/** Wide enough for the picture and the graph side by side. */
const BESIDE = { width: 820, aspect: 1.7 };

const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (angle: number) => (angle * 180) / Math.PI;

function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/** Both flights at one launch angle. */
function launch(key: DragBallKey, angleDeg: number) {
  const { speed, terminal } = DRAG_BALLS[key];
  const angle = rad(angleDeg);
  const flight = dragFlight(speed, angle, terminal);
  const landing = flight[flight.length - 1];
  const freeTime = timeOfFlight(speed, angle);
  return {
    flight,
    landing,
    descent: descentAngle(flight),
    freePath: trajectory(speed, angle, 80),
    freeRange: range(speed, angle),
    duration: Math.max(freeTime, landing.t),
  };
}

/**
 * FIG.02d — one throw made twice, through air and without it. Both balls leave
 * together at the speed typical of the ball. The graph gives the range at
 * every launch angle, so the best angle can be seen to fall below 45°.
 */
export function ProjectileDragScene() {
  const t = useTranslations("scenes.projectileDrag");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.78,
    maxHeight: 500,
    // Room for both parts, one above the other, on a phone.
    minHeight: 420,
    initialWidth: 640,
    fullView: "fill",
  });
  const [ball, setBall] = useState<DragBallKey>("baseball");
  const [angleDeg, setAngleDeg] = useState(45);
  const { speed, terminal } = DRAG_BALLS[ball];
  const angle = rad(angleDeg);

  /** The two curves of range against angle; they do not depend on the chosen angle. */
  const curves = useMemo(() => {
    const degrees = Array.from({ length: 61 }, (_, i) => i * 1.5);
    const best = bestDragAngle(speed, terminal);
    return {
      air: degrees.map((d) => ({ x: d, y: dragRange(speed, rad(d), terminal) })),
      free: degrees.map((d) => ({ x: d, y: Math.max(0, range(speed, rad(d))) })),
      best: deg(best),
      farthest: dragRange(speed, best, terminal),
      freeFarthest: range(speed, Math.PI / 4),
    };
  }, [speed, terminal]);
  const shot = useMemo(() => launch(ball, angleDeg), [ball, angleDeg]);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout: the flight above the graph, or beside it when there is room ----
  const beside = width > BESIDE.width * scale && width > BESIDE.aspect * height;
  const padL = u(40);
  const padR = u(24);
  const titleRow = u(28);
  const tickRow = u(28);
  const split = beside ? width * 0.56 : height * 0.54;
  const sky = {
    left: padL,
    right: beside ? split - padR : width - padR,
    top: titleRow,
    bottom: (beside ? height : split) - tickRow,
  };
  const skyW = sky.right - sky.left;
  const skyH = sky.bottom - sky.top;
  // A metre is equally long both ways. The farthest and the highest throw
  // without air both fit, so the picture does not rescale with the angle.
  const highest = peakHeight(speed, Math.PI / 2);
  const worldX = axisFor(Math.max(curves.freeFarthest * 1.04, highest * 1.06 * (skyW / skyH)));
  const perMetre = skyW / worldX;
  const toX = (x: number) => sky.left + x * perMetre;
  const toY = (y: number) => sky.bottom - y * perMetre;

  const rangeAxis = axisFor(curves.freeFarthest * 1.2);
  const left = beside ? split + padL : padL;
  const graphTop = (beside ? 0 : split) + titleRow;
  const graph: PlotView = {
    rect: { left, right: width - padR, top: graphTop, bottom: height - tickRow },
    bounds: { width, height },
    toX: (d) => left + (d / 90) * (width - padR - left),
    toY: (m) => height - tickRow - (m / rangeAxis) * (height - tickRow - graphTop),
  };
  const inGraph = (x: number, y: number) =>
    x >= graph.rect.left && x <= graph.rect.right && y >= graph.rect.top && y <= graph.rect.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const near = (px: number, py: number, reach = 10) => Math.hypot(x - px, y - py) <= u(reach);
    const nearPath = (path: readonly Vec2[]) => path.some((p) => near(toX(p.x), toY(p.y), 8));
    if (inGraph(x, y)) {
      if (near(graph.toX(curves.best), graph.toY(curves.farthest))) return "best";
      if (near(graph.toX(angleDeg), graph.toY(shot.freeRange))) return "freeRange";
      return "range";
    }
    if (near(toX(0), toY(0), 30)) return "angle";
    if (near(toX(shot.landing.x), toY(0), 12)) return "descent";
    if (nearPath(shot.flight)) return "range";
    return nearPath(shot.freePath) ? "freeRange" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: shot.duration,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const title = {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      } as const;
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      const trace = (
        points: readonly Vec2[],
        x: (n: number) => number,
        y: (n: number) => number,
        color: string,
        lineWidth: number,
        dash: number[] = [],
      ) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.setLineDash(dash);
        ctx.beginPath();
        points.forEach((p, i) =>
          i === 0 ? ctx.moveTo(x(p.x), y(p.y)) : ctx.lineTo(x(p.x), y(p.y)),
        );
        ctx.stroke();
        ctx.setLineDash([]);
      };
      const dashed = [u(4), u(4)];
      const freeOn = activeKey === "freeRange";
      const freeColor = freeOn ? tokens.textBright : tokens.textLabel;

      // ---- The flight: grid and ground ----
      const across = niceTicks(0, worldX, skyW > u(420) ? 6 : 4);
      const up = niceTicks(0, skyH / perMetre, skyH > u(260) ? 4 : 2);
      ctx.lineWidth = 1;
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
      for (const m of up.ticks) if (m > 0) line(sky.left, toY(m), sky.right, toY(m));
      ctx.strokeStyle = tokens.axes;
      line(sky.left, sky.bottom, sky.right, sky.bottom);
      for (const m of up.ticks) {
        drawLabel(ctx, formatTick(m, up.step), sky.left - u(6), toY(m), { ...small, align: "right" });
      }
      const lastAcross = across.ticks[across.ticks.length - 1];
      for (const m of across.ticks) {
        line(toX(m), sky.bottom, toX(m), sky.bottom + u(4));
        const text = formatTick(m, across.step);
        drawLabel(ctx, m === lastAcross ? `${text} m` : text, toX(m), sky.bottom + u(15), {
          ...small,
          align: "center",
        });
      }
      drawLabel(ctx, t("flightTitle"), u(6), u(13), title);

      // ---- The flight: both paths, and both balls at this moment ----
      trace(shot.freePath, toX, toY, freeColor, u(freeOn ? 2.5 : 1.5), dashed);
      if (activeKey === "best") {
        trace(dragFlight(speed, rad(curves.best), terminal), toX, toY, tokens.magenta, u(2));
      }
      trace(shot.flight, toX, toY, tokens.cyan, u(activeKey === "range" ? 3.5 : 2.5));
      drawArrow(
        ctx,
        toX(0),
        toY(0),
        toX(0) + u(34) * Math.cos(angle),
        toY(0) - u(34) * Math.sin(angle),
        tokens.amber,
        u(activeKey === "angle" ? 4 : 2.5),
        u(9),
      );
      const free = vacuumState(speed, angle, time);
      const air = stateAtTime(shot.flight, time);
      ctx.strokeStyle = freeColor;
      ctx.fillStyle = tokens.bg1;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(toX(free.x), toY(free.y), u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawDot(ctx, toX(air.x), toY(air.y), u(5), tokens.cyan);
      if (activeKey === "descent") {
        drawFocusRing(ctx, toX(shot.landing.x), toY(0), u(10), tokens.cyan, scale);
      }

      // ---- Range against angle ----
      const { rect } = graph;
      const metres = niceTicks(0, rangeAxis, rect.bottom - rect.top > u(260) ? 5 : 3);
      ctx.lineWidth = 1;
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
      for (const m of metres.ticks) {
        if (m > 0) line(rect.left, graph.toY(m), rect.right, graph.toY(m));
      }
      ctx.strokeStyle = tokens.axes;
      line(rect.left, rect.top, rect.left, rect.bottom);
      line(rect.left, rect.bottom, rect.right, rect.bottom);
      for (const m of metres.ticks) {
        drawLabel(ctx, formatTick(m, metres.step), rect.left - u(6), graph.toY(m), {
          ...small,
          align: "right",
        });
      }
      for (let d = 0; d <= 90; d += 15) {
        line(graph.toX(d), rect.bottom, graph.toX(d), rect.bottom + u(4));
        drawLabel(ctx, `${d}°`, graph.toX(d), rect.bottom + u(15), { ...small, align: "center" });
      }
      // 45°, the best angle without air
      ctx.strokeStyle = hexToRgba(tokens.textLabel, 0.8);
      ctx.setLineDash([u(2), u(4)]);
      line(graph.toX(45), rect.top, graph.toX(45), rect.bottom);
      ctx.setLineDash([]);
      drawLabel(ctx, t("rangeTitle"), (beside ? split : 0) + u(6), rect.top - u(15), title);

      trace(curves.free, graph.toX, graph.toY, freeColor, u(freeOn ? 2.5 : 1.5), dashed);
      trace(curves.air, graph.toX, graph.toY, tokens.cyan, u(activeKey === "range" ? 3 : 2));

      const bestX = graph.toX(curves.best);
      const bestY = graph.toY(curves.farthest);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(activeKey === "best" ? 2.5 : 1.5);
      line(bestX, bestY, bestX, rect.bottom);
      drawDot(ctx, bestX, bestY, u(4), tokens.magenta);
      if (activeKey === "best") drawFocusRing(ctx, bestX, bestY, u(10), tokens.magenta, scale);

      // This throw on both curves
      const x = graph.toX(angleDeg);
      ctx.strokeStyle = freeColor;
      ctx.fillStyle = tokens.bg1;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(x, graph.toY(shot.freeRange), u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawDot(ctx, x, graph.toY(shot.landing.x), u(5), tokens.cyan);
      if (activeKey === "angle") {
        drawFocusRing(ctx, x, graph.toY(shot.landing.x), u(10), tokens.cyan, scale);
      }

      if (pointer && inGraph(pointer.x, pointer.y)) {
        const at = ((pointer.x - rect.left) / (rect.right - rect.left)) * 90;
        const value = dragRange(speed, rad(at), terminal);
        drawMeasurement(ctx, tokens, graph, {
          x: at,
          y: value,
          xText: `${at.toFixed(0)}°`,
          yText: value.toFixed(1),
          color: tokens.textBright,
        });
      } else {
        drawLabel(ctx, `${curves.best.toFixed(1)}°`, bestX, bestY - u(8), {
          bounds,
          color: tokens.magenta,
          font: tokens.fontHudSmall,
          align: "center",
          baseline: "bottom",
          plate: tokens.bg1,
          scale,
        });
      }
    },
  });

  // A new launch keeps the balls at the same fraction of the flight.
  const relaunch = (key: DragBallKey, nextAngle: number) => {
    playback.seek((playback.getTime() / shot.duration) * launch(key, nextAngle).duration);
    setBall(key);
    setAngleDeg(nextAngle);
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
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              {
                label: t("range"),
                value: `${shot.landing.x.toFixed(1)} m`,
                color: "var(--color-cyan)",
                guideKey: "range",
              },
              { label: t("freeRange"), value: `${shot.freeRange.toFixed(1)} m`, guideKey: "freeRange" },
              {
                label: t("best"),
                value: `${curves.best.toFixed(1)}° → ${curves.farthest.toFixed(1)} m`,
                color: "var(--color-magenta)",
                guideKey: "best",
              },
              { label: t("descent"), value: `${deg(shot.descent).toFixed(0)}°`, guideKey: "descent" },
              {
                label: t("drag"),
                value: t("timesWeight", { value: dragToWeight(speed, terminal).toFixed(speed < terminal ? 3 : 1) }),
                guideKey: "drag",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="ball">
            {BALL_KEYS.map((key) => (
              <Button
                key={key}
                active={ball === key}
                aria-pressed={ball === key}
                onClick={() => relaunch(key, angleDeg)}
              >
                {t(key)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("angle")}
            guideKey="angle"
            value={angleDeg}
            min={5}
            max={85}
            step={1}
            onChange={(next) => relaunch(ball, next)}
            display={`${angleDeg}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
