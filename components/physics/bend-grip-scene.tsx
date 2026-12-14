"use client";

import { useEffect, useRef, useState } from "react";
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
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  ROAD_GRIP,
  bendPoint,
  centripetalForce,
  gripLimit,
  maxBendSpeed,
  tightestRadius,
  type RoadSurface,
} from "@/lib/physics/bend-grip";

const SPEED_MAX = 120; // km/h
const RADIUS_MAX = 150; // m
/** Top of the force axis, N. */
const FORCE_TOP = 20_000;
/** Canvas width (at scale 1) from which the road and the graph fit in a row. */
const SIDE_BY_SIDE_WIDTH = 560;
const SURFACES: readonly RoadSurface[] = ["dry", "wet"];

type Axis = "speed" | "radius";

const kmh = (v: number) => v / 3.6;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A car on a level bend seen from above, beside the inward force it needs
 * against speed or radius. The level lines are the most the tyres can give on
 * a dry and a wet road; above the chosen one the car runs wide.
 */
export function BendGripScene() {
  const t = useTranslations("scenes.bendGrip");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.4 : 0.5,
    maxHeight: tall ? 520 : 360,
    minHeight: tall ? 460 : 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = width < u(SIDE_BY_SIDE_WIDTH);
  useEffect(() => setTall(stacked), [stacked]);

  const [axis, setAxis] = useState<Axis>("speed");
  const [surface, setSurface] = useState<RoadSurface>("dry");
  const [speed, setSpeed] = useState(60);
  const [radius, setRadius] = useState(50);
  const [mass, setMass] = useState(1200);

  const mu = ROAD_GRIP[surface];
  const needed = centripetalForce(mass, kmh(speed), radius);
  const limit = gripLimit(mass, mu);
  const holds = needed <= limit;
  const fastest = 3.6 * maxBendSpeed(radius, mu);

  // ---- The road ---- the bend starts at a fixed point and turns left.
  const planW = stacked ? width : width * 0.46;
  const planH = stacked ? height * 0.46 : height;
  const px = Math.max(0.1, Math.min((planW - u(56)) / RADIUS_MAX, (planH - u(54)) / RADIUS_MAX));
  const entry = { x: planW - u(32) - (planW - u(56) - px * RADIUS_MAX) / 2, y: planH - u(36) };
  const at = (p: { x: number; y: number }) => ({ x: entry.x + p.x * px, y: entry.y - p.y * px });
  const centre = at({ x: -radius, y: 0 });
  // Too fast, the car follows the tightest circle its tyres allow instead.
  const path = holds ? radius : tightestRadius(kmh(speed), mu);
  const spot = bendPoint(path, radius * 0.9);
  const car = at(spot);
  const forcePx = Math.max(u(10), (Math.min(needed, limit) / FORCE_TOP) * u(64));
  const tip = { x: car.x + spot.inward.x * forcePx, y: car.y - spot.inward.y * forcePx };

  // ---- The graph ----
  const graphX = stacked ? 0 : planW;
  const graphY = stacked ? planH : 0;
  const plot = {
    left: graphX + u(36),
    right: width - u(18),
    top: graphY + u(34),
    bottom: height - u(44),
  };
  const xMax = axis === "speed" ? SPEED_MAX : RADIUS_MAX;
  const toX = (x: number) => plot.left + (x / xMax) * (plot.right - plot.left);
  const toY = (f: number) => plot.bottom - (f / FORCE_TOP) * (plot.bottom - plot.top);
  const forceAt = (x: number) =>
    axis === "speed" ? centripetalForce(mass, kmh(x), radius) : centripetalForce(mass, kmh(speed), x);
  const chosen = axis === "speed" ? speed : radius;
  const offScale = needed > FORCE_TOP;
  const point = { x: toX(chosen), y: offScale ? plot.top : toY(needed) };
  /** Where the needed force meets the grip: the fastest, or the tightest. */
  const crossing = axis === "speed" ? fastest : tightestRadius(kmh(speed), mu);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) {
      if (Math.hypot(x - toX(crossing), y - toY(limit)) <= u(10)) return "fastest";
      if (Math.abs(y - toY(limit)) <= u(7)) return "limit";
      if (Math.abs(x - point.x) <= u(6) && y > point.y + u(9)) return axis;
      return "needed";
    }
    if (x > planW || y > planH) return null;
    if (Math.hypot(x - car.x, y - car.y) <= u(12)) return "speed";
    if (Math.hypot(x - (car.x + tip.x) / 2, y - (car.y + tip.y) / 2) <= forcePx / 2 + u(6)) {
      return "needed";
    }
    if (Math.abs(y - centre.y) <= u(9) && x >= centre.x && x <= entry.x) return "radius";
    return "surface";
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const symbol = { bounds, font: tokens.fontHudLarge, align: "center", scale } as const;
    const colors: Record<RoadSurface, string> = { dry: tokens.amber, wet: tokens.blue };
    const line = (points: readonly { x: number; y: number }[]) => {
      ctx.beginPath();
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
    };

    // ---- Road ----
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, planW, planH);
    ctx.clip();
    const road = () => {
      ctx.beginPath();
      ctx.moveTo(entry.x, planH + u(10));
      ctx.lineTo(entry.x, entry.y);
      ctx.arc(centre.x, centre.y, radius * px, 0, -Math.PI / 2, true);
      ctx.lineTo(-u(10), centre.y - radius * px);
      ctx.stroke();
    };
    ctx.strokeStyle = hexToRgba(
      surface === "wet" ? tokens.blue : tokens.axes,
      activeKey === "surface" ? 0.45 : 0.25,
    );
    ctx.lineWidth = u(16);
    road();
    ctx.strokeStyle = hexToRgba(tokens.textBright, 0.45);
    ctx.lineWidth = 1;
    ctx.setLineDash([u(5), u(5)]);
    road();
    ctx.setLineDash([]);

    // Radius, from the centre of the bend to where it starts
    const rOn = activeKey === "radius";
    ctx.strokeStyle = rOn ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(rOn ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line([centre, entry]);
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.textDim;
    ctx.beginPath();
    ctx.arc(centre.x, centre.y, u(3), 0, Math.PI * 2);
    ctx.fill();

    if (!holds) {
      // The path the tyres allow, from the start of the bend
      ctx.strokeStyle = tokens.red;
      ctx.lineWidth = u(2);
      ctx.setLineDash([u(6), u(4)]);
      line(Array.from({ length: 61 }, (_, i) => at(bendPoint(path, (i / 60) * (Math.PI / 2) * path))));
      ctx.setLineDash([]);
    }

    drawArrow(
      ctx,
      car.x,
      car.y,
      tip.x,
      tip.y,
      tokens.magenta,
      u(activeKey === "needed" ? 4 : 2.5),
      u(8),
    );
    ctx.save();
    ctx.translate(car.x, car.y);
    ctx.rotate(-Math.PI / 2 - spot.angle);
    ctx.fillStyle = holds ? tokens.cyan : tokens.red;
    ctx.fillRect(-u(9), -u(4.5), u(18), u(9));
    ctx.restore();
    if (activeKey === "speed" || activeKey === "mass") {
      drawFocusRing(ctx, car.x, car.y, u(15), tokens.cyan, scale);
    }
    ctx.restore();

    drawLabel(ctx, "F", tip.x + spot.inward.x * u(11), tip.y - spot.inward.y * u(11), {
      ...symbol,
      color: tokens.magenta,
    });
    drawLabel(ctx, "r", (centre.x + entry.x) / 2, entry.y + u(14), {
      ...symbol,
      color: rOn ? tokens.textBright : tokens.textDim,
    });

    // ---- Graph ----
    ctx.fillStyle = hexToRgba(tokens.red, activeKey === "limit" ? 0.16 : 0.08);
    ctx.fillRect(plot.left, plot.top, plot.right - plot.left, toY(limit) - plot.top);
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    for (const f of [5, 10, 15, 20]) {
      line([{ x: plot.left, y: toY(f * 1000) }, { x: plot.right, y: toY(f * 1000) }]);
    }
    ctx.strokeStyle = tokens.axes;
    line([
      { x: plot.left, y: plot.top },
      { x: plot.left, y: plot.bottom },
      { x: plot.right, y: plot.bottom },
    ]);
    for (const f of [0, 5, 10, 15, 20]) {
      drawLabel(ctx, String(f), plot.left - u(6), toY(f * 1000), { ...small, align: "right" });
    }
    for (let x = 0; x <= xMax; x += 30) {
      line([{ x: toX(x), y: plot.bottom }, { x: toX(x), y: plot.bottom + u(4) }]);
      drawLabel(ctx, String(x), toX(x), plot.bottom + u(13), { ...small, align: "center" });
    }

    for (const s of SURFACES) {
      const y = toY(gripLimit(mass, ROAD_GRIP[s]));
      ctx.strokeStyle = hexToRgba(colors[s], s === surface ? 1 : 0.5);
      ctx.lineWidth = u(s === surface ? (activeKey === "limit" ? 3 : 2) : 1.5);
      ctx.setLineDash([u(7), u(4)]);
      line([{ x: plot.left, y }, { x: plot.right, y }]);
      ctx.setLineDash([]);
    }

    // The chosen speed or radius
    const guideOn = activeKey === axis;
    ctx.strokeStyle = guideOn ? tokens.textBright : hexToRgba(tokens.textBright, 0.5);
    ctx.lineWidth = u(guideOn ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line([point, { x: point.x, y: plot.bottom }]);
    ctx.setLineDash([]);

    // The force the bend needs, cut off at the top of the axis
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "needed" ? 3.5 : 2.5);
    line(
      Array.from({ length: 241 }, (_, i) => {
        const x = Math.max(0.5, (i / 240) * xMax);
        return { x: toX(x), y: Math.max(toY(forceAt(x)), plot.top - u(20)) };
      }),
    );
    ctx.restore();

    // Names of the limits, at the end where the curve stays clear of them
    const atLeft =
      axis === "speed"
        ? 3.6 * maxBendSpeed(radius, ROAD_GRIP.wet) > 55
        : tightestRadius(kmh(speed), ROAD_GRIP.wet) > 95;
    for (const s of SURFACES) {
      drawLabel(
        ctx,
        t(s === "dry" ? "dryGrip" : "wetGrip"),
        atLeft ? plot.left + u(4) : plot.right - u(4),
        toY(gripLimit(mass, ROAD_GRIP[s])) - u(10),
        {
          bounds,
          align: atLeft ? "left" : "right",
          color: colors[s],
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale,
          direction: "inherit",
        },
      );
    }

    if (crossing <= xMax) {
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = colors[surface];
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(toX(crossing), toY(limit), u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (activeKey === "fastest") {
        drawFocusRing(ctx, toX(crossing), toY(limit), u(10), colors[surface], scale);
      }
    }

    ctx.fillStyle = holds ? tokens.magenta : tokens.red;
    ctx.beginPath();
    if (offScale) {
      // Above the axis: an arrowhead at its top
      ctx.moveTo(point.x, plot.top - u(7));
      ctx.lineTo(point.x + u(6), plot.top + u(4));
      ctx.lineTo(point.x - u(6), plot.top + u(4));
    } else {
      ctx.arc(point.x, point.y, u(5), 0, Math.PI * 2);
    }
    ctx.fill();

    // Measurement at the pointer
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const x = ((pointer.x - plot.left) / (plot.right - plot.left)) * xMax;
      const f = x > 0 ? forceAt(x) : Infinity;
      if (f <= FORCE_TOP) {
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line([
          { x: plot.left, y: toY(f) },
          { x: pointer.x, y: toY(f) },
          { x: pointer.x, y: plot.bottom },
        ]);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, toY(f), u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
        drawLabel(ctx, (f / 1000).toFixed(1), plot.left - u(2), toY(f), {
          ...plate,
          color: tokens.magenta,
          align: "right",
        });
        drawLabel(ctx, x.toFixed(0), pointer.x, plot.bottom + u(13), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    }

    drawLabel(ctx, t("forceAxis"), graphX + u(8), graphY + u(14), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    drawLabel(
      ctx,
      t(axis === "speed" ? "speedAxis" : "radiusAxis"),
      (plot.left + plot.right) / 2,
      plot.bottom + u(31),
      { ...small, align: "center", direction: "inherit" },
    );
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
                label: t("needed"),
                value: `${(needed / 1000).toFixed(2)} kN`,
                color: "var(--color-magenta)",
                guideKey: "needed",
              },
              { label: t("limit"), value: `${(limit / 1000).toFixed(2)} kN`, guideKey: "limit" },
              { label: t("fastest"), value: `${fastest.toFixed(1)} km/h`, guideKey: "fastest" },
            ]}
          />
          <p
            aria-live="polite"
            className="mt-1 px-2 text-xs"
            style={{ color: holds ? "var(--color-fg-1)" : "var(--color-red)" }}
          >
            {t(holds ? "holds" : "slides")}
          </p>
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="surface">
            {SURFACES.map((s) => (
              <Button key={s} active={surface === s} aria-pressed={surface === s} onClick={() => setSurface(s)}>
                {t(s)}
              </Button>
            ))}
          </LinkedRow>
          <LinkedRow guideKey="axis">
            {(["speed", "radius"] as const).map((a) => (
              <Button key={a} active={axis === a} aria-pressed={axis === a} onClick={() => setAxis(a)}>
                {t(a === "speed" ? "againstSpeed" : "againstRadius")}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={10}
            max={SPEED_MAX}
            step={5}
            onChange={setSpeed}
            display={`v = ${speed} km/h`}
          />
          <SceneSlider
            label={t("radius")}
            guideKey="radius"
            value={radius}
            min={20}
            max={RADIUS_MAX}
            step={5}
            onChange={setRadius}
            display={`r = ${radius} m`}
          />
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={mass}
            min={800}
            max={2400}
            step={100}
            onChange={setMass}
            display={`m = ${mass} kg`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
