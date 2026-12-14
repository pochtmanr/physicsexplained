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
import { secondsLostPerDay, swingsBehind } from "@/lib/physics/isochronism";
import { exactLargeAnglePeriod, exactPendulumState } from "@/lib/physics/pendulum";

/** Length of both pendulums, in metres. */
const LENGTH = 1;
const T_MAX = 20;
const SMALL_MIN = 2;
const SMALL_MAX = 45;
const WIDE_MAX = 150;

const rad = (deg: number) => (deg * Math.PI) / 180;

/**
 * Two pendulums of one length on one pivot, released together from different
 * angles, with the angle of both against time. Both follow the exact pendulum
 * equation, so the wide one really does fall behind.
 */
export function IsochronismScene() {
  const t = useTranslations("scenes.isochronism");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 400,
    initialWidth: 640,
    // The graph goes below the pendulums or beside them, so any shape works.
    fullView: "fill",
  });
  const [smallDeg, setSmallDeg] = useState(15);
  const [wideDeg, setWideDeg] = useState(60);
  const playbackRef = useRef<ScenePlayback | null>(null);

  const swings = [
    { key: "small", deg: smallDeg, color: tokens.cyan },
    { key: "wide", deg: wideDeg, color: tokens.magenta },
  ] as const;
  const periods = swings.map((s) => exactLargeAnglePeriod(rad(s.deg), LENGTH));
  const degAt = (i: number, time: number) =>
    (exactPendulumState({ t: time, theta0: rad(swings[i].deg), L: LENGTH }).theta * 180) / Math.PI;
  const lagAt = (time: number) => swingsBehind(time, periods[0], periods[1]);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ----
  const beside = width >= 520 && width > height * 1.25;
  const boxW = beside ? width * 0.36 : width;
  const boxH = beside ? height : height * 0.44;
  const pad = u(16);
  // The box around the widest swing, in string lengths: it grows above the
  // pivot once the release angle passes 90°.
  const above = Math.max(0, -Math.cos(rad(wideDeg)));
  const side = wideDeg >= 90 ? 1 : Math.max(0.35, Math.sin(rad(wideDeg)));
  const string = Math.min((boxW / 2 - pad) / side, (boxH - 2 * pad) / (1 + above));
  const objectScale = Math.min(2.4, Math.max(scale, string / 170));
  const bobR = 8 * objectScale;
  const pivot = { x: boxW / 2, y: (boxH - string * (1 + above)) / 2 + string * above };
  const bobAt = (deg: number) => ({
    x: pivot.x + string * Math.sin(rad(deg)),
    y: pivot.y + string * Math.cos(rad(deg)),
  });

  const graphX = (beside ? boxW : 0) + u(46);
  const graphW = width - graphX - u(16);
  const titleY = (beside ? u(8) : boxH) + u(8);
  // Two rows of marks, one per pendulum, between the title and the plot.
  const marksTop = titleY + u(14);
  const markRow = u(9);
  const graphTop = marksTop + 2 * markRow + u(6);
  const graphH = height - u(24) - graphTop;
  const range = wideDeg * 1.1;
  const toGraph = (time: number, deg: number) => ({
    x: graphX + (time / T_MAX) * graphW,
    y: graphTop + (graphH / 2) * (1 - deg / range),
  });

  const hover = useSceneHover(canvasRef, (px, py) => {
    const time = playbackRef.current?.getTime() ?? 0;
    if (px >= graphX && px <= graphX + graphW && py >= titleY) {
      if (py < graphTop) return "lag";
      if (py > graphTop + graphH) return null;
      return nearest(px, py) === 0 ? "periodSmall" : "periodWide";
    }
    for (const i of [0, 1]) {
      const bob = bobAt(degAt(i, time));
      if (Math.hypot(px - bob.x, py - bob.y) <= bobR + u(8)) {
        return i === 0 ? "periodSmall" : "periodWide";
      }
    }
    return null;
  });
  const { activeKey, pointer } = hover;
  const focused = (i: number) =>
    activeKey === (i === 0 ? "periodSmall" : "periodWide") ||
    activeKey === (i === 0 ? "small" : "wide") ||
    (i === 1 && activeKey === "perDay");
  const anyFocus = focused(0) || focused(1);

  /** The curve closest to the pointer: 0 (small) or 1 (wide). */
  function nearest(px: number, py: number): 0 | 1 {
    const time = Math.min(T_MAX, Math.max(0, ((px - graphX) / graphW) * T_MAX));
    const away = (i: number) => Math.abs(py - toGraph(time, degAt(i, time)).y);
    return away(0) <= away(1) ? 0 : 1;
  }

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };

      // ---- The two pendulums on one pivot ----
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(4)]);
      ctx.beginPath();
      ctx.moveTo(pivot.x, pivot.y);
      ctx.lineTo(pivot.x, pivot.y + string);
      ctx.stroke();
      ctx.setLineDash([]);
      // Widest first, so the small swing stays visible on top of it.
      for (const i of [1, 0]) {
        const { deg, color } = swings[i];
        const amp = rad(deg);
        // Arcs side by side rather than one on the other.
        const arcR = string + (i === 1 ? 0 : -u(4));
        ctx.strokeStyle = focused(i) ? color : hexToRgba(color, 0.45);
        ctx.lineWidth = u(focused(i) ? 2 : 1);
        ctx.beginPath();
        ctx.arc(pivot.x, pivot.y, arcR, Math.PI / 2 - amp, Math.PI / 2 + amp);
        ctx.stroke();

        const bob = bobAt(degAt(i, time));
        ctx.strokeStyle = tokens.textDim;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.moveTo(pivot.x, pivot.y);
        ctx.lineTo(bob.x, bob.y);
        ctx.stroke();
        if (playback.status === "playing") {
          ctx.shadowColor = hexToRgba(color, 0.5);
          ctx.shadowBlur = u(10);
        }
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(bob.x, bob.y, bobR, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        if (focused(i)) drawFocusRing(ctx, bob.x, bob.y, bobR + u(5), color, scale);
      }
      ctx.fillStyle = tokens.textDim;
      ctx.beginPath();
      ctx.arc(pivot.x, pivot.y, u(3), 0, Math.PI * 2);
      ctx.fill();

      // ---- Angle against time ----
      const { ticks: degTicks, step: degStep } = niceTicks(-range, range, 4);
      const secondStep = graphW > u(380) ? 2 : 5;
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const tick of degTicks) {
        const { y } = toGraph(0, tick);
        ctx.moveTo(graphX, y);
        ctx.lineTo(graphX + graphW, y);
      }
      for (let s = secondStep; s <= T_MAX; s += secondStep) {
        const { x } = toGraph(s, 0);
        ctx.moveTo(x, graphTop);
        ctx.lineTo(x, graphTop + graphH);
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(graphX, graphTop);
      ctx.lineTo(graphX, graphTop + graphH);
      ctx.lineTo(graphX + graphW, graphTop + graphH);
      ctx.moveTo(graphX, toGraph(0, 0).y);
      ctx.lineTo(graphX + graphW, toGraph(0, 0).y);
      ctx.stroke();

      for (const i of [1, 0]) {
        const { color } = swings[i];
        const dim = anyFocus && !focused(i) ? 0.35 : 1;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(focused(i) ? 3 : 2);
        const stretch = (from: number, to: number, alpha: number) => {
          if (to <= from) return;
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          const steps = Math.max(2, Math.ceil((to - from) * 24));
          for (let n = 0; n <= steps; n++) {
            const at = from + ((to - from) * n) / steps;
            const p = toGraph(at, degAt(i, at));
            if (n === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        };
        stretch(time, T_MAX, 0.28 * dim);
        stretch(0, time, dim);
        ctx.globalAlpha = 1;

        // A mark each time this pendulum is back where it was let go.
        const rowY = marksTop + i * markRow;
        ctx.lineWidth = u(activeKey === "lag" ? 3 : 2);
        for (let n = 1; n * periods[i] <= T_MAX; n++) {
          const { x } = toGraph(n * periods[i], 0);
          ctx.globalAlpha = n * periods[i] <= time ? 1 : 0.3;
          ctx.beginPath();
          ctx.moveTo(x, rowY);
          ctx.lineTo(x, rowY + markRow - u(2));
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      const cursorX = toGraph(time, 0).x;
      const scrubFocused = activeKey === "scrub";
      ctx.strokeStyle = scrubFocused ? tokens.cyan : tokens.axes;
      ctx.lineWidth = scrubFocused ? u(1.5) : 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(cursorX, marksTop);
      ctx.lineTo(cursorX, graphTop + graphH);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const i of [1, 0]) {
        const p = toGraph(time, degAt(i, time));
        ctx.fillStyle = swings[i].color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, u(4), 0, Math.PI * 2);
        ctx.fill();
      }

      const title = drawLabel(ctx, t("angle"), graphX, titleY, {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
      });
      // The marks' name gives way when there is no room beside the title.
      ctx.font = tokens.fontHudSmall;
      const right = graphX + graphW;
      if (right - ctx.measureText(t("marks")).width > title.x + title.width + u(10)) {
        drawLabel(ctx, t("marks"), right, titleY, {
          bounds,
          color: activeKey === "lag" ? tokens.textBright : tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
      }
      for (const tick of degTicks) {
        const text = formatTick(tick, degStep).replace("-", "−") + "°";
        drawLabel(ctx, text, graphX - u(6), toGraph(0, tick).y, {
          bounds,
          color: tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
      }
      const tickY = graphTop + graphH + u(13);
      for (let s = 0; s <= T_MAX; s += secondStep) {
        drawLabel(ctx, String(s), toGraph(s, 0).x, tickY, {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, "t (s)", graphX - u(10), tickY, {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });

      if (
        pointer &&
        pointer.x >= graphX &&
        pointer.x <= graphX + graphW &&
        pointer.y >= graphTop &&
        pointer.y <= graphTop + graphH
      ) {
        const i = nearest(pointer.x, pointer.y);
        const at = ((pointer.x - graphX) / graphW) * T_MAX;
        const value = degAt(i, at);
        const p = toGraph(at, value);
        const { color } = swings[i];
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(graphX, p.y);
        ctx.lineTo(p.x, p.y);
        ctx.lineTo(p.x, graphTop + graphH);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale };
        drawLabel(ctx, `${value.toFixed(1).replace("-", "−")}°`, graphX - u(4), p.y, {
          ...plate,
          color,
          align: "right",
        });
        drawLabel(ctx, `${at.toFixed(2)} s`, p.x, graphTop + graphH - u(3), {
          ...plate,
          color: tokens.textBright,
          align: "center",
          baseline: "bottom",
        });
      }
    },
  });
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
                label: t("periodSmall"),
                value: `${periods[0].toFixed(3)} s`,
                color: "var(--color-cyan)",
                guideKey: "periodSmall",
              },
              {
                label: t("periodWide"),
                value: `${periods[1].toFixed(3)} s`,
                color: "var(--color-magenta)",
                guideKey: "periodWide",
              },
              { label: t("lag"), value: lagAt(playback.time).toFixed(2), guideKey: "lag" },
              {
                label: t("perDay"),
                value: `${secondsLostPerDay(rad(wideDeg)).toFixed(0)} s`,
                guideKey: "perDay",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("small")}
            guideKey="small"
            value={smallDeg}
            min={SMALL_MIN}
            max={SMALL_MAX}
            onChange={(deg) => {
              setSmallDeg(deg);
              // The wide swing is never the smaller one.
              setWideDeg((w) => Math.max(w, deg));
            }}
            display={`${smallDeg}°`}
          />
          <SceneSlider
            label={t("wide")}
            guideKey="wide"
            value={wideDeg}
            min={SMALL_MIN}
            max={WIDE_MAX}
            onChange={(deg) => {
              setWideDeg(deg);
              setSmallDeg((s) => Math.min(s, deg));
            }}
            display={`${wideDeg}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
