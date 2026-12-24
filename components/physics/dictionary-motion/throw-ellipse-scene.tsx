"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot, drawMeasurement } from "@/components/physics/kinetic-energy-plot";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { EARTH_RADIUS_M, GM_EARTH_SI } from "@/lib/physics/constants";
import {
  flatThrowRange,
  roundExcess,
  roundThrow,
  roundThrowPath,
} from "@/lib/physics/dictionary-throws";
import { trajectory } from "@/lib/physics/projectile";
import {
  FigureFrame,
  TWO_PART_SIZE,
  drawGraphFrame,
  inBox,
  plotOn,
  sample,
  trace,
  twoParts,
  type Point,
} from "./picture-and-graph";

/** Launch speeds the slider steps through, m/s. */
const SPEEDS = [
  20, 50, 100, 200, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 5500, 6000, 6500, 7000,
];
const ANGLE = Math.PI / 4;
const R = EARTH_RADIUS_M;
const G_GROUND = GM_EARTH_SI / (R * R);
type View = "flight" | "whole";

/** A length with a unit that suits it. */
function length(m: number): string {
  if (m < 0.01) return `${(m * 1000).toFixed(2)} mm`;
  if (m < 1) return `${(m * 100).toFixed(0)} cm`;
  if (m < 1000) return `${m.toFixed(1)} m`;
  return m < 1e5 ? `${(m / 1000).toFixed(1)} km` : `${(m / 1000).toFixed(0)} km`;
}

/**
 * The same throw twice: over flat ground, where it is a parabola, and above
 * the round Earth, where it is part of an ellipse. The graph shows how far the
 * two landing points separate as the speed grows. A still drawing.
 */
export function ThrowEllipseScene() {
  const t = useTranslations("scenes.throwEllipse");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, TWO_PART_SIZE);
  const [index, setIndex] = useState(SPEEDS.indexOf(5000));
  const [view, setView] = useState<View>("flight");
  const speed = SPEEDS[index];

  const shot = useMemo(() => {
    const round = roundThrow(speed, ANGLE);
    const flat = flatThrowRange(speed, ANGLE);
    return {
      round,
      flat,
      excess: roundExcess(speed, ANGLE),
      path: roundThrowPath(speed, ANGLE),
      whole: roundThrowPath(speed, ANGLE, 240, true),
      parabola: trajectory(speed, ANGLE, 60, G_GROUND) as Point[],
    };
  }, [speed]);
  const { round, flat } = shot;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { picture, graph } = twoParts(width, height, scale, 0.56);

  // ---- The picture: one scale both ways ----
  const landing = { x: R * Math.sin(round.centralAngle), y: -2 * R * Math.sin(round.centralAngle / 2) ** 2 };
  const world =
    view === "flight"
      ? {
          x0: -0.06 * landing.x,
          x1: Math.max(landing.x, flat) * 1.06,
          y0: landing.y - 0.03 * flat,
          y1: Math.max(round.height, flat / 4) * 1.02,
        }
      : { x0: -R, x1: R, y0: -2 * R, y1: Math.max(0, round.height) };
  const pad = u(14);
  const perM = Math.min(
    (picture.right - picture.left - 2 * pad) / (world.x1 - world.x0),
    (picture.bottom - picture.top - 2 * pad) / (world.y1 - world.y0),
  );
  const cx = (picture.left + picture.right) / 2;
  const cy = (picture.top + picture.bottom) / 2;
  const toX = (x: number) => cx + (x - (world.x0 + world.x1) / 2) * perM;
  const toY = (y: number) => cy - (y - (world.y0 + world.y1) / 2) * perM;
  const centre = { x: toX(0), y: toY(-R) };
  /** The focus that is not the centre of the Earth. */
  const half = round.centralAngle / 2;
  const between = 2 * round.a * round.e;
  const empty = { x: toX(between * Math.sin(half)), y: toY(between * Math.cos(half) - R) };

  const plot = plotOn(graph, bounds, [0, 7000], [0, 50]);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inBox(graph, x, y)) return "extra";
    if (!inBox(picture, x, y)) return null;
    const near = (px: number, py: number, reach = 10) => Math.hypot(x - px, y - py) <= u(reach);
    if (view === "whole" && (near(centre.x, centre.y, 13) || near(empty.x, empty.y, 13))) return "eccentricity";
    if (shot.path.some((p) => near(toX(p.x), toY(p.y), 8))) return "round";
    if (shot.parabola.some((p) => near(toX(p.x), toY(p.y), 8))) return "flat";
    return view === "whole" && shot.whole.some((p) => near(toX(p.x), toY(p.y), 8)) ? "eccentricity" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;

    // ---- The Earth and the two flights ----
    ctx.save();
    ctx.beginPath();
    ctx.rect(picture.left, picture.top, picture.right - picture.left, picture.bottom - picture.top);
    ctx.clip();
    const from = view === "flight" ? -0.12 * round.centralAngle : 0;
    const to = view === "flight" ? 1.12 * round.centralAngle : 2 * Math.PI;
    const ground = sample((phi) => phi, from, to, 180).map(({ x: phi }) => ({
      x: R * Math.sin(phi),
      y: -2 * R * Math.sin(phi / 2) ** 2,
    }));
    if (view === "whole") {
      ctx.fillStyle = hexToRgba(tokens.axes, 0.1);
      ctx.beginPath();
      ctx.arc(centre.x, centre.y, R * perM, 0, 2 * Math.PI);
      ctx.fill();
    }
    trace(ctx, ground, toX, toY, tokens.textLabel, u(2));
    if (view === "whole") {
      const on = activeKey === "eccentricity";
      trace(ctx, shot.whole, toX, toY, hexToRgba(tokens.cyan, on ? 0.95 : 0.6), u(on ? 2 : 1.25), [u(3), u(4)]);
    }
    const flatOn = activeKey === "flat";
    const roundOn = activeKey === "round";
    trace(ctx, shot.parabola, toX, toY, tokens.magenta, u(flatOn ? 3 : 2), [u(6), u(4)]);
    trace(ctx, shot.path, toX, toY, tokens.cyan, u(roundOn ? 3.5 : 2.5));
    drawDot(ctx, toX(0), toY(0), u(4), tokens.textBright);
    drawDot(ctx, toX(flat), toY(0), u(4), tokens.magenta);
    drawDot(ctx, toX(landing.x), toY(landing.y), u(4), tokens.cyan);
    if (flatOn) drawFocusRing(ctx, toX(flat), toY(0), u(9), tokens.magenta, scale);
    if (roundOn) drawFocusRing(ctx, toX(landing.x), toY(landing.y), u(9), tokens.cyan, scale);
    ctx.restore();
    if (view === "whole") {
      const label = { bounds, font: tokens.fontHud, plate: tokens.bg1, scale } as const;
      const on = activeKey === "eccentricity";
      for (const [name, at] of [["F₁", centre], ["F₂", empty]] as const) {
        drawDot(ctx, at.x, at.y, u(3.5), tokens.amber);
        if (on) drawFocusRing(ctx, at.x, at.y, u(9), tokens.amber, scale);
        drawLabel(ctx, name, at.x - u(9), at.y + u(10), { ...label, color: tokens.amber, align: "right" });
      }
    }

    // ---- How much farther, against speed ----
    drawGraphFrame(ctx, tokens, plot, {
      title: t("graphTitle"),
      x: { ticks: [0, 1000, 2000, 3000, 4000, 5000, 6000, 7000], step: 1000 },
      y: { ticks: [0, 10, 20, 30, 40, 50], step: 10 },
      xUnit: " km/s",
      xText: (v) => String(v / 1000),
      yText: (v) => `${v}%`,
    });
    const graphOn = activeKey === "extra";
    const curve = (v: number) => (v < 1 ? 0 : 100 * roundExcess(v, ANGLE));
    trace(ctx, sample(curve, 0, 7000), plot.toX, plot.toY, tokens.cyan, u(graphOn ? 3 : 2));
    if (pointer && inBox(graph, pointer.x, pointer.y)) {
      const v = ((pointer.x - graph.left) / (graph.right - graph.left)) * 7000;
      drawMeasurement(ctx, tokens, plot, {
        x: v,
        y: curve(v),
        xText: (v / 1000).toFixed(1),
        yText: `${curve(v).toFixed(1)}%`,
        color: tokens.cyan,
      });
    } else {
      const x = plot.toX(speed);
      const y = plot.toY(100 * shot.excess);
      drawDot(ctx, x, y, u(5), tokens.cyan);
      if (graphOn || activeKey === "speed") drawFocusRing(ctx, x, y, u(10), tokens.cyan, scale);
    }
  });

  const percent = 100 * shot.excess;
  const e = round.e > 0.9999 ? round.e.toFixed(7) : round.e.toFixed(3);
  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("flat"), value: length(flat), color: "var(--color-magenta)", guideKey: "flat" },
            { label: t("round"), value: length(round.range), color: "var(--color-cyan)", guideKey: "round" },
            {
              label: t("extra"),
              value: `${length(round.range - flat)} (${percent < 0.01 ? percent.toFixed(4) : percent.toFixed(1)}%)`,
              guideKey: "extra",
            },
            { label: "e", value: e, color: "var(--color-amber)", guideKey: "eccentricity" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("speed")}
          guideKey="speed"
          value={index}
          min={0}
          max={SPEEDS.length - 1}
          step={1}
          onChange={setIndex}
          display={speed < 1000 ? `${speed} m/s` : `${speed / 1000} km/s`}
        />
        <ChoiceRow
          guideKey="view"
          value={view}
          options={[
            { id: "flight", label: t("flight") },
            { id: "whole", label: t("whole") },
          ]}
          onChange={setView}
        />
      </SceneControlGroup>
    </FigureFrame>
  );
}
