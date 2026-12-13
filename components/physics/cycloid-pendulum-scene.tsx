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
  hexToRgba,
  syncCanvas,
  type ScenePlayback,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  cycloidalArcLength,
  cycloidalBob,
  cycloidalCheekPoint,
  exactLargeAnglePeriod,
  exactPendulumState,
  smallAnglePeriod,
} from "@/lib/physics/pendulum";

/** String length in metres. */
const LENGTH = 1;
const T_MAX = 16;
/** Release angle of the faint comparison pendulum, in degrees. */
const SMALL_DEG = 10;
const MAX_DEG = 70;
const MAX_HEIGHT = 420;

const rad = (deg: number) => (deg * Math.PI) / 180;

/** Everything in metres from the pivot: x to the right, y down. */
interface Pose {
  /** Angle of the free part of the string to the vertical. */
  angle: number;
  /** Where the free part starts: on a cheek, or the pivot itself. */
  leaves: { x: number; y: number };
  bob: { x: number; y: number };
}

/** A pendulum whose free string is at `angle`, with or without cheeks. */
function poseAt(angle: number, cheeks: boolean): Pose {
  if (cheeks) {
    const { x, y } = cycloidalBob(LENGTH * Math.sin(angle), LENGTH);
    return { angle, leaves: cycloidalCheekPoint(angle, LENGTH), bob: { x, y } };
  }
  return {
    angle,
    leaves: { x: 0, y: 0 },
    bob: { x: LENGTH * Math.sin(angle), y: LENGTH * Math.cos(angle) },
  };
}

/**
 * Pose at time `t` after release at rest with the free string at `release`.
 * Both cases are exact: simple harmonic motion along the cycloid, and the
 * full pendulum equation on the circle.
 */
function poseAtTime(t: number, release: number, cheeks: boolean): Pose {
  if (!cheeks) {
    return poseAt(exactPendulumState({ t, theta0: release, L: LENGTH }).theta, false);
  }
  const s = cycloidalArcLength(LENGTH * Math.sin(release), t, LENGTH);
  return poseAt(Math.asin(Math.max(-1, Math.min(1, s / LENGTH))), true);
}

/**
 * FIG.05: Huygens' clock cheeks. The string wraps on two cycloidal cheeks,
 * which puts the bob on a cycloid, where every swing takes the same time.
 * With the cheeks off it is an ordinary pendulum and wide swings take longer.
 */
export function CycloidPendulumScene() {
  const t = useTranslations("scenes.cycloidPendulum");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.7,
    maxHeight: MAX_HEIGHT,
    minHeight: 290,
    initialWidth: 600,
    // The swing is fitted into whatever room is left above the strip.
    fullView: "fill",
  });
  const [cheeks, setCheeks] = useState(true);
  const [releaseDeg, setReleaseDeg] = useState(60);
  const playbackRef = useRef<ScenePlayback | null>(null);
  const { props: cheeksLink } = useFigureLinkTarget("cheeks", "scene");

  const release = rad(releaseDeg);
  const small = rad(SMALL_DEG);
  const periodOf = (angle: number) =>
    cheeks ? smallAnglePeriod(LENGTH) : exactLargeAnglePeriod(angle, LENGTH);
  const periodWide = periodOf(release);
  const periodSmall = periodOf(small);

  // Text and hairlines use `u`, the bobs `o` (docs/figure-full-view.md).
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, Math.min(height / MAX_HEIGHT, width / 600)));
  const o = (n: number) => n * objectScale;
  const wideR = o(10);
  const smallR = o(7);

  // Strip at the bottom: title, one lane per pendulum, time numbers.
  const stripTitle = u(22);
  const laneH = u(12);
  const laneGap = u(12);
  const tickRow = u(22);
  const stripTop = height - stripTitle - 2 * laneH - laneGap - tickRow;
  const laneTop = [stripTop + stripTitle, stripTop + stripTitle + laneH + laneGap];
  const laneX = u(58);
  const laneW = width - laneX - u(16);
  const timeToX = (time: number) => laneX + (time / T_MAX) * laneW;

  // The widest swing (on the circle, at the largest angle) must fit across,
  // and the string below the beam must fit above the strip.
  const headroom = u(14);
  const footroom = wideR + u(10);
  const pxPerMetre = Math.min(
    (width / 2 - wideR - u(8)) / (LENGTH * Math.sin(rad(MAX_DEG))),
    (stripTop - headroom - footroom) / LENGTH,
  );
  const pivotX = width / 2;
  const pivotY = headroom + Math.max(0, stripTop - headroom - footroom - pxPerMetre * LENGTH) / 2;
  const toPx = (p: { x: number; y: number }) => ({
    x: pivotX + p.x * pxPerMetre,
    y: pivotY + p.y * pxPerMetre,
  });
  /** Bob positions along one of the two paths, from one end to the other. */
  const pathPoints = (onCycloid: boolean) =>
    Array.from({ length: 61 }, (_, i) =>
      toPx(poseAt(rad(MAX_DEG) * (i / 30 - 1), onCycloid).bob),
    );

  // A bob first, then the strip, the cheeks, and the two paths.
  const hover = useSceneHover(canvasRef, (px, py) => {
    const time = playbackRef.current?.getTime() ?? 0;
    const near = (angle: number, r: number) => {
      const bob = toPx(poseAtTime(time, angle, cheeks).bob);
      return Math.hypot(px - bob.x, py - bob.y) <= r + u(9);
    };
    if (near(release, wideR)) return "periodWide";
    if (near(small, smallR)) return "periodSmall";
    if (py >= stripTop) return "crossings";
    const side = Math.abs(px - pivotX) / pxPerMetre;
    const depth = (py - pivotY) / pxPerMetre;
    if (depth >= 0 && side <= (Math.PI / 4) * LENGTH) {
      // Inside a cheek: higher than its edge at this distance from the middle.
      for (let a = 0; a <= 90; a += 3) {
        const edge = cycloidalCheekPoint(rad(a), LENGTH);
        if (edge.x >= side) {
          if (depth <= edge.y) return "cheeks";
          break;
        }
      }
    }
    for (const onCycloid of [true, false]) {
      if (pathPoints(onCycloid).some((p) => Math.hypot(px - p.x, py - p.y) <= u(9))) return "paths";
    }
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };

      // Cheeks: solid while in use, an outline while taken away.
      const cheeksFocused = activeKey === "cheeks";
      for (const side of [-1, 1]) {
        const corner = cycloidalCheekPoint(Math.PI / 2, LENGTH);
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        for (let i = 1; i <= 40; i++) {
          const p = toPx(cycloidalCheekPoint((side * (i / 40) * Math.PI) / 2, LENGTH));
          ctx.lineTo(p.x, p.y);
        }
        const top = toPx({ x: side * corner.x, y: 0 });
        ctx.lineTo(top.x, top.y);
        ctx.closePath();
        if (cheeks) {
          ctx.fillStyle = hexToRgba(tokens.axes, cheeksFocused ? 0.4 : 0.22);
          ctx.fill();
        } else {
          ctx.setLineDash([u(3), u(4)]);
        }
        ctx.strokeStyle = cheeksFocused ? tokens.cyan : tokens.axes;
        ctx.lineWidth = cheeksFocused ? u(2) : u(1);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // The middle
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(4)]);
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(pivotX, pivotY + LENGTH * pxPerMetre);
      ctx.stroke();
      ctx.setLineDash([]);

      // Both paths: the one in use solid, the other dashed.
      const pathsFocused = activeKey === "paths";
      for (const onCycloid of [false, true]) {
        const inUse = onCycloid === cheeks;
        ctx.strokeStyle = onCycloid ? tokens.mint : tokens.purple;
        ctx.globalAlpha = inUse || pathsFocused ? 1 : 0.6;
        ctx.lineWidth = u(pathsFocused ? 3 : inUse ? 2 : 1.5);
        if (!inUse) ctx.setLineDash([u(5), u(4)]);
        ctx.beginPath();
        pathPoints(onCycloid).forEach((p, i) => {
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
      }
      // Their names: the circle's outside it, the cycloid's inside.
      const onCircle = toPx(poseAt(-rad(35), false).bob);
      drawLabel(ctx, t("circle"), onCircle.x - u(8), onCircle.y + u(10), {
        bounds,
        color: pathsFocused ? tokens.textBright : tokens.purple,
        align: "right",
        direction: "inherit",
        font: tokens.fontHudSmall,
      });
      const onCycloidPath = toPx(poseAt(-rad(50), true).bob);
      drawLabel(ctx, t("cycloid"), onCycloidPath.x + u(10), onCycloidPath.y, {
        bounds,
        color: pathsFocused ? tokens.textBright : tokens.mint,
        direction: "inherit",
        font: tokens.fontHudSmall,
      });

      // Release position of the wide swing, and its angle while pointed at.
      const start = poseAt(release, cheeks);
      const startBob = toPx(start.bob);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.arc(startBob.x, startBob.y, wideR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      if (activeKey === "amplitude") {
        const from = toPx(start.leaves);
        const arcR = Math.min(u(34), 0.3 * LENGTH * pxPerMetre);
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(from.x, from.y + arcR * 1.4);
        ctx.lineTo(from.x, from.y);
        ctx.lineTo(startBob.x, startBob.y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(from.x, from.y, arcR, Math.PI / 2 - release, Math.PI / 2);
        ctx.stroke();
        drawLabel(
          ctx,
          `${releaseDeg}°`,
          from.x + (arcR + u(8)) * Math.sin(release / 2),
          from.y + (arcR + u(8)) * Math.cos(release / 2),
          {
            bounds,
            color: tokens.cyan,
            baseline: "top",
            font: tokens.fontLabel,
            plate: tokens.bg1,
            scale,
          },
        );
      }

      // The two pendulums, the small one faint and behind.
      const drawPendulum = (angle: number, r: number, color: string, key: string, alpha: number) => {
        const pose = poseAtTime(time, angle, cheeks);
        const bob = toPx(pose.bob);
        const focused = activeKey === key;
        ctx.globalAlpha = focused ? 1 : alpha;
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        if (cheeks) {
          // The wrapped part lies on the cheek up to where the string leaves it.
          for (let i = 1; i <= 20; i++) {
            const p = toPx(cycloidalCheekPoint((pose.angle * i) / 20, LENGTH));
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.lineTo(bob.x, bob.y);
        ctx.stroke();
        if (playback.status === "playing") {
          ctx.shadowColor = hexToRgba(color, 0.5);
          ctx.shadowBlur = u(10);
        }
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(bob.x, bob.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
        if (focused) drawFocusRing(ctx, bob.x, bob.y, r + u(5), color, scale);
      };
      drawPendulum(small, smallR, tokens.amber, "periodSmall", 0.55);
      drawPendulum(release, wideR, tokens.cyan, "periodWide", 1);

      // Pivot
      ctx.fillStyle = tokens.textDim;
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, u(3), 0, Math.PI * 2);
      ctx.fill();

      // ---- Strip: every crossing of the middle so far ----
      const stripFocused = activeKey === "crossings";
      drawLabel(ctx, t("crossings"), laneX, stripTop + stripTitle / 2, {
        bounds,
        color: stripFocused ? tokens.textBright : tokens.textDim,
        direction: "inherit",
        font: tokens.fontLabel,
      });
      const lanes = [
        { name: t("wide"), period: periodWide, color: tokens.cyan, key: "periodWide" },
        { name: t("small"), period: periodSmall, color: tokens.amber, key: "periodSmall" },
      ];
      /** Time of crossing `n`: the first comes a quarter period after release. */
      const crossing = (n: number, period: number) => (n / 2 + 0.25) * period;
      lanes.forEach((lane, i) => {
        const midY = laneTop[i] + laneH / 2;
        ctx.strokeStyle = tokens.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(laneX, midY);
        ctx.lineTo(laneX + laneW, midY);
        ctx.stroke();
        ctx.strokeStyle = lane.color;
        ctx.lineWidth = u(stripFocused || activeKey === lane.key ? 3 : 2);
        ctx.beginPath();
        for (let n = 0; crossing(n, lane.period) <= time; n++) {
          const x = timeToX(crossing(n, lane.period));
          ctx.moveTo(x, laneTop[i]);
          ctx.lineTo(x, laneTop[i] + laneH);
        }
        ctx.stroke();
        drawLabel(ctx, lane.name, laneX - u(8), midY, {
          bounds,
          color: lane.color,
          align: "right",
          direction: "inherit",
          font: tokens.fontHudSmall,
        });
      });
      // Crossings of the same number are joined: upright while in step,
      // leaning once the wide swing is late.
      const differenceFocused = activeKey === "difference";
      ctx.strokeStyle = differenceFocused ? tokens.textBright : tokens.axes;
      ctx.lineWidth = differenceFocused ? u(1.5) : 1;
      ctx.beginPath();
      for (let n = 0; crossing(n, periodWide) <= time; n++) {
        ctx.moveTo(timeToX(crossing(n, periodWide)), laneTop[0] + laneH + u(1));
        ctx.lineTo(timeToX(crossing(n, periodSmall)), laneTop[1] - u(1));
      }
      ctx.stroke();

      // Cursor and time numbers
      const scrubFocused = activeKey === "scrub";
      ctx.strokeStyle = scrubFocused ? tokens.cyan : tokens.axes;
      ctx.lineWidth = scrubFocused ? u(1.5) : 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(timeToX(time), laneTop[0] - u(2));
      ctx.lineTo(timeToX(time), laneTop[1] + laneH + u(2));
      ctx.stroke();
      ctx.setLineDash([]);
      const tickY = height - tickRow / 2 + u(1);
      const timeStep = laneW > u(420) ? 2 : 4;
      for (let s = 0; s <= T_MAX; s += timeStep) {
        drawLabel(ctx, String(s), timeToX(s), tickY, {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, "t (s)", laneX - u(8), tickY, {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
    },
  });
  // The hit test above runs between renders and needs the live clock.
  playbackRef.current = playback;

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
                label: t("periodWide"),
                value: `${periodWide.toFixed(3)} s`,
                color: "var(--color-cyan)",
                guideKey: "periodWide",
              },
              {
                label: t("periodSmall"),
                value: `${periodSmall.toFixed(3)} s`,
                color: "var(--color-amber)",
                guideKey: "periodSmall",
              },
              {
                label: t("difference"),
                value: `${(periodWide - periodSmall).toFixed(3)} s`,
                guideKey: "difference",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div
            role="group"
            aria-label={t("cheeks")}
            className="figure-link flex flex-wrap items-center gap-2"
            {...cheeksLink}
          >
            <span className="text-sm text-[var(--color-fg-2)]">{t("cheeks")}</span>
            <Button active={cheeks} onClick={() => setCheeks(true)}>
              {t("on")}
            </Button>
            <Button active={!cheeks} onClick={() => setCheeks(false)}>
              {t("off")}
            </Button>
            <span className="text-xs text-[var(--color-fg-2)]">
              {cheeks ? t("noteOn") : t("noteOff")}
            </span>
          </div>
          <SceneSlider
            label={t("amplitude")}
            guideKey="amplitude"
            value={releaseDeg}
            min={SMALL_DEG}
            max={MAX_DEG}
            step={1}
            onChange={setReleaseDeg}
            display={`${releaseDeg}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
