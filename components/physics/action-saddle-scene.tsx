"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  applyDpr,
  drawLabel,
  hexToRgba,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { springActionChange, springPathKind, springPosition, type Bends } from "@/lib/physics/action-paths";

/** 1 kg on a spring, 2 s for a full swing, 10 cm to each side. */
const SPRING = { m: 1, period: 2, amplitude: 0.1 } as const;
/** Largest change of path, cm. */
const EPS_MAX = 10;
const STEPS = 160;
const X_TICKS = [-20, -10, 0, 10, 20];
const S_TICKS = [-40, -20, 0, 20, 40, 60];

interface Plot {
  left: number;
  right: number;
  top: number;
  bottom: number;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}
const px = (p: Plot, x: number) => p.left + ((x - p.x0) / (p.x1 - p.x0)) * (p.right - p.left);
const py = (p: Plot, y: number) => p.bottom - ((y - p.y0) / (p.y1 - p.y0)) * (p.bottom - p.top);
const inside = (p: Plot, x: number, y: number) =>
  x >= p.left && x <= p.right && y >= p.top && y <= p.bottom;

const signed = (n: number, digits: number, plus = false) => {
  const zero = Number(n.toFixed(digits)) === 0;
  return `${zero ? "" : n < 0 ? "−" : plus ? "+" : ""}${Math.abs(n).toFixed(digits)}`;
};

/** Position in cm, and change of action in mJ·s, for a change of path in cm. */
const position = (T: number, at: number, cm: number, n: Bends) => 100 * springPosition(SPRING, T, at, cm / 100, n);
const change = (T: number, cm: number, n: Bends) => 1000 * springActionChange(SPRING, T, cm / 100, n);

/**
 * A mass on a spring followed for a time T, and two ways of bending its path.
 * Up to half a period every bend raises the action. After it a single bend
 * lowers the action while a double one still raises it: a saddle.
 */
export function ActionSaddleScene() {
  const t = useTranslations("scenes.actionSaddle");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.4,
    maxHeight: 420,
    minHeight: 420,
    initialWidth: 640,
    fullView: "fill",
  });
  const [duration, setDuration] = useState(1.4);
  const [size, setSize] = useState(8);

  // ---- Layout: two graphs side by side, or one above the other ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(520);
  const titleH = u(26);
  const axisH = u(36);
  const colW = wide ? width / 2 : width;
  const plotH = wide ? height - titleH - axisH : (height - 2 * titleH - 2 * axisH) / 2;
  const column = (x: number) => ({ left: x + u(40), right: x + colW - u(14) });
  const pathPlot: Plot = {
    ...column(0),
    top: titleH,
    bottom: titleH + plotH,
    x0: 0,
    x1: SPRING.period,
    y0: -23,
    y1: 23,
  };
  const sTop = wide ? titleH : pathPlot.bottom + axisH + titleH;
  const actionPlot: Plot = {
    ...column(wide ? colW : 0),
    top: sTop,
    bottom: sTop + plotH,
    x0: -EPS_MAX,
    x1: EPS_MAX,
    y0: -42,
    y1: 62,
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(pathPlot, x, y)) {
      if (Math.abs(x - px(pathPlot, duration)) <= u(8)) return "time";
      const at = ((x - pathPlot.left) / (pathPlot.right - pathPlot.left)) * SPRING.period;
      if (at > duration) return null;
      const gap = (n: Bends) => Math.abs(y - py(pathPlot, position(duration, at, size, n)));
      if (Math.min(gap(1), gap(2)) > u(10)) return null;
      return gap(1) <= gap(2) ? "one" : "two";
    }
    if (inside(actionPlot, x, y)) {
      const cm = actionPlot.x0 + ((x - actionPlot.left) / (actionPlot.right - actionPlot.left)) * 2 * EPS_MAX;
      const gap = (n: Bends) => Math.abs(y - py(actionPlot, change(duration, cm, n)));
      return gap(1) <= gap(2) ? "one" : "two";
    }
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const title = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const colors: Record<Bends, string> = { 1: tokens.magenta, 2: tokens.mint };
    const keyOf = (n: Bends) => (n === 1 ? "one" : "two");
    const shade = (n: Bends) =>
      on(keyOf(n === 1 ? 2 : 1)) ? hexToRgba(colors[n], 0.35) : colors[n];
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const curve = (p: Plot, from: number, to: number, f: (x: number) => number) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(p.left, p.top, p.right - p.left, p.bottom - p.top);
      ctx.clip();
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const x = from + ((to - from) * i) / STEPS;
        if (i === 0) ctx.moveTo(px(p, x), py(p, f(x)));
        else ctx.lineTo(px(p, x), py(p, f(x)));
      }
      ctx.stroke();
      ctx.restore();
    };
    const frame = (p: Plot, name: string, yTicks: readonly number[], xTicks: readonly number[], digits: number, xName: string) => {
      ctx.lineWidth = 1;
      for (const v of yTicks) {
        ctx.strokeStyle = v === 0 ? tokens.axes : tokens.grid;
        line(p.left, py(p, v), p.right, py(p, v));
        drawLabel(ctx, signed(v, 0), p.left - u(5), py(p, v), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      line(p.left, p.top, p.left, p.bottom);
      for (const v of xTicks) {
        line(px(p, v), p.bottom, px(p, v), p.bottom + u(4));
        drawLabel(ctx, signed(v, digits), px(p, v), p.bottom + u(12), { ...small, align: "center" });
      }
      drawLabel(ctx, name, p.left, p.top - u(13), title);
      drawLabel(ctx, xName, (p.left + p.right) / 2, p.bottom + u(27), { ...title, align: "center" });
    };

    // ---- The paths ----
    frame(pathPlot, t("positionAxis"), X_TICKS, [0, 0.5, 1, 1.5, 2], 1, t("timeAxis"));
    drawLabel(ctx, t("real"), pathPlot.right, pathPlot.top - u(13), { ...title, color: tokens.cyan, align: "right" });
    const half = px(pathPlot, SPRING.period / 2);
    ctx.strokeStyle = tokens.textMute;
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(2), u(4)]);
    line(half, pathPlot.top, half, pathPlot.bottom);
    ctx.setLineDash([]);
    drawLabel(ctx, t("half"), half + u(5), pathPlot.top + u(9), {
      ...small,
      plate: tokens.bg,
      scale: tokens.scale,
      direction: "inherit",
    });
    // The motion goes on after the stretch that is being compared.
    ctx.strokeStyle = hexToRgba(tokens.cyan, 0.3);
    ctx.lineWidth = u(1.5);
    curve(pathPlot, 0, SPRING.period, (at) => position(duration, at, 0, 1));
    for (const n of [1, 2] as const) {
      ctx.strokeStyle = shade(n);
      ctx.lineWidth = u(on(keyOf(n)) || on("size") ? 2.5 : 1.75);
      ctx.setLineDash([u(5), u(3)]);
      curve(pathPlot, 0, duration, (at) => position(duration, at, size, n));
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(2.5);
    curve(pathPlot, 0, duration, (at) => position(duration, at, 0, 1));
    const endX = px(pathPlot, duration);
    if (on("time")) {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.5);
      line(endX, pathPlot.top, endX, pathPlot.bottom);
    }
    ctx.fillStyle = tokens.textBright;
    for (const at of [0, duration]) {
      ctx.beginPath();
      ctx.arc(px(pathPlot, at), py(pathPlot, position(duration, at, 0, 1)), u(4), 0, Math.PI * 2);
      ctx.fill();
    }

    // ---- The change of action ----
    frame(actionPlot, t("actionAxis"), S_TICKS, [-10, -5, 0, 5, 10], 0, t("sizeAxis"));
    for (const n of [2, 1] as const) {
      ctx.strokeStyle = shade(n);
      ctx.lineWidth = u(on(keyOf(n)) ? 3 : 2);
      curve(actionPlot, -EPS_MAX, EPS_MAX, (cm) => change(duration, cm, n));
    }
    for (const n of [2, 1] as const) {
      const value = change(duration, size, n);
      if (value > actionPlot.y1) continue;
      ctx.fillStyle = colors[n];
      ctx.beginPath();
      ctx.arc(px(actionPlot, size), py(actionPlot, value), u(4.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(px(actionPlot, 0), py(actionPlot, 0), u(4.5), 0, Math.PI * 2);
    ctx.fill();

    // ---- Measurement at the pointer ----
    if (pointer && inside(actionPlot, pointer.x, pointer.y) && (on("one") || on("two"))) {
      const n: Bends = on("one") ? 1 : 2;
      const cm = actionPlot.x0 + ((pointer.x - actionPlot.left) / (actionPlot.right - actionPlot.left)) * 2 * EPS_MAX;
      const value = change(duration, cm, n);
      if (value <= actionPlot.y1) {
        const y = py(actionPlot, value);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(actionPlot.left, y, pointer.x, y);
        line(pointer.x, y, pointer.x, actionPlot.bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = colors[n];
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4.5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, signed(value, 1), actionPlot.left - u(2), y, { ...plate, color: colors[n], align: "right" });
        drawLabel(ctx, signed(cm, 1), pointer.x, actionPlot.bottom + u(12), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    }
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
          <SceneReadout
            items={[
              {
                label: t("one"),
                value: `${signed(change(duration, size, 1), 1, true)} mJ·s`,
                color: "var(--color-magenta)",
                guideKey: "one",
              },
              {
                label: t("two"),
                value: `${signed(change(duration, size, 2), 1, true)} mJ·s`,
                color: "var(--color-mint)",
                guideKey: "two",
              },
              { label: t("kind"), value: t(`kinds.${springPathKind(SPRING, duration)}`), guideKey: "kind" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("time")}
            guideKey="time"
            value={duration}
            min={0.5}
            max={1.9}
            step={0.05}
            onChange={setDuration}
            display={`${duration.toFixed(2)} s`}
          />
          <SceneSlider
            label={t("size")}
            guideKey="size"
            value={size}
            min={-EPS_MAX}
            max={EPS_MAX}
            step={1}
            onChange={setSize}
            display={`${signed(size, 0)} cm`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
