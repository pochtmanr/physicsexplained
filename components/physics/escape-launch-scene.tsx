"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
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
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  ESCAPE_BODIES,
  escapeSpeed,
  leftoverSpeed,
  turningDistance,
  verticalLaunch,
  type EscapeBodyId,
} from "@/lib/physics/escape-velocity";

const BODIES = ["ceres", "moon", "mars", "earth", "jupiter"] as const satisfies readonly EscapeBodyId[];
/** The run covers one day, at three hours per second. */
const HOURS = 24;
const HOURS_PER_SECOND = 3;
const DURATION = HOURS / HOURS_PER_SECOND;
/** Top of the graph, in radii of the body. */
const TOP = 25;
const TIME_TICKS = [0, 6, 12, 18, 24];
const HEIGHT_TICKS = [0, 5, 10, 15, 20, 25];
const SAMPLES = 480;

const speedText = (v: number) => `${(Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace("-", "−")} km/s`;
/** A height in km, to three figures. */
const heightText = (km: number) =>
  `${Number(Math.max(0, km).toPrecision(3)).toLocaleString("en-US", { maximumFractionDigits: 0 })} km`;

function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Something is sent straight up from a world without air. Height against time
 * bends back to the ground below escape speed and never does above it. The
 * dashed curve is a launch at exactly the escape speed.
 */
export function EscapeLaunchScene() {
  const t = useTranslations("scenes.escapeLaunch");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66,
    maxHeight: 420,
    minHeight: 340,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;

  const [id, setId] = useState<EscapeBodyId>("earth");
  const [percent, setPercent] = useState(90);
  const body = ESCAPE_BODIES[id];
  const ratio = percent / 100;
  const escape = escapeSpeed(body.gm, body.radius);
  const launch = ratio * escape;
  const left = leftoverSpeed(body.gm, body.radius, launch);
  const peak = turningDistance(body.gm, body.radius, launch) - body.radius;

  /** Heights in radii at equal steps of time. */
  const [curve, threshold] = useMemo(() => {
    const sample = (r: number) =>
      Array.from(
        { length: SAMPLES + 1 },
        (_, i) => verticalLaunch(body, r, (i / SAMPLES) * HOURS * 3600).height / body.radius,
      );
    return [sample(ratio), sample(1)];
  }, [body, ratio]);

  // ---- Layout: the world and its passenger beside the graph, on one scale ----
  // The whole world, two radii tall, has to fit under the ground line.
  const under = Math.max(u(46), ((height - u(30)) * 2) / (TOP + 2));
  const plot = { left: u(80), right: width - u(16), top: u(30), bottom: height - under };
  const perRadius = (plot.bottom - plot.top) / TOP;
  const laneX = u(30);
  const toX = (hours: number) => plot.left + (hours / HOURS) * (plot.right - plot.left);
  const toY = (radii: number) => plot.bottom - radii * perRadius;
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const at = (values: number[], x: number) =>
    values[Math.round(((x - plot.left) / (plot.right - plot.left)) * SAMPLES)] ?? 0;
  const peakRadii = peak / body.radius;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < plot.left - u(24)) return y > plot.bottom - u(4) ? "body" : "height";
    if (!inPlot(x, y)) return null;
    const own = Math.abs(y - toY(at(curve, x)));
    const limit = Math.abs(y - toY(at(threshold, x)));
    if (Math.min(own, limit) <= u(9)) return own <= limit ? "height" : "escape";
    if (peakRadii <= TOP && Math.abs(y - toY(peakRadii)) <= u(7)) return "peak";
    return null;
  });
  const on = (key: string) => activeKey === key;
  const onFlight = on("height") || on("launch") || on("now") || on("left");

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      const trace = (values: number[]) => {
        ctx.beginPath();
        values.forEach((h, i) => {
          const x = toX((i / SAMPLES) * HOURS);
          if (i === 0) ctx.moveTo(x, toY(h));
          else ctx.lineTo(x, toY(h));
        });
        ctx.stroke();
      };
      const hours = now * HOURS_PER_SECOND;
      const radii = verticalLaunch(body, ratio, hours * 3600).height / body.radius;

      // ---- Grid and axes ----
      ctx.lineWidth = 1;
      for (const h of HEIGHT_TICKS) {
        ctx.strokeStyle = h === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.35);
        line(plot.left, toY(h), plot.right, toY(h));
        drawLabel(ctx, String(h), plot.left - u(6), toY(h), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      line(plot.left, plot.top, plot.left, plot.bottom);
      for (const h of TIME_TICKS) {
        line(toX(h), plot.bottom, toX(h), plot.bottom + u(4));
        drawLabel(ctx, String(h), toX(h), plot.bottom + u(14), { ...small, align: "center" });
      }
      drawLabel(ctx, t("heightAxis"), u(6), u(14), prose);
      drawLabel(ctx, t("timeAxis"), (plot.left + plot.right) / 2, plot.bottom + u(34), {
        ...prose,
        align: "center",
      });

      // ---- The world, and the object above it ----
      const discY = toY(-1);
      ctx.fillStyle = hexToRgba(tokens.blue, on("body") ? 0.5 : 0.3);
      ctx.strokeStyle = on("body") ? tokens.cyan : tokens.textDim;
      ctx.lineWidth = u(on("body") ? 2.5 : 1.25);
      ctx.beginPath();
      ctx.arc(laneX, discY, perRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(4)]);
      line(laneX, toY(0), laneX, plot.top);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.cyan;
      if (radii <= TOP) {
        ctx.beginPath();
        ctx.arc(laneX, toY(radii), u(4.5), 0, Math.PI * 2);
        ctx.fill();
        if (onFlight) drawFocusRing(ctx, laneX, toY(radii), u(10), tokens.cyan, tokens.scale);
      } else {
        // Out of the picture, still going up
        ctx.beginPath();
        ctx.moveTo(laneX, plot.top - u(2));
        ctx.lineTo(laneX + u(6), plot.top + u(9));
        ctx.lineTo(laneX - u(6), plot.top + u(9));
        ctx.closePath();
        ctx.fill();
      }

      // ---- Curves ----
      ctx.save();
      ctx.beginPath();
      ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top + u(3));
      ctx.clip();
      if (peakRadii <= TOP) {
        ctx.strokeStyle = on("peak") ? tokens.cyan : hexToRgba(tokens.cyan, 0.5);
        ctx.lineWidth = u(on("peak") ? 2.5 : 1);
        ctx.setLineDash([u(2), u(4)]);
        line(plot.left, toY(peakRadii), plot.right, toY(peakRadii));
      }
      ctx.strokeStyle = hexToRgba(tokens.amber, onFlight ? 0.4 : 1);
      ctx.lineWidth = u(on("escape") ? 3 : 1.75);
      ctx.setLineDash([u(7), u(5)]);
      trace(threshold);
      ctx.setLineDash([]);
      // The whole flight faintly, the part already flown in full colour
      for (const flown of [false, true]) {
        ctx.save();
        ctx.beginPath();
        if (flown) ctx.rect(0, 0, toX(hours), height);
        else ctx.rect(toX(hours), 0, width, height);
        ctx.clip();
        ctx.strokeStyle = hexToRgba(tokens.cyan, (flown ? 1 : 0.35) * (on("escape") ? 0.5 : 1));
        ctx.lineWidth = u(onFlight ? 3.5 : 2.5);
        trace(curve);
        ctx.restore();
      }
      ctx.restore();

      if (on("scrub")) {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(3), u(3)]);
        line(toX(hours), plot.top, toX(hours), plot.bottom);
        ctx.setLineDash([]);
      }
      if (radii <= TOP) {
        ctx.fillStyle = tokens.cyan;
        ctx.beginPath();
        ctx.arc(toX(hours), toY(radii), u(4.5), 0, Math.PI * 2);
        ctx.fill();
      }

      // Measurement at the pointer
      if (pointer && inPlot(pointer.x, pointer.y)) {
        const own = at(curve, pointer.x);
        const limit = at(threshold, pointer.x);
        const nearOwn = Math.abs(pointer.y - toY(own)) <= Math.abs(pointer.y - toY(limit));
        const value = nearOwn ? own : limit;
        const color = nearOwn ? tokens.cyan : tokens.amber;
        if (value <= TOP) {
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          line(plot.left, toY(value), pointer.x, toY(value));
          line(pointer.x, toY(value), pointer.x, plot.bottom);
          ctx.setLineDash([]);
          ctx.fillStyle = tokens.bg1;
          ctx.strokeStyle = color;
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(pointer.x, toY(value), u(4), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
          drawLabel(ctx, value.toFixed(1), plot.left - u(2), toY(value), { ...plate, color, align: "right" });
          drawLabel(
            ctx,
            (((pointer.x - plot.left) / (plot.right - plot.left)) * HOURS).toFixed(1),
            pointer.x,
            plot.bottom + u(14),
            { ...plate, color: tokens.textBright, align: "center" },
          );
        }
      }
    },
  });

  const state = verticalLaunch(body, ratio, playback.time * HOURS_PER_SECOND * 3600);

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("pace")} noteKey="scrub" />
          <SceneReadout
            items={[
              {
                label: t("escape"),
                value: speedText(escape),
                color: "var(--color-amber)",
                guideKey: "escape",
              },
              {
                label: t("height"),
                value: heightText(state.height),
                color: "var(--color-cyan)",
                guideKey: "height",
              },
              { label: t("now"), value: speedText(state.speed), guideKey: "now" },
              left === undefined
                ? { label: t("peak"), value: heightText(peak), guideKey: "peak" }
                : { label: t("left"), value: speedText(left), guideKey: "left" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="body">
            {BODIES.map((key) => (
              <Button key={key} active={key === id} aria-pressed={key === id} onClick={() => setId(key)}>
                {t(`bodies.${key}`)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("launch")}
            guideKey="launch"
            value={percent}
            min={70}
            max={130}
            step={1}
            onChange={setPercent}
            display={`${percent}% · ${speedText(launch)}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
