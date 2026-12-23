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
  applyDpr,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  FIRST_YEAR,
  LAST_YEAR,
  POLE_STARS,
  calendarYear,
  nearestPoleStar,
  poleDistance,
  starsAroundPole,
  type PoleStarId,
} from "@/lib/physics/pole-stars";

/** The stars drawn as curves, in the order the pole meets them. */
const CURVES = ["thuban", "kochab", "polaris", "errai", "alderamin", "deneb", "vega"] as const satisfies readonly PoleStarId[];
type Curve = (typeof CURVES)[number];

/** The year each curve is lowest inside the range: its name stands above it. */
const DIPS: Record<Curve, number> = {
  thuban: -2795,
  kochab: -1060,
  polaris: 2100,
  errai: 4135,
  alderamin: 7540,
  deneb: 10_200,
  vega: 13_595,
};

const D_MAX = 20;
const D_TICKS = [0, 5, 10, 15, 20];
const YEAR_STEP = 100;
/** Radius of the patch of sky, degrees. */
const FIELD = 12;
/** Length of the exposure: two hours, 15° an hour. */
const TRAIL = (30 * Math.PI) / 180;

const SAMPLES: Record<Curve, readonly number[]> = Object.fromEntries(
  CURVES.map((id) => [
    id,
    Array.from({ length: (LAST_YEAR - FIRST_YEAR) / YEAR_STEP + 1 }, (_, i) =>
      poleDistance(id, FIRST_YEAR + i * YEAR_STEP),
    ),
  ]),
) as unknown as Record<Curve, readonly number[]>;

const curveOf = (hip: number): Curve | undefined => {
  const star = POLE_STARS.find((s) => s.hip === hip);
  return CURVES.find((id) => id === star?.id);
};

/**
 * How far each pole star is from the celestial pole through one turn of the
 * axis, beside a two-hour star-trail photograph of the pole in the chosen year.
 */
export function PoleStarDistanceScene() {
  const t = useTranslations("scenes.poleStarDistance");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.3,
    maxHeight: 440,
    minHeight: 440,
    initialWidth: 640,
    fullView: "fill",
  });
  const [year, setYear] = useState(2000);

  // ---- Layout: sky beside the graph, or above it when narrow ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(520);
  const skyW = wide ? width * 0.4 : width;
  const skyH = wide ? height : height * 0.44;
  const cx = skyW / 2;
  const cy = skyH / 2;
  const skyR = Math.min(skyW, skyH) / 2 - u(6);
  const row = u(14);
  const plot = {
    left: (wide ? skyW : 0) + u(36),
    right: width - u(12),
    top: (wide ? 0 : skyH) + u(24) + 3 * row,
    bottom: height - u(38),
  };
  const toX = (y: number) => plot.left + ((y - FIRST_YEAR) / (LAST_YEAR - FIRST_YEAR)) * (plot.right - plot.left);
  const toYear = (x: number) =>
    FIRST_YEAR + ((x - plot.left) / (plot.right - plot.left)) * (LAST_YEAR - FIRST_YEAR);
  const toY = (d: number) => plot.bottom - (d / D_MAX) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const digits = (n: number) => n.toLocaleString("en-US", { useGrouping: n >= 10_000 });
  const yearText = (value: number) => {
    const c = calendarYear(value);
    return t(c.era, { year: digits(c.year) });
  };
  const nearest = nearestPoleStar(year, CURVES);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) return Math.abs(x - toX(year)) <= u(6) ? "year" : "distance";
    const r = Math.hypot(x - cx, y - cy);
    if (r > skyR) return null;
    return Math.abs(r - (nearest.distance / FIELD) * skyR) <= u(8) ? "circle" : "star";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const colors: Record<Curve, string> = {
      thuban: tokens.purple,
      kochab: tokens.orange,
      polaris: tokens.cyan,
      errai: tokens.mint,
      alderamin: tokens.magenta,
      deneb: tokens.blue,
      vega: tokens.amber,
    };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Star trails round the pole ----
    const px = skyR / FIELD;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, skyR, 0, Math.PI * 2);
    ctx.clip();
    if (nearest.distance <= FIELD) {
      // The whole daily circle of the nearest star.
      ctx.strokeStyle = hexToRgba(colors[nearest.id as Curve], on("circle") ? 0.9 : 0.4);
      ctx.lineWidth = u(on("circle") ? 2 : 1);
      ctx.setLineDash([u(2), u(4)]);
      ctx.beginPath();
      ctx.arc(cx, cy, nearest.distance * px, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.lineCap = "round";
    const named: { id: Curve; radius: number; angle: number }[] = [];
    for (const { hip, mag, radius, angle } of starsAroundPole(year, FIELD + 1)) {
      const id = curveOf(hip);
      if (id && radius <= FIELD) named.push({ id, radius, angle });
      ctx.strokeStyle = id ? colors[id] : tokens.textDim;
      ctx.lineWidth = u(Math.max(1, 3.2 - 0.5 * mag) + (on("star") && id === nearest.id ? 1.5 : 0));
      // `angle` runs anticlockwise from straight up; canvas angles run clockwise from the right.
      const start = -Math.PI / 2 - angle;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * px, start, start - TRAIL, true);
      ctx.stroke();
    }
    ctx.lineCap = "butt";
    ctx.restore();
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, skyR, 0, Math.PI * 2);
    ctx.stroke();
    // The pole itself.
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(1);
    line(cx - u(4), cy, cx + u(4), cy);
    line(cx, cy - u(4), cx, cy + u(4));
    for (const { id, radius, angle } of named) {
      const mid = angle + TRAIL / 2;
      // Beyond the trail, or inside it when the star is near the edge of the patch.
      const r = radius * px + u(radius > FIELD - 3 ? -13 : 13);
      drawLabel(ctx, t(`stars.${id}`), cx - r * Math.sin(mid), cy - r * Math.cos(mid), {
        bounds,
        color: colors[id],
        font: tokens.fontHudSmall,
        align: "center",
        plate: tokens.bg,
        scale: tokens.scale,
        direction: "inherit",
      });
    }

    // ---- Graph ----
    ctx.lineWidth = 1;
    for (const d of D_TICKS) {
      ctx.strokeStyle = d === 0 ? tokens.axes : tokens.grid;
      line(plot.left, toY(d), plot.right, toY(d));
      drawLabel(ctx, `${d}°`, plot.left - u(6), toY(d), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    const perTick = (plot.right - plot.left) * (5000 / (LAST_YEAR - FIRST_YEAR));
    const step = perTick < u(58) ? 10_000 : 5000;
    for (let y = -10_000; y <= LAST_YEAR; y += step) {
      line(toX(y), plot.bottom, toX(y), plot.bottom + u(4));
      drawLabel(ctx, `${y < 0 ? "−" : ""}${digits(Math.abs(y))}`, toX(y), plot.bottom + u(13), {
        ...small,
        align: "center",
      });
    }
    const title = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    drawLabel(ctx, t("axisDistance"), plot.left - u(28), plot.top - 3 * row - u(12), title);
    drawLabel(ctx, t("axisYear"), (plot.left + plot.right) / 2, plot.bottom + u(28), { ...title, align: "center" });

    CURVES.forEach((id, i) => {
      // Name in one of three rows above the plot, over the lowest point of the curve.
      const x = toX(DIPS[id]);
      const y = plot.top - (3 - (i % 3)) * row + u(5);
      const main = id === nearest.id;
      ctx.strokeStyle = hexToRgba(colors[id], main ? 0.6 : 0.25);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(1), u(4)]);
      line(x, y + u(6), x, toY(SAMPLES[id][Math.round((DIPS[id] - FIRST_YEAR) / YEAR_STEP)]));
      ctx.setLineDash([]);
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top + u(2));
    ctx.clip();
    ctx.lineJoin = "round";
    for (const id of CURVES) {
      const main = id === nearest.id;
      ctx.strokeStyle = on("star") && !main ? hexToRgba(colors[id], 0.35) : colors[id];
      ctx.lineWidth = u(main ? 2.75 : 1.5);
      ctx.beginPath();
      SAMPLES[id].forEach((d, i) => {
        const x = toX(FIRST_YEAR + i * YEAR_STEP);
        if (i === 0) ctx.moveTo(x, toY(d));
        else ctx.lineTo(x, toY(d));
      });
      ctx.stroke();
    }
    ctx.restore();
    CURVES.forEach((id, i) => {
      drawLabel(ctx, t(`stars.${id}`), toX(DIPS[id]), plot.top - (3 - (i % 3)) * row + u(5), {
        bounds,
        color: colors[id],
        font: tokens.fontHudSmall,
        align: "center",
        plate: tokens.bg,
        scale: tokens.scale,
        direction: "inherit",
      });
    });

    // The chosen year.
    ctx.strokeStyle = on("year") ? tokens.textBright : tokens.textMute;
    ctx.lineWidth = u(on("year") ? 1.75 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line(toX(year), plot.top, toX(year), plot.bottom);
    ctx.setLineDash([]);
    if (nearest.distance <= D_MAX) {
      const color = colors[nearest.id as Curve];
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(toX(year), toY(nearest.distance), u(4.5), 0, Math.PI * 2);
      ctx.fill();
      if (on("distance") && !pointer) {
        drawFocusRing(ctx, toX(year), toY(nearest.distance), u(10), color, tokens.scale);
      }
    }

    // Measurement at the pointer, on the curve nearest to it.
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const at = toYear(pointer.x);
      const picked = CURVES.map((id) => ({ id, d: poleDistance(id, at) }))
        .filter(({ d }) => d <= D_MAX)
        .sort((a, b) => Math.abs(toY(a.d) - pointer.y) - Math.abs(toY(b.d) - pointer.y))[0];
      if (picked) {
        const y = toY(picked.d);
        const color = colors[picked.id];
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(plot.left, y, pointer.x, y);
        line(pointer.x, y, pointer.x, plot.bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4.5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, `${picked.d.toFixed(1)}°`, plot.left - u(2), y, { ...plate, color, align: "right" });
        drawLabel(ctx, yearText(at), pointer.x, plot.bottom + u(13), {
          ...plate,
          color: tokens.textBright,
          align: "center",
          direction: "inherit",
        });
      }
    }
  });

  const color: Record<Curve, string> = {
    thuban: "var(--color-purple)",
    kochab: "var(--color-orange)",
    polaris: "var(--color-cyan)",
    errai: "var(--color-mint)",
    alderamin: "var(--color-magenta)",
    deneb: "var(--color-blue)",
    vega: "var(--color-amber)",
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
          <SceneReadout
            items={[
              {
                label: t("nearest"),
                value: t(`stars.${nearest.id}`),
                color: color[nearest.id as Curve],
                guideKey: "star",
              },
              { label: t("distance"), value: `${nearest.distance.toFixed(1)}°`, guideKey: "distance" },
              { label: t("circle"), value: `${(2 * nearest.distance).toFixed(1)}°`, guideKey: "circle" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("year")}
            guideKey="year"
            value={year}
            min={FIRST_YEAR}
            max={LAST_YEAR}
            step={100}
            onChange={setYear}
            display={yearText(year)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
