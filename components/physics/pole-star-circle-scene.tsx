"use client";

import { useRef } from "react";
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
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  FIRST_YEAR,
  LAST_YEAR,
  MAP_STARS,
  POLE_STARS,
  STAR_LINES,
  calendarYear,
  nearestPoleStar,
  poleOnMap,
  starOnMap,
  type PoleStarId,
  type SkyPoint,
} from "@/lib/physics/pole-stars";

/** Years that pass in one second of the run. */
const YEARS_PER_SECOND = 1000;
const DURATION = (LAST_YEAR - FIRST_YEAR) / YEARS_PER_SECOND;
/** Radius of the map, degrees. */
const FIELD = 36;

/** Name offsets from the star, px at scale 1, chosen so that no two names meet. */
const NAME_AT: Record<PoleStarId, { dx: number; dy: number; align: "left" | "center" | "right" }> = {
  edasich: { dx: 0, dy: -12, align: "center" },
  thuban: { dx: 8, dy: 0, align: "left" },
  kochab: { dx: 0, dy: 12, align: "center" },
  polaris: { dx: 0, dy: -12, align: "center" },
  errai: { dx: -8, dy: 0, align: "right" },
  alderamin: { dx: 8, dy: 0, align: "left" },
  deneb: { dx: 0, dy: 12, align: "center" },
  deltaCygni: { dx: 0, dy: 12, align: "center" },
  vega: { dx: 0, dy: 12, align: "center" },
};

/** Years written beside the circle (AD years as bare numbers); positive `out` is outside it, px at scale 1. */
const YEAR_MARKS = [
  { year: -10_000, out: 13, down: 0 },
  { year: -5000, out: 22, down: 17 },
  { year: 0, out: 18, down: 0 },
  { year: 5000, out: -20, down: 0 },
  { year: 10_000, out: 26, down: -14 },
  { year: 15_000, out: -13, down: 0 },
];

const JUMPS: readonly { id: PoleStarId; year: number }[] = [
  { id: "thuban", year: -2800 },
  { id: "polaris", year: 2100 },
  { id: "errai", year: 4100 },
  { id: "alderamin", year: 7500 },
  { id: "vega", year: 13_600 },
];

/** The pole's path, one point every 100 years. */
const PATH: readonly SkyPoint[] = Array.from({ length: (LAST_YEAR - FIRST_YEAR) / 100 + 1 }, (_, i) =>
  poleOnMap(FIRST_YEAR + 100 * i),
);

function JumpRow({ children }: { children: React.ReactNode }) {
  const { props } = useFigureLinkTarget("jump", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * The northern sky round the pole of the ecliptic, with the path of the
 * celestial pole through one turn of axial precession, 11,000 BC to
 * AD 15,000, among real stars.
 */
export function PoleStarCircleScene() {
  const t = useTranslations("scenes.poleStarCircle");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1,
    maxHeight: 460,
    minHeight: 280,
    initialWidth: 640,
    fullView: "fill",
  });

  const u = (n: number) => n * tokens.scale;
  const cx = width / 2;
  const cy = height / 2;
  const mapR = Math.min(width, height) / 2 - u(4);
  const k = mapR / FIELD;
  const toPx = (p: SkyPoint) => ({ x: cx + p.x * k, y: cy - p.y * k });
  const yearAt = (time: number) => Math.min(LAST_YEAR, FIRST_YEAR + YEARS_PER_SECOND * time);
  const digits = (n: number) => n.toLocaleString("en-US", { useGrouping: n >= 10_000 });
  const yearText = (year: number) => {
    const c = calendarYear(year);
    return t(c.era, { year: digits(c.year) });
  };

  const hover = useSceneHover(canvasRef, (x, y) => {
    const year = yearAt(playback.getTime());
    const pole = toPx(poleOnMap(year));
    if (Math.hypot(x - pole.x, y - pole.y) <= u(9)) return "year";
    const near = POLE_STARS.find(({ id }) => id === nearestPoleStar(year).id)!;
    const star = toPx(starOnMap(near.hip, year));
    if (Math.hypot(x - star.x, y - star.y) <= u(9)) return "star";
    const length = Math.hypot(star.x - pole.x, star.y - pole.y);
    const s = length > 0 ? ((x - pole.x) * (star.x - pole.x) + (y - pole.y) * (star.y - pole.y)) / length ** 2 : -1;
    if (s > 0 && s < 1) {
      const off = Math.hypot(x - pole.x - s * (star.x - pole.x), y - pole.y - s * (star.y - pole.y));
      if (off <= u(6)) return "distance";
    }
    const onPath = PATH.some((p) => {
      const at = toPx(p);
      return Math.hypot(x - at.x, y - at.y) <= u(8);
    });
    return onPath ? "scrub" : null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (key: string) => activeKey === key;
      const year = yearAt(time);
      const nearest = nearestPoleStar(year);
      const trace = (points: readonly { x: number; y: number }[]) => {
        ctx.beginPath();
        points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.stroke();
      };

      // ---- Sky: constellation lines and stars, inside the disc ----
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, mapR, 0, Math.PI * 2);
      ctx.clip();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      for (const chain of STAR_LINES) trace(chain.map((hip) => toPx(starOnMap(hip, year))));
      for (const [hip, , , , , mag] of MAP_STARS) {
        const p = toPx(starOnMap(hip, year));
        ctx.fillStyle = mag < 3 ? tokens.textBright : tokens.textDim;
        ctx.beginPath();
        ctx.arc(p.x, p.y, u(Math.max(0.8, 3.4 - 0.6 * mag)), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, mapR, 0, Math.PI * 2);
      ctx.stroke();

      // ---- The pole's path: all of it faint, the part already travelled bright ----
      const path = PATH.map(toPx);
      const done = Math.floor((year - FIRST_YEAR) / 100);
      const pole = toPx(poleOnMap(year));
      ctx.strokeStyle = hexToRgba(tokens.cyan, on("scrub") ? 0.8 : 0.35);
      ctx.lineWidth = u(on("scrub") ? 2.5 : 1.5);
      trace(path);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(on("scrub") ? 3 : 2);
      trace([...path.slice(0, done + 1), pole]);

      // A tick for every thousand years, longer where the year is written.
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(1);
      for (let y = FIRST_YEAR; y <= LAST_YEAR; y += 1000) {
        const p = toPx(poleOnMap(y));
        const r = Math.hypot(p.x - cx, p.y - cy);
        const [ox, oy] = [(p.x - cx) / r, (p.y - cy) / r];
        const half = u(y % 5000 === 0 ? 4.5 : 2);
        trace([
          { x: p.x - ox * half, y: p.y - oy * half },
          { x: p.x + ox * half, y: p.y + oy * half },
        ]);
      }

      // ---- The tilt: from the ecliptic pole to the celestial pole ----
      ctx.strokeStyle = tokens.textMute;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(3), u(4)]);
      trace([{ x: cx, y: cy }, pole]);
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      trace([{ x: cx - u(4), y: cy }, { x: cx + u(4), y: cy }]);
      trace([{ x: cx, y: cy - u(4) }, { x: cx, y: cy + u(4) }]);

      // ---- The nearest named star and its distance ----
      const near = POLE_STARS.find(({ id }) => id === nearest.id)!;
      const star = toPx(starOnMap(near.hip, year));
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("distance") ? 3 : 1.5);
      trace([pole, star]);
      drawFocusRing(ctx, star.x, star.y, u(on("star") ? 9 : 7), tokens.amber, tokens.scale);

      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(pole.x, pole.y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      if (on("year")) drawFocusRing(ctx, pole.x, pole.y, u(10), tokens.cyan, tokens.scale);

      // ---- Names and years ----
      const plate = { bounds, plate: tokens.bg, scale: tokens.scale, direction: "inherit" } as const;
      drawLabel(ctx, t("centre"), cx, cy + u(15), {
        ...plate,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
        align: "center",
      });
      for (const mark of YEAR_MARKS) {
        const p = toPx(poleOnMap(mark.year));
        const r = Math.hypot(p.x - cx, p.y - cy);
        drawLabel(
          ctx,
          mark.year > 0 ? digits(mark.year) : yearText(mark.year),
          p.x + (u(mark.out) * (p.x - cx)) / r,
          p.y + (u(mark.out) * (p.y - cy)) / r + u(mark.down),
          { ...plate, color: tokens.cyan, font: tokens.fontHudSmall, align: "center" },
        );
      }
      for (const { id, hip } of POLE_STARS) {
        const p = toPx(starOnMap(hip, year));
        const at = NAME_AT[id];
        drawLabel(ctx, t(`stars.${id}`), p.x + u(at.dx), p.y + u(at.dy), {
          ...plate,
          color: id === nearest.id ? tokens.amber : tokens.textBright,
          font: tokens.fontHudSmall,
          align: at.align,
        });
      }
    },
  });

  const year = yearAt(playback.time);
  const nearest = nearestPoleStar(year);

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("rate")} />
          <SceneReadout
            items={[
              { label: t("year"), value: yearText(year), color: "var(--color-cyan)", guideKey: "year" },
              { label: t("nearest"), value: t(`stars.${nearest.id}`), color: "var(--color-amber)", guideKey: "star" },
              { label: t("distance"), value: `${nearest.distance.toFixed(1)}°`, guideKey: "distance" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <JumpRow>
            {JUMPS.map((jump) => (
              <Button
                key={jump.id}
                onClick={() => {
                  playback.pause();
                  playback.seek((jump.year - FIRST_YEAR) / YEARS_PER_SECOND);
                }}
              >
                {t("jump", { star: t(`stars.${jump.id}`), year: yearText(jump.year) })}
              </Button>
            ))}
          </JumpRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
