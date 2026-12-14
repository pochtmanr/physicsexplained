"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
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
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot, drawMeasurement, type PlotView } from "@/components/physics/kinetic-energy-plot";
import { G_EARTH, type Vec2 } from "@/lib/physics/projectile";
import {
  bestAngle,
  flightPath,
  landingAngle,
  partnerAngle,
  throwRange,
} from "@/lib/physics/projectile-range";

/**
 * Terminal speeds, m/s, rounded: a baseball (145 g, 74 mm, drag coefficient
 * near 0.35) and a table tennis ball (2.7 g, 40 mm, near 0.45).
 */
const BALLS = { none: null, baseball: 40, tableTennis: 9 } as const;
type Ball = keyof typeof BALLS;
const BALL_KEYS = Object.keys(BALLS) as Ball[];

/** Lengths an axis can have, m. It changes in steps, so a faster throw looks longer. */
const AXES = [12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300];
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

/**
 * The flight of a ball in true proportions, above the graph of its range
 * against the launch angle. Two angles share each range; height and air move
 * the best one below 45°.
 */
export function ProjectileRangeScene() {
  const t = useTranslations("scenes.projectileRange");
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
  const [angleDeg, setAngleDeg] = useState(30);
  const [speed, setSpeed] = useState(20);
  const [start, setStart] = useState(0);
  const [ball, setBall] = useState<Ball>("none");
  const terminal = BALLS[ball];
  const angle = rad(angleDeg);

  /** Everything that does not depend on the chosen angle. */
  const curve = useMemo(() => {
    const thrown = { speed, height: start, terminal };
    const free = { ...thrown, terminal: null };
    const sample = (of: typeof thrown) =>
      Array.from({ length: 61 }, (_, i) => ({ x: i * 1.5, y: throwRange(rad(i * 1.5), of) }));
    const best = bestAngle(thrown);
    return {
      thrown,
      free,
      best,
      farthest: throwRange(best, thrown),
      freeFarthest: throwRange(bestAngle(free), free),
      points: sample(thrown),
      freePoints: terminal === null ? null : sample(free),
    };
  }, [speed, start, terminal]);
  const { thrown, free, best, farthest, freeFarthest } = curve;

  const shot = useMemo(() => {
    const other = partnerAngle(angle, thrown, best);
    return {
      range: throwRange(angle, thrown),
      landing: landingAngle(angle, thrown),
      path: flightPath(angle, thrown),
      freePath: thrown.terminal === null ? null : flightPath(angle, free),
      other,
      otherPath: other === null ? null : flightPath(other, thrown),
    };
  }, [angle, best, free, thrown]);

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
  // A metre is equally long both ways. The farthest and the highest throw at
  // this speed both fit, so the picture does not rescale with the angle.
  const highest = start + (speed * speed) / (2 * G_EARTH);
  const worldX = axisFor(Math.max(freeFarthest * 1.02, highest * 1.04 * (skyW / skyH)));
  const perMetre = skyW / worldX;
  const toX = (x: number) => sky.left + x * perMetre;
  const toY = (y: number) => sky.bottom - y * perMetre;

  const rangeAxis = axisFor(freeFarthest * 1.2);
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
    const nearPath = (path: Vec2[]) => path.some((p) => near(toX(p.x), toY(p.y), 8));
    if (inGraph(x, y)) {
      if (near(graph.toX(deg(best)), graph.toY(farthest))) return "best";
      if (shot.other !== null && near(graph.toX(deg(shot.other)), graph.toY(shot.range))) {
        return "partner";
      }
      return "range";
    }
    if (near(toX(shot.range), toY(0), 12)) return "landing";
    if (near(toX(0), toY(start), 34)) return "angle";
    if (start > 0 && Math.abs(x - toX(0)) <= u(8) && y > toY(start) && y < toY(0)) return "start";
    if (nearPath(shot.path)) return "range";
    if (shot.otherPath && nearPath(shot.otherPath)) return "partner";
    return shot.freePath && nearPath(shot.freePath) ? "air" : null;
  });

  // A still drawing: it only changes when something that renders does.
  useEffect(() => {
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
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(x(p.x), y(p.y)) : ctx.lineTo(x(p.x), y(p.y))));
      ctx.stroke();
      ctx.setLineDash([]);
    };
    const dashed = [u(4), u(4)];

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

    // ---- The flight: paths ----
    if (start > 0) {
      ctx.strokeStyle = activeKey === "start" ? tokens.textBright : tokens.textLabel;
      ctx.lineWidth = u(activeKey === "start" ? 5 : 3);
      line(toX(0), toY(0), toX(0), toY(start));
    }
    if (shot.freePath) {
      const on = activeKey === "air";
      trace(shot.freePath, toX, toY, on ? tokens.textBright : tokens.textLabel, u(on ? 2 : 1.25), dashed);
    }
    if (activeKey === "best") {
      trace(flightPath(best, thrown), toX, toY, tokens.magenta, u(2));
    }
    if (shot.otherPath) {
      trace(shot.otherPath, toX, toY, tokens.amber, u(activeKey === "partner" ? 3 : 1.75));
    }
    trace(shot.path, toX, toY, tokens.cyan, u(activeKey === "range" ? 3.5 : 2.5));
    drawArrow(
      ctx,
      toX(0),
      toY(start),
      toX(0) + u(38) * Math.cos(angle),
      toY(start) - u(38) * Math.sin(angle),
      tokens.cyan,
      u(activeKey === "angle" || activeKey === "speed" ? 4 : 2.5),
      u(9),
    );
    drawDot(ctx, toX(shot.range), toY(0), u(4), tokens.cyan);
    if (activeKey === "landing") {
      drawFocusRing(ctx, toX(shot.range), toY(0), u(10), tokens.cyan, scale);
    }

    // ---- Range against angle ----
    const { rect } = graph;
    const metres = niceTicks(0, rangeAxis, rect.bottom - rect.top > u(260) ? 5 : 3);
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
    for (const m of metres.ticks) if (m > 0) line(rect.left, graph.toY(m), rect.right, graph.toY(m));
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
    // 45° for comparison
    ctx.strokeStyle = hexToRgba(tokens.textLabel, 0.8);
    ctx.setLineDash([u(2), u(4)]);
    line(graph.toX(45), rect.top, graph.toX(45), rect.bottom);
    ctx.setLineDash([]);
    drawLabel(ctx, t("rangeTitle"), (beside ? split : 0) + u(6), rect.top - u(15), title);

    if (curve.freePoints) {
      const on = activeKey === "air";
      trace(curve.freePoints, graph.toX, graph.toY, on ? tokens.textBright : tokens.textLabel, u(on ? 2 : 1.25), dashed);
    }
    trace(curve.points, graph.toX, graph.toY, tokens.textBright, u(activeKey === "range" ? 3 : 2));

    // The best angle
    const bestX = graph.toX(deg(best));
    const bestY = graph.toY(farthest);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "best" ? 2.5 : 1.5);
    line(bestX, bestY, bestX, rect.bottom);
    drawDot(ctx, bestX, bestY, u(4), tokens.magenta);
    if (activeKey === "best") drawFocusRing(ctx, bestX, bestY, u(10), tokens.magenta, scale);

    // This angle and the other one with the same range
    const chosen = { x: graph.toX(angleDeg), y: graph.toY(shot.range) };
    if (shot.other !== null) {
      const x = graph.toX(deg(shot.other));
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "partner" ? 2.5 : 1.25);
      ctx.setLineDash(dashed);
      line(chosen.x, chosen.y, x, chosen.y);
      ctx.setLineDash([]);
      drawDot(ctx, x, chosen.y, u(5), tokens.amber);
    }
    drawDot(ctx, chosen.x, chosen.y, u(5), tokens.cyan);
    if (activeKey === "angle") drawFocusRing(ctx, chosen.x, chosen.y, u(10), tokens.cyan, scale);

    if (pointer && inGraph(pointer.x, pointer.y)) {
      const at = ((pointer.x - rect.left) / (rect.right - rect.left)) * 90;
      const value = throwRange(rad(at), thrown);
      drawMeasurement(ctx, tokens, graph, {
        x: at,
        y: value,
        xText: `${at.toFixed(0)}°`,
        yText: value.toFixed(1),
        color: tokens.textBright,
      });
    } else {
      drawLabel(ctx, `${deg(best).toFixed(1)}°`, bestX, bestY - u(8), {
        bounds,
        color: tokens.magenta,
        font: tokens.fontHudSmall,
        align: "center",
        baseline: "bottom",
        plate: tokens.bg1,
        scale,
      });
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
              {
                label: t("range"),
                value: `${shot.range.toFixed(1)} m`,
                color: "var(--color-cyan)",
                guideKey: "range",
              },
              {
                label: t("partner"),
                value: shot.other === null ? t("noPartner") : `${deg(shot.other).toFixed(1)}°`,
                color: "var(--color-amber)",
                guideKey: "partner",
              },
              {
                label: t("best"),
                value: `${deg(best).toFixed(1)}° → ${farthest.toFixed(1)} m`,
                color: "var(--color-magenta)",
                guideKey: "best",
              },
              { label: t("landing"), value: `${deg(shot.landing).toFixed(0)}°`, guideKey: "landing" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("angle")}
            guideKey="angle"
            value={angleDeg}
            min={0}
            max={90}
            step={1}
            onChange={setAngleDeg}
            display={`${angleDeg}°`}
          />
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={10}
            max={40}
            step={1}
            onChange={setSpeed}
            display={`${speed} m/s`}
          />
          <SceneSlider
            label={t("start")}
            guideKey="start"
            value={start}
            min={0}
            max={10}
            step={0.5}
            onChange={setStart}
            display={`${start.toFixed(1)} m`}
          />
          <LinkedRow guideKey="air">
            {BALL_KEYS.map((key) => (
              <Button key={key} active={ball === key} aria-pressed={ball === key} onClick={() => setBall(key)}>
                {t(key)}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
