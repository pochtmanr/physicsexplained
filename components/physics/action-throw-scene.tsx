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
  applyDpr,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  PLANCK_H,
  throwAction,
  throwHeight,
  throwLagrangian,
  throwRealAction,
  type Bends,
} from "@/lib/physics/action-paths";
import { formatPow } from "@/lib/physics/format-pow";

/** A 100 g ball that is in the air for one second. */
const BALL = { m: 0.1, T: 1 } as const;
const EPS_MAX = 1;
const STEPS = 120;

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

const signed = (n: number, digits: number) =>
  `${n < 0 && Number(n.toFixed(digits)) !== 0 ? "−" : ""}${Math.abs(n).toFixed(digits)}`;

function ShapeRow({ children }: { children: React.ReactNode }) {
  const { props } = useFigureLinkTarget("shape", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A throw and a bent copy of it with the same start, end and duration. T − V
 * along the bent path is a graph whose area is the action, and the action
 * against the size of the bend is a parabola with its lowest point at the
 * real path.
 */
export function ActionThrowScene() {
  const t = useTranslations("scenes.actionThrow");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.8,
    maxHeight: 480,
    minHeight: 480,
    initialWidth: 640,
    fullView: "fill",
  });
  const [epsilon, setEpsilon] = useState(0.6);
  const [bends, setBends] = useState<Bends>(1);

  // ---- Layout: three graphs in a column, or two beside one when wide ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(520);
  const titleH = u(24);
  const axisH = u(34);
  const colW = wide ? width / 2 : width;
  const rowH = wide ? (height - 2 * titleH - axisH - u(8)) / 2 : (height - 3 * titleH - 2 * axisH - u(8)) / 3;
  const column = (x: number) => ({ left: x + u(40), right: x + colW - u(14) });
  const heightPlot: Plot = { ...column(0), top: titleH, bottom: titleH + rowH, x0: 0, x1: BALL.T, y0: -0.5, y1: 2.5 };
  const lTop = heightPlot.bottom + titleH + u(4);
  const lagrangianPlot: Plot = { ...column(0), top: lTop, bottom: lTop + rowH, x0: 0, x1: BALL.T, y0: -2.5, y1: 7 };
  const sTop = wide ? titleH : lagrangianPlot.bottom + axisH + titleH;
  const actionPlot: Plot = {
    ...column(wide ? colW : 0),
    top: sTop,
    bottom: wide ? lagrangianPlot.bottom : sTop + rowH,
    x0: -EPS_MAX,
    x1: EPS_MAX,
    y0: -0.5,
    y1: 0.6,
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(heightPlot, x, y)) return "bend";
    if (inside(lagrangianPlot, x, y)) return "action";
    if (inside(actionPlot, x, y)) return "change";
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
    const real = tokens.cyan;
    const trial = tokens.amber;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const curve = (p: Plot, f: (x: number) => number) => {
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const x = p.x0 + ((p.x1 - p.x0) * i) / STEPS;
        if (i === 0) ctx.moveTo(px(p, x), py(p, f(x)));
        else ctx.lineTo(px(p, x), py(p, f(x)));
      }
      ctx.stroke();
    };
    const frame = (p: Plot, title: string, yTicks: readonly number[], yDigits: number, xTicks: readonly number[]) => {
      ctx.lineWidth = 1;
      for (const v of yTicks) {
        ctx.strokeStyle = v === 0 ? tokens.axes : tokens.grid;
        line(p.left, py(p, v), p.right, py(p, v));
        drawLabel(ctx, signed(v, yDigits), p.left - u(5), py(p, v), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      line(p.left, p.top, p.left, p.bottom);
      for (const v of xTicks) {
        ctx.strokeStyle = tokens.grid;
        line(px(p, v), p.top, px(p, v), p.bottom);
      }
      drawLabel(ctx, title, p.left, p.top - u(12), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });
    };
    const xAxis = (p: Plot, title: string, ticks: readonly number[], digits: number) => {
      for (const v of ticks) {
        drawLabel(ctx, signed(v, digits), px(p, v), p.bottom + u(10), { ...small, align: "center" });
      }
      drawLabel(ctx, title, (p.left + p.right) / 2, p.bottom + u(24), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        align: "center",
        direction: "inherit",
      });
    };
    const tTicks = [0, 0.25, 0.5, 0.75, 1];
    const eTicks = [-1, -0.5, 0, 0.5, 1];

    // ---- Height against time: the real throw and the trial one ----
    frame(heightPlot, t("height"), [0, 1, 2], 0, tTicks);
    ctx.strokeStyle = real;
    ctx.lineWidth = u(2);
    curve(heightPlot, (x) => throwHeight(BALL, x, 0, bends));
    ctx.strokeStyle = trial;
    ctx.lineWidth = u(on("bend") || on("shape") ? 3.25 : 2.25);
    curve(heightPlot, (x) => throwHeight(BALL, x, epsilon, bends));
    ctx.fillStyle = tokens.textBright;
    for (const x of [0, BALL.T]) {
      ctx.beginPath();
      ctx.arc(px(heightPlot, x), py(heightPlot, 0), u(4), 0, Math.PI * 2);
      ctx.fill();
    }
    const key = drawLabel(ctx, t("trial"), heightPlot.right, heightPlot.top - u(12), {
      bounds,
      color: trial,
      font: tokens.fontLabel,
      align: "right",
      direction: "inherit",
    });
    drawLabel(ctx, t("real"), key.x - u(10), heightPlot.top - u(12), {
      bounds,
      color: real,
      font: tokens.fontLabel,
      align: "right",
      direction: "inherit",
    });

    // ---- T − V against time: the area under the trial curve is its action ----
    frame(lagrangianPlot, t("lagrangian"), [-2, 0, 2, 4, 6], 0, tTicks);
    const zero = py(lagrangianPlot, 0);
    const bar = (lagrangianPlot.right - lagrangianPlot.left) / STEPS;
    for (let i = 0; i < STEPS; i++) {
      const value = throwLagrangian(BALL, ((i + 0.5) / STEPS) * BALL.T, epsilon, bends);
      const y = py(lagrangianPlot, value);
      ctx.fillStyle = hexToRgba(value >= 0 ? tokens.mint : tokens.magenta, on("action") ? 0.5 : 0.28);
      ctx.fillRect(lagrangianPlot.left + i * bar, Math.min(y, zero), bar + 0.5, Math.abs(zero - y));
    }
    ctx.strokeStyle = real;
    ctx.lineWidth = u(1.25);
    ctx.setLineDash([u(4), u(3)]);
    curve(lagrangianPlot, (x) => throwLagrangian(BALL, x, 0, bends));
    ctx.setLineDash([]);
    ctx.strokeStyle = trial;
    ctx.lineWidth = u(2);
    curve(lagrangianPlot, (x) => throwLagrangian(BALL, x, epsilon, bends));
    xAxis(lagrangianPlot, t("time"), [0, 0.5, 1], 1);

    // ---- Action against the size of the bend ----
    frame(actionPlot, t("actionAxis"), [-0.4, -0.2, 0, 0.2, 0.4, 0.6], 1, eTicks);
    const other: Bends = bends === 1 ? 2 : 1;
    ctx.strokeStyle = tokens.textMute;
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(2), u(3)]);
    curve(actionPlot, (x) => throwAction(BALL, x, other));
    ctx.setLineDash([]);
    ctx.strokeStyle = trial;
    ctx.lineWidth = u(on("change") || on("shape") ? 3.25 : 2.25);
    curve(actionPlot, (x) => throwAction(BALL, x, bends));
    // How far above the real path the trial one is.
    const s0 = throwRealAction(BALL);
    const s = throwAction(BALL, epsilon, bends);
    const ex = px(actionPlot, epsilon);
    ctx.strokeStyle = real;
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(3), u(3)]);
    line(actionPlot.left, py(actionPlot, s0), actionPlot.right, py(actionPlot, s0));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("change") ? 2.5 : 1.25);
    line(ex, py(actionPlot, s0), ex, py(actionPlot, s));
    ctx.fillStyle = real;
    ctx.beginPath();
    ctx.arc(px(actionPlot, 0), py(actionPlot, s0), u(4.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = trial;
    ctx.beginPath();
    ctx.arc(ex, py(actionPlot, s), u(4.5), 0, Math.PI * 2);
    ctx.fill();
    if (on("action")) drawFocusRing(ctx, ex, py(actionPlot, s), u(9), trial, tokens.scale);
    drawLabel(ctx, t("real"), px(actionPlot, 0), py(actionPlot, s0) - u(14), {
      bounds,
      color: real,
      font: tokens.fontHudSmall,
      align: "center",
      plate: tokens.bg,
      scale: tokens.scale,
      direction: "inherit",
    });
    xAxis(actionPlot, t("bendAxis"), eTicks, 1);

    // ---- Measurement at the pointer ----
    if (!pointer) return;
    const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
    const measure = (p: Plot, f: (x: number) => number, yDigits: number) => {
      if (!inside(p, pointer.x, pointer.y)) return;
      const x = p.x0 + ((pointer.x - p.left) / (p.right - p.left)) * (p.x1 - p.x0);
      const value = f(x);
      const y = py(p, value);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(p.left, y, pointer.x, y);
      line(pointer.x, y, pointer.x, p.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = trial;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, signed(value, yDigits), p.left - u(2), y, { ...plate, color: trial, align: "right" });
      drawLabel(ctx, signed(x, 2), pointer.x, p.bottom - u(2), {
        ...plate,
        color: tokens.textBright,
        align: "center",
        baseline: "bottom",
      });
    };
    measure(heightPlot, (x) => throwHeight(BALL, x, epsilon, bends), 2);
    measure(lagrangianPlot, (x) => throwLagrangian(BALL, x, epsilon, bends), 1);
    measure(actionPlot, (x) => throwAction(BALL, x, bends), 2);
  });

  const action = throwAction(BALL, epsilon, bends);
  const change = action - throwRealAction(BALL);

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
              { label: t("action"), value: `${signed(action, 3)} J·s`, color: "var(--color-amber)", guideKey: "action" },
              { label: t("change"), value: `+${change.toFixed(3)} J·s`, guideKey: "change" },
              { label: t("quanta"), value: `${formatPow(change / PLANCK_H, 2)} h`, guideKey: "quanta" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ShapeRow>
            {([1, 2] as const).map((n) => (
              <Button key={n} active={bends === n} aria-pressed={bends === n} onClick={() => setBends(n)}>
                {t(n === 1 ? "one" : "two")}
              </Button>
            ))}
          </ShapeRow>
          <SceneSlider
            label={t("bend")}
            guideKey="bend"
            value={epsilon}
            min={-EPS_MAX}
            max={EPS_MAX}
            step={0.05}
            onChange={setEpsilon}
            display={`${signed(epsilon, 2)} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
