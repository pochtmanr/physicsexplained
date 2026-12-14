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
import {
  drawCurve,
  drawDot,
  drawMeasurement,
  drawPlotFrame,
  type PlotRect,
  type PlotView,
} from "@/components/physics/kinetic-energy-plot";
import { G } from "@/lib/physics/friction";
import {
  BELLY_DRAG_AREA,
  HEAD_DRAG_AREA,
  airDensityAt,
  dragShare,
  fallDistanceSquareLaw,
  fallSpeedSquareLaw,
  terminalSpeedSquareLaw,
} from "@/lib/physics/terminal-fall";

/** Length of the fall shown, s. */
const T_MAX = 20;
/** Top of the speed axis, m/s: above 130 kg head-down at 6 km. */
const SPEED_AXIS = 120;
const MASS_MAX = 130;
/** Below this width the graph goes under the skydivers instead of beside them. */
const STACK_BELOW = 560;

const POSTURES = ["belly", "head"] as const;
type Posture = (typeof POSTURES)[number];
const DRAG_AREA: Record<Posture, number> = { belly: BELLY_DRAG_AREA, head: HEAD_DRAG_AREA };

/** A skydiver seen from the side, centred on (x, y): flat and arched, or head first. */
function drawSkydiver(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  posture: Posture,
  size: number,
  color: string,
) {
  const s = (n: number) => n * size;
  const limb = (points: readonly (readonly [number, number])[], w: number) => {
    ctx.lineWidth = s(w);
    ctx.beginPath();
    points.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(s(px), s(py)) : ctx.lineTo(s(px), s(py))));
    ctx.stroke();
  };
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (posture === "belly") {
    limb([[-9, 1], [9, 0]], 7);
    limb([[-9, 1], [-18, 2], [-23, -7]], 4);
    limb([[8, 1], [14, 5], [20, -3]], 3);
  } else {
    // The same body turned so that the head points at the ground.
    ctx.rotate(Math.PI / 2);
    limb([[-8, 0], [9, 0]], 7);
    limb([[-8, -1], [-25, -2]], 4);
    limb([[-8, 1], [-25, 3]], 4);
    limb([[9, 3], [-3, 7]], 3);
  }
  ctx.beginPath();
  ctx.arc(s(17), s(posture === "belly" ? -3 : 0), s(4.5), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * The same skydiver falling belly-down and head-down. The drag arrows grow
 * until they match the weight, and the two speed curves level off at
 * different terminal speeds.
 */
export function SkydiverSpeedScene() {
  const t = useTranslations("scenes.skydiverSpeed");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 440,
    // Room for the skydivers and the graph when they are stacked on a phone.
    minHeight: 440,
    initialWidth: 640,
    fullView: "fill",
  });
  const [mass, setMass] = useState(90);
  const [altitude, setAltitude] = useState(2);

  const density = airDensityAt(altitude * 1000);
  const vt: Record<Posture, number> = {
    belly: terminalSpeedSquareLaw(mass, DRAG_AREA.belly, density),
    head: terminalSpeedSquareLaw(mass, DRAG_AREA.head, density),
  };
  const speedAt = (p: Posture, time: number) => fallSpeedSquareLaw(time, vt[p]);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ---- the two skydivers, then the graph.
  const stacked = width < STACK_BELOW * scale;
  const panelW = stacked ? width : width * 0.4;
  const panelH = stacked ? Math.max(u(196), height * 0.44) : height;
  const colX: Record<Posture, number> = { belly: panelW * 0.26, head: panelW * 0.74 };
  // Between the names at the top and the bottom edge: an arrow of full length
  // and its label on either side of the centre.
  const centerY = u(26) + (panelH - u(26)) / 2;
  const fullArrow = Math.min((panelH - u(26)) / 2 - u(20), u(150));
  // Grows with the panel, but stays clear of the dashes of passing air.
  const bodySize = Math.min(1.7 * scale, Math.max(scale, fullArrow / 80), panelW / 170);
  const weightLen = fullArrow * (mass / MASS_MAX);
  const bodyHalf: Record<Posture, number> = { belly: 10 * bodySize, head: 28 * bodySize };

  const rect: PlotRect = {
    left: (stacked ? 0 : panelW) + u(44),
    right: width - u(22),
    top: (stacked ? panelH : 0) + u(34),
    bottom: height - u(26),
  };
  const view: PlotView = {
    rect,
    bounds: { width, height },
    toX: (time) => rect.left + (time / T_MAX) * (rect.right - rect.left),
    toY: (v) => rect.bottom - (v / SPEED_AXIS) * (rect.bottom - rect.top),
  };
  const timeAtX = (x: number) => ((x - rect.left) / (rect.right - rect.left)) * T_MAX;
  const inPlot = (x: number, y: number) =>
    x >= rect.left && x <= rect.right && y >= rect.top - u(6) && y <= rect.bottom;
  const nearestCurve = (x: number, y: number): Posture => {
    const gap = (p: Posture) => Math.abs(view.toY(speedAt(p, timeAtX(x))) - y);
    return gap("belly") <= gap("head") ? "belly" : "head";
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) {
      const p = nearestCurve(x, y);
      const onCurve = Math.abs(view.toY(speedAt(p, timeAtX(x))) - y) <= u(6);
      if (!onCurve && POSTURES.some((q) => Math.abs(view.toY(vt[q]) - y) <= u(6))) return "terminal";
      return p;
    }
    if (x < panelW && y < panelH) {
      const p: Posture = x < panelW / 2 ? "belly" : "head";
      return Math.abs(x - colX[p]) <= u(12) && y > u(30) ? "forces" : p;
    }
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const color: Record<Posture, string> = { belly: tokens.amber, head: tokens.cyan };
      const picked = activeKey === "belly" || activeKey === "head" ? activeKey : null;
      const fade = (p: Posture) => (picked && picked !== p ? 0.35 : 1);

      // ---- The skydivers ----
      for (const p of POSTURES) {
        const x = colX[p];
        const v = speedAt(p, now);
        const dragLen = weightLen * dragShare(v, vt[p]);
        drawLabel(ctx, t(p), x, u(14), {
          bounds,
          color: color[p],
          align: "center",
          direction: "inherit",
          font: tokens.fontHudLarge,
        });

        // Air rushing past: the dashes move up as the skydiver falls.
        ctx.save();
        ctx.strokeStyle = hexToRgba(tokens.textDim, activeKey === "altitude" ? 0.9 : 0.4);
        ctx.lineWidth = u(1);
        ctx.setLineDash([u(8), u(18)]);
        for (const [i, dx] of [-58, -44, 44, 58].entries()) {
          ctx.lineDashOffset = u(fallDistanceSquareLaw(now, vt[p]) * 0.8 + i * 11);
          ctx.beginPath();
          ctx.moveTo(x + u(dx), centerY - fullArrow);
          ctx.lineTo(x + u(dx), centerY + fullArrow);
          ctx.stroke();
        }
        ctx.restore();

        drawSkydiver(ctx, x, centerY, p, bodySize, hexToRgba(tokens.textDim, 0.6));
        const heavy = activeKey === "forces" || activeKey === "mass";
        const weightWidth = u(heavy ? 3.5 : 2.5);
        drawArrow(ctx, x, centerY, x, centerY + weightLen, tokens.magenta, weightWidth, u(9));
        if (dragLen > u(3)) {
          const dragWidth = u(activeKey === "forces" ? 3.5 : 2.5);
          drawArrow(ctx, x, centerY, x, centerY - dragLen, color[p], dragWidth, Math.min(u(9), dragLen));
        }
        const name = { bounds, align: "center", direction: "inherit", font: tokens.fontHudSmall } as const;
        drawLabel(ctx, t("weight"), x, centerY + Math.max(weightLen, bodyHalf[p]) + u(11), {
          ...name,
          color: tokens.textLabel,
        });
        drawLabel(ctx, t("drag"), x, centerY - Math.max(dragLen, bodyHalf[p]) - u(11), {
          ...name,
          color: tokens.textLabel,
        });
        if (picked === p) drawFocusRing(ctx, x, centerY, 31 * bodySize, color[p], scale);
      }

      // ---- Speed against time ----
      drawPlotFrame(ctx, tokens, view, {
        title: t("speedAxis"),
        titleY: rect.top - u(19),
        xTicks: [0, 5, 10, 15, 20],
        xUnit: "s",
        yTicks: [0, 30, 60, 90, 120],
        yFormat: String,
      });

      // Without air the speed would keep growing by g every second.
      ctx.setLineDash([u(2), u(4)]);
      drawCurve(ctx, view, (time) => G * time, 0, SPEED_AXIS / G, tokens.textLabel, u(1.5));
      ctx.setLineDash([]);
      drawLabel(ctx, t("noAir"), view.toX(104 / G) - u(9), view.toY(104), {
        bounds,
        color: tokens.textLabel,
        align: "right",
        direction: "inherit",
        font: tokens.fontHudSmall,
      });

      for (const p of POSTURES) {
        const f = (time: number) => speedAt(p, time);
        const level = activeKey === "terminal";
        ctx.strokeStyle = hexToRgba(color[p], (level ? 1 : 0.6) * fade(p));
        ctx.lineWidth = u(level ? 2 : 1);
        ctx.setLineDash([u(5), u(4)]);
        ctx.beginPath();
        ctx.moveTo(rect.left, view.toY(vt[p]));
        ctx.lineTo(rect.right, view.toY(vt[p]));
        ctx.stroke();
        ctx.setLineDash([]);
        drawCurve(ctx, view, f, 0, T_MAX, hexToRgba(color[p], 0.3 * fade(p)), u(2));
        if (now > 0) {
          drawCurve(ctx, view, f, 0, now, hexToRgba(color[p], fade(p)), u(picked === p ? 3 : 2));
        }
        drawDot(ctx, view.toX(now), view.toY(f(now)), u(4), color[p]);
        if (activeKey === "scrub") {
          drawFocusRing(ctx, view.toX(now), view.toY(f(now)), u(9), color[p], scale);
        }
        // Above its line, where the curve never goes.
        drawLabel(ctx, `${vt[p].toFixed(0)} m/s`, rect.right, view.toY(vt[p]) - u(4), {
          bounds,
          color: color[p],
          align: "right",
          baseline: "bottom",
          font: tokens.fontHudSmall,
        });
      }

      if (pointer && inPlot(pointer.x, pointer.y)) {
        const p = nearestCurve(pointer.x, pointer.y);
        const time = timeAtX(pointer.x);
        drawMeasurement(ctx, tokens, view, {
          x: time,
          y: speedAt(p, time),
          xText: `${time.toFixed(1)} s`,
          yText: speedAt(p, time).toFixed(0),
          color: color[p],
        });
      }
    },
  });

  const now = playback.getTime();
  const status = (p: Posture) =>
    `${speedAt(p, now).toFixed(1)} m/s · ${fallDistanceSquareLaw(now, vt[p]).toFixed(0)} m`;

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
              { label: t("belly"), value: status("belly"), color: "var(--color-amber)", guideKey: "belly" },
              { label: t("head"), value: status("head"), color: "var(--color-cyan)", guideKey: "head" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={mass}
            min={60}
            max={MASS_MAX}
            step={5}
            onChange={setMass}
            display={`${mass} kg`}
          />
          <SceneSlider
            label={t("altitude")}
            guideKey="altitude"
            value={altitude}
            min={0}
            max={6}
            step={0.5}
            onChange={setAltitude}
            display={`${altitude.toFixed(1)} km`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
