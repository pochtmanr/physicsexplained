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
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { C_SOUND_SI, generateWavefronts, machConeAngle } from "@/lib/physics/doppler";
import { coneReach, sourceMovesRatio } from "@/lib/physics/doppler-pass";

// Model units: the wave covers one unit per second.
/** Width of the view. */
const VIEW_W = 14;
/** The source never starts left of this. */
const START_MIN = 0.6;
/** Where the source is at the end of the run. */
const END_X = 9;
/** Longest run, s: slow sources start further along, so they still end at END_X. */
const RUN_MAX = 10;
/** Time between wavefronts, s; also their spacing when the source is at rest. */
const PERIOD = 0.5;
const MACH_MAX = 2.2;

/**
 * A source moving to the right sends out a wavefront every half second. Below
 * the speed of the wave the fronts crowd together ahead and spread out
 * behind; above it they pile up on a cone.
 */
export function DopplerScene() {
  const t = useTranslations("scenes.doppler");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 420,
    minHeight: 260,
    initialWidth: 640,
    fullView: "fill",
  });
  const [mach, setMach] = useState(0.6);

  const startX = Math.max(START_MIN, END_X - mach * RUN_MAX);
  const duration = mach > 0 ? Math.min(RUN_MAX, (END_X - startX) / mach) : RUN_MAX;
  const supersonic = mach > 1;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const px = width / VIEW_W;
  // Below the row of names, so the middle of the picture stays clear.
  const midY = u(22) + (height - u(22)) / 2;
  const sourceX = (time: number) => (startX + mach * time) * px;

  const getTimeRef = useRef<() => number>(() => 0);
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const dx = x - sourceX(getTimeRef.current());
    const dy = Math.abs(y - midY);
    if (Math.hypot(dx, dy) <= u(12)) return "speed";
    if (supersonic && dx < 0) {
      const edge = -dx * Math.tan(machConeAngle(mach, 1));
      if (Math.abs(dy - edge) <= u(9)) return "cone";
    }
    if (dy <= u(16)) return dx > 0 ? "ahead" : "behind";
    return "fronts";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const sx = sourceX(now);

      // The path of the source
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.5);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      const fronts = generateWavefronts({
        vSource: mach,
        c: 1,
        period: PERIOD,
        tNow: now,
        nWavefronts: 40,
      });
      ctx.lineWidth = u(activeKey === "fronts" ? 2 : 1.25);
      for (const f of fronts) {
        const fade = Math.max(0.3, 1 - (now - f.tEmit) / RUN_MAX);
        ctx.strokeStyle = hexToRgba(tokens.cyan, activeKey === "fronts" ? 1 : fade);
        ctx.beginPath();
        ctx.arc((startX + f.xEmit) * px, midY, f.radius * px, 0, Math.PI * 2);
        ctx.stroke();
      }

      // One gap between neighbouring fronts on each side, marked on the path
      const newest = fronts.length - 1;
      const pair = [fronts[newest - 1], fronts[newest - 2]];
      if (pair[0] && pair[1]) {
        const gap = (side: 1 | -1, color: string, on: boolean) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = u(on ? 7 : 4);
          ctx.beginPath();
          pair.forEach((f, i) => {
            const x = (startX + f!.xEmit + side * f!.radius) * px;
            if (i === 0) ctx.moveTo(x, midY);
            else ctx.lineTo(x, midY);
          });
          ctx.stroke();
        };
        gap(-1, tokens.amber, activeKey === "behind");
        if (mach < 1) gap(1, tokens.magenta, activeKey === "ahead");
      }

      // The cone reaches back to where it touches the oldest wavefront.
      if (supersonic && now > 0) {
        const { back, side } = coneReach(mach, now);
        ctx.strokeStyle = tokens.red;
        ctx.lineWidth = u(activeKey === "cone" ? 3.5 : 2);
        ctx.setLineDash([u(7), u(4)]);
        ctx.beginPath();
        ctx.moveTo(sx - back * px, midY - side * px);
        ctx.lineTo(sx, midY);
        ctx.lineTo(sx - back * px, midY + side * px);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (mach > 0) {
        const tip = sx + u(16) + mach * u(16);
        drawArrow(ctx, sx, midY, tip, midY, tokens.textBright, u(2), u(8));
      }
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(sx, midY, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === "speed") drawFocusRing(ctx, sx, midY, u(12), tokens.textBright, scale);

      // Names in the two upper corners, left and right half each
      const name = {
        bounds,
        font: tokens.fontLabel,
        plate: tokens.bg1,
        direction: "inherit",
        scale,
      } as const;
      drawLabel(ctx, t("behind"), u(6), u(13), { ...name, color: tokens.amber });
      drawLabel(ctx, t("ahead"), width - u(6), u(13), {
        ...name,
        color: tokens.magenta,
        align: "right",
      });
    },
  });
  getTimeRef.current = playback.getTime;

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
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              {
                label: t("behindHeard"),
                value: `${sourceMovesRatio(-mach).toFixed(2)} × f`,
                color: "var(--color-amber)",
                guideKey: "behind",
              },
              {
                label: t("aheadHeard"),
                value: mach < 1 ? `${sourceMovesRatio(mach).toFixed(2)} × f` : t("silent"),
                color: "var(--color-magenta)",
                guideKey: "ahead",
              },
              {
                label: t("cone"),
                value: supersonic ? `${((machConeAngle(mach, 1) * 180) / Math.PI).toFixed(0)}°` : "–",
                color: "var(--color-red)",
                guideKey: "cone",
              },
              { label: t("inAir"), value: `${(mach * C_SOUND_SI).toFixed(0)} m/s`, guideKey: "speed" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={mach}
            min={0}
            max={MACH_MAX}
            step={0.02}
            onChange={setMach}
            display={`v = ${mach.toFixed(2)} c`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
