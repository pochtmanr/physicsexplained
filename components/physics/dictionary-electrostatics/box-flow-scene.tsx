"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawFrame, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import type { Vec2 } from "@/lib/physics/coulomb";
import { CLOUD_RADIUS, boxOutflow, flowDivergence, flowVelocity, type FlowKind } from "@/lib/physics/vector-calculus-pictures";
import { CALCULUS_SIZE, CalculusFigure, drawingAndGraph, inside, within } from "./calculus-kit";

const KINDS: readonly FlowKind[] = ["cloud", "stream", "whirl"];
/** Names of the sides, in the order of `boxOutflow`. */
const SIDES = ["A", "B", "C", "D"] as const;
const GRID = 0.4;
/** Metres of arrow for each m/s. */
const ARROW = 0.6;
const HALF_W = 2.1;
const HALF_H = 1.5;
/** Room outside the box for the letter of a side, m. */
const LETTER = 0.3;

/** A small box in a flow: what leaves through each side, and the sum. Static. */
export function BoxFlowScene() {
  const t = useTranslations("scenes.boxFlow");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, CALCULUS_SIZE);
  const [kind, setKind] = useState<FlowKind>("cloud");
  const [side, setSide] = useState(0.6);
  const [target, setTarget] = useState<Vec2>({ x: 0.4, y: 0.2 });
  // The whole box and the letters of its sides stay on the drawing.
  const clamp = (v: number, half: number) => {
    const most = half - side / 2 - LETTER;
    return Math.max(-most, Math.min(most, v));
  };
  const box = { x: clamp(target.x, HALF_W), y: clamp(target.y, HALF_H) };

  const u = (n: number) => n * tokens.scale;
  const { picture, graph } = drawingAndGraph(width, height, tokens.scale, 0.6);
  const px = Math.min((picture.right - picture.left) / (2 * HALF_W), (picture.bottom - picture.top) / (2 * HALF_H));
  const cx = (picture.left + picture.right) / 2;
  const cy = (picture.top + picture.bottom) / 2;
  const toX = (x: number) => cx + x * px;
  const toY = (y: number) => cy - y * px;

  const out = boxOutflow(kind, box, side);
  const net = out.reduce((a, b) => a + b, 0);
  const bars = [...out, net];
  const top = Math.max(0.02, ...bars.map(Math.abs)) * 1.25;
  const plot = makePlot(graph, [0, 5], [-top, top]);
  const h = side / 2;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) return plot.xAt(x) > 4 ? "net" : "sides";
    if (!within(picture, x, y)) return null;
    if (Math.max(Math.abs(x - toX(box.x)), Math.abs(y - toY(box.y))) < h * px + u(6)) return "size";
    if (kind === "cloud" && Math.hypot(x - cx, y - cy) < CLOUD_RADIUS * px) return "point";
    return "flow";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => activeKey === k;

    inside(ctx, picture, () => {
      if (kind === "cloud") {
        ctx.fillStyle = hexToRgba(tokens.mint, on("point") ? 0.28 : 0.14);
        ctx.strokeStyle = hexToRgba(tokens.mint, 0.7);
        ctx.lineWidth = u(1);
        ctx.setLineDash([u(4), u(4)]);
        ctx.beginPath();
        ctx.arc(cx, cy, CLOUD_RADIUS * px, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);
      }
      const nx = Math.ceil((picture.right - picture.left) / 2 / px / GRID);
      const ny = Math.ceil((picture.bottom - picture.top) / 2 / px / GRID);
      const color = hexToRgba(tokens.cyan, on("flow") ? 0.95 : 0.55);
      for (let i = -nx; i <= nx; i++) {
        for (let j = -ny; j <= ny; j++) {
          const v = flowVelocity(kind, { x: i * GRID, y: j * GRID });
          const ax = (v.x * ARROW * px) / 2;
          const ay = (v.y * ARROW * px) / 2;
          const x = toX(i * GRID);
          const y = toY(j * GRID);
          drawArrow(ctx, x - ax, y + ay, x + ax, y - ay, color, u(1.3), Math.min(u(6), Math.hypot(ax, ay)));
        }
      }
      // The box: each side is marked by whether more air leaves or enters through it.
      const corner = [
        [h, -h, h, h],
        [h, h, -h, h],
        [-h, h, -h, -h],
        [-h, -h, h, -h],
      ] as const;
      ctx.fillStyle = hexToRgba(tokens.textBright, on("size") ? 0.16 : 0.07);
      ctx.fillRect(toX(box.x - h), toY(box.y + h), side * px, side * px);
      corner.forEach(([x0, y0, x1, y1], i) => {
        const quiet = Math.abs(out[i]) < 1e-6;
        const mark = quiet ? tokens.textDim : out[i] > 0 ? tokens.amber : tokens.blue;
        ctx.strokeStyle = mark;
        ctx.lineWidth = u(on("sides") || on("size") ? 3.5 : 2.5);
        line(ctx, toX(box.x + x0), toY(box.y + y0), toX(box.x + x1), toY(box.y + y1));
        const nxOut = [1, 0, -1, 0][i];
        const nyOut = [0, 1, 0, -1][i];
        drawLabel(ctx, SIDES[i], toX(box.x + nxOut * h) + nxOut * u(12), toY(box.y + nyOut * h) - nyOut * u(12), {
          bounds,
          color: mark,
          font: tokens.fontHud,
          align: "center",
          plate: tokens.bg1,
          scale: tokens.scale,
        });
      });
    });

    const { ticks, step } = niceTicks(-top, top, 4);
    drawFrame({ ctx, tokens, bounds }, plot, {
      xTicks: [],
      yTicks: ticks,
      yText: (v) => formatTick(v, step).replace("-", "−"),
      yTitle: t("outAxis"),
      direction: "inherit",
    });
    bars.forEach((v, i) => {
      const x = plot.x(i + 0.22);
      const w = plot.x(i + 0.78) - x;
      const color = i === 4 ? tokens.mint : v >= 0 ? tokens.amber : tokens.blue;
      const lit = i === 4 ? on("net") : on("sides");
      ctx.fillStyle = hexToRgba(color, lit ? 0.75 : 0.45);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(1.2);
      const y = Math.min(plot.y(0), plot.y(v));
      const bar = Math.max(1, Math.abs(plot.y(v) - plot.y(0)));
      ctx.fillRect(x, y, w, bar);
      ctx.strokeRect(x, y, w, bar);
      drawLabel(ctx, i === 4 ? t("sum") : SIDES[i], x + w / 2, plot.bottom + u(12), {
        bounds,
        color: i === 4 ? tokens.mint : tokens.textDim,
        font: tokens.fontLabel,
        align: "center",
        direction: "inherit",
      });
    });
  });

  return (
    <CalculusFigure
      containerRef={containerRef}
      canvasRef={canvasRef}
      width={width}
      height={height}
      aria={t("aria")}
      hint={t("hint")}
      onPoint={(x, y) => {
        if (!within(picture, x, y)) return;
        const round = (v: number) => Math.round(v * 20) / 20;
        setTarget({ x: round((x - cx) / px), y: round((cy - y) / px) });
      }}
      panel={
        <SceneReadout
          items={[
            { label: t("net"), value: `${fixed(net, 3)} m²/s`, color: "var(--color-mint)", guideKey: "net" },
            { label: t("area"), value: `${(side * side).toFixed(2)} m²`, guideKey: "size" },
            { label: t("ratio"), value: `${fixed(net / (side * side), 2)} 1/s`, guideKey: "ratio" },
            { label: t("point"), value: `${fixed(flowDivergence(kind, box), 2)} 1/s`, guideKey: "point" },
          ]}
        />
      }
    >
      <ChoiceRow guideKey="flow" value={kind} onChange={setKind} options={KINDS.map((id) => ({ id, label: t(`flows.${id}`) }))} />
      <SceneSlider
        label={t("size")}
        guideKey="size"
        value={side}
        min={0.1}
        max={1.2}
        step={0.1}
        onChange={(v) => setSide(Math.round(v * 10) / 10)}
        display={`${side.toFixed(1)} m`}
      />
    </CalculusFigure>
  );
}
