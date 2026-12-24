"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { oddNumbers, velocityArea, velocityAt } from "@/lib/physics/straight-line";

/** Length of the time axis, s. */
const T_MAX = 5;
/** Top of the velocity axis, m/s: above the fastest run, 4 + 2 × 5 = 14 m/s. */
const V_MAX = 15;
/** Equal time steps in the third view. */
const STEPS = 5;

/** How the area is cut up. */
const VIEWS = ["parts", "mean", "steps"] as const;
type View = (typeof VIEWS)[number];

/**
 * FIG.01c — distance as the area under v(t). The same area is cut three ways:
 * rectangle plus triangle (v₀t + ½at²), Oresme's rectangle at the mean speed,
 * and equal time steps whose triangles go as 1, 3, 5, 7, 9.
 *
 * The axes are fixed, so areas can be compared as the sliders move.
 */
export function OresmeAreaScene() {
  const t = useTranslations("scenes.oresmeArea");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 360,
    minHeight: 240,
    initialWidth: 640,
    fullView: "fill",
  });
  const [v0, setV0] = useState(2);
  const [a, setA] = useState(1.5);
  const [time, setTime] = useState(4);
  const [view, setView] = useState<View>("parts");
  const viewLink = useFigureLinkTarget("view", "scene");

  const area = velocityArea(v0, a, time);
  const vEnd = velocityAt(v0, a, time);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  const padL = u(58); // room for the axis name "v (m/s)"
  const padR = u(16);
  const padT = u(16);
  const padB = u(30); // room for the time numbers
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const xOf = (tt: number) => padL + (tt / T_MAX) * plotW;
  const yOf = (v: number) => padT + plotH - (v / V_MAX) * plotH;

  // What lies under the pointer, most specific first: the edge at time t, the
  // line v(t), the mean-speed line, then the two parts of the area.
  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px < padL || px > padL + plotW || py < padT || py > padT + plotH) return null;
    const reach = u(9);
    const tt = ((px - padL) / plotW) * T_MAX;
    const lineY = yOf(velocityAt(v0, a, tt));
    if (Math.abs(px - xOf(time)) <= reach && py >= yOf(vEnd)) return "time";
    if (px <= xOf(time) && Math.abs(py - lineY) <= reach) return "acceleration";
    if (px > xOf(time)) return null;
    if (view === "mean" && Math.abs(py - yOf(area.meanSpeed)) <= reach) return "mean";
    if (py >= yOf(v0)) return "rectangle";
    if (py >= lineY) return "triangle";
    return null;
  });
  const { activeKey, pointer } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const x0 = xOf(0);
    const x1 = xOf(time);
    const yZero = yOf(0);
    const yStart = yOf(v0);
    const yEnd = yOf(vEnd);
    const yMean = yOf(area.meanSpeed);

    const polygon = (...points: [number, number][]) => {
      ctx.beginPath();
      points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.closePath();
    };
    const line = (xa: number, ya: number, xb: number, yb: number) => {
      ctx.beginPath();
      ctx.moveTo(xa, ya);
      ctx.lineTo(xb, yb);
      ctx.stroke();
    };

    // Grid
    const { ticks: vTicks, step: vStep } = niceTicks(0, V_MAX, 4);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (let i = 1; i <= T_MAX; i++) line(xOf(i), padT, xOf(i), yZero);
    for (const tick of vTicks) if (tick > 0) line(padL, yOf(tick), padL + plotW, yOf(tick));

    // The area, in its two parts: what the starting speed gives, and what
    // speeding up adds.
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "rectangle" ? 0.4 : 0.2);
    polygon([x0, yZero], [x0, yStart], [x1, yStart], [x1, yZero]);
    ctx.fill();
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "triangle" ? 0.45 : 0.24);
    polygon([x0, yStart], [x1, yEnd], [x1, yStart]);
    ctx.fill();

    // Axes
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    line(padL, padT, padL, yZero);
    line(padL, yZero, padL + plotW, yZero);

    // Height of the starting speed: the line between the two parts.
    const speedFocused = activeKey === "speed";
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(speedFocused ? 2.5 : 1);
    ctx.setLineDash([u(4), u(3)]);
    line(x0, yStart, x1, yStart);
    ctx.setLineDash([]);

    if (view === "steps" && a > 0) {
      // Equal time steps. The triangle above v₀ is made of equal small
      // triangles: one in the first step, three in the second, then five…
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = 1;
      const stepX = (i: number) => xOf((i / STEPS) * time);
      const stepY = (i: number) => yOf(velocityAt(v0, a, (i / STEPS) * time));
      for (let i = 1; i < STEPS; i++) {
        line(stepX(i), yStart, stepX(i), stepY(i)); // verticals
        line(stepX(i), stepY(i), x1, stepY(i)); // horizontals
        line(stepX(i), yStart, x1, stepY(STEPS - i)); // parallels to v(t)
      }
    }

    if (view === "mean") {
      // Oresme's step: cut the corner above the mean speed and it fills the
      // gap below it.
      const xHalf = xOf(time / 2);
      ctx.fillStyle = hexToRgba(tokens.magenta, 0.35);
      polygon([xHalf, yMean], [x1, yEnd], [x1, yMean]);
      ctx.fill();
      polygon([x0, yStart], [x0, yMean], [xHalf, yMean]);
      ctx.fill();
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(activeKey === "mean" ? 3 : 1.5);
      polygon([x0, yZero], [x0, yMean], [x1, yMean], [x1, yZero]);
      ctx.stroke();
    } else if (activeKey === "mean") {
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(2);
      line(x0, yMean, x1, yMean);
    }

    // The whole distance: the outline of the area.
    if (activeKey === "total") {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(2.5);
      polygon([x0, yZero], [x0, yStart], [x1, yEnd], [x1, yZero]);
      ctx.stroke();
    }

    // v(t): solid up to the chosen time, faint beyond it.
    ctx.strokeStyle = hexToRgba(tokens.mint, 0.4);
    ctx.lineWidth = u(1);
    line(x1, yEnd, xOf(T_MAX), yOf(velocityAt(v0, a, T_MAX)));
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "acceleration" ? 3.5 : 2);
    line(x0, yStart, x1, yEnd);

    // The edge at time t
    const timeFocused = activeKey === "time";
    ctx.strokeStyle = timeFocused ? tokens.textBright : tokens.axes;
    ctx.lineWidth = timeFocused ? u(2.5) : u(1);
    line(x1, yZero, x1, yEnd);
    ctx.fillStyle = tokens.mint;
    ctx.beginPath();
    ctx.arc(x1, yEnd, u(4), 0, Math.PI * 2);
    ctx.fill();

    // Names of the parts, where they fit; the readouts always give the values.
    const w = x1 - x0;
    const rectH = yZero - yStart;
    const triH = yStart - yEnd;
    if (view === "parts") {
      if (rectH >= u(18) && w >= u(34)) {
        drawLabel(ctx, "v₀t", x0 + w / 2, yStart + rectH / 2, {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontLabel,
        });
      }
      // At the triangle's centroid the sloping side is w/3 away; the label is
      // about 32 wide and 16 high.
      if (triH >= u(30) && w / 3 - u(16) > (u(8) * w) / triH) {
        drawLabel(ctx, "½at²", x0 + (2 * w) / 3, yStart - triH / 3, {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontLabel,
        });
      }
    }
    if (view === "mean") {
      // Above the mean line, near the start: the line v(t) is below it there.
      drawLabel(ctx, "v̄", x0 + u(8), yMean - u(10), {
        bounds,
        color: tokens.magenta,
        font: tokens.fontLabel,
      });
    }
    if (view === "steps" && a > 0) {
      // How many small triangles each step holds, just above the line.
      oddNumbers(STEPS).forEach((n, i) => {
        const mid = ((i + 0.5) / STEPS) * time;
        drawLabel(ctx, String(n), xOf(mid), yOf(velocityAt(v0, a, mid)) - u(13), {
          bounds,
          color: tokens.amber,
          align: "center",
          font: tokens.fontHudSmall,
        });
      });
    }

    // Axis numbers and names
    for (let i = 0; i <= T_MAX; i++) {
      drawLabel(ctx, String(i), xOf(i), yZero + u(14), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    for (const tick of vTicks) {
      // The top of the axis belongs to its name.
      if (tick === 0 || yOf(tick) < padT + u(18)) continue;
      drawLabel(ctx, formatTick(tick, vStep), padL - u(6), yOf(tick), {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, "t (s)", padL - u(12), yZero + u(14), {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
    });
    drawLabel(ctx, "v (m/s)", padL - u(6), padT, {
      bounds,
      color: tokens.textLabel,
      align: "right",
      baseline: "top",
      font: tokens.fontHudSmall,
    });

    // Measurement guidelines: the velocity at the time under the pointer.
    if (pointer && pointer.x >= padL && pointer.x <= padL + plotW) {
      const tt = ((pointer.x - padL) / plotW) * T_MAX;
      const v = velocityAt(v0, a, tt);
      const px = xOf(tt);
      const py = yOf(v);
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(padL, py, px, py);
      line(px, py, px, yZero);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(px, py, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(1.5);
      ctx.stroke();
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
      drawLabel(ctx, v.toFixed(2), padL - u(4), py, { ...plate, color: tokens.mint, align: "right" });
      drawLabel(ctx, `${tt.toFixed(2)} s`, px, yZero + u(14), {
        ...plate,
        color: tokens.textBright,
        align: "center",
      });
    }
    // `xOf`, `yOf`, `u` and `area` are rebuilt each render from the values listed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v0, a, time, view, width, height, tokens, activeKey, pointer]);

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
                label: t("rectangle"),
                value: `${area.rectangle.toFixed(2)} m`,
                color: "var(--color-cyan)",
                guideKey: "rectangle",
              },
              {
                label: t("triangle"),
                value: `${area.triangle.toFixed(2)} m`,
                color: "var(--color-amber)",
                guideKey: "triangle",
              },
              { label: t("total"), value: `${area.total.toFixed(2)} m`, guideKey: "total" },
              {
                label: t("mean"),
                value: `${area.meanSpeed.toFixed(2)} m/s`,
                color: "var(--color-magenta)",
                guideKey: "mean",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div
            className="figure-link flex flex-wrap items-center gap-2"
            role="group"
            aria-label={t("view")}
            {...viewLink.props}
          >
            {VIEWS.map((key) => (
              <Button key={key} active={view === key} onClick={() => setView(key)}>
                {t(`views.${key}`)}
              </Button>
            ))}
          </div>
          <SceneSlider
            label={<>v<sub>0</sub></>}
            ariaLabel={t("speed")}
            guideKey="speed"
            value={v0}
            min={0}
            max={4}
            step={0.5}
            onChange={setV0}
            display={`${v0.toFixed(1)} m/s`}
          />
          <SceneSlider
            label="a"
            ariaLabel={t("acceleration")}
            guideKey="acceleration"
            value={a}
            min={0}
            max={2}
            step={0.1}
            onChange={setA}
            display={`${a.toFixed(1)} m/s²`}
          />
          <SceneSlider
            label="t"
            ariaLabel={t("time")}
            guideKey="time"
            value={time}
            min={1}
            max={T_MAX}
            step={0.1}
            onChange={setTime}
            display={`${time.toFixed(1)} s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
