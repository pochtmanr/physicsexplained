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
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
  type ScenePlayback,
} from "@/components/physics/_shared";
import { centrifugalAccel2D, coriolisAccel2D, type Vec2 } from "@/lib/physics/rotating-frame";
import {
  releasedOutside,
  releasedReachesRim,
  releasedRiding,
  releasedRidingVelocity,
  turnedAxes,
} from "@/lib/physics/spinning-platform";

/** Side of the drawing at full inline size, in px, and px per metre there. */
const BASE_SIZE = 360;
const PX_PER_M = 100;
/** Radius of the carousel and distance of the rider from its centre, m. */
const RIM_R = 1.5;
const RIDER_R = 0.9;
/** How far the carousel turns before the rider lets go, rad. */
const HOLD_ANGLE = 0.9;
/** The run lasts about two seconds, so it is shown at half speed. */
const RATE = 0.5;
/** Past the end of any run: a finished run stays finished when the spin changes. */
const END = 1e6;
/** Arrow length for an acceleration of Ω² × 1 m, at full inline size, in px. */
const ARROW_PX = 26;

type Frame = "rider" | "outside";

/**
 * FIG.06a — a rider on a carousel holds a ball and lets it go. From outside
 * the ball leaves along the tangent; from the seat it starts straight outwards
 * and then bends. The arrows are the accelerations each observer needs.
 */
export function CarouselScene() {
  const t = useTranslations("scenes.carousel");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1,
    maxHeight: BASE_SIZE,
    minHeight: 260,
    initialWidth: BASE_SIZE,
    fullView: "fill",
  });
  const [frame, setFrame] = useState<Frame>("outside");
  const [omega, setOmega] = useState(0.9);
  const { props: frameLink } = useFigureLinkTarget("frame", "scene");
  const riding = frame === "rider";

  const holdTime = HOLD_ANGLE / omega;
  const duration = holdTime + releasedReachesRim(omega, RIDER_R, RIM_R);

  const u = (n: number) => n * tokens.scale;
  const k = Math.min(width, height) / BASE_SIZE;
  const objectScale = Math.min(2.6, Math.max(tokens.scale, k));
  const o = (n: number) => n * objectScale;
  const cx = width / 2;
  const cy = height / 2;
  const pxPerM = PX_PER_M * k;
  const rimR = RIM_R * pxPerM;
  /** Metres from the centre, y up as seen from above, to canvas px. */
  const place = (p: Vec2) => ({ x: cx + p.x * pxPerM, y: cy - p.y * pxPerM });

  /** Where things are at `time`, in the frame being shown. */
  const at = (time: number) => {
    const angle = omega * time;
    const flown = time - holdTime;
    const free = flown > 0;
    const seat: Vec2 = { x: RIDER_R, y: 0 };
    const rider = riding ? seat : turnedAxes(seat, -angle);
    // The free path is given on axes through the rider at the release.
    const ball = !free
      ? rider
      : riding
        ? releasedRiding(omega, RIDER_R, flown)
        : turnedAxes(releasedOutside(omega, RIDER_R, flown), -HOLD_ANGLE);
    const velocity = free ? releasedRidingVelocity(omega, RIDER_R, flown) : { x: 0, y: 0 };
    return {
      angle: riding ? 0 : angle,
      flown,
      free,
      rider,
      ball,
      pull: free ? null : { x: -rider.x * omega ** 2, y: -rider.y * omega ** 2 },
      centrifugal: riding ? centrifugalAccel2D({ omegaZ: omega }, ball) : null,
      coriolis: riding && free ? coriolisAccel2D({ omegaZ: omega }, velocity) : null,
    };
  };
  const release = place(riding ? { x: RIDER_R, y: 0 } : turnedAxes({ x: RIDER_R, y: 0 }, -HOLD_ANGLE));
  /** Tip of an acceleration arrow drawn from the ball. */
  const arrowTip = (from: { x: number; y: number }, a: Vec2) => {
    const s = (ARROW_PX * k) / omega ** 2;
    return { x: from.x + a.x * s, y: from.y - a.y * s };
  };

  const playbackRef = useRef<ScenePlayback | null>(null);
  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const now = at(playbackRef.current?.getTime() ?? 0);
    const ball = place(now.ball);
    const near = (a: Vec2 | null) => {
      if (!a) return false;
      const tip = arrowTip(ball, a);
      return [0.5, 0.75, 1].some(
        (f) =>
          Math.hypot(px - ball.x - (tip.x - ball.x) * f, py - ball.y - (tip.y - ball.y) * f) <= u(8),
      );
    };
    if (near(now.coriolis)) return "coriolis";
    if (near(now.centrifugal)) return "centrifugal";
    if (near(now.pull)) return "pull";
    if (Math.abs(Math.hypot(px - cx, py - cy) - rimR) <= u(9)) return "omega";
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration,
    rate: RATE,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = at(time);
      const ball = place(now.ball);
      const rider = place(now.rider);

      // --- Carousel: spokes make the turning visible from outside ---
      const rimFocused = activeKey === "omega";
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = rimFocused ? tokens.textBright : tokens.axes;
      ctx.lineWidth = o(rimFocused ? 3 : 2);
      ctx.beginPath();
      ctx.arc(cx, cy, rimR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = now.angle + (i * Math.PI) / 4;
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rimR * Math.cos(a), cy - rimR * Math.sin(a));
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = o(1.5);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(rider.x, rider.y);
      ctx.stroke();

      // --- Path of the ball since it was let go ---
      if (now.free) {
        ctx.strokeStyle = tokens.textDim;
        ctx.lineWidth = o(2);
        ctx.beginPath();
        ctx.moveTo(release.x, release.y);
        for (let i = 1; i <= 60; i++) {
          const p = place(at(holdTime + (now.flown * i) / 60).ball);
          ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      // --- Rider, ball, centre ---
      const dot = (p: { x: number; y: number }, r: number, color: string) => {
        ctx.fillStyle = color;
        ctx.shadowColor = hexToRgba(color, 0.5);
        ctx.shadowBlur = o(6);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      };
      dot(rider, o(8), tokens.cyan);
      ctx.fillStyle = tokens.textDim;
      ctx.beginPath();
      ctx.arc(cx, cy, o(3), 0, Math.PI * 2);
      ctx.fill();

      // --- Accelerations, on one scale ---
      const arrow = (key: string, a: Vec2 | null, color: string) => {
        if (!a || Math.hypot(a.x, a.y) < 0.05 * omega ** 2) return;
        const tip = arrowTip(ball, a);
        drawArrow(ctx, ball.x, ball.y, tip.x, tip.y, color, u(activeKey === key ? 3.5 : 2), u(8));
      };
      arrow("pull", now.pull, tokens.mint);
      arrow("centrifugal", now.centrifugal, tokens.amber);
      arrow("coriolis", now.coriolis, tokens.magenta);
      dot(ball, o(5), tokens.textBright);

      if (activeKey === "pull" || activeKey === "centrifugal" || activeKey === "coriolis") {
        drawFocusRing(ctx, ball.x, ball.y, o(5) + u(6), tokens.textBright, tokens.scale);
      }
      if (rimFocused) {
        drawLabel(ctx, `Ω = ${omega.toFixed(1)} rad/s`, cx, cy - rimR / 2, {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
      }
    },
  });
  playbackRef.current = playback;

  const now = at(playback.time);
  const size = (a: Vec2 | null) =>
    a ? `${Math.hypot(a.x, a.y).toFixed(2)} m/s²` : t("none");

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("slow")} />
          <SceneReadout
            items={[
              { label: t("pull"), value: size(now.pull), color: "var(--color-mint)", guideKey: "pull" },
              {
                label: t("centrifugal"),
                value: size(now.centrifugal),
                color: "var(--color-amber)",
                guideKey: "centrifugal",
              },
              {
                label: t("coriolis"),
                value: size(now.coriolis),
                color: "var(--color-magenta)",
                guideKey: "coriolis",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...frameLink}>
            <span className="text-sm text-[var(--color-fg-2)]">{t("frame")}</span>
            <Button active={!riding} onClick={() => setFrame("outside")}>
              {t("outside")}
            </Button>
            <Button active={riding} onClick={() => setFrame("rider")}>
              {t("rider")}
            </Button>
            <span className="text-xs text-[var(--color-fg-2)]">
              {riding ? t("noteRider") : t("noteOutside")}
            </span>
          </div>
          <SceneSlider
            label={t("omega")}
            guideKey="omega"
            value={omega}
            min={0.4}
            max={2}
            step={0.1}
            onChange={(v) => {
              // Keep the same stage of the run: every stage scales as 1/Ω.
              const stage = playback.getTime() * omega;
              setOmega(v);
              playback.seek(playback.status === "ended" ? END : stage / v);
            }}
            display={`${omega.toFixed(1)} rad/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
