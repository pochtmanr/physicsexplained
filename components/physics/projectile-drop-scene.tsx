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
import { drawCurve, drawDot, drawMeasurement, type PlotView } from "@/components/physics/kinetic-energy-plot";
import { fallHeight, fallSpeed, fallTime } from "@/lib/physics/level-throw";

/** The part of the world that is shown, m. It holds every setting of the sliders. */
const WORLD = { xMin: -0.8, xMax: 6.3, yMax: 5.4 };
/** The dropped ball falls just behind the launch point, so the two stay apart. */
const DROP_X = -0.45;
/** End of the time axis, s: just after the longest fall. */
const T_AXIS = 1.1;
/** Time between the faint copies of the balls, s. */
const FLASH = 0.2;
/** The run is played at a quarter of its speed. */
const RATE = 0.25;
const MAX_HEIGHT = 400;

/**
 * One ball is dropped and one is thrown level at the same moment. They stay
 * side by side all the way down, so one curve of height against time serves
 * both. The graph shares the height scale of the picture.
 */
export function ProjectileDropScene() {
  const t = useTranslations("scenes.projectileDrop");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.54,
    maxHeight: MAX_HEIGHT,
    minHeight: 210,
    initialWidth: 640,
    fullView: "fill",
  });
  const [speed, setSpeed] = useState(4);
  const [start, setStart] = useState(4);
  const landing = fallTime(start);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout: the picture, then the graph, on one scale of height ----
  const padL = u(30);
  const padR = u(26);
  const gap = u(26);
  const titleRow = u(30);
  const tickRow = u(28);
  const spanX = WORLD.xMax - WORLD.xMin;
  const room = width - padL - padR - gap;
  const perMetre = Math.min((room * 0.6) / spanX, (height - titleRow - tickRow) / WORLD.yMax);
  const plotH = perMetre * WORLD.yMax;
  const top = titleRow + (height - titleRow - tickRow - plotH) / 2;
  const ground = top + plotH;
  const toX = (x: number) => padL + (x - WORLD.xMin) * perMetre;
  const toY = (y: number) => ground - y * perMetre;
  const pictureRight = toX(WORLD.xMax);
  const graph: PlotView = {
    rect: { left: pictureRight + gap, right: width - padR, top, bottom: ground },
    bounds: { width, height },
    toX: (time) =>
      pictureRight + gap + (time / T_AXIS) * (width - padR - pictureRight - gap),
    toY,
  };
  const radius = o(6);

  const getTimeRef = useRef<() => number>(() => 0);
  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const time = getTimeRef.current();
    const y = toY(fallHeight(time, start)) - radius;
    const reach = radius + u(9);
    if (Math.hypot(px - toX(speed * time), py - y) <= reach) return "distance";
    if (Math.hypot(px - toX(DROP_X), py - y) <= reach) return "fallSpeed";
    const { rect } = graph;
    if (px >= rect.left && px <= rect.right && py >= rect.top && py <= rect.bottom) {
      return Math.hypot(px - graph.toX(landing), py - ground) <= u(14) ? "landing" : "height";
    }
    return px < pictureRight && Math.abs(py - toY(start)) <= u(9) ? "start" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: landing,
    rate: RATE,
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
        direction: "inherit",
      } as const;
      const { rect } = graph;
      const heightAt = (at: number) => fallHeight(at, start);
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };

      // ---- Height lines, shared by the picture and the graph ----
      ctx.lineWidth = 1;
      for (let m = 0; m <= 5; m++) {
        ctx.strokeStyle = m === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.3);
        line(padL, toY(m), pictureRight, toY(m));
        line(rect.left, toY(m), rect.right, toY(m));
        drawLabel(ctx, String(m), padL - u(6), toY(m), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      line(rect.left, rect.top, rect.left, ground);
      for (const m of [0, 2, 4, 6]) {
        line(toX(m), ground, toX(m), ground + u(4));
        drawLabel(ctx, m === 6 ? "6 m" : String(m), toX(m), ground + u(15), {
          ...small,
          align: "center",
        });
      }
      for (const s of [0, 0.5, 1]) {
        line(graph.toX(s), ground, graph.toX(s), ground + u(4));
        drawLabel(ctx, s === 1 ? "1 s" : String(s), graph.toX(s), ground + u(15), {
          ...small,
          align: "center",
        });
      }
      drawLabel(ctx, t("heightAxis"), u(4), top - u(16), title);
      drawLabel(ctx, t("graphTitle"), rect.left, top - u(16), title);

      // ---- The start ----
      ctx.strokeStyle = activeKey === "start" ? tokens.textBright : tokens.textLabel;
      ctx.lineWidth = u(activeKey === "start" ? 2.5 : 1.5);
      line(padL, toY(start), toX(0), toY(start));

      // ---- The path of the throw, then the copies left behind ----
      const path = (to: number, alpha: number) => {
        ctx.strokeStyle = hexToRgba(tokens.cyan, alpha);
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const at = (to * i) / 40;
          const x = toX(speed * at);
          const y = toY(heightAt(at)) - radius;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      };
      ctx.lineWidth = u(activeKey === "distance" || activeKey === "speed" ? 2.5 : 1.5);
      path(landing, 0.35);
      if (time > 0) path(time, 0.9);

      for (let at = 0; at < time - 0.02; at += FLASH) {
        const y = toY(heightAt(at)) - radius;
        ctx.strokeStyle = hexToRgba(tokens.textLabel, 0.6);
        ctx.lineWidth = 1;
        ctx.setLineDash([u(2), u(4)]);
        line(toX(DROP_X), y, toX(speed * at), y);
        ctx.setLineDash([]);
        drawDot(ctx, toX(DROP_X), y, radius, hexToRgba(tokens.amber, 0.3));
        drawDot(ctx, toX(speed * at), y, radius, hexToRgba(tokens.cyan, 0.3));
      }

      // ---- The balls now, and the level line that joins them to the graph ----
      const ballY = toY(heightAt(time)) - radius;
      const thrownX = toX(speed * time);
      const dropX = toX(DROP_X);
      const plotX = graph.toX(time);
      const plotY = toY(heightAt(time));
      ctx.strokeStyle = activeKey === "height" ? tokens.textBright : hexToRgba(tokens.textBright, 0.6);
      ctx.lineWidth = u(activeKey === "height" ? 2 : 1);
      ctx.setLineDash([u(4), u(3)]);
      line(dropX, plotY, plotX, plotY);
      ctx.setLineDash([]);

      // Arrows, all on one scale: the same downward part, and a steady sideways
      // part. They go when the balls have landed.
      const perSpeed = o(5);
      const down = fallSpeed(time) * perSpeed;
      const flying = time < landing;
      if (flying && down > u(4)) {
        for (const x of [dropX, thrownX]) {
          drawArrow(
            ctx, x, ballY, x, ballY + radius + down * 0.6, tokens.magenta,
            u(activeKey === "fallSpeed" ? 3 : 2), Math.min(u(7), down),
          );
        }
      }
      if (flying && speed > 0) {
        drawArrow(
          ctx, thrownX, ballY, thrownX + radius + speed * perSpeed * 0.6, ballY, tokens.mint,
          u(activeKey === "speed" ? 3 : 2), u(7),
        );
      }
      drawDot(ctx, dropX, ballY, radius, tokens.amber);
      drawDot(ctx, thrownX, ballY, radius, tokens.cyan);
      if (activeKey === "distance") drawFocusRing(ctx, thrownX, ballY, radius + u(5), tokens.cyan, scale);

      // ---- The graph: one curve in two colours ----
      const strong = activeKey === "height";
      drawCurve(ctx, graph, heightAt, 0, landing, hexToRgba(tokens.amber, 0.4), u(strong ? 4 : 3));
      if (time > 0) {
        drawCurve(ctx, graph, heightAt, 0, time, tokens.amber, u(strong ? 4 : 3));
        ctx.setLineDash([u(6), u(6)]);
        drawCurve(ctx, graph, heightAt, 0, time, tokens.cyan, u(strong ? 4 : 3));
        ctx.setLineDash([]);
      }
      drawDot(ctx, plotX, plotY, u(4.5), tokens.textBright);
      if (activeKey === "scrub") drawFocusRing(ctx, plotX, plotY, u(10), tokens.cyan, scale);
      if (activeKey === "landing") {
        drawFocusRing(ctx, graph.toX(landing), ground, u(10), tokens.textBright, scale);
      }

      if (pointer && pointer.x >= rect.left && pointer.x <= rect.right && pointer.y >= rect.top && pointer.y <= rect.bottom) {
        const at = Math.min(landing, ((pointer.x - rect.left) / (rect.right - rect.left)) * T_AXIS);
        drawMeasurement(ctx, tokens, graph, {
          x: at,
          y: heightAt(at),
          xText: `${at.toFixed(2)} s`,
          yText: heightAt(at).toFixed(2),
          color: tokens.textBright,
        });
      }
    },
  });
  getTimeRef.current = playback.getTime;

  // Another height keeps the balls at the same fraction of their fall.
  const changeStart = (next: number) => {
    playback.seek((playback.getTime() / landing) * fallTime(next));
    setStart(next);
  };

  const now = Math.min(playback.getTime(), landing);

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
              { label: t("landing"), value: `${landing.toFixed(2)} s`, guideKey: "landing" },
              { label: t("height"), value: `${fallHeight(now, start).toFixed(2)} m`, guideKey: "height" },
              {
                label: t("fallSpeed"),
                value: `${fallSpeed(now).toFixed(1)} m/s`,
                color: "var(--color-magenta)",
                guideKey: "fallSpeed",
              },
              {
                label: t("distance"),
                value: `${(speed * now).toFixed(2)} m`,
                color: "var(--color-cyan)",
                guideKey: "distance",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={0}
            max={6}
            step={0.5}
            onChange={setSpeed}
            display={`${speed.toFixed(1)} m/s`}
          />
          <SceneSlider
            label={t("start")}
            guideKey="start"
            value={start}
            min={1}
            max={5}
            step={0.5}
            onChange={changeStart}
            display={`${start.toFixed(1)} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
