"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawFocusRing,
  drawLabel,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot, drawMeasurement } from "@/components/physics/kinetic-energy-plot";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { doublingFactor, rangeAtSpeed } from "@/lib/physics/dictionary-throws";
import { peakHeight, trajectory, type Vec2 } from "@/lib/physics/projectile";
import { DRAG_BALLS, dragFlight } from "@/lib/physics/projectile-drag";
import {
  FigureFrame,
  TWO_PART_SIZE,
  drawGraphFrame,
  inBox,
  plotOn,
  sample,
  segment,
  trace,
  twoParts,
} from "./picture-and-graph";

const TERMINAL = {
  none: null,
  shot: DRAG_BALLS.shot.terminal,
  baseball: DRAG_BALLS.baseball.terminal,
  tableTennis: DRAG_BALLS.tableTennis.terminal,
} as const;
type Ball = keyof typeof TERMINAL;
const BALLS = Object.keys(TERMINAL) as Ball[];
/** The graph runs to twice the fastest throw, so the doubled one is on it. */
const FASTEST = 30;
const rad = (deg: number) => (deg * Math.PI) / 180;

function flight(speed: number, angle: number, terminal: number | null): readonly Vec2[] {
  return terminal === null ? trajectory(speed, angle, 60) : dragFlight(speed, angle, terminal);
}

/**
 * One throw and the same throw at twice the speed, above the graph of range
 * against launch speed. Without air the second goes four times as far; in air
 * it falls short of that. A still drawing.
 */
export function RangeSpeedScene() {
  const t = useTranslations("scenes.rangeSpeed");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, TWO_PART_SIZE);
  const [ball, setBall] = useState<Ball>("none");
  const [speed, setSpeed] = useState(15);
  const [angleDeg, setAngleDeg] = useState(45);
  const terminal = TERMINAL[ball];
  const angle = rad(angleDeg);

  const curves = useMemo(
    () => ({
      free: sample((v) => rangeAtSpeed(v, angle, null), 0, 2 * FASTEST, 60),
      air: terminal === null ? null : sample((v) => rangeAtSpeed(v, angle, terminal), 0, 2 * FASTEST, 60),
    }),
    [angle, terminal],
  );
  const shot = useMemo(
    () => ({
      range: rangeAtSpeed(speed, angle, terminal),
      doubled: rangeAtSpeed(2 * speed, angle, terminal),
      free: rangeAtSpeed(speed, angle, null),
      freeDoubled: rangeAtSpeed(2 * speed, angle, null),
      factor: doublingFactor(speed, angle, terminal),
      path: flight(speed, angle, terminal),
      doubledPath: flight(2 * speed, angle, terminal),
    }),
    [speed, angle, terminal],
  );

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bounds = { width, height };
  const { picture, graph } = twoParts(width, height, scale, 0.48);

  // The faster throw without air fills the picture; a metre is equally long both ways.
  const tickRow = u(20);
  const perM = Math.min(
    (picture.right - picture.left - u(20)) / shot.freeDoubled,
    (picture.bottom - picture.top - tickRow - u(6)) / peakHeight(2 * speed, angle),
  );
  const x0 = (picture.left + picture.right) / 2 - (shot.freeDoubled * perM) / 2;
  const y0 = picture.bottom - tickRow;
  const toX = (x: number) => x0 + x * perM;
  const toY = (y: number) => y0 - y * perM;

  const top = niceTicks(0, curves.free[60].y * 1.05, 4);
  const plot = plotOn(graph, bounds, [0, 2 * FASTEST], [0, curves.free[60].y * 1.05]);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const near = (px: number, py: number, reach = 10) => Math.hypot(x - px, y - py) <= u(reach);
    if (inBox(graph, x, y)) {
      if (near(plot.toX(2 * speed), plot.toY(shot.doubled))) return "doubled";
      if (terminal !== null && near(plot.toX(speed), plot.toY(shot.free))) return "free";
      return "range";
    }
    const on = (path: readonly Vec2[]) => path.some((p) => near(toX(p.x), toY(p.y), 8));
    if (on(shot.path)) return "range";
    if (on(shot.doubledPath)) return "doubled";
    return terminal !== null && (on(trajectory(speed, angle)) || on(trajectory(2 * speed, angle))) ? "free" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const dashed = [u(4), u(4)];
    const freeOn = activeKey === "free";
    const freeColor = freeOn ? tokens.textBright : tokens.textLabel;
    const rangeOn = activeKey === "range";
    const doubledOn = activeKey === "doubled";

    // ---- The two throws ----
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    segment(ctx, picture.left, y0, picture.right, y0);
    if (terminal !== null) {
      for (const v of [speed, 2 * speed]) {
        trace(ctx, trajectory(v, angle), toX, toY, freeColor, u(freeOn ? 2 : 1.25), dashed);
      }
    }
    trace(ctx, shot.doubledPath, toX, toY, tokens.amber, u(doubledOn ? 3.5 : 2));
    trace(ctx, shot.path, toX, toY, tokens.cyan, u(rangeOn ? 3.5 : 2.5));
    drawDot(ctx, toX(shot.doubled), y0, u(4), tokens.amber);
    drawDot(ctx, toX(shot.range), y0, u(4), tokens.cyan);
    const mark = { bounds, font: tokens.fontHudSmall, align: "center" } as const;
    const near = (shot.doubled - shot.range) * perM < u(80);
    drawLabel(ctx, `${shot.range.toFixed(1)} m`, toX(shot.range) - (near ? u(26) : 0), y0 + u(12), {
      ...mark,
      color: tokens.cyan,
    });
    drawLabel(ctx, `${shot.doubled.toFixed(1)} m`, toX(shot.doubled) + (near ? u(26) : 0), y0 + u(12), {
      ...mark,
      color: tokens.amber,
    });

    // ---- Range against speed ----
    drawGraphFrame(ctx, tokens, plot, {
      title: t("graphTitle"),
      x: { ticks: [0, 10, 20, 30, 40, 50, 60], step: 10 },
      y: top,
      xUnit: " m/s",
    });
    if (curves.air) trace(ctx, curves.free, plot.toX, plot.toY, freeColor, u(freeOn ? 2 : 1.25), dashed);
    trace(ctx, curves.air ?? curves.free, plot.toX, plot.toY, tokens.textBright, u(rangeOn ? 3 : 2));
    if (pointer && inBox(graph, pointer.x, pointer.y)) {
      const v = ((pointer.x - graph.left) / (graph.right - graph.left)) * 2 * FASTEST;
      const value = rangeAtSpeed(v, angle, terminal);
      drawMeasurement(ctx, tokens, plot, {
        x: v,
        y: value,
        xText: v.toFixed(0),
        yText: value.toFixed(0),
        color: tokens.textBright,
      });
    } else {
      for (const [v, value, color, on] of [
        [speed, shot.range, tokens.cyan, rangeOn || activeKey === "speed"],
        [2 * speed, shot.doubled, tokens.amber, doubledOn],
      ] as const) {
        const x = plot.toX(v);
        const y = plot.toY(value);
        ctx.strokeStyle = color;
        ctx.lineWidth = u(1);
        ctx.setLineDash([u(2), u(3)]);
        segment(ctx, x, y, x, graph.bottom);
        ctx.setLineDash([]);
        drawDot(ctx, x, y, u(5), color);
        if (on) drawFocusRing(ctx, x, y, u(10), color, scale);
      }
    }
  });

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            {
              label: t("range"),
              value: `${shot.range.toFixed(1)} m`,
              color: "var(--color-cyan)",
              guideKey: "range",
            },
            {
              label: t("doubled"),
              value: `${shot.doubled.toFixed(1)} m  (×${shot.factor.toFixed(2)})`,
              color: "var(--color-amber)",
              guideKey: "doubled",
            },
            { label: t("free"), value: `${shot.free.toFixed(1)} m`, guideKey: "free" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow
          guideKey="ball"
          value={ball}
          options={BALLS.map((id) => ({ id, label: t(id) }))}
          onChange={setBall}
        />
        <SceneSlider
          label={t("speed")}
          guideKey="speed"
          value={speed}
          min={5}
          max={FASTEST}
          step={1}
          onChange={setSpeed}
          display={`${speed} m/s`}
        />
        <SceneSlider
          label={t("angle")}
          guideKey="angle"
          value={angleDeg}
          min={15}
          max={75}
          step={5}
          onChange={setAngleDeg}
          display={`${angleDeg}°`}
        />
      </SceneControlGroup>
    </FigureFrame>
  );
}
