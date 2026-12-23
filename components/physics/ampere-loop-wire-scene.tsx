"use client";

import { useMemo, useRef, useState } from "react";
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
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useScenePlayback,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { MU_0 } from "@/lib/physics/constants";
import {
  LOOP_SHAPES,
  enclosedByWalk,
  loopPoints,
  walkLoop,
  walkerAt,
  wireFieldAt,
  type LoopShape,
  type Point,
} from "@/lib/physics/electromagnetism/ampere-loops";
import { LinkedRow, drawWireEnd, drawingAndGraph, inPanel, signed } from "./ampere-figure-kit";

/**
 * Half-width of the loop, m. The half millimetre keeps the wire off the loop
 * itself at every whole-millimetre step of the slider.
 */
const LOOP = 0.0165;
const MAX_OFFSET = 26;
const MAX_CURRENT = 10;
/** The part of the plane that must fit, m from the wire. */
const VIEW = { left: 0.023, right: 0.048, half: 0.0225 };
/** Seconds for one walk around the loop. */
const WALK = 8;
/** Spacing of the circles of field arrows, m. */
const RING = 0.0065;
/** Ends of the graph for current out of the page, µT·m. Mirrored for the other direction. */
const SUM = { low: -3.8, high: 14 };
/** The field drawn as an arrow u(26) long, T: 5 A at the edge of the circle. */
const FIELD_UNIT = (MU_0 * 5) / (2 * Math.PI * LOOP);

/**
 * Ampère's law walked step by step. A point goes once around a closed loop
 * near a long straight wire and adds up B · dℓ. The total is μ₀I when the
 * loop goes around the wire and zero when it does not, whatever its shape.
 */
export function AmpereLoopWireScene() {
  const t = useTranslations("scenes.ampereLoopWire");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 420,
    minHeight: 390,
    initialWidth: 640,
    fullView: "fill",
  });
  const [shape, setShape] = useState<LoopShape>("circle");
  const [offset, setOffset] = useState(0);
  const [current, setCurrent] = useState(5);

  const points = useMemo(() => loopPoints(shape, LOOP, offset / 1000), [shape, offset]);
  const walk = useMemo(() => walkLoop(points, current), [points, current]);
  const whole = walk.sum[walk.sum.length - 1]!;
  const enclosed = enclosedByWalk(walk, current);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const { drawing: map, graph } = drawingAndGraph(width, height, tokens.scale);
  const k = Math.min((map.w - u(8)) / (VIEW.left + VIEW.right), (map.h - u(8)) / (2 * VIEW.half));
  const wire = { x: map.x + (map.w - (VIEW.right - VIEW.left) * k) / 2, y: map.y + map.h / 2 };
  const toMap = (p: Point) => ({ x: wire.x + p.x * k, y: wire.y - p.y * k });
  const plot = {
    left: graph.x + u(36),
    right: graph.x + graph.w - u(16),
    top: graph.y + u(26),
    bottom: graph.y + graph.h - u(40),
  };
  const range = current < 0 ? { lo: -SUM.high, hi: -SUM.low } : { lo: SUM.low, hi: SUM.high };
  const toX = (f: number) => plot.left + f * (plot.right - plot.left);
  const toY = (micro: number) =>
    plot.bottom - ((micro - range.lo) / (range.hi - range.lo)) * (plot.bottom - plot.top);
  const target = enclosed * MU_0 * 1e6;
  const inPlot = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) return Math.abs(y - toY(target)) <= u(7) ? "circulation" : "sum";
    if (!inPanel(map, x, y)) return null;
    if (Math.hypot(x - wire.x, y - wire.y) <= u(15)) return "enclosed";
    const now = toMap(walkerAt(points, walk, playback.getTime() / WALK).point);
    if (Math.hypot(x - now.x, y - now.y) <= u(12)) return "sum";
    const near = points.some((p) => {
      const q = toMap(p);
      return Math.hypot(x - q.x, y - q.y) <= u(9);
    });
    return near ? "shape" : "field";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: WALK,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (key: string) => activeKey === key;
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };
      const fraction = time / WALK;
      const now = walkerAt(points, walk, fraction);

      // ---- Field of the wire: fainter where it is weaker ----
      ctx.save();
      ctx.beginPath();
      ctx.rect(map.x, map.y, map.w, map.h);
      ctx.clip();
      if (current !== 0) {
        const reach = Math.hypot(map.w, map.h);
        for (let ring = 1; ring * RING * k < reach; ring++) {
          const r = ring * RING;
          const strength = (Math.abs(current) / MAX_CURRENT) * (1 / ring);
          const alpha = on("field") ? Math.min(1, 0.45 + strength) : Math.min(0.9, 0.16 + strength);
          const color = hexToRgba(tokens.cyan, alpha);
          const count = 6 + 2 * ring;
          for (let j = 0; j < count; j++) {
            const a = ((j + 0.5) / count) * 2 * Math.PI;
            const p = { x: r * Math.cos(a), y: r * Math.sin(a) };
            const b = wireFieldAt(current, p);
            const size = Math.hypot(b.x, b.y);
            const at = toMap(p);
            const half = u(6);
            const dx = (b.x / size) * half;
            const dy = (-b.y / size) * half;
            drawArrow(ctx, at.x - dx, at.y - dy, at.x + dx, at.y + dy, color, u(1.25), u(5));
          }
        }
      }

      // ---- The loop ----
      const path = () => {
        ctx.beginPath();
        points.forEach((p, i) => {
          const q = toMap(p);
          if (i === 0) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        });
      };
      path();
      ctx.closePath();
      ctx.fillStyle = hexToRgba(tokens.amber, 0.08);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(tokens.amber, on("shape") || on("offset") ? 1 : 0.5);
      ctx.lineWidth = u(on("shape") || on("offset") ? 3 : 2);
      ctx.stroke();
      // The part already walked
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(2.5);
      ctx.beginPath();
      const done = fraction * walk.distance[points.length]!;
      points.forEach((p, i) => {
        if (walk.distance[i]! > done) return;
        const q = toMap(p);
        if (i === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
      });
      const at = toMap(now.point);
      ctx.lineTo(at.x, at.y);
      ctx.stroke();
      // Which way the walk goes
      for (const f of [0.125, 0.375, 0.625, 0.875]) {
        const w = walkerAt(points, walk, f);
        const q = toMap(w.point);
        const dx = w.direction.x * u(5);
        const dy = -w.direction.y * u(5);
        drawArrow(ctx, q.x - dx, q.y - dy, q.x + dx, q.y + dy, tokens.amber, u(1), u(9));
      }

      // ---- The wire, seen end on ----
      drawWireEnd(ctx, wire.x, wire.y, u(8), current, tokens.magenta, tokens.bg, u(on("current") ? 3 : 2));
      if (on("enclosed") || on("current")) drawFocusRing(ctx, wire.x, wire.y, u(14), tokens.magenta, tokens.scale);

      // ---- The walker: the field there and the part of it along the path ----
      const b = wireFieldAt(current, now.point);
      const size = Math.hypot(b.x, b.y);
      if (size > 0) {
        const len = Math.min(u(42), Math.max(u(9), (u(26) * size) / FIELD_UNIT));
        const along = (b.x * now.direction.x + b.y * now.direction.y) / size;
        ctx.strokeStyle = tokens.mint;
        ctx.lineWidth = u(on("sum") ? 7 : 5);
        line(at.x, at.y, at.x + now.direction.x * along * len, at.y - now.direction.y * along * len);
        drawArrow(ctx, at.x, at.y, at.x + (b.x / size) * len, at.y - (b.y / size) * len, tokens.cyan, u(2), u(7));
      }
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(at.x, at.y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // ---- Graph: the sum along the way ----
      const { ticks, step } = niceTicks(range.lo, range.hi, 4);
      ctx.lineWidth = 1;
      for (const v of ticks) {
        ctx.strokeStyle = v === 0 ? tokens.axes : tokens.grid;
        line(plot.left, toY(v), plot.right, toY(v));
        drawLabel(ctx, formatTick(v, step).replace("-", "−"), plot.left - u(6), toY(v), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      line(plot.left, plot.top, plot.left, plot.bottom);
      for (const f of [0, 0.25, 0.5, 0.75, 1]) {
        line(toX(f), plot.bottom, toX(f), plot.bottom + u(4));
        drawLabel(ctx, `${f * 100}%`, toX(f), plot.bottom + u(12), { ...small, align: "center" });
      }
      drawLabel(ctx, t("sumAxis"), graph.x + u(6), plot.top - u(14), prose);
      drawLabel(ctx, t("wayAxis"), (plot.left + plot.right) / 2, plot.bottom + u(29), { ...prose, align: "center" });

      const total = walk.distance[points.length]!;
      const curve = (upTo: number) => {
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(0));
        for (let i = 1; i <= points.length && walk.distance[i]! <= upTo * total; i++) {
          ctx.lineTo(toX(walk.distance[i]! / total), toY(walk.sum[i]! * 1e6));
        }
      };
      ctx.strokeStyle = hexToRgba(tokens.mint, 0.35);
      ctx.lineWidth = u(1.5);
      curve(1);
      ctx.stroke();
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(on("sum") ? 3 : 2);
      curve(fraction);
      ctx.lineTo(toX(fraction), toY(now.sum * 1e6));
      ctx.stroke();

      // Where the walk must end
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(on("circulation") || on("enclosed") ? 2.5 : 1.25);
      ctx.setLineDash([u(5), u(4)]);
      line(plot.left, toY(target), plot.right, toY(target));
      ctx.setLineDash([]);
      if (enclosed !== 0) {
        // Between the line and zero, unless there is no room there for the text
        const outwards = Math.sign(target) * (Math.abs(target) < 5 ? -1 : 1);
        drawLabel(ctx, "μ₀I", plot.left + u(8), toY(target) + outwards * u(11), {
          bounds,
          color: tokens.magenta,
          font: tokens.fontLabel,
          plate: tokens.bg,
          scale: tokens.scale,
        });
      }
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(toX(fraction), toY(now.sum * 1e6), u(4), 0, Math.PI * 2);
      ctx.fill();

      // ---- Measurement at the pointer ----
      if (pointer && inPlot(pointer.x, pointer.y)) {
        const f = (pointer.x - plot.left) / (plot.right - plot.left);
        const value = walkerAt(points, walk, f).sum * 1e6;
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(plot.left, toY(value), pointer.x, toY(value));
        line(pointer.x, toY(value), pointer.x, plot.bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = tokens.mint;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, toY(value), u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, signed(value, 1), plot.left - u(2), toY(value), { ...plate, color: tokens.mint, align: "right" });
        drawLabel(ctx, `${Math.round(f * 100)}%`, pointer.x, plot.bottom + u(12), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    },
  });

  const soFar = walkerAt(points, walk, playback.time / WALK).sum;
  const sum = (v: number) => `${signed(v * 1e6, 2)} µT·m`;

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
              { label: t("sum"), value: sum(soFar), color: "var(--color-mint)", guideKey: "sum" },
              { label: t("circulation"), value: sum(whole), guideKey: "circulation" },
              {
                label: t("enclosed"),
                value: `${signed(enclosed, 0)} A`,
                color: "var(--color-magenta)",
                guideKey: "enclosed",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="shape">
            {LOOP_SHAPES.map((s) => (
              <Button key={s} active={shape === s} aria-pressed={shape === s} onClick={() => setShape(s)}>
                {t(`shapes.${s}`)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("offset")}
            guideKey="offset"
            value={offset}
            min={0}
            max={MAX_OFFSET}
            step={1}
            onChange={setOffset}
            display={`${offset} mm`}
          />
          <SceneSlider
            label={t("current")}
            guideKey="current"
            value={current}
            min={-MAX_CURRENT}
            max={MAX_CURRENT}
            step={1}
            onChange={setCurrent}
            display={`${signed(current, 0)} A`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
