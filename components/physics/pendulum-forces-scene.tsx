"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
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
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { g_SI } from "@/lib/physics/constants";
import {
  exactLargeAnglePeriod,
  exactPendulumState,
  pendulumTension,
  restoringForce,
} from "@/lib/physics/pendulum";

/** String length in metres. */
const LENGTH = 1;
/** Full swings in one run. */
const SWINGS = 2;
/** One swing takes about two seconds, so it is shown at half speed. */
const PLAYBACK_RATE = 0.5;
/**
 * Drawn length of the weight arrow as a fraction of the string. The tension
 * reaches 2.65 weights at the bottom of an 80° swing, so at 0.36 its arrow is
 * still shorter than the string at every setting.
 */
const WEIGHT_PER_STRING = 0.36;
/** Round forces for the scale bar, in newtons. */
const SCALE_FORCES = [1, 2, 5, 10, 20];

const toRad = (deg: number) => (deg * Math.PI) / 180;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const periodAt = (releaseDeg: number) => exactLargeAnglePeriod(toRad(releaseDeg), LENGTH);
/** A signed number to `digits` places that never reads "-0.00". */
const signed = (n: number, digits: number) => (Number(n.toFixed(digits)) || 0).toFixed(digits);

/** Distance from a point to the segment a–b. */
function distanceToSegment(
  px: number,
  py: number,
  a: { x: number; y: number },
  b: { x: number; y: number },
): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  const f = len2 === 0 ? 0 : clamp(((px - a.x) * dx + (py - a.y) * dy) / len2, 0, 1);
  return Math.hypot(px - a.x - f * dx, py - a.y - f * dy);
}

/**
 * FIG.01 — the forces on a swinging pendulum. All arrows share one scale, set
 * so the weight arrow has a fixed length: a heavier bob changes the scale bar
 * and the numbers, not the pattern of arrows.
 */
export function PendulumForcesScene() {
  const t = useTranslations("scenes.pendulumForces");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68,
    maxHeight: 420,
    minHeight: 260,
    initialWidth: 600,
    // The string is sized from both width and height, so any shape works.
    fullView: "fill",
  });
  const [releaseDeg, setReleaseDeg] = useState(40);
  const [mass, setMass] = useState(1);
  const playbackRef = useRef<ScenePlayback | null>(null);

  const theta0 = toRad(releaseDeg);
  const period = periodAt(releaseDeg);
  const weight = mass * g_SI;

  // Every pixel size goes through `u`, so text and marks grow together in
  // full view on a large screen (docs/figure-full-view.md).
  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // The swing must fit both ways: the bob out at 80° to either side, and the
  // weight arrow hanging below it at the bottom.
  const padTop = u(26);
  const padBottom = u(28); // the "mg" label under the weight arrow
  const stringPx = Math.max(
    1,
    Math.min(
      (width / 2 - u(34)) / Math.sin(toRad(80)),
      (height - padTop - padBottom) / (1 + WEIGHT_PER_STRING),
    ),
  );
  const weightPx = stringPx * WEIGHT_PER_STRING;
  const pxPerNewton = weightPx / weight;
  const pivotX = width / 2;
  const pivotY =
    padTop + (height - padTop - padBottom - stringPx * (1 + WEIGHT_PER_STRING)) / 2;
  // The bob grows with its mass, and with the drawing once that is larger
  // than any inline one.
  const objectScale = Math.min(2.6, Math.max(scale, stringPx / 280));
  const bobRadius = 9 * objectScale * Math.cbrt(mass);

  /** Forces and arrow ends at scene time `time`. Screen y points down. */
  const sceneAt = (time: number) => {
    const { theta, thetaDot } = exactPendulumState({ t: time, theta0, L: LENGTH });
    const sin = Math.sin(theta);
    const cos = Math.cos(theta);
    const tension = pendulumTension({ theta, thetaDot, m: mass, L: LENGTH });
    const restoring = restoringForce(theta, mass);
    const bob = { x: pivotX + stringPx * sin, y: pivotY + stringPx * cos };
    /** From the bob, `n` newtons along a unit direction. */
    const tip = (n: number, dx: number, dy: number) => ({
      x: bob.x + n * pxPerNewton * dx,
      y: bob.y + n * pxPerNewton * dy,
    });
    return {
      theta,
      tension,
      restoring,
      bob,
      /** +1 while the bob is to the right of the lowest point, −1 to the left. */
      side: theta < 0 ? -1 : 1,
      weightTip: tip(weight, 0, 1),
      tensionTip: tip(tension, -sin, -cos),
      stringTip: tip(weight * cos, sin, cos),
      // Positive restoring force points towards positive θ.
      restoringTip: tip(restoring, cos, -sin),
    };
  };

  const scaleForce = SCALE_FORCES.filter((n) => n <= weight).at(-1) ?? SCALE_FORCES[0];
  const scaleBar = { x: u(14), y: height - u(14), width: scaleForce * pxPerNewton };

  // What lies under the pointer, most specific first: an arrow outside the
  // bob, the bob itself, the scale bar, the angle at the pivot, the path.
  const hover = useSceneHover(canvasRef, (px, py) => {
    const s = sceneAt(playbackRef.current?.getTime() ?? 0);
    const fromBob = Math.hypot(px - s.bob.x, py - s.bob.y);
    if (fromBob > bobRadius) {
      const arrows = [
        { key: "restoring", tip: s.restoringTip },
        { key: "weight", tip: s.weightTip },
        { key: "stringPart", tip: s.stringTip },
        { key: "tension", tip: s.tensionTip },
      ]
        .map(({ key, tip }) => ({ key, d: distanceToSegment(px, py, s.bob, tip) }))
        .filter(({ d }) => d <= u(9))
        .sort((a, b) => a.d - b.d);
      if (arrows.length > 0) return arrows[0].key;
    }
    if (fromBob <= bobRadius + u(6)) return "mass";
    if (px <= scaleBar.x + scaleBar.width + u(50) && py >= scaleBar.y - u(14)) return "scale";
    const fromPivot = Math.hypot(px - pivotX, py - pivotY);
    if (fromPivot <= u(46) && py >= pivotY) return "theta";
    const at = Math.atan2(px - pivotX, py - pivotY);
    if (Math.abs(fromPivot - stringPx) <= u(9) && Math.abs(at) <= theta0 + 0.05) return "release";
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: SWINGS * period,
    rate: PLAYBACK_RATE,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const s = sceneAt(time);
      const { theta, bob, side } = s;

      // Support
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(pivotX - u(24), pivotY);
      ctx.lineTo(pivotX + u(24), pivotY);
      ctx.stroke();

      // Vertical through the pivot, where the pendulum would hang at rest
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(pivotX, pivotY + stringPx);
      ctx.stroke();

      // The path of the bob, from release to the far turning point. Canvas
      // angles run from the x-axis, so straight down is π/2.
      const releaseFocused = activeKey === "release";
      ctx.strokeStyle = releaseFocused ? tokens.cyan : tokens.axes;
      ctx.lineWidth = releaseFocused ? u(2) : 1;
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, stringPx, Math.PI / 2 - theta0, Math.PI / 2 + theta0);
      ctx.stroke();
      ctx.setLineDash([]);

      // String
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(bob.x, bob.y);
      ctx.stroke();

      // Angle between the string and the vertical
      const thetaFocused = activeKey === "theta";
      ctx.strokeStyle = thetaFocused ? tokens.cyan : tokens.axes;
      ctx.lineWidth = thetaFocused ? u(2) : 1;
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, u(34), Math.PI / 2 - theta, Math.PI / 2, theta < 0);
      ctx.stroke();

      // Bob: outlined, so short arrows starting at its centre stay visible.
      const bobFocused = activeKey === "mass";
      if (playback.status === "playing") {
        ctx.shadowColor = hexToRgba(tokens.textDim, 0.4);
        ctx.shadowBlur = u(10);
      }
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(bob.x, bob.y, bobRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = bobFocused ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(2);
      ctx.stroke();
      if (bobFocused) {
        drawFocusRing(ctx, bob.x, bob.y, bobRadius + u(7), tokens.textBright, scale);
      }

      // The weight is the diagonal of the rectangle its two parts make.
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(s.stringTip.x, s.stringTip.y);
      ctx.lineTo(s.weightTip.x, s.weightTip.y);
      ctx.lineTo(s.restoringTip.x, s.restoringTip.y);
      ctx.stroke();
      ctx.setLineDash([]);

      /** Arrow from the bob's centre; the others step back while one is pointed at. */
      const arrowKeys = ["tension", "stringPart", "weight", "restoring"];
      const arrowFocused = activeKey !== null && arrowKeys.includes(activeKey);
      const arrow = (key: string, tip: { x: number; y: number }, color: string, line: number) => {
        const focused = activeKey === key;
        const length = Math.hypot(tip.x - bob.x, tip.y - bob.y);
        ctx.globalAlpha = arrowFocused && !focused ? 0.35 : 1;
        drawArrow(
          ctx,
          bob.x,
          bob.y,
          tip.x,
          tip.y,
          color,
          u(focused ? line + 1 : line),
          // A short arrow gets a short head, so its length stays true.
          Math.min(u(line * 2 + 4), length * 0.6),
        );
        ctx.globalAlpha = 1;
      };
      arrow("tension", s.tensionTip, tokens.mint, 2);
      arrow("stringPart", s.stringTip, tokens.purple, 1.5);
      arrow("weight", s.weightTip, tokens.amber, 2);
      arrow("restoring", s.restoringTip, tokens.cyan, 3.5);

      // ---- Labels, after every line ----
      const sin = Math.sin(theta);
      const cos = Math.cos(theta);
      const labelColor = (key: string, color: string) =>
        activeKey === key ? tokens.textBright : color;

      // θ on the empty side of the vertical; its value while it is pointed at.
      if (thetaFocused || Math.abs(theta) > toRad(1.5)) {
        drawLabel(
          ctx,
          thetaFocused ? `θ = ${signed((theta * 180) / Math.PI, 1)}°` : "θ",
          pivotX - side * u(8),
          pivotY + u(34),
          {
            bounds,
            color: thetaFocused ? tokens.cyan : tokens.textLabel,
            align: side > 0 ? "right" : "left",
            font: tokens.fontLabel,
            plate: thetaFocused ? tokens.bg1 : undefined,
            scale,
          },
        );
      }

      drawLabel(ctx, "mg", s.weightTip.x, s.weightTip.y + u(11), {
        bounds,
        color: labelColor("weight", tokens.amber),
        align: "center",
        font: tokens.fontLabel,
      });

      // Tension: beside the arrow's tip, on the outer side of the string. A
      // short arrow ends near the bob, so its label moves clear of it.
      const tensionLen = s.tension * pxPerNewton;
      const along = Math.min(Math.max(tensionLen, bobRadius), stringPx - u(22));
      const off = u(12) + clamp(2 * bobRadius - tensionLen, 0, bobRadius);
      drawLabel(
        ctx,
        t("tensionArrow"),
        bob.x - along * sin + side * off * cos,
        bob.y - along * cos - side * off * sin,
        {
          bounds,
          color: labelColor("tension", tokens.mint),
          align: side > 0 ? "left" : "right",
          direction: "inherit",
          font: tokens.fontLabel,
        },
      );

      // Restoring force: on the side it points to.
      const restoringLen = Math.max(Math.abs(s.restoring) * pxPerNewton, bobRadius);
      if (Math.abs(theta) > toRad(1.5) || activeKey === "restoring") {
        drawLabel(
          ctx,
          "mg sin θ",
          bob.x - side * (restoringLen * cos + u(8)),
          bob.y + side * restoringLen * sin,
          {
            bounds,
            color: labelColor("restoring", tokens.cyan),
            align: side > 0 ? "right" : "left",
            font: tokens.fontHudLarge,
            // The path of the bob runs under it.
            plate: tokens.bg1,
            scale,
          },
        );
      }

      // The part along the string is the least important name: near the edge
      // of a narrow figure it is left out unless it is pointed at.
      const partFocused = activeKey === "stringPart";
      const partX = s.stringTip.x + side * u(8);
      ctx.font = tokens.fontLabel;
      const partWidth = ctx.measureText("mg cos θ").width;
      const partFits =
        side > 0 ? partX + partWidth <= width - u(4) : partX - partWidth >= u(4);
      const clearOfBob = weight * cos * pxPerNewton > bobRadius + u(4);
      if (partFocused || (partFits && clearOfBob)) {
        drawLabel(ctx, "mg cos θ", partX, s.stringTip.y, {
          bounds,
          color: labelColor("stringPart", tokens.purple),
          align: side > 0 ? "left" : "right",
          font: tokens.fontLabel,
          plate: partFocused ? tokens.bg1 : undefined,
          scale,
        });
      }

      // Scale bar: how many newtons a length stands for.
      const scaleFocused = activeKey === "scale";
      ctx.strokeStyle = scaleFocused ? tokens.cyan : tokens.axes;
      ctx.lineWidth = scaleFocused ? u(2) : 1;
      ctx.beginPath();
      ctx.moveTo(scaleBar.x, scaleBar.y - u(4));
      ctx.lineTo(scaleBar.x, scaleBar.y + u(4));
      ctx.moveTo(scaleBar.x, scaleBar.y);
      ctx.lineTo(scaleBar.x + scaleBar.width, scaleBar.y);
      ctx.moveTo(scaleBar.x + scaleBar.width, scaleBar.y - u(4));
      ctx.lineTo(scaleBar.x + scaleBar.width, scaleBar.y + u(4));
      ctx.stroke();
      drawLabel(ctx, `${scaleForce} N`, scaleBar.x + scaleBar.width + u(7), scaleBar.y, {
        bounds,
        color: scaleFocused ? tokens.cyan : tokens.textLabel,
        font: tokens.fontHudSmall,
      });
    },
  });
  // The hit test above runs between renders and needs the live clock.
  playbackRef.current = playback;

  // Keep the bob at the same point of its swing while the angle is dragged:
  // the period depends a little on the angle.
  const changeRelease = (next: number) => {
    playback.seek((playback.getTime() / period) * periodAt(next));
    setReleaseDeg(next);
  };

  const now = sceneAt(playback.getTime());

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
          <SceneControls
            playback={playback}
            scrub
            scrubKey="scrub"
            note={t("slowMotion")}
            noteKey="slowMotion"
          />
          <SceneReadout
            items={[
              {
                label: "θ",
                value: `${signed((now.theta * 180) / Math.PI, 1)}°`,
                guideKey: "theta",
              },
              {
                label: t("restoring"),
                value: `${signed(now.restoring, 2)} N`,
                color: "var(--color-cyan)",
                guideKey: "restoring",
              },
              {
                label: t("tension"),
                value: `${now.tension.toFixed(2)} N`,
                color: "var(--color-mint)",
                guideKey: "tension",
              },
              {
                label: t("weight"),
                value: `${weight.toFixed(2)} N`,
                color: "var(--color-amber)",
                guideKey: "weight",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("release")}
            guideKey="release"
            value={releaseDeg}
            min={5}
            max={80}
            step={1}
            onChange={changeRelease}
            display={`${releaseDeg}°`}
          />
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={mass}
            min={0.5}
            max={5}
            step={0.1}
            onChange={setMass}
            display={`${mass.toFixed(1)} kg`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
