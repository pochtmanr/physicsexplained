"use client";

import { useEffect, useRef, useState } from "react";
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
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  type ScenePlayback,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  exactLargeAnglePeriod,
  exactPendulumState,
  pendulumEnergy,
  smallAngleOmega,
} from "@/lib/physics/pendulum";

/** Rod length in metres and bob mass in kilograms. */
const LENGTH = 1.2;
const MASS = 1;
/** One run is this many full swings, so it ends where it began. */
const SWINGS = 4;
const MAX_DEG = 120;
/** Half-ranges of the phase portrait, the same at every amplitude. */
const THETA_RANGE_DEG = 135;
const OMEGA_RANGE = 6.5;
/** Faint orbits drawn for comparison, by amplitude in degrees. */
const REFERENCE_ORBITS = [30, 60, 90, 120];
/** Canvas width (at scale 1) from which the phase portrait goes beside the pendulum. */
const SIDE_BY_SIDE_WIDTH = 560;

const OMEGA_0 = smallAngleOmega(LENGTH);
const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (angle: number) => (angle * 180) / Math.PI;
const runTime = (amplitudeDeg: number) =>
  SWINGS * exactLargeAnglePeriod(rad(amplitudeDeg), LENGTH);
/** Angular speed at angle `theta` for a swing of amplitude `theta0`, from energy. */
const omegaOn = (theta: number, theta0: number) =>
  2 *
  OMEGA_0 *
  Math.sqrt(Math.max(0, Math.sin(theta0 / 2) ** 2 - Math.sin(theta / 2) ** 2));
/** Fixed decimals without a "-0.00". */
const fixed = (n: number, digits: number) =>
  (Math.abs(n) < 0.5 * 10 ** -digits ? 0 : n).toFixed(digits);

/**
 * FIG.06: one swing seen three ways at once: the pendulum, its energy split
 * into kinetic and potential, and its point in the phase portrait.
 */
export function PendulumEnergyScene() {
  const t = useTranslations("scenes.pendulumEnergy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  // Stacked panels need a tall canvas, panels side by side a low one. The
  // width never depends on the height, so this settles after one measurement.
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.35 : 0.56,
    maxHeight: tall ? 500 : 380,
    minHeight: tall ? 430 : 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = width < u(SIDE_BY_SIDE_WIDTH);
  useEffect(() => setTall(stacked), [stacked]);

  const [amplitudeDeg, setAmplitudeDeg] = useState(60);
  const playbackRef = useRef<ScenePlayback | null>(null);

  const theta0 = rad(amplitudeDeg);
  const duration = runTime(amplitudeDeg);
  const stateAt = (time: number) => {
    const state = exactPendulumState({ t: time, theta0, L: LENGTH });
    return { ...state, ...pendulumEnergy({ ...state, m: MASS, L: LENGTH }) };
  };
  const total = pendulumEnergy({ theta: theta0, thetaDot: 0, m: MASS, L: LENGTH }).total;

  // ---- Layout: pendulum over energy bar, phase portrait below or beside ----
  const barBlock = u(84);
  const leftW = stacked ? width : width * 0.46;
  const swingH = stacked ? (height - barBlock) * 0.46 : height - barBlock;
  const objectScale = Math.min(2.6, Math.max(scale, Math.min(swingH / 300, leftW / 300)));
  const o = (n: number) => n * objectScale;
  const bobR = o(10);

  // Room for the rod at every angle the slider allows, so it never changes
  // length: sideways a full length, and half a length above the pivot.
  const swingPad = u(8);
  const above = -Math.cos(rad(MAX_DEG));
  const rodPx = Math.min(
    leftW / 2 - bobR - swingPad,
    (swingH - 2 * (bobR + swingPad)) / (1 + above),
  );
  const pivotX = leftW / 2;
  const pivotY = (swingH - rodPx * (1 + above)) / 2 + rodPx * above;
  const lowestY = pivotY + rodPx;
  const bobAt = (theta: number) => ({
    x: pivotX + rodPx * Math.sin(theta),
    y: pivotY + rodPx * Math.cos(theta),
  });

  const barX = u(16);
  const barW = leftW - 2 * barX;
  const barTitleY = swingH + u(12);
  const barY = swingH + u(24);
  const barH = u(18);
  const barTickY = barY + barH + u(11);
  const legendY = barTickY + u(18);
  const legendStep = barW / 2;

  const phaseTop = stacked ? swingH + barBlock : 0;
  const phaseLeft = stacked ? 0 : leftW;
  const plotX = phaseLeft + u(44);
  const plotW = width - plotX - u(16);
  const plotY = phaseTop + u(28);
  const plotH = height - plotY - u(24);
  const toPhase = (theta: number, omega: number) => ({
    x: plotX + plotW / 2 + (deg(theta) / THETA_RANGE_DEG) * (plotW / 2),
    y: plotY + plotH / 2 - (omega / OMEGA_RANGE) * (plotH / 2),
  });
  const inPlot = (px: number, py: number) =>
    px >= plotX && px <= plotX + plotW && py >= plotY && py <= plotY + plotH;

  // The bob means its speed, the rod its angle; a bar segment its energy.
  const hover = useSceneHover(canvasRef, (px, py) => {
    const s = stateAt(playbackRef.current?.getTime() ?? 0);
    const bob = bobAt(s.theta);
    if (Math.hypot(px - bob.x, py - bob.y) <= bobR + u(9)) return "speed";
    if (inPlot(px, py)) return "orbit";
    if (px >= barX && px <= barX + barW) {
      if (py >= barY - u(4) && py <= barY + barH + u(4)) {
        return px <= barX + (s.kinetic / total) * barW ? "kinetic" : "potential";
      }
      if (Math.abs(py - legendY) <= u(9)) return px < barX + legendStep ? "kinetic" : "potential";
      if (Math.abs(py - barTitleY) <= u(8)) return "total";
    }
    // Distance from the rod, measured to the nearest point on it.
    const ux = Math.sin(s.theta);
    const uy = Math.cos(s.theta);
    const along = Math.min(rodPx, Math.max(0, (px - pivotX) * ux + (py - pivotY) * uy));
    if (Math.hypot(px - pivotX - along * ux, py - pivotY - along * uy) <= u(12)) return "theta";
    return null;
  });
  const { activeKey, pointer } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const s = stateAt(time);
      const bob = bobAt(s.theta);

      // ---- Pendulum ----
      const amplitudeFocused = activeKey === "amplitude";
      ctx.strokeStyle = amplitudeFocused ? tokens.cyan : hexToRgba(tokens.axes, 0.5);
      ctx.lineWidth = amplitudeFocused ? u(1.5) : 1;
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, rodPx, Math.PI / 2 - theta0, Math.PI / 2 + theta0);
      ctx.stroke();

      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(4)]);
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(pivotX, lowestY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Height above the lowest point: what the potential energy measures.
      if (activeKey === "potential") {
        const h = LENGTH * (1 - Math.cos(s.theta));
        const side = bob.x >= pivotX ? 1 : -1;
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(bob.x, bob.y);
        ctx.lineTo(bob.x, lowestY);
        ctx.lineTo(pivotX - side * u(10), lowestY);
        ctx.stroke();
        ctx.setLineDash([]);
        drawLabel(ctx, `h = ${fixed(h, 2)} m`, bob.x - side * u(8), (bob.y + lowestY) / 2, {
          bounds,
          color: tokens.amber,
          align: side > 0 ? "right" : "left",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale,
        });
      }

      // Rod, pivot and bob
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(3);
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(bob.x, bob.y);
      ctx.stroke();
      ctx.fillStyle = tokens.textDim;
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, u(4), 0, Math.PI * 2);
      ctx.fill();
      if (playback.status === "playing") {
        ctx.shadowColor = hexToRgba(tokens.cyan, 0.55);
        ctx.shadowBlur = u(12);
      }
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(bob.x, bob.y, bobR, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      if (activeKey === "theta") {
        const arcR = 0.35 * rodPx;
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(
          pivotX,
          pivotY,
          arcR,
          Math.PI / 2 - Math.max(0, s.theta),
          Math.PI / 2 - Math.min(0, s.theta),
        );
        ctx.stroke();
        drawLabel(
          ctx,
          `θ = ${fixed(deg(s.theta), 1)}°`,
          pivotX - Math.sign(s.theta || 1) * u(10),
          pivotY + arcR * 0.6,
          {
            bounds,
            color: tokens.cyan,
            align: s.theta >= 0 ? "right" : "left",
            font: tokens.fontLabel,
            plate: tokens.bg1,
            scale,
          },
        );
      }
      if (activeKey === "speed" || activeKey === "kinetic") {
        drawFocusRing(ctx, bob.x, bob.y, bobR + u(6), tokens.textBright, scale);
        // Velocity, along the path; half a rod length at the fastest the slider allows.
        const reach = 0.5 * rodPx * (s.thetaDot / omegaOn(0, rad(MAX_DEG)));
        if (Math.abs(reach) > u(4)) {
          drawArrow(
            ctx,
            bob.x,
            bob.y,
            bob.x + reach * Math.cos(s.theta),
            bob.y - reach * Math.sin(s.theta),
            tokens.textBright,
            u(2),
            Math.min(u(8), Math.abs(reach)),
          );
        }
      }

      // ---- Energy bar: always the full width, so only the split moves ----
      const kineticW = (s.kinetic / total) * barW;
      ctx.fillStyle = tokens.cyan;
      ctx.fillRect(barX, barY, kineticW, barH);
      ctx.fillStyle = tokens.amber;
      ctx.fillRect(barX + kineticW, barY, barW - kineticW, barH);
      ctx.strokeStyle = activeKey === "total" ? tokens.textBright : tokens.textMute;
      ctx.lineWidth = activeKey === "total" ? u(2) : 1;
      ctx.strokeRect(barX, barY, barW, barH);
      if (activeKey === "kinetic" || activeKey === "potential") {
        const kinetic = activeKey === "kinetic";
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(2);
        ctx.strokeRect(
          kinetic ? barX : barX + kineticW,
          barY,
          kinetic ? kineticW : barW - kineticW,
          barH,
        );
      }
      drawLabel(ctx, t("energyTitle"), barX, barTitleY, {
        bounds,
        color: activeKey === "total" ? tokens.textBright : tokens.textDim,
        direction: "inherit",
        font: tokens.fontLabel,
      });
      const { ticks, step } = niceTicks(0, total, 4);
      for (const tick of ticks) {
        const x = barX + (tick / total) * barW;
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, barY + barH);
        ctx.lineTo(x, barY + barH + u(4));
        ctx.stroke();
        drawLabel(ctx, formatTick(tick, step), x, barTickY, {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }
      (["kinetic", "potential"] as const).forEach((key, i) => {
        const x = barX + i * legendStep;
        ctx.fillStyle = key === "kinetic" ? tokens.cyan : tokens.amber;
        ctx.fillRect(x, legendY - u(5), u(10), u(10));
        drawLabel(ctx, t(key), x + u(16), legendY, {
          bounds,
          color: activeKey === key ? tokens.textBright : tokens.textDim,
          direction: "inherit",
          font: tokens.fontHudSmall,
        });
      });

      // ---- Phase portrait ----
      const thetaTicks = [-120, -60, 0, 60, 120];
      const { ticks: omegaTicks, step: omegaStep } = niceTicks(
        -OMEGA_RANGE,
        OMEGA_RANGE,
        plotH > u(130) ? 6 : 3,
      );
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const tick of thetaTicks) {
        const { x } = toPhase(rad(tick), 0);
        ctx.moveTo(x, plotY);
        ctx.lineTo(x, plotY + plotH);
      }
      for (const tick of omegaTicks) {
        const { y } = toPhase(0, tick);
        ctx.moveTo(plotX, y);
        ctx.lineTo(plotX + plotW, y);
      }
      ctx.stroke();
      const centre = toPhase(0, 0);
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(plotX, centre.y);
      ctx.lineTo(plotX + plotW, centre.y);
      ctx.moveTo(centre.x, plotY);
      ctx.lineTo(centre.x, plotY + plotH);
      ctx.stroke();

      /** The closed curve a swing of this amplitude follows, traced over one period. */
      const traceOrbit = (amplitude: number) => {
        const T = exactLargeAnglePeriod(amplitude, LENGTH);
        ctx.beginPath();
        for (let i = 0; i < 120; i++) {
          const p = exactPendulumState({ t: (i / 120) * T, theta0: amplitude, L: LENGTH });
          const { x, y } = toPhase(p.theta, p.thetaDot);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      };
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      for (const reference of REFERENCE_ORBITS) traceOrbit(rad(reference));

      // What the small-angle formula predicts: an exact ellipse.
      const ellipseTip = toPhase(theta0, theta0 * OMEGA_0);
      ctx.strokeStyle = tokens.textMute;
      ctx.lineWidth = u(1.25);
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.ellipse(
        centre.x,
        centre.y,
        ellipseTip.x - centre.x,
        centre.y - ellipseTip.y,
        0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(activeKey === "orbit" || amplitudeFocused ? 3 : 2);
      traceOrbit(theta0);

      // The moving dot, with the two axis values it stands for.
      const dot = toPhase(s.theta, s.thetaDot);
      if (activeKey === "theta" || activeKey === "speed") {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(dot.x, dot.y);
        if (activeKey === "theta") ctx.lineTo(dot.x, plotY + plotH);
        else ctx.lineTo(plotX, dot.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = tokens.bg;
      ctx.lineWidth = u(1);
      ctx.stroke();
      if (activeKey === "scrub") drawFocusRing(ctx, dot.x, dot.y, u(9), tokens.cyan, scale);

      drawLabel(ctx, t("phaseTitle"), plotX, plotY - u(14), {
        bounds,
        color: activeKey === "orbit" ? tokens.textBright : tokens.textDim,
        direction: "inherit",
        font: tokens.fontLabel,
      });
      for (const tick of omegaTicks) {
        drawLabel(ctx, formatTick(tick, omegaStep), plotX - u(6), toPhase(0, tick).y, {
          bounds,
          color: tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
      }
      const tickY = plotY + plotH + u(12);
      for (const tick of thetaTicks) {
        drawLabel(ctx, `${tick}°`, toPhase(rad(tick), 0).x, tickY, {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, "θ", plotX - u(12), tickY, {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });

      // Measurement guidelines: read the orbit off both axes, on the half the
      // pointer is in.
      if (pointer && inPlot(pointer.x, pointer.y)) {
        const theta = rad(((pointer.x - centre.x) / (plotW / 2)) * THETA_RANGE_DEG);
        if (Math.abs(theta) <= theta0) {
          const omega = omegaOn(theta, theta0) * (pointer.y <= centre.y ? 1 : -1);
          const p = toPhase(theta, omega);
          ctx.strokeStyle = tokens.magenta;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          ctx.beginPath();
          ctx.moveTo(plotX, p.y);
          ctx.lineTo(p.x, p.y);
          ctx.lineTo(p.x, plotY + plotH);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = tokens.bg1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, u(5), 0, Math.PI * 2);
          ctx.fill();
          ctx.lineWidth = u(2);
          ctx.stroke();
          drawLabel(ctx, fixed(omega, 2), plotX - u(4), p.y, {
            bounds,
            color: tokens.magenta,
            align: "right",
            font: tokens.fontHudSmall,
            plate: tokens.bg1,
            scale,
          });
          drawLabel(ctx, `${fixed(deg(theta), 0)}°`, p.x, plotY + plotH - u(3), {
            bounds,
            color: tokens.textBright,
            align: "center",
            baseline: "bottom",
            font: tokens.fontHudSmall,
            plate: tokens.bg1,
            scale,
          });
        }
      }
    },
  });
  // The hit test above runs between renders and needs the live clock.
  playbackRef.current = playback;

  // A wider swing takes longer. Keep the pendulum at the same point of its
  // swing while the amplitude is dragged.
  const changeAmplitude = (next: number) => {
    playback.seek((playback.getTime() / duration) * runTime(next));
    setAmplitudeDeg(next);
  };

  const now = stateAt(playback.time);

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
              { label: "θ", value: `${fixed(deg(now.theta), 1)}°`, guideKey: "theta" },
              {
                label: t("speed"),
                value: `${fixed(LENGTH * Math.abs(now.thetaDot), 2)} m/s`,
                guideKey: "speed",
              },
              {
                label: t("kinetic"),
                value: `${fixed(now.kinetic, 3)} J`,
                color: "var(--color-cyan)",
                guideKey: "kinetic",
              },
              {
                label: t("potential"),
                value: `${fixed(now.potential, 3)} J`,
                color: "var(--color-amber)",
                guideKey: "potential",
              },
              { label: t("total"), value: `${fixed(total, 3)} J`, guideKey: "total" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("amplitude")}
            guideKey="amplitude"
            value={amplitudeDeg}
            min={5}
            max={MAX_DEG}
            step={1}
            onChange={changeAmplitude}
            display={`${amplitudeDeg}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
