"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawChargeGlyph,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { meanNormalField, shareToCos, sphereNormalField } from "@/lib/physics/vector-calculus-pictures";
import { CALCULUS_SIZE, CalculusFigure, drawingAndGraph, inside, within } from "./calculus-kit";

/** 1 nC and a sphere of radius 1 m. */
const Q = 1e-9;
const R = 1;
const AREA = 4 * Math.PI * R * R;
type Where = "inside" | "outside";
const LIMITS: Readonly<Record<Where, { min: number; max: number }>> = {
  inside: { min: 0, max: 0.6 },
  outside: { min: 1.5, max: 3 },
};
const SEGMENTS = 180;
const ARROWS = 16;

/** A point charge and a spherical Gaussian surface; below, the outward field over equal shares of its area. Static. */
export function SphereFluxScene() {
  const t = useTranslations("scenes.sphereFlux");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, CALCULUS_SIZE);
  const [where, setWhere] = useState<Where>("inside");
  const [distances, setDistances] = useState<Record<Where, number>>({ inside: 0.3, outside: 2 });
  const d = distances[where];

  const u = (n: number) => n * tokens.scale;
  const { picture, graph } = drawingAndGraph(width, height, tokens.scale);
  const field = (share: number) => sphereNormalField(Q, R, d, shareToCos(share));
  const near = field(1);
  const far = field(0);
  const mean = useMemo(() => meanNormalField(Q, R, d), [d]);
  const range: [number, number] = where === "inside" ? [0, Math.max(15, near * 1.12)] : [near * 1.12, Math.max(1.5, -near * 0.14)];
  const plot = makePlot(graph, [0, 100], range);

  // The sphere sits in the middle, or to one side when the charge is outside it.
  const spanX = where === "inside" ? 2.7 : 4.6;
  const px = Math.min((picture.right - picture.left) / spanX, (picture.bottom - picture.top) / 2.7);
  const cx = (picture.left + picture.right) / 2 - (where === "inside" ? 0 : 0.95 * px);
  const cy = (picture.top + picture.bottom) / 2;
  const charge = { x: cx + d * px, y: cy };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) return Math.abs(y - plot.y(mean)) < u(6) ? "mean" : "flux";
    if (Math.hypot(x - charge.x, y - charge.y) < u(16)) return "distance";
    if (Math.abs(Math.hypot(x - cx, y - cy) - R * px) < u(10)) {
      if (Math.abs(y - cy) < 0.3 * px) return x > cx ? "near" : "far";
      return "sphere";
    }
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const pen = { ctx, tokens, bounds };
    const on = (k: string) => activeKey === k;
    const peak = Math.max(Math.abs(near), Math.abs(far));

    inside(ctx, picture, () => {
      for (let i = 0; i < SEGMENTS; i++) {
        const a = (2 * Math.PI * i) / SEGMENTS;
        const b = (2 * Math.PI * (i + 1)) / SEGMENTS;
        const v = sphereNormalField(Q, R, d, Math.cos((a + b) / 2));
        const share = Math.sqrt(Math.abs(v) / peak);
        ctx.strokeStyle = hexToRgba(v >= 0 ? tokens.amber : tokens.blue, on("sphere") ? 1 : 0.35 + 0.65 * share);
        ctx.lineWidth = u(1.5) + u(4) * share;
        line(ctx, cx + Math.cos(a) * px, cy - Math.sin(a) * px, cx + Math.cos(b) * px, cy - Math.sin(b) * px);
      }
      // The field where it meets the sphere: direction only.
      for (let i = 0; i < ARROWS; i++) {
        const a = (2 * Math.PI * (i + 0.5)) / ARROWS;
        const x = Math.cos(a);
        const y = Math.sin(a);
        const r = Math.hypot(x - d, y);
        const ux = (x - d) / r;
        const uy = y / r;
        const sx = cx + x * px;
        const sy = cy - y * px;
        const outward = sphereNormalField(Q, R, d, x) >= 0;
        drawArrow(ctx, sx, sy, sx + ux * u(20), sy - uy * u(20), outward ? tokens.amber : tokens.blue, u(1.4), u(6));
      }
      drawChargeGlyph(ctx, tokens, charge.x, charge.y, u(9), 1, u(1.5));
      if (on("distance") || on("where")) drawFocusRing(ctx, charge.x, charge.y, u(15), tokens.cyan, tokens.scale);
      if (on("near")) drawFocusRing(ctx, cx + px, cy, u(9), tokens.cyan, tokens.scale);
      if (on("far")) drawFocusRing(ctx, cx - px, cy, u(9), tokens.cyan, tokens.scale);
    });

    // Area under the curve: field times area is flux.
    const zero = plot.y(0);
    const strips = 160;
    for (let i = 0; i < strips; i++) {
      const v = field((i + 0.5) / strips);
      ctx.fillStyle = hexToRgba(v >= 0 ? tokens.amber : tokens.blue, on("flux") ? 0.4 : 0.22);
      const x0 = plot.x((100 * i) / strips);
      ctx.fillRect(x0, Math.min(zero, plot.y(v)), plot.x((100 * (i + 1)) / strips) - x0 + 0.5, Math.abs(plot.y(v) - zero));
    }
    drawFrame(pen, plot, {
      xTicks: [0, 25, 50, 75, 100],
      yTicks: niceTicks(range[0], range[1], 5).ticks,
      yTitle: t("fieldAxis"),
      xTitle: t("areaAxis"),
      xText: (v) => `${v}%`,
      direction: "inherit",
    });
    drawCurve(pen, plot, (x) => field(x / 100), { color: tokens.amber, width: u(on("flux") ? 3 : 2) });
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("mean") ? 2.5 : 1.4);
    ctx.setLineDash([u(6), u(4)]);
    line(ctx, plot.left, plot.y(mean), plot.right, plot.y(mean));
    ctx.setLineDash([]);
    drawLabel(ctx, t("mean"), plot.left + u(8), plot.y(mean) + (where === "inside" ? -u(11) : u(12)), {
      bounds,
      color: tokens.textBright,
      font: tokens.fontHudSmall,
      plate: tokens.bg1,
      scale: tokens.scale,
      direction: "inherit",
    });

    if (pointer && plot.inside(pointer.x, pointer.y)) {
      const x = plot.xAt(pointer.x);
      drawProbe(pen, plot, x, field(x / 100), tokens.amber, `${fixed(x, 0)}%`, fixed(field(x / 100), 1));
      const c = shareToCos(x / 100);
      const s = Math.sqrt(1 - c * c);
      for (const side of [-1, 1]) dot(ctx, cx + c * px, cy + side * s * px, u(4), tokens.bg1, tokens.cyan, u(2));
    }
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
        const { min, max } = LIMITS[where];
        const next = Math.min(max, Math.max(min, (x - cx) / px));
        setDistances((prev) => ({ ...prev, [where]: Math.round(next * 10) / 10 }));
      }}
      panel={
        <SceneReadout
          items={[
            { label: t("near"), value: `${fixed(near, 1)} N/C`, guideKey: "near" },
            { label: t("far"), value: `${fixed(far, 1)} N/C`, guideKey: "far" },
            { label: t("mean"), value: `${fixed(mean, 2)} N/C`, guideKey: "mean" },
            { label: t("flux"), value: `${fixed(mean * AREA, 1)} N·m²/C`, color: "var(--color-amber)", guideKey: "flux" },
          ]}
        />
      }
    >
      <ChoiceRow
        guideKey="where"
        value={where}
        onChange={setWhere}
        options={(["inside", "outside"] as const).map((id) => ({ id, label: t(id) }))}
      />
      <SceneSlider
        label="d"
        ariaLabel={t("distance")}
        guideKey="distance"
        value={d}
        min={LIMITS[where].min}
        max={LIMITS[where].max}
        step={0.1}
        onChange={(next) => setDistances((prev) => ({ ...prev, [where]: Math.round(next * 10) / 10 }))}
        display={`${d.toFixed(1)} m`}
      />
    </CalculusFigure>
  );
}
