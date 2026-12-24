"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawFocusRing,
  drawLabel,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawDot, drawMeasurement } from "@/components/physics/kinetic-energy-plot";
import { sumDirection, sumLength } from "@/lib/physics/dictionary-throws";
import {
  FigureFrame,
  TWO_PART_SIZE,
  drawGraphFrame,
  inBox,
  plotOn,
  sample,
  segment,
  toSegment,
  trace,
  twoParts,
} from "./picture-and-graph";

/** Longest arrow, in units; the two together must fit the drawing. */
const MAX = 5;
const rad = (deg: number) => (deg * Math.PI) / 180;

/**
 * Two arrows laid tip to tail with an angle between them, above the graph of
 * the length of their sum against that angle. A still drawing.
 */
export function VectorAngleScene() {
  const t = useTranslations("scenes.vectorAngle");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, TWO_PART_SIZE);
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const [angleDeg, setAngleDeg] = useState(90);
  const angle = rad(angleDeg);
  const sum = sumLength(a, b, angle);
  const direction = sumDirection(a, b, angle);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const { picture, graph } = twoParts(width, height, scale, 0.5);
  const bounds = { width, height };

  // The start of a sits so that every sum fits: b can point back past it.
  const pad = u(22);
  const unit = Math.min(
    (picture.right - picture.left - 2 * pad) / (3 * MAX),
    (picture.bottom - picture.top - 2 * pad) / MAX,
  );
  const ox = (picture.left + picture.right) / 2 - (unit * MAX) / 2;
  const oy = picture.bottom - pad - Math.max(0, (picture.bottom - picture.top - 2 * pad - unit * MAX) / 2);
  const tipA = { x: ox + a * unit, y: oy };
  const tipS = { x: tipA.x + b * unit * Math.cos(angle), y: oy - b * unit * Math.sin(angle) };

  const top = a + b;
  const yMax = Math.max(2, Math.ceil(top * 1.12));
  const plot = plotOn(graph, bounds, [0, 180], [0, yMax]);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inBox(graph, x, y)) {
      const near = (at: number, value: number) =>
        Math.hypot(x - plot.toX(at), y - plot.toY(value)) <= u(10);
      if (near(0, top) || near(180, Math.abs(a - b))) return "limits";
      return "sum";
    }
    const reach = u(9);
    if (Math.hypot(x - tipA.x, y - tipA.y) <= u(24)) return "angle";
    if (toSegment(x, y, ox, oy, tipA.x, tipA.y) <= reach) return "a";
    if (toSegment(x, y, tipA.x, tipA.y, tipS.x, tipS.y) <= reach) return "b";
    if (toSegment(x, y, ox, oy, tipS.x, tipS.y) <= reach) return "sum";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;

    // ---- The two arrows and their sum, tip to tail ----
    const angleOn = activeKey === "angle";
    ctx.strokeStyle = angleOn ? tokens.amber : tokens.axes;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(4)]);
    segment(ctx, tipA.x, tipA.y, tipA.x + u(46), tipA.y);
    ctx.setLineDash([]);
    ctx.lineWidth = u(angleOn ? 2.5 : 1.5);
    ctx.beginPath();
    ctx.arc(tipA.x, tipA.y, u(24), -angle, 0);
    ctx.stroke();

    const arrow = (key: string, x0: number, y0: number, x1: number, y1: number, color: string, w: number) => {
      if (Math.hypot(x1 - x0, y1 - y0) < u(3)) return;
      const on = activeKey === key;
      drawArrow(ctx, x0, y0, x1, y1, color, u(on ? w + 1.5 : w), u(10));
    };
    // Arrows along one line would hide each other: they are drawn side by side.
    const flat = Math.max(0, u(9) - (oy - tipS.y));
    const liftB = angleDeg > 90 ? flat : 0;
    arrow("sum", ox, oy - flat - liftB, tipS.x, tipS.y - flat - liftB, tokens.cyan, 3);
    arrow("a", ox, oy, tipA.x, tipA.y, tokens.mint, 2);
    arrow("b", tipA.x, tipA.y - liftB, tipS.x, tipS.y - liftB, tokens.purple, 2);

    const name = { bounds, font: tokens.fontLabel, plate: tokens.bg1, scale } as const;
    drawLabel(ctx, "a", (ox + tipA.x) / 2, oy + u(13), { ...name, color: tokens.mint, align: "center" });
    drawLabel(
      ctx,
      "b",
      (tipA.x + tipS.x) / 2 + u(13) * Math.sin(angle),
      // Along one line: below it, or above all three when a short sum would put b on the name of a.
      flat > 0
        ? (tipA.y + tipS.y) / 2 + (liftB > 0 && sum * unit <= u(30) ? -flat - liftB - u(13) : u(13))
        : (tipA.y + tipS.y) / 2 + u(13) * Math.cos(angle),
      { ...name, color: tokens.purple, align: "center" },
    );
    if (sum * unit > u(30)) {
      drawLabel(
        ctx,
        "a + b",
        (ox + tipS.x) / 2 - u(24) * Math.sin(direction),
        (oy + tipS.y) / 2 - flat - liftB - u(15) * Math.cos(direction),
        { ...name, color: tokens.cyan, align: "center" },
      );
    }
    // Clear of the name of b, and past the tips when b lies along a.
    const midB = (b * unit) / 2;
    const away = Math.abs(midB - u(42)) < u(30) ? midB + u(34) : u(42);
    const along = angleDeg < 15;
    drawLabel(
      ctx,
      `${angleDeg}°`,
      along ? tipS.x + u(24) : tipA.x + away * Math.cos(angle / 2),
      along ? tipS.y : tipA.y - away * Math.sin(angle / 2),
      { ...name, color: angleOn ? tokens.amber : tokens.textLabel, align: "center" },
    );

    // ---- Length against angle ----
    const ticks = niceTicks(0, yMax, 5);
    drawGraphFrame(ctx, tokens, plot, {
      title: t("graphTitle"),
      x: { ticks: [0, 45, 90, 135, 180], step: 45 },
      y: ticks,
      xUnit: "°",
      xText: (v) => (v === 180 ? "180" : `${v}°`),
    });
    const sumOn = activeKey === "sum";
    trace(ctx, sample((d) => sumLength(a, b, rad(d)), 0, 180), plot.toX, plot.toY, tokens.cyan, u(sumOn ? 3 : 2));
    for (const [d, value] of [[0, top], [180, Math.abs(a - b)]] as const) {
      drawDot(ctx, plot.toX(d), plot.toY(value), u(4), tokens.textBright);
      if (activeKey === "limits") {
        drawFocusRing(ctx, plot.toX(d), plot.toY(value), u(9), tokens.textBright, scale);
      }
    }
    if (pointer && inBox(graph, pointer.x, pointer.y)) {
      const d = ((pointer.x - graph.left) / (graph.right - graph.left)) * 180;
      const value = sumLength(a, b, rad(d));
      drawMeasurement(ctx, tokens, plot, {
        x: d,
        y: value,
        xText: `${d.toFixed(0)}°`,
        yText: value.toFixed(2),
        color: tokens.cyan,
      });
    } else {
      const x = plot.toX(angleDeg);
      const y = plot.toY(sum);
      drawDot(ctx, x, y, u(5), tokens.cyan);
      if (angleOn || sumOn) drawFocusRing(ctx, x, y, u(10), tokens.cyan, scale);
    }
  });

  return (
    <FigureFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: "|a + b|", value: sum.toFixed(2), color: "var(--color-cyan)", guideKey: "sum" },
            {
              label: t("limits"),
              value: `${Math.abs(a - b).toFixed(1)} … ${top.toFixed(1)}`,
              guideKey: "limits",
            },
            { label: t("direction"), value: `${((direction * 180) / Math.PI).toFixed(1)}°`, guideKey: "direction" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("angle")}
          guideKey="angle"
          value={angleDeg}
          min={0}
          max={180}
          step={5}
          onChange={setAngleDeg}
          display={`${angleDeg}°`}
        />
        <SceneSlider
          label={t("a")}
          guideKey="a"
          value={a}
          min={1}
          max={MAX}
          step={0.5}
          onChange={setA}
          display={a.toFixed(1)}
        />
        <SceneSlider
          label={t("b")}
          guideKey="b"
          value={b}
          min={1}
          max={MAX}
          step={0.5}
          onChange={setB}
          display={b.toFixed(1)}
        />
      </SceneControlGroup>
    </FigureFrame>
  );
}
