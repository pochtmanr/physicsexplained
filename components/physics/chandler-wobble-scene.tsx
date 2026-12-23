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
  METRES_PER_ARCSEC,
  RUN_DAYS,
  YEAR_DAYS,
  latitudeChange,
  poleAt,
  poleOffset,
  type PolarMode,
} from "@/lib/physics/polar-motion";

/** Days that pass in one second of the run. */
const DAYS_PER_SECOND = 90;
const MODES: readonly PolarMode[] = ["real", "rigid", "yearly"];
/** Radius of the map and half the height of the graph, metres. */
const FIELD = 7;
const RINGS = [2, 4, 6];
/** Seconds of arc on the graph's axis. */
const LATITUDES = [-0.2, -0.1, 0, 0.1, 0.2];
const STEP = 10;

const signed = (n: number, places: number) => {
  const text = Math.abs(n).toFixed(places);
  return Number(text) === 0 ? text : `${n < 0 ? "−" : "+"}${text}`;
};

function ModeRow({ children }: { children: React.ReactNode }) {
  const { props } = useFigureLinkTarget("mode", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * The Chandler wobble: the pole's path over the ground, seen from above, and
 * the change it makes in the latitude of an observatory. The observatory lies
 * towards the top of the map, so the pole and the curve rise together.
 */
export function ChandlerWobbleScene() {
  const t = useTranslations("scenes.chandlerWobble");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [mode, setMode] = useState<PolarMode>("real");
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.7,
    maxHeight: 400,
    minHeight: 400,
    initialWidth: 640,
    fullView: "fill",
  });

  // ---- Layout: map beside the graph on one scale of height, or above it when narrow ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(520);
  const mapW = wide ? width * 0.42 : width;
  const mapH = wide ? height : height * 0.52;
  const cx = mapW / 2;
  const cy = mapH / 2 + u(8);
  const mapR = Math.min(mapW / 2 - u(8), mapH / 2 - u(wide ? 40 : 16));
  const plot = {
    left: (wide ? mapW : 0) + u(48),
    right: width - u(14),
    top: wide ? cy - mapR : mapH + u(34),
    bottom: wide ? cy + mapR : height - u(36),
  };
  const px = mapR / FIELD;
  const toMap = (days: number) => {
    const p = poleAt(mode, days);
    // From above the North Pole, east of the observatory is anticlockwise.
    return { x: cx - p.east * px, y: cy - p.toward * px };
  };
  const toX = (days: number) => plot.left + (days / RUN_DAYS) * (plot.right - plot.left);
  const toDays = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * RUN_DAYS;
  const toY = (arcsec: number) =>
    (plot.top + plot.bottom) / 2 - ((arcsec * METRES_PER_ARCSEC) / FIELD) * ((plot.bottom - plot.top) / 2);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const daysAt = (time: number) => Math.min(RUN_DAYS, DAYS_PER_SECOND * time);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const days = daysAt(playback.getTime());
    if (inPlot(x, y)) return Math.abs(x - toX(days)) <= u(6) ? "time" : "latitude";
    if (Math.hypot(x - cx, y - cy) > mapR) return null;
    const pole = toMap(days);
    if (Math.hypot(x - pole.x, y - pole.y) <= u(9)) return "distance";
    const length = Math.hypot(pole.x - cx, pole.y - cy);
    const s = length > 0 ? ((x - cx) * (pole.x - cx) + (y - cy) * (pole.y - cy)) / length ** 2 : -1;
    if (s > 0 && s < 1 && Math.hypot(x - cx - s * (pole.x - cx), y - cy - s * (pole.y - cy)) <= u(6)) {
      return "distance";
    }
    return "scrub";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN_DAYS / DAYS_PER_SECOND,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (key: string) => activeKey === key;
      const days = daysAt(time);
      const pole = toMap(days);
      const now = { x: toX(days), y: toY(latitudeChange(mode, days)) };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const title = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };
      const trace = (from: number, to: number, at: (d: number) => { x: number; y: number }) => {
        ctx.beginPath();
        const first = at(from);
        ctx.moveTo(first.x, first.y);
        for (let d = from + STEP; d < to; d += STEP) {
          const p = at(d);
          ctx.lineTo(p.x, p.y);
        }
        const last = at(to);
        ctx.lineTo(last.x, last.y);
        ctx.stroke();
      };
      const onGraph = (d: number) => ({ x: toX(d), y: toY(latitudeChange(mode, d)) });
      ctx.lineJoin = "round";

      // ---- Map: rings of distance round the mean pole ----
      ctx.lineWidth = 1;
      for (const r of RINGS) {
        ctx.strokeStyle = tokens.grid;
        ctx.beginPath();
        ctx.arc(cx, cy, r * px, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.arc(cx, cy, mapR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = u(1.5);
      line(cx, cy - mapR - u(4), cx, cy - mapR + u(4));
      drawLabel(ctx, t("observatory"), cx, cy - mapR - u(13), { ...title, align: "center" });

      // The path so far, with the last turn or so bright.
      ctx.strokeStyle = hexToRgba(tokens.cyan, on("scrub") ? 0.7 : 0.35);
      ctx.lineWidth = u(on("scrub") ? 2.5 : 1.5);
      trace(0, days, toMap);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(on("scrub") ? 3 : 2);
      trace(Math.max(0, days - 300), days, toMap);

      for (const r of RINGS) {
        const a = Math.PI / 4;
        drawLabel(ctx, t("metres", { n: r }), cx + r * px * Math.cos(a), cy + r * px * Math.sin(a), {
          ...small,
          align: "center",
          plate: tokens.bg,
          scale: tokens.scale,
          direction: "inherit",
        });
      }

      // ---- Graph ----
      ctx.lineWidth = 1;
      for (const s of LATITUDES) {
        ctx.strokeStyle = s === 0 ? tokens.axes : tokens.grid;
        line(plot.left, toY(s), plot.right, toY(s));
        drawLabel(ctx, `${signed(s, 1)}″`, plot.left - u(6), toY(s), { ...small, align: "right", direction: "ltr" });
      }
      ctx.strokeStyle = tokens.axes;
      line(plot.left, plot.top, plot.left, plot.bottom);
      for (let year = 0; year * YEAR_DAYS <= RUN_DAYS; year++) {
        const x = toX(year * YEAR_DAYS);
        line(x, plot.bottom, x, plot.bottom + u(4));
        drawLabel(ctx, String(year), x, plot.bottom + u(13), { ...small, align: "center" });
      }
      drawLabel(ctx, t("axisLatitude"), plot.left - u(40), plot.top - u(13), title);
      drawLabel(ctx, t("axisYears"), (plot.left + plot.right) / 2, plot.bottom + u(27), { ...title, align: "center" });

      ctx.strokeStyle = hexToRgba(tokens.amber, 0.3);
      ctx.lineWidth = u(1.5);
      trace(0, RUN_DAYS, onGraph);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("latitude") ? 3 : 2);
      trace(0, days, onGraph);

      // ---- From the pole to the curve: the same height on both ----
      ctx.setLineDash([u(3), u(3)]);
      if (wide) {
        ctx.strokeStyle = on("latitude") ? tokens.amber : tokens.textMute;
        ctx.lineWidth = u(on("latitude") ? 1.5 : 1);
        line(pole.x, pole.y, now.x, now.y);
      }
      ctx.strokeStyle = on("time") ? tokens.textBright : tokens.textMute;
      ctx.lineWidth = u(on("time") ? 1.75 : 1);
      line(now.x, plot.top, now.x, plot.bottom);
      ctx.setLineDash([]);

      // ---- The mean pole, the pole, and the distance between them ----
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(on("distance") ? 3 : 1.5);
      line(cx, cy, pole.x, pole.y);
      ctx.lineWidth = u(1.5);
      line(cx - u(4), cy, cx + u(4), cy);
      line(cx, cy - u(4), cx, cy + u(4));
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(pole.x, pole.y, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (on("distance")) drawFocusRing(ctx, pole.x, pole.y, u(10), tokens.cyan, tokens.scale);
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(now.x, now.y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      if (on("latitude") && !pointer) drawFocusRing(ctx, now.x, now.y, u(10), tokens.amber, tokens.scale);

      // ---- Measurement at the pointer ----
      if (pointer && inPlot(pointer.x, pointer.y)) {
        const at = toDays(pointer.x);
        const value = latitudeChange(mode, at);
        const y = toY(value);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(plot.left, y, pointer.x, y);
        line(pointer.x, y, pointer.x, plot.bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4.5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, `${signed(value, 2)}″`, plot.left - u(2), y, {
          ...plate,
          color: tokens.amber,
          align: "right",
          direction: "ltr",
        });
        drawLabel(ctx, (at / YEAR_DAYS).toFixed(1), pointer.x, plot.bottom + u(13), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    },
  });

  const days = daysAt(playback.time);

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("rate")} />
          <SceneReadout
            items={[
              { label: t("time"), value: t("days", { n: Math.round(days) }), guideKey: "time" },
              {
                label: t("distance"),
                value: t("metres", { n: poleOffset(mode, days).toFixed(1) }),
                color: "var(--color-cyan)",
                guideKey: "distance",
              },
              {
                label: t("latitude"),
                // Isolated left to right, so the sign stays in front in Hebrew.
                value: `\u2066${signed(latitudeChange(mode, days), 2)}″\u2069`,
                color: "var(--color-amber)",
                guideKey: "latitude",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ModeRow>
            {MODES.map((id) => (
              <Button key={id} active={mode === id} aria-pressed={mode === id} onClick={() => setMode(id)}>
                {t(`modes.${id}`)}
              </Button>
            ))}
          </ModeRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
