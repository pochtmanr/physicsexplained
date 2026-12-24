"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawArrow, drawFocusRing, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { drawingAndGraph } from "@/components/physics/dictionary-motion/force-graph";
import { FLUX_KINDS, crossesHoop, type FluxKind } from "@/lib/physics/field-and-flux-terms";
import { fluxThroughFlatSurface } from "@/lib/physics/gauss";
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { Choices, TermFigureCards, strokePath, toRad, useDrawing, useTermFigure } from "./field-terms-kit";

/** What each kind is measured in, and the factor from SI to the unit shown. */
const UNITS: Record<FluxKind, { flux: string; factor: number; strength: string; digits: number }> = {
  water: { flux: "L/s", factor: 1000, strength: "v = 0.5 m/s", digits: 0 },
  sunlight: { flux: "W", factor: 1, strength: "1000 W/m²", digits: 0 },
  electric: { flux: "V·m", factor: 1, strength: "E = 120 V/m", digits: 1 },
  magnetic: { flux: "µWb", factor: 1e6, strength: "B = 50 µT", digits: 1 },
};
const KINDS = Object.keys(UNITS) as FluxKind[];
const MAX_AREA = 0.4;
/** Half the depth and height of the stream that is drawn, m, and lines along each. */
const HALF = 0.42;
const ROWS = 7;
/** The camera stands aside and above, rad. */
const TURN = 0.6;
const TILT = 0.3;

/** One idea, four uses: how much of a flow or field goes through a hoop. */
export function FluxThroughHoopScene() {
  const t = useTranslations("scenes.fluxThroughHoop");
  const figure = useTermFigure({ ratio: 0.58, maxHeight: 380, minHeight: 410 });
  const { width, height, u, tokens } = figure;
  const [kind, setKind] = useState<FluxKind>("water");
  const [deg, setDeg] = useState(0);
  const [area, setArea] = useState(0.2);

  const unit = UNITS[kind];
  const fluxAt = (d: number) => fluxThroughFlatSurface(FLUX_KINDS[kind], area, toRad(d)) * unit.factor;
  const largest = FLUX_KINDS[kind] * MAX_AREA * unit.factor;
  const theta = toRad(deg);
  const radius = Math.sqrt(area / Math.PI);

  const { drawing, graph } = drawingAndGraph(width, height, tokens.scale);
  const plot = makePlot({ left: graph.x, right: graph.x + graph.w, top: graph.y, bottom: graph.y + graph.h }, [0, 180], [-largest * 1.05, largest * 1.05]);
  const cx = drawing.x + drawing.w / 2;
  const cy = drawing.y + drawing.h / 2;
  const reach = 0.62; // half the length of the drawn lines, m
  const pxPer = Math.min(drawing.w / 1.65, drawing.h / 1.35);
  /** x along the flow, y up, z towards the reader. */
  const project = (x: number, y: number, z: number) => {
    const depth = z * Math.cos(TURN) - x * Math.sin(TURN);
    return {
      x: cx + (x * Math.cos(TURN) + z * Math.sin(TURN)) * pxPer,
      y: cy - (y * Math.cos(TILT) - depth * Math.sin(TILT)) * pxPer,
    };
  };
  const hoop = Array.from({ length: 73 }, (_, i) => {
    const a = (i * Math.PI) / 36;
    const up = radius * Math.cos(a);
    return project(-up * Math.sin(theta), up * Math.cos(theta), radius * Math.sin(a));
  });
  const normalEnd = project(0.42 * Math.cos(theta), 0.42 * Math.sin(theta), 0);

  const { activeKey, pointer } = useSceneHover(figure.canvasRef, (x, y) => {
    if (plot.inside(x, y)) return Math.abs(y - plot.y(fluxAt(plot.xAt(x)))) < u(10) ? "flux" : null;
    if (Math.hypot(x - normalEnd.x, y - normalEnd.y) < u(13)) return "normal";
    if (hoop.some((p) => Math.hypot(x - p.x, y - p.y) < u(9))) return "area";
    return Math.abs(x - cx) < drawing.w / 2 && Math.abs(y - cy) < drawing.h / 2 ? "field" : null;
  });

  useDrawing(figure, (pen) => {
    const { ctx } = pen;
    const on = (k: string) => activeKey === k;
    const flow = kind === "water" ? tokens.blue : kind === "sunlight" ? tokens.amber : kind === "electric" ? tokens.cyan : tokens.magenta;
    const cos = Math.cos(theta);
    const behind: (() => void)[] = [];
    const front: (() => void)[] = [];
    for (let i = 0; i < ROWS; i++) {
      for (let j = 0; j < ROWS; j++) {
        const y = HALF * ((2 * i) / (ROWS - 1) - 1);
        const z = HALF * ((2 * j) / (ROWS - 1) - 1);
        const through = crossesHoop(y, z, radius, theta);
        const color = hexToRgba(flow, through ? 1 : on("field") ? 0.55 : 0.22);
        const w = u(through ? (on("flux") ? 2.4 : 1.8) : 1);
        const a = project(-reach, y, z);
        const b = project(reach, y, z);
        if (!through) {
          behind.push(() => drawArrow(ctx, a.x, a.y, b.x, b.y, color, w, u(6)));
          continue;
        }
        const m = project((-y * Math.sin(theta)) / cos, y, z);
        // The part on the far side of the hoop is drawn before the hoop is filled.
        const nearFirst = cos * (Math.sin(theta) * Math.sin(TILT) - cos * Math.sin(TURN) * Math.cos(TILT)) < 0;
        const first = () => {
          ctx.strokeStyle = color;
          ctx.lineWidth = w;
          line(ctx, a.x, a.y, m.x, m.y);
        };
        const second = () => drawArrow(ctx, m.x, m.y, b.x, b.y, color, w, u(7));
        (nearFirst ? behind : front).push(second);
        (nearFirst ? front : behind).push(first);
      }
    }
    behind.forEach((f) => f());
    ctx.strokeStyle = tokens.textBright;
    ctx.fillStyle = hexToRgba(tokens.textBright, on("area") ? 0.22 : 0.1);
    ctx.lineWidth = u(on("area") ? 4 : 2.6);
    strokePath(ctx, hoop);
    ctx.fill();
    front.forEach((f) => f());
    const middle = project(0, 0, 0);
    drawArrow(ctx, middle.x, middle.y, normalEnd.x, normalEnd.y, tokens.mint, u(on("normal") || on("angle") ? 4 : 2.6), u(10));
    if (on("angle")) drawFocusRing(ctx, normalEnd.x, normalEnd.y, u(10), tokens.cyan, tokens.scale);

    drawFrame(pen, plot, {
      xTicks: [0, 45, 90, 135, 180],
      yTicks: [-1, -0.5, 0, 0.5, 1].map((s) => s * largest),
      yText: (v) => fixed(v, largest < 10 ? 1 : 0),
      xText: (v) => `${v}°`,
      xTitle: t("angleAxis"),
      yTitle: `Φ (${unit.flux})`,
      direction: "inherit",
    });
    drawCurve(pen, plot, fluxAt, { color: flow, width: u(on("flux") ? 3.2 : 2.2) });
    dot(ctx, plot.x(deg), plot.y(fluxAt(deg)), u(5), flow);
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const at = plot.xAt(pointer.x);
      drawProbe(pen, plot, at, fluxAt(at), flow, `${at.toFixed(0)}°`, fixed(fluxAt(at), unit.digits));
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("field"), value: unit.strength, guideKey: "field" },
            { label: "Φ", value: `${fixed(fluxAt(deg), unit.digits)} ${unit.flux}`, color: "var(--color-cyan)", guideKey: "flux" },
          ]}
        />
      }
    >
      <Choices guideKey="kind" value={kind} onChange={setKind} options={KINDS.map((k) => ({ value: k, label: t(`kinds.${k}`) }))} />
      <SceneSlider label="θ" ariaLabel={t("angle")} guideKey="angle" value={deg} min={0} max={180} step={5} onChange={setDeg} display={`${deg}°`} />
      <SceneSlider label="A" ariaLabel={t("area")} guideKey="area" value={area} min={0.05} max={MAX_AREA} step={0.05} onChange={setArea} display={`${area.toFixed(2)} m²`} />
    </TermFigureCards>
  );
}
