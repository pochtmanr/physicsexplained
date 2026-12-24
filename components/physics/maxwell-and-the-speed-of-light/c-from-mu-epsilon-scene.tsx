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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { mediumWaveSpeed } from "@/lib/physics/relativity/maxwell-c";

/** Length of each lane, m, and the frequency of both waves, Hz. */
const LANE = 9;
const FREQUENCY = 1e8;
/** Real seconds per scene second: light crosses the empty lane in one run. */
const REAL_PER_SECOND = 5e-9;
const DURATION = LANE / SPEED_OF_LIGHT / REAL_PER_SECOND;

const kmPerS = (v: number) =>
  `${Math.round(v / 1e3).toString().replace(/\B(?=(\d{3})+$)/g, " ")} km/s`;

/**
 * FIG.02c — the speed 1/√(με). The same source starts a wave in empty space
 * and in a medium with larger μ and ε. Both sources have one frequency, so
 * the slower wave is also the shorter one.
 */
export function CFromMuEpsilonScene() {
  const t = useTranslations("scenes.cFromMuEpsilon");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const [relEps, setRelEps] = useState(2.25);
  const [relMu, setRelMu] = useState(1);

  const speed = mediumWaveSpeed(relMu, relEps);
  const wavelength = speed / FREQUENCY;

  const u = (n: number) => n * tokens.scale;
  const left = u(18);
  const right = width - u(18);
  const px = (m: number) => left + (m / LANE) * (right - left);
  const axisY = height - u(38);
  const laneH = axisY / 2;
  const lanes = [
    { key: "vacuum", v: SPEED_OF_LIGHT, top: 0 },
    { key: "medium", v: speed, top: laneH },
  ] as const;
  const mid = (top: number) => top + u(22) + (laneH - u(22)) / 2;
  const amp = (laneH - u(34)) / 2;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x < left - u(8) || x > right + u(8) || y > axisY) return null;
    if (y < laneH) return "vacuum";
    return Math.abs(y - mid(laneH)) < amp ? "speed" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel };
      const real = time * REAL_PER_SECOND;

      // Metre grid, shared by the two lanes.
      ctx.lineWidth = 1;
      for (let m = 0; m <= LANE; m++) {
        ctx.strokeStyle = tokens.grid;
        ctx.beginPath();
        ctx.moveTo(px(m), u(22));
        ctx.lineTo(px(m), axisY);
        ctx.stroke();
        if (m % 3 === 0) drawLabel(ctx, `${m}`, px(m), axisY + u(11), { ...small, align: "center" });
      }
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.moveTo(left, axisY);
      ctx.lineTo(right, axisY);
      ctx.stroke();
      drawLabel(ctx, t("axis"), right, height - u(10), { ...small, align: "right", direction: "inherit" });

      for (const lane of lanes) {
        const y0 = mid(lane.top);
        const front = Math.min(LANE, lane.v * real);
        const focused =
          (lane.key === "vacuum" && activeKey === "vacuum") || (lane.key === "medium" && activeKey === "speed");
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(left, y0);
        ctx.lineTo(right, y0);
        ctx.stroke();

        /** Field at x metres, −1 to 1; zero ahead of the front. E and B rise and fall together. */
        const field = (x: number) => Math.sin(2 * Math.PI * FREQUENCY * (real - x / lane.v));
        const steps = 420;
        const curve = (point: (x: number, f: number) => [number, number]) => {
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const x = (front * i) / steps;
            const [cx, cy] = point(px(x), field(x));
            if (i === 0) ctx.moveTo(cx, cy);
            else ctx.lineTo(cx, cy);
          }
          ctx.stroke();
        };
        // B is at right angles to E: drawn slanted, as if out of the page.
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = u(activeKey === "mu" ? 2.6 : 1.5);
        ctx.setLineDash([u(4), u(3)]);
        curve((x, f) => [x - f * amp * 0.28, y0 + f * amp * 0.42]);
        ctx.setLineDash([]);
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(activeKey === "eps" ? 3 : 2);
        curve((x, f) => [x, y0 - f * amp * 0.9]);

        // The front: how far the wave has come.
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(focused ? 3.5 : 2);
        ctx.beginPath();
        ctx.moveTo(px(front), y0 - amp);
        ctx.lineTo(px(front), y0 + amp);
        ctx.stroke();

        drawLabel(ctx, t(lane.key), left, lane.top + u(12), {
          bounds,
          font: tokens.fontLabel,
          color: tokens.textDim,
          direction: "inherit",
        });
      }
      drawLabel(ctx, "E", right - u(18), u(12), { bounds, font: tokens.fontLabel, color: tokens.cyan, align: "right" });
      drawLabel(ctx, "B", right, u(12), { bounds, font: tokens.fontLabel, color: tokens.magenta, align: "right" });

      if (activeKey === "wavelength" && speed * real > wavelength) {
        const y = mid(laneH) + amp - u(2);
        const end = px(Math.min(LANE, speed * real));
        const start = end - (px(wavelength) - left);
        ctx.strokeStyle = tokens.textBright;
        ctx.fillStyle = hexToRgba(tokens.textBright, 0.12);
        ctx.fillRect(start, mid(laneH) - amp, end - start, amp * 2);
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.moveTo(start, y);
        ctx.lineTo(end, y);
        ctx.stroke();
      }
    },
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
          <SceneControls playback={playback} note={t("note")} noteKey="slowed" />
          <SceneReadout
            items={[
              { label: t("vacuumSpeed"), value: kmPerS(SPEED_OF_LIGHT), guideKey: "vacuum" },
              { label: t("speed"), value: kmPerS(speed), color: "var(--color-amber)", guideKey: "speed" },
              { label: t("wavelength"), value: `${wavelength.toFixed(2)} m`, guideKey: "wavelength" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="ε / ε₀"
            ariaLabel={t("epsLabel")}
            guideKey="eps"
            value={relEps}
            min={1}
            max={6}
            step={0.05}
            onChange={(v) => setRelEps(Math.round(v * 100) / 100)}
            display={relEps.toFixed(2)}
          />
          <SceneSlider
            label="μ / μ₀"
            ariaLabel={t("muLabel")}
            guideKey="mu"
            value={relMu}
            min={1}
            max={4}
            step={0.05}
            onChange={(v) => setRelMu(Math.round(v * 100) / 100)}
            display={relMu.toFixed(2)}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              active={relEps === 1 && relMu === 1}
              onClick={() => {
                setRelEps(1);
                setRelMu(1);
              }}
            >
              {t("empty")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
