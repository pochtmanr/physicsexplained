"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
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
  hexToRgba,
  syncCanvas,
  type ScenePlayback,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { smallAnglePeriod, smallAngleTheta } from "@/lib/physics/pendulum";

/** Release angle: small enough for the small-angle formula to hold within 0.2 %. */
const RELEASE_DEG = 10;
const RELEASE = (RELEASE_DEG * Math.PI) / 180;
/**
 * The time axis never changes, so periods can be compared by eye. The slowest
 * setting, 4 m on the Moon, takes 9.9 s and still fits.
 */
const WINDOW = 12;
const LENGTH_MIN = 0.25;
const LENGTH_MAX = 4;
/** Half of the angle axis, in degrees: leaves room above the curve for the period. */
const DEG_RANGE = 15;

const WORLDS = [
  { key: "earth", g: 9.81 },
  { key: "moon", g: 1.62 },
  { key: "mars", g: 3.73 },
  { key: "jupiter", g: 25.9 },
] as const;
type World = (typeof WORLDS)[number];

const G_MAX = Math.max(...WORLDS.map((w) => w.g));

/**
 * The time at which a swing of period `next` is at the same point as one of
 * period `current` is at `time`. Whole swings are dropped only when that
 * would fall outside the window.
 */
function sameInstant(time: number, current: number, next: number): number {
  const swings = time / current;
  const moved = swings * next;
  if (moved <= WINDOW) return moved;
  const spare = Math.floor(WINDOW / next - (swings % 1));
  return ((swings % 1) + Math.max(0, spare)) * next;
}

/** FIG.03 — a pendulum beside the graph of its angle, on four worlds. */
export function PendulumPeriodScene() {
  const t = useTranslations("scenes.pendulumPeriod");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: 380,
    minHeight: 270,
    initialWidth: 640,
    // The string is sized from both width and height and the graph takes the
    // rest, so any shape works.
    fullView: "fill",
  });
  const [length, setLength] = useState(1);
  const [world, setWorld] = useState<World>(WORLDS[0]);
  const { g } = world;
  const period = smallAnglePeriod(length, g);
  const thetaAt = (time: number) => smallAngleTheta({ t: time, theta0: RELEASE, L: length, g });
  const degAt = (time: number) => (thetaAt(time) * 180) / Math.PI;

  const reducedMotion = useReducedMotion();
  const playbackRef = useRef<ScenePlayback | null>(null);
  /** A setting was changed after the run finished and has not been replayed yet. */
  const staleRunRef = useRef(false);
  const { props: gravityLink } = useFigureLinkTarget("gravity", "scene");

  // Every pixel size goes through `u`, so text and marks grow together in
  // full view on a large screen (docs/figure-full-view.md).
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  // The bob also grows with the drawing, so it is not a speck on a tall canvas.
  const objectScale = Math.min(2.6, Math.max(scale, Math.min(height / 380, width / 700)));
  const bobRadius = 8 * objectScale;

  // ---- Pendulum column: metre marks, then the swing ----
  const pivotY = u(26);
  const rulerX = u(12);
  const rulerW = u(22); // marks and their numbers
  // The longest string fits the height, and its swing a third of the width.
  const stringMax = Math.max(
    1,
    Math.min(
      height - pivotY - bobRadius - u(14),
      ((width * 0.36 - rulerX - rulerW - u(6)) / 2 - bobRadius) / Math.sin(RELEASE),
    ),
  );
  const pxPerMetre = stringMax / LENGTH_MAX;
  const reachX = stringMax * Math.sin(RELEASE) + bobRadius;
  const pivotX = rulerX + rulerW + reachX;
  const columnW = pivotX + reachX + u(6);
  const bobAt = (time: number) => ({
    x: pivotX + length * pxPerMetre * Math.sin(thetaAt(time)),
    y: pivotY + length * pxPerMetre * Math.cos(thetaAt(time)),
  });

  // ---- Graph ----
  const padL = columnW + u(44); // the angle numbers and the "t (s)" axis name
  const padT = u(30); // the graph's title row
  const plotW = width - padL - u(14);
  const plotH = height - padT - u(28);
  const toX = (time: number) => padL + (time / WINDOW) * plotW;
  const toY = (deg: number) => padT + (plotH * (DEG_RANGE - deg)) / (2 * DEG_RANGE);
  /** Height of the period bracket, between the curve's peak and the top edge. */
  const bracketY = toY(RELEASE_DEG + 2.5);
  const periodX = toX(period);

  // What lies under the pointer, most specific first.
  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px >= padL && px <= padL + plotW) {
      if (py < padT || py > padT + plotH) return null;
      if (px <= Math.max(periodX, padL + u(50)) + u(6) && py < toY(RELEASE_DEG)) return "period";
      const cursorX = toX(playbackRef.current?.getTime() ?? 0);
      const curveY = toY(degAt(((px - padL) / plotW) * WINDOW));
      if (Math.abs(py - curveY) <= u(9)) return "theta";
      if (Math.abs(px - cursorX) <= u(6)) return "scrub";
      // A whole plot stands for the quantity it plots.
      return "theta";
    }
    const bob = bobAt(playbackRef.current?.getTime() ?? 0);
    if (Math.hypot(px - bob.x, py - bob.y) <= bobRadius + u(8)) return "theta";
    if (px < columnW && py >= pivotY - u(8) && py <= bob.y) return "length";
    return null;
  });
  const { activeKey, pointer } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: WINDOW,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const bob = bobAt(time);
      const thetaFocused = activeKey === "theta";
      const lengthFocused = activeKey === "length";
      const periodFocused = activeKey === "period";

      // ---- Pendulum ----
      // Metre marks, measured down from the pivot
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      for (let m = 0; m <= LENGTH_MAX; m++) {
        const y = pivotY + m * pxPerMetre;
        ctx.beginPath();
        ctx.moveTo(rulerX, y);
        ctx.lineTo(rulerX + u(5), y);
        ctx.stroke();
        drawLabel(ctx, String(m), rulerX + u(9), y, {
          bounds,
          color: tokens.textLabel,
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, "m", rulerX + u(9), pivotY - u(14), {
        bounds,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
      });

      // Support, and the vertical through it
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(pivotX - u(16), pivotY);
      ctx.lineTo(pivotX + u(16), pivotY);
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(pivotX, pivotY + length * pxPerMetre);
      ctx.stroke();
      ctx.setLineDash([]);

      // String
      ctx.strokeStyle = lengthFocused ? tokens.cyan : tokens.textDim;
      ctx.lineWidth = u(lengthFocused ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(bob.x, bob.y);
      ctx.stroke();

      // Bob: glows only while it is moving.
      if (playback.status === "playing") {
        ctx.shadowColor = hexToRgba(tokens.cyan, 0.55);
        ctx.shadowBlur = u(12);
      }
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(bob.x, bob.y, bobRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      if (thetaFocused) {
        drawFocusRing(ctx, bob.x, bob.y, bobRadius + u(5), tokens.cyan, scale);
      }

      // Gravity is drawn only while it is pointed at: an arrow whose length
      // compares the four worlds.
      if (activeKey === "gravity") {
        const x = pivotX + u(10);
        const y0 = pivotY + u(8);
        drawArrow(ctx, x, y0, x, y0 + (g / G_MAX) * u(110), tokens.amber, u(2.5), u(7));
        drawLabel(ctx, "g", x + u(7), y0 + u(6), {
          bounds,
          color: tokens.amber,
          font: tokens.fontLabel,
          plate: tokens.bg1,
          scale,
        });
      }
      if (lengthFocused) {
        drawLabel(ctx, `${length.toFixed(2)} m`, pivotX, pivotY - u(13), {
          bounds,
          color: tokens.cyan,
          align: "center",
          font: tokens.fontLabel,
          plate: tokens.bg1,
          scale,
        });
      }

      // ---- Graph ----
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let s = 2; s <= WINDOW; s += 2) {
        ctx.moveTo(toX(s), padT);
        ctx.lineTo(toX(s), padT + plotH);
      }
      for (const deg of [-RELEASE_DEG, RELEASE_DEG]) {
        ctx.moveTo(padL, toY(deg));
        ctx.lineTo(padL + plotW, toY(deg));
      }
      ctx.stroke();

      // Axes and the zero line
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(padL + plotW, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(padL, toY(0));
      ctx.lineTo(padL + plotW, toY(0));
      ctx.stroke();
      ctx.setLineDash([]);

      // The stretch of one period, faintly filled
      ctx.fillStyle = hexToRgba(tokens.amber, periodFocused ? 0.16 : 0.07);
      ctx.fillRect(padL, bracketY, periodX - padL, padT + plotH - bracketY);

      // Curve: what has happened drawn in full, what is to come faintly.
      const trace = (from: number, to: number) => {
        // Two points per pixel keep the shortest period (0.63 s) smooth.
        const n = Math.max(2, Math.ceil(((to - from) / WINDOW) * plotW * 2));
        ctx.beginPath();
        for (let i = 0; i <= n; i++) {
          const at = from + (i / n) * (to - from);
          if (i === 0) ctx.moveTo(toX(at), toY(degAt(at)));
          else ctx.lineTo(toX(at), toY(degAt(at)));
        }
        ctx.stroke();
      };
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(thetaFocused ? 2 : 1.5);
      ctx.globalAlpha = 0.35;
      trace(0, WINDOW);
      ctx.globalAlpha = 1;
      ctx.lineWidth = u(thetaFocused ? 3 : 2);
      if (time > 0) trace(0, time);

      // One period, from the first peak to the next
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(periodFocused ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.moveTo(padL, bracketY - u(4));
      ctx.lineTo(padL, bracketY + u(4));
      ctx.moveTo(padL, bracketY);
      ctx.lineTo(periodX, bracketY);
      ctx.moveTo(periodX, bracketY - u(4));
      ctx.lineTo(periodX, bracketY + u(4));
      ctx.stroke();
      // On the bracket where it fits, beside it when the period is short.
      const periodText = periodFocused ? `T = ${period.toFixed(2)} s` : "T";
      ctx.font = tokens.fontLabel;
      const fits = ctx.measureText(periodText).width + u(24) <= periodX - padL;
      drawLabel(
        ctx,
        periodText,
        fits ? (padL + periodX) / 2 : periodX + u(6),
        bracketY,
        {
          bounds,
          color: tokens.amber,
          align: fits ? "center" : "left",
          font: tokens.fontLabel,
          plate: tokens.bg1,
          scale,
        },
      );

      // Cursor line and dot
      const scrubFocused = activeKey === "scrub";
      const cursorX = toX(time);
      ctx.strokeStyle = scrubFocused ? tokens.cyan : tokens.axes;
      ctx.lineWidth = scrubFocused ? u(1.5) : 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(cursorX, toY(RELEASE_DEG));
      ctx.lineTo(cursorX, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(cursorX, toY(degAt(time)), u(4), 0, Math.PI * 2);
      ctx.fill();

      // Title, axis numbers and axis name
      drawLabel(ctx, "θ(t)  (°)", padL, padT - u(14), {
        bounds,
        color: thetaFocused ? tokens.textBright : tokens.textDim,
        font: tokens.fontLabel,
      });
      for (const deg of [-RELEASE_DEG, 0, RELEASE_DEG]) {
        drawLabel(ctx, String(deg), padL - u(6), toY(deg), {
          bounds,
          color: tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
      }
      const tickY = padT + plotH + u(14);
      for (let s = 0; s <= WINDOW; s += 2) {
        drawLabel(ctx, String(s), toX(s), tickY, {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, "t (s)", padL - u(8), tickY, {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });

      // Measurement guidelines: while the pointer is on the plot, read the
      // curve at that time off both axes.
      if (
        pointer &&
        pointer.x >= padL &&
        pointer.x <= padL + plotW &&
        pointer.y >= padT &&
        pointer.y <= padT + plotH
      ) {
        const at = ((pointer.x - padL) / plotW) * WINDOW;
        const y = toY(degAt(at));
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(pointer.x, y);
        ctx.lineTo(pointer.x, padT + plotH);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        // On plates, so they stay readable over tick numbers and grid.
        drawLabel(ctx, `${degAt(at).toFixed(1)}°`, padL - u(3), y, {
          bounds,
          color: tokens.cyan,
          align: "right",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale,
        });
        drawLabel(ctx, `${at.toFixed(2)} s`, pointer.x, tickY, {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale,
        });
      }
    },
  });
  // The hit test above runs between renders and needs the live clock.
  playbackRef.current = playback;

  // A new length or world changes the rhythm, not the run: the bob stays at
  // the same point of its swing and goes on from there.
  const keepPhase = (nextPeriod: number) => {
    if (playback.status === "ended") staleRunRef.current = true;
    playback.seek(sameInstant(playback.getTime(), period, nextPeriod));
  };

  const changeLength = (next: number) => {
    if (next === length) return;
    keepPhase(smallAnglePeriod(next, g));
    setLength(next);
  };

  // A finished run has nothing left to show the change on, so swing again,
  // once, when the reader lets go. With reduced motion it waits for Play.
  const commit = () => {
    if (!staleRunRef.current) return;
    staleRunRef.current = false;
    if (playback.status !== "playing" && !reducedMotion) playback.replay();
  };

  /** A button press is a change and its release in one. */
  const pickWorld = (next: World) => {
    if (next.key === world.key) return;
    keepPhase(smallAnglePeriod(length, next.g));
    setWorld(next);
    commit();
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
                label: "T",
                value: `${period.toFixed(2)} s`,
                color: "var(--color-amber)",
                guideKey: "period",
              },
              { label: "L", value: `${length.toFixed(2)} m`, guideKey: "length" },
              { label: "g", value: `${g.toFixed(2)} m/s²`, guideKey: "gravity" },
              {
                label: t("frequency"),
                value: `${(1 / period).toFixed(2)} Hz`,
                guideKey: "frequency",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("length")}
            guideKey="length"
            value={length}
            min={LENGTH_MIN}
            max={LENGTH_MAX}
            step={0.05}
            onChange={changeLength}
            onCommit={commit}
            display={`${length.toFixed(2)} m`}
          />
          <div
            role="group"
            aria-label={t("world")}
            className="figure-link flex flex-wrap items-center gap-2"
            {...gravityLink}
          >
            {WORLDS.map((w) => (
              <Button key={w.key} active={w.key === world.key} onClick={() => pickWorld(w)}>
                {t(w.key)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
