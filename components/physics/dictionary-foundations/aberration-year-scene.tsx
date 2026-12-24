"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, drawFocusRing, drawLabel, syncCanvas, useSceneHover,
  useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { Choices, strokePath } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { drawingAndGraph } from "@/components/physics/dictionary-motion/force-graph";
import { SceneFrame } from "@/components/physics/dictionary-motion/friction-drag-kit";
import { dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import {
  ABERRATION_CONSTANT, ABERRATION_STARS, aberrationShift, eclipticCoordinates, parallaxShift, sunLongitude, type AberrationStar,
} from "@/lib/physics/stellar-aberration";

const STARS = Object.keys(ABERRATION_STARS) as AberrationStar[];
/** Parallax is drawn this many times too large. */
const MAGNIFY = 10;

/** A star's place through one year: the large ellipse of aberration, and parallax a quarter of a year out of step. */
export function AberrationYearScene() {
  const t = useTranslations("scenes.aberrationYear");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 380, minHeight: 420, initialWidth: 640, fullView: "fill",
  });
  const [star, setStar] = useState<AberrationStar>("eltanin");
  const u = (n: number) => n * tokens.scale;
  const { ra, dec, parallax } = ABERRATION_STARS[star];
  const { lon, lat } = eclipticCoordinates(ra, dec);
  const aberration = (month: number) => aberrationShift(lon, lat, sunLongitude(month));
  const shift = (month: number) => aberration(month).north;
  const parallaxAt = (month: number) => parallaxShift(lon, lat, sunLongitude(month), parallax * MAGNIFY).north;

  const { drawing, graph } = drawingAndGraph(width, height, tokens.scale);
  const plot = makePlot({ left: graph.x, right: graph.x + graph.w, top: graph.y, bottom: graph.y + graph.h }, [0, 12], [-24, 24]);
  const cx = drawing.x + drawing.w / 2;
  const cy = drawing.y + drawing.h / 2;
  const unit = Math.min(drawing.w, drawing.h - u(24)) / 2 / (ABERRATION_CONSTANT * 1.12);
  // The sky seen from inside: longitude grows against the x axis of the canvas.
  const onSky = (month: number) => {
    const s = aberration(month);
    return { x: cx - s.along * unit, y: cy - s.north * unit };
  };

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: 12,
    draw: (now) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
      const on = (k: string) => activeKey === k;
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      const reach = ABERRATION_CONSTANT * 1.08 * unit;
      line(ctx, cx - reach, cy, cx + reach, cy);
      line(ctx, cx, cy - reach, cx, cy + reach);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("ellipse") ? 3 : 1.8);
      strokePath(ctx, Array.from({ length: 121 }, (_, i) => onSky(i / 10)));
      dot(ctx, cx, cy, u(3.5), tokens.bg, tokens.textDim, u(1.5));
      // The long half-axis: its value stands inside a round path and under a flat one.
      const halfHeight = ABERRATION_CONSTANT * unit * Math.abs(Math.sin((lat * Math.PI) / 180));
      const axisLabelY = halfHeight < u(28) ? halfHeight + u(11) : u(14);
      const p = onSky(now);
      dot(ctx, p.x, p.y, u(6), tokens.amber);
      if (on("shift")) drawFocusRing(ctx, p.x, p.y, u(11), tokens.amber, tokens.scale);
      drawLabel(ctx, `20.5″`, cx + ABERRATION_CONSTANT * unit * 0.86, cy + axisLabelY, { ...small, align: "right" });

      drawFrame(pen, plot, {
        xTicks: [0, 3, 6, 9, 12],
        yTicks: [-20, -10, 0, 10, 20],
        xText: (v) => t(`months.${v % 12}`),
        yTitle: t("shiftAxis"),
        direction: "inherit",
      });
      drawCurve(pen, plot, parallaxAt, { color: tokens.mint, width: u(on("parallax") ? 3 : 1.8), dash: [u(6), u(4)] });
      drawCurve(pen, plot, shift, { color: tokens.amber, width: u(on("shift") ? 3.2 : 2.2) });
      dot(ctx, plot.x(now), plot.y(parallaxAt(now)), u(4), tokens.mint);
      dot(ctx, plot.x(now), plot.y(shift(now)), u(5.5), tokens.amber);
      drawLabel(ctx, `× ${MAGNIFY}`, plot.right - u(4), plot.y(-22), { ...small, align: "right", color: tokens.mint });
      if (pointer && plot.inside(pointer.x, pointer.y)) {
        const m = plot.xAt(pointer.x);
        const f = on("parallax") ? parallaxAt : shift;
        const value = on("parallax") ? `${fixed(f(m) / MAGNIFY, 2)}″` : `${fixed(f(m), 1)}″`;
        drawProbe(pen, plot, m, f(m), on("parallax") ? tokens.mint : tokens.amber, m.toFixed(1), value);
      }
    },
  });

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) {
      const m = plot.xAt(x);
      return Math.abs(y - plot.y(parallaxAt(m))) < Math.abs(y - plot.y(shift(m))) ? "parallax" : "shift";
    }
    return Math.abs(x - cx) < drawing.w / 2 && Math.abs(y - cy) < drawing.h / 2 ? "ellipse" : null;
  });

  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" note={t("note")} noteKey="scrub" />
        <SceneReadout
          items={[
            { label: t("shift"), value: `${fixed(shift(playback.time), 1)}″`, color: "var(--color-amber)", guideKey: "shift" },
            { label: t("latitude"), value: `${fixed(lat, 1)}°`, guideKey: "ellipse" },
            { label: t("parallax"), value: `${parallax.toFixed(2)}″`, color: "var(--color-mint)", guideKey: "parallax" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <Choices guideKey="star" value={star} onChange={setStar} options={STARS.map((s) => ({ value: s, label: t(`stars.${s}`) }))} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
