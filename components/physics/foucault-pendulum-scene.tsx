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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
  type ScenePlayback,
} from "@/components/physics/_shared";
import {
  drawCurve,
  drawDot,
  drawMeasurement,
  type PlotView,
} from "@/components/physics/kinetic-energy-plot";
import { fullTurnHours, latitudeForFullTurn, swingPlaneTurn } from "@/lib/physics/earth-rotation";

/** Hours of the clock that pass in one second of the animation. */
const HOURS_PER_SECOND = 2;
/** The run covers one day. */
const DAY_HOURS = 24;
/** Seconds a drawn swing takes. The real one is thousands of times faster than the turning. */
const DRAWN_SWING = 1.5;
/** Top of the graph, hours. */
const HOURS_MAX = 120;
const Y_TICKS = [0, 24, 48, 72, 96, 120];
const X_TICKS = [-90, -45, 0, 45, 90];
/** The Panthéon in Paris. */
const PARIS = 48.85;
const PRESETS = [
  { key: "pole", latitude: 90 },
  { key: "paris", latitude: PARIS },
  { key: "equator", latitude: 0 },
] as const;
const RAD = Math.PI / 180;

const degrees = (n: number) =>
  `${n < 0 ? "−" : ""}${Math.abs(n).toFixed(Number.isInteger(n) ? 0 : 2)}°`;

/**
 * The plane of swing of a Foucault pendulum turning over the floor during one
 * day, seen from above, beside the hours it needs for a full turn at every
 * latitude.
 */
export function FoucaultPendulumScene() {
  const t = useTranslations("scenes.foucaultPendulum");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: 420,
    minHeight: 420,
    initialWidth: 700,
    fullView: "fill",
  });
  const [latitude, setLatitude] = useState(PARIS);
  const period = fullTurnHours(latitude);

  // ---- Layout ---- the floor, then the graph.
  const u = (n: number) => n * tokens.scale;
  const stacked = width < height * 1.25;
  const panelW = stacked ? width : width / 2;
  const panelH = stacked ? height / 2 : height;
  const titleRow = u(24);
  const floor = {
    cx: panelW / 2,
    cy: titleRow + (panelH - titleRow) / 2,
    r: Math.min(panelW / 2, (panelH - titleRow) / 2) - u(20),
  };
  const o = (n: number) => n * Math.min(2.4, Math.max(tokens.scale, floor.r / 150));
  const plotLeft = stacked ? 0 : panelW;
  const plotTop = stacked ? panelH : 0;
  const view: PlotView = {
    rect: {
      left: plotLeft + u(38),
      right: plotLeft + panelW - u(22),
      top: plotTop + titleRow + u(6),
      bottom: plotTop + panelH - u(40),
    },
    bounds: { width, height },
    toX: (lat) => view.rect.left + ((lat + 90) / 180) * (view.rect.right - view.rect.left),
    toY: (hours) => view.rect.bottom - (hours / HOURS_MAX) * (view.rect.bottom - view.rect.top),
  };
  const { rect } = view;
  const latitudeAt = (px: number) => ((px - rect.left) / (rect.right - rect.left)) * 180 - 90;
  const inPlot = (x: number, y: number) =>
    x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  /** A point on the floor at `clockwise` degrees from north. */
  const onFloor = (clockwise: number, r: number) => ({
    x: floor.cx + r * Math.sin(clockwise * RAD),
    y: floor.cy - r * Math.cos(clockwise * RAD),
  });

  const playbackRef = useRef<ScenePlayback | null>(null);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) {
      if (Math.abs(x - view.toX(latitude)) <= u(8)) return "latitude";
      return "period";
    }
    if (Math.hypot(x - floor.cx, y - floor.cy) <= floor.r + u(8)) return "turned";
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DAY_HOURS / HOURS_PER_SECOND,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const title = {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        align: "center",
        direction: "inherit",
      } as const;
      const hours = time * HOURS_PER_SECOND;
      const turned = swingPlaneTurn(latitude, hours);
      const chord = (clockwise: number) => {
        const a = onFloor(clockwise, floor.r * 0.94);
        const b = onFloor(clockwise + 180, floor.r * 0.94);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      };

      // ---- The floor from above ----
      drawLabel(ctx, t("floorTitle"), panelW / 2, titleRow / 2 + u(2), title);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = o(2);
      ctx.beginPath();
      ctx.arc(floor.cx, floor.cy, floor.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ["N", "E", "S", "W"].forEach((name, i) => {
        const p = onFloor(i * 90, floor.r + u(10));
        drawLabel(ctx, name, p.x, p.y, { ...small, align: "center" });
      });

      // Where the plane was at each full hour, and at the start
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.25);
      ctx.lineWidth = u(1);
      for (let h = 1; h <= Math.floor(hours + 1e-6); h++) chord(swingPlaneTurn(latitude, h));
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      ctx.setLineDash([u(4), u(4)]);
      chord(0);
      ctx.setLineDash([]);

      // How far it has turned
      const turnedOn = activeKey === "turned" || activeKey === "rate";
      if (Math.abs(turned) > 3) {
        const arcR = floor.r * 0.45;
        const dir = Math.sign(turned);
        const shown = Math.min(Math.abs(turned), 359);
        const to = -90 * RAD + dir * shown * RAD;
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = u(turnedOn ? 3.5 : 2);
        ctx.beginPath();
        ctx.arc(floor.cx, floor.cy, arcR, -90 * RAD, to, dir < 0);
        ctx.stroke();
        const tip = { x: floor.cx + arcR * Math.cos(to), y: floor.cy + arcR * Math.sin(to) };
        drawArrow(
          ctx,
          tip.x + dir * Math.sin(to) * u(6),
          tip.y - dir * Math.cos(to) * u(6),
          tip.x,
          tip.y,
          tokens.magenta,
          u(turnedOn ? 3.5 : 2),
          u(8),
        );
      }

      // The plane now, with the bob swinging along it
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = o(turnedOn ? 3.5 : 2.5);
      chord(turned);
      const bob = onFloor(turned, floor.r * 0.9 * Math.cos((2 * Math.PI * time) / DRAWN_SWING));
      ctx.fillStyle = tokens.textBright;
      ctx.shadowColor = hexToRgba(tokens.textBright, 0.5);
      ctx.shadowBlur = o(6);
      ctx.beginPath();
      ctx.arc(bob.x, bob.y, o(7), 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // ---- Hours for a full turn, by latitude ----
      drawLabel(ctx, t("graphTitle"), plotLeft + panelW / 2, plotTop + titleRow / 2 + u(2), title);
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const h of Y_TICKS) {
        ctx.moveTo(rect.left, view.toY(h));
        ctx.lineTo(rect.right, view.toY(h));
      }
      for (const lat of X_TICKS) {
        ctx.moveTo(view.toX(lat), rect.top);
        ctx.lineTo(view.toX(lat), rect.bottom);
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.moveTo(rect.left, rect.top);
      ctx.lineTo(rect.left, rect.bottom);
      ctx.lineTo(rect.right, rect.bottom);
      ctx.stroke();
      for (const h of Y_TICKS) {
        drawLabel(ctx, String(h), rect.left - u(6), view.toY(h), { ...small, align: "right" });
      }
      for (const lat of X_TICKS) {
        drawLabel(ctx, degrees(lat), view.toX(lat), rect.bottom + u(12), { ...small, align: "center" });
      }
      drawLabel(ctx, t("latitude"), (rect.left + rect.right) / 2, plotTop + panelH - u(10), {
        ...small,
        align: "center",
        direction: "inherit",
      });

      const latOn = activeKey === "latitude";
      ctx.strokeStyle = latOn ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(latOn ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(view.toX(latitude), rect.top);
      ctx.lineTo(view.toX(latitude), rect.bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      const curveWidth = u(activeKey === "period" ? 3 : 2);
      const nearest = latitudeForFullTurn(HOURS_MAX);
      drawCurve(ctx, view, fullTurnHours, -90, -nearest, tokens.amber, curveWidth);
      drawCurve(ctx, view, fullTurnHours, nearest, 90, tokens.amber, curveWidth);
      // The curve never comes below one sidereal day, so the strip under it is free.
      drawLabel(ctx, t("siderealDay"), view.toX(0), view.toY(12), {
        ...small,
        align: "center",
        plate: tokens.bg1,
        scale: tokens.scale,
        direction: "inherit",
      });
      if (period <= HOURS_MAX) {
        drawDot(ctx, view.toX(latitude), view.toY(period), u(5), tokens.amber);
      } else {
        // Off the top of the graph
        const x = view.toX(latitude);
        drawArrow(ctx, x, rect.top + u(18), x, rect.top, tokens.amber, u(2.5), u(9));
      }

      if (pointer && inPlot(pointer.x, pointer.y)) {
        const lat = latitudeAt(pointer.x);
        const h = fullTurnHours(lat);
        if (h <= HOURS_MAX) {
          drawMeasurement(ctx, tokens, view, {
            x: lat,
            y: h,
            xText: degrees(Math.round(lat)),
            yText: h.toFixed(0),
            color: tokens.amber,
          });
        }
      }
    },
  });
  playbackRef.current = playback;

  const hours = playback.time * HOURS_PER_SECOND;
  const turned = swingPlaneTurn(latitude, hours);
  const rate = swingPlaneTurn(latitude, 1);
  const sense = latitude > 0 ? t("clockwise") : latitude < 0 ? t("anticlockwise") : "";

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
          <SceneControls playback={playback} scrub scrubKey="scrub" noteKey="scrub" note={t("clock")} />
          <SceneReadout
            items={[
              { label: t("elapsed"), value: `${hours.toFixed(1)} h`, guideKey: "scrub" },
              {
                label: t("turned"),
                value: `${Math.abs(turned).toFixed(0)}°`,
                color: "var(--color-magenta)",
                guideKey: "turned",
              },
              {
                label: t("rate"),
                value: `${Math.abs(rate).toFixed(1)}°/h ${sense}`.trim(),
                guideKey: "rate",
              },
              {
                label: t("period"),
                value: Number.isFinite(period) ? `${period.toFixed(1)} h` : t("never"),
                color: "var(--color-amber)",
                guideKey: "period",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("latitude")}
            guideKey="latitude"
            value={latitude}
            min={-90}
            max={90}
            step={1}
            onChange={setLatitude}
            display={degrees(latitude)}
          />
          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map((preset) => (
              <Button
                key={preset.key}
                active={latitude === preset.latitude}
                onClick={() => setLatitude(preset.latitude)}
              >
                {t(preset.key)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
