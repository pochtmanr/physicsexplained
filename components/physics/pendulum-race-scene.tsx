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
  syncCanvas,
  type ScenePlayback,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { exactLargeAnglePeriod, exactPendulumState } from "@/lib/physics/pendulum";

/** Length of every pendulum, in metres. */
const LENGTH = 1.2;
/** Long enough for a 40° swing to fall half a swing behind a 10° one. */
const T_MAX = 40;
/** Amplitude of the gentlest pendulum, in degrees. The middle one is halfway to the widest. */
const GENTLE_DEG = 10;
const DEFAULT_WIDE_DEG = 40;
/** Masses in kg, gentlest pendulum first. */
const DIFFERENT_MASSES = [1, 3, 10];
const EQUAL_MASSES = [3, 3, 3];
const SPEEDS = [1, 2, 4];
const MAX_HEIGHT = 400;
/** Lag at which one pendulum is at its turn while the other crosses the middle. */
const QUARTER = 0.25;

/** Guide key of each pendulum's period, gentlest first. */
const PERIOD_KEYS = ["periodGentle", "periodMiddle", "periodWide"] as const;

const rad = (deg: number) => (deg * Math.PI) / 180;
const amplitudesFor = (wideDeg: number) => [GENTLE_DEG, (GENTLE_DEG + wideDeg) / 2, wideDeg];
/** Bob radius at scale 1: balls of one material, so the radius grows as ∛m. */
const bobRadius = (mass: number) => 6.5 * Math.cbrt(mass);

/**
 * FIG.04: three pendulums of one length, released together from different
 * angles. They start in step and drift apart, because the period depends
 * slightly on the amplitude. The mass changes nothing.
 */
export function PendulumRaceScene() {
  const t = useTranslations("scenes.pendulumRace");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64,
    maxHeight: MAX_HEIGHT,
    minHeight: 330,
    initialWidth: 600,
    // Pendulums and graph are sized from both directions, so any shape works.
    fullView: "fill",
  });
  const [wideDeg, setWideDeg] = useState(DEFAULT_WIDE_DEG);
  const [equalMasses, setEqualMasses] = useState(false);
  const [speed, setSpeed] = useState(1);
  const playbackRef = useRef<ScenePlayback | null>(null);
  const { props: massesLink } = useFigureLinkTarget("masses", "scene");
  const { props: speedLink } = useFigureLinkTarget("speed", "scene");

  const amplitudes = amplitudesFor(wideDeg);
  const masses = equalMasses ? EQUAL_MASSES : DIFFERENT_MASSES;
  const periods = amplitudes.map((a) => exactLargeAnglePeriod(rad(a), LENGTH));
  /** How many swings pendulum `i` has fallen behind the gentlest one. */
  const lagAt = (i: number, time: number) => time / periods[0] - time / periods[i];
  const thetaAt = (i: number, time: number) =>
    exactPendulumState({ t: time, theta0: rad(amplitudes[i]), L: LENGTH }).theta;

  // Text and hairlines use `u`, the bobs `o` (docs/figure-full-view.md).
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, Math.min(height / MAX_HEIGHT, width / 600)));
  const o = (n: number) => n * objectScale;

  const padX = u(10);
  const nameY = u(14);
  const massY = u(31);
  const beamY = u(46);
  // Room for the larger bob of the two mass settings, so switching between
  // them moves nothing.
  const reserved = DIFFERENT_MASSES.map((m, i) => o(bobRadius(Math.max(m, EQUAL_MASSES[i]))));
  /** Half the width each pendulum needs with strings of `len` pixels. */
  const halfWidths = (len: number, amps: number[]) =>
    amps.map((a, i) => Math.max(len * Math.sin(rad(a)) + reserved[i], u(22)));
  const slotGap = u(6);
  const room = width - 2 * padX - 2 * slotGap;
  const sum = (ns: number[]) => ns.reduce((total, n) => total + n, 0);
  /** Longest string for which the three swings fit side by side under `limit`. */
  const fitLength = (amps: number[], limit: number) => {
    let lo = 0;
    let hi = limit;
    if (2 * sum(halfWidths(hi, amps)) <= room) return hi;
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2;
      if (2 * sum(halfWidths(mid, amps)) <= room) lo = mid;
      else hi = mid;
    }
    return lo;
  };

  // The graph keeps its place while the amplitude is dragged: it starts below
  // the strings that fit at the default amplitude, and they never get longer.
  const titleRow = u(22);
  const tickRow = u(22);
  const minGraphH = Math.max(u(70), height * 0.2);
  const belowBeam = reserved[2] + u(8);
  const maxLength = height - beamY - belowBeam - titleRow - minGraphH - tickRow;
  const baseLength = fitLength(amplitudesFor(DEFAULT_WIDE_DEG), maxLength);
  const stringPx = fitLength(amplitudes, baseLength);
  const halves = halfWidths(stringPx, amplitudes);
  const spare = Math.max(0, width - 2 * padX - 2 * sum(halves)) / 4;
  const pivots = halves.map(
    (half, i) => padX + spare * (i + 1) + 2 * sum(halves.slice(0, i)) + half,
  );
  const bobAt = (i: number, time: number) => {
    const theta = thetaAt(i, time);
    return { x: pivots[i] + stringPx * Math.sin(theta), y: beamY + stringPx * Math.cos(theta) };
  };

  const graphX = u(46);
  const graphW = width - graphX - u(40);
  const graphTitleY = beamY + baseLength + belowBeam;
  const graphTop = graphTitleY + titleRow;
  const graphH = height - tickRow - graphTop;
  const lagMax = Math.max(0.5, lagAt(2, T_MAX)) * 1.12;
  const lagStep = [0.25, 0.5, 1].find((s) => (s / lagMax) * graphH >= u(16)) ?? 1;
  const toGraph = (time: number, lag: number) => ({
    x: graphX + (time / T_MAX) * graphW,
    y: graphTop + graphH - (lag / lagMax) * graphH,
  });

  const inGraph = (px: number, py: number) =>
    px >= graphX && px <= graphX + graphW && py >= graphTitleY && py <= graphTop + graphH;
  /** The lag line closest to the pointer, 1 (middle) or 2 (widest). */
  const nearestLine = (px: number, py: number) => {
    const time = Math.min(T_MAX, Math.max(0, ((px - graphX) / graphW) * T_MAX));
    const away = (i: number) => Math.abs(py - toGraph(time, lagAt(i, time)).y);
    return away(1) < away(2) ? 1 : 2;
  };

  // A bob first, then the column it swings in, then the graph.
  const hover = useSceneHover(canvasRef, (px, py) => {
    const time = playbackRef.current?.getTime() ?? 0;
    for (let i = 0; i < 3; i++) {
      const bob = bobAt(i, time);
      if (Math.hypot(px - bob.x, py - bob.y) <= o(bobRadius(masses[i])) + u(9)) {
        return PERIOD_KEYS[i];
      }
    }
    if (inGraph(px, py)) return nearestLine(px, py) === 1 ? "periodMiddle" : "lag";
    if (py < graphTitleY) {
      for (let i = 0; i < 3; i++) {
        if (Math.abs(px - pivots[i]) <= halves[i]) return PERIOD_KEYS[i];
      }
    }
    return null;
  });
  const { activeKey, pointer } = hover;
  const focused = (i: number) =>
    activeKey === PERIOD_KEYS[i] ||
    (i === 0 && activeKey === "swings") ||
    (i === 2 && activeKey === "amplitude");

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    rate: speed,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const colors = [tokens.cyan, tokens.amber, tokens.magenta];

      // Beam the pendulums hang from, thickened upwards.
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(padX, beamY - u(1));
      ctx.lineTo(width - padX, beamY - u(1));
      ctx.stroke();

      for (let i = 0; i < 3; i++) {
        const px = pivots[i];
        const amp = rad(amplitudes[i]);
        const bob = bobAt(i, time);
        const r = o(bobRadius(masses[i]));

        // The middle, where a pendulum in step with the others crosses together.
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(2), u(4)]);
        ctx.beginPath();
        ctx.moveTo(px, beamY);
        ctx.lineTo(px, beamY + stringPx);
        ctx.stroke();
        ctx.setLineDash([]);

        // Arc of the full swing
        ctx.strokeStyle = focused(i) ? colors[i] : hexToRgba(tokens.axes, 0.5);
        ctx.lineWidth = focused(i) ? u(1.5) : 1;
        ctx.beginPath();
        ctx.arc(px, beamY, stringPx, Math.PI / 2 - amp, Math.PI / 2 + amp);
        ctx.stroke();

        // String and bob
        ctx.strokeStyle = tokens.textDim;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.moveTo(px, beamY);
        ctx.lineTo(bob.x, bob.y);
        ctx.stroke();
        if (playback.status === "playing") {
          ctx.shadowColor = hexToRgba(colors[i], 0.5);
          ctx.shadowBlur = u(10);
        }
        ctx.fillStyle = colors[i];
        ctx.beginPath();
        ctx.arc(bob.x, bob.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        if (focused(i) || activeKey === "masses") {
          drawFocusRing(ctx, bob.x, bob.y, r + u(5), colors[i], scale);
        }

        // Name above the beam: release angle, then mass.
        drawLabel(ctx, `${amplitudes[i]}°`, px, nameY, {
          bounds,
          color: focused(i) ? tokens.textBright : colors[i],
          align: "center",
          font: tokens.fontHudLarge,
        });
        drawLabel(ctx, `${masses[i]} kg`, px, massY, {
          bounds,
          color: activeKey === "masses" ? tokens.textBright : tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }

      // ---- Lag behind the gentlest pendulum ----
      const timeStep = graphW > u(420) ? 5 : 10;
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let s = timeStep; s <= T_MAX; s += timeStep) {
        const { x } = toGraph(s, 0);
        ctx.moveTo(x, graphTop);
        ctx.lineTo(x, graphTop + graphH);
      }
      for (let lag = lagStep; lag <= lagMax; lag += lagStep) {
        const { y } = toGraph(0, lag);
        ctx.moveTo(graphX, y);
        ctx.lineTo(graphX + graphW, y);
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(graphX, graphTop);
      ctx.lineTo(graphX, graphTop + graphH);
      ctx.lineTo(graphX + graphW, graphTop + graphH);
      ctx.stroke();

      // A quarter of a swing: one is at its turn as the other crosses the middle.
      const quarterY = toGraph(0, QUARTER).y;
      ctx.strokeStyle = tokens.axes;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(graphX, quarterY);
      ctx.lineTo(graphX + graphW, quarterY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Lag lines: faint over the whole run, solid up to now.
      const lineFocus = activeKey === "lag" ? 2 : activeKey === "periodMiddle" ? 1 : null;
      for (const i of [1, 2]) {
        const from = toGraph(0, 0);
        const now = toGraph(time, lagAt(i, time));
        const end = toGraph(T_MAX, lagAt(i, T_MAX));
        const dim = lineFocus !== null && lineFocus !== i ? 0.35 : 1;
        ctx.strokeStyle = colors[i];
        ctx.lineWidth = u(lineFocus === i ? 3 : 2);
        ctx.globalAlpha = 0.3 * dim;
        ctx.beginPath();
        ctx.moveTo(now.x, now.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
        ctx.globalAlpha = dim;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(now.x, now.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = colors[i];
        ctx.beginPath();
        ctx.arc(now.x, now.y, u(4), 0, Math.PI * 2);
        ctx.fill();
      }

      // Cursor
      const cursorX = toGraph(time, 0).x;
      const scrubFocused = activeKey === "scrub";
      ctx.strokeStyle = scrubFocused ? tokens.cyan : tokens.axes;
      ctx.lineWidth = scrubFocused ? u(1.5) : 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(cursorX, graphTop);
      ctx.lineTo(cursorX, graphTop + graphH);
      ctx.stroke();
      ctx.setLineDash([]);

      // Labels, after the lines.
      drawLabel(ctx, t("lagTitle"), graphX, graphTitleY + titleRow / 2 - u(1), {
        bounds,
        color: activeKey === "lag" ? tokens.textBright : tokens.textDim,
        direction: "inherit",
        font: tokens.fontLabel,
      });
      // Named on the side where the widest pendulum's line is clear of it.
      const quarterOnLeft = lagAt(2, T_MAX * 0.45) < QUARTER;
      drawLabel(
        ctx,
        t("quarter"),
        quarterOnLeft ? graphX + u(6) : graphX + graphW - u(6),
        quarterY - u(3),
        {
          bounds,
          color: tokens.textLabel,
          align: quarterOnLeft ? "left" : "right",
          baseline: "bottom",
          direction: "inherit",
          font: tokens.fontHudSmall,
          plate: hexToRgba(tokens.bg, 0.8),
          scale,
        },
      );
      for (let lag = 0; lag <= lagMax; lag += lagStep) {
        drawLabel(ctx, formatTick(lag, lagStep === 0.25 ? 0.01 : lagStep), graphX - u(6), toGraph(0, lag).y, {
          bounds,
          color: tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
      }
      const tickY = graphTop + graphH + tickRow / 2 + u(1);
      for (let s = 0; s <= T_MAX; s += timeStep) {
        drawLabel(ctx, String(s), toGraph(s, 0).x, tickY, {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, "t (s)", graphX - u(8), tickY, {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
      // Each line is named at its end, unless the two are too close to tell apart.
      const ends = [1, 2].map((i) => toGraph(T_MAX, lagAt(i, T_MAX)).y);
      for (const i of [2, 1]) {
        if (i === 1 && ends[0] - ends[1] < u(13)) continue;
        drawLabel(ctx, `${amplitudes[i]}°`, graphX + graphW + u(6), ends[i - 1], {
          bounds,
          color: colors[i],
          font: tokens.fontHudSmall,
        });
      }

      // Measurement guidelines: read the nearer line off both axes.
      if (pointer && inGraph(pointer.x, pointer.y)) {
        const i = nearestLine(pointer.x, pointer.y);
        const at = ((pointer.x - graphX) / graphW) * T_MAX;
        const p = toGraph(at, lagAt(i, at));
        ctx.strokeStyle = colors[i];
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
        drawLabel(ctx, lagAt(i, at).toFixed(2), graphX - u(4), p.y, {
          bounds,
          color: colors[i],
          align: "right",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale,
        });
        drawLabel(ctx, `${at.toFixed(1)} s`, p.x, graphTop + graphH - u(3), {
          bounds,
          color: tokens.textBright,
          align: "center",
          baseline: "bottom",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale,
        });
      }
    },
  });
  // The hit test above runs between renders and needs the live clock.
  playbackRef.current = playback;

  const now = playback.time;
  const cssColors = ["var(--color-cyan)", "var(--color-amber)", "var(--color-magenta)"];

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
              ...PERIOD_KEYS.map((key, i) => ({
                label: <span dir="ltr">{`T(${amplitudes[i]}°)`}</span>,
                value: `${periods[i].toFixed(3)} s`,
                color: cssColors[i],
                guideKey: key,
              })),
              {
                label: t("swings"),
                value: (now / periods[0]).toFixed(1),
                color: cssColors[0],
                guideKey: "swings",
              },
              {
                label: t("lag"),
                value: lagAt(2, now).toFixed(2),
                color: cssColors[2],
                guideKey: "lag",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("amplitude")}
            guideKey="amplitude"
            value={wideDeg}
            min={GENTLE_DEG}
            max={80}
            step={2}
            onChange={setWideDeg}
            display={`${wideDeg}°`}
          />
          <div
            role="group"
            aria-label={t("masses")}
            className="figure-link flex flex-wrap items-center gap-2"
            {...massesLink}
          >
            <span className="text-sm text-[var(--color-fg-2)]">{t("masses")}</span>
            <Button active={!equalMasses} onClick={() => setEqualMasses(false)}>
              <span dir="ltr" className="normal-case">{t("different")}</span>
            </Button>
            <Button active={equalMasses} onClick={() => setEqualMasses(true)}>
              <span className="normal-case">{t("equal")}</span>
            </Button>
          </div>
          <div
            role="group"
            aria-label={t("speed")}
            className="figure-link flex flex-wrap items-center gap-2"
            {...speedLink}
          >
            <span className="text-sm text-[var(--color-fg-2)]">{t("speed")}</span>
            {SPEEDS.map((s) => (
              <Button key={s} active={speed === s} onClick={() => setSpeed(s)}>
                <span dir="ltr">{`${s}×`}</span>
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
