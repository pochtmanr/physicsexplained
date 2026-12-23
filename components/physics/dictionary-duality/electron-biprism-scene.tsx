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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  drawAxes,
  drawProbe,
  inPlot,
  toX,
  traceCurve,
  type PlotBox,
} from "@/components/physics/the-double-slit-one-at-a-time/pattern-kit";
import {
  HITACHI,
  biprismDeflection,
  biprismFringe,
  biprismIntensity,
  biprismWavelength,
  overlapWidth,
  rayAtPlane,
  virtualSourceSeparation,
  type BiprismSetup,
} from "@/lib/physics/quantum/electron-biprism";

const UM = 1e-6;
/** Half the width drawn across the beam, µm, and half the width of the graph. */
const BEAM_HALF = 20;
const GRAPH_HALF = 3;
/** Heights at which the drawn rays pass the filament, µm; the first grazes it. */
const RAYS = [0.5, 1.5, 2.5, 3.5, 4.5, 5.5] as const;
const NARROW = 560;
const TOP = 4.4;

/**
 * An electron biprism, seen along its filament with the beam running down.
 * Across the beam everything is on one scale; along it the drawing is squeezed
 * several thousand times. The graph is the middle of the plane where the two
 * halves overlap. Voltages and filament as in Tonomura's 1989 experiment.
 */
export function ElectronBiprismScene() {
  const t = useTranslations("scenes.electronBiprism");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [stacked, setStacked] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 430,
    minHeight: stacked ? 500 : 320,
    initialWidth: 640,
    fullView: "fill",
  });
  useEffect(() => setStacked(width < NARROW), [width]);
  const [filament, setFilament] = useState(HITACHI.filamentVolts);
  const [beamKv, setBeamKv] = useState(HITACHI.beamVolts / 1e3);

  const s: BiprismSetup = { ...HITACHI, filamentVolts: filament, beamVolts: beamKv * 1e3 };
  const alpha = biprismDeflection(s);
  const overlap = overlapWidth(s) / UM;
  // Fringes exist only where the halves overlap.
  const fringe = overlap > 0 ? biprismFringe(s)! / UM : null;
  const source = virtualSourceSeparation(s) / UM;

  // ── Layout: the beam beside the graph, or above it on a narrow canvas.
  const u = (n: number) => n * tokens.scale;
  const wide = width >= NARROW;
  const beamW = wide ? width * 0.46 : width;
  const beamH = wide ? height : height * 0.56;
  const mid = beamW / 2;
  const pxPerUm = (beamW / 2 - u(10)) / BEAM_HALF;
  const ySource = u(34);
  const yPlane = beamH - u(24);
  // True to scale along the beam, so that a ray that is not bent is drawn straight.
  const yFilament = ySource + ((yPlane - ySource) * s.l) / (s.l + s.lPrime);
  const across = (m: number) => mid + (m / UM) * pxPerUm;
  const plot: PlotBox = {
    left: (wide ? beamW : 0) + u(36),
    right: width - u(14),
    top: (wide ? 0 : beamH) + u(58),
    bottom: height - u(42),
    x0: -GRAPH_HALF,
    x1: GRAPH_HALF,
  };
  const stripTop = plot.top - u(28);

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(plot, x, y)) return "fringe";
    if (x >= plot.left && x <= plot.right && y >= stripTop && y < plot.top) return "fringe";
    if (x > beamW || y > beamH) return null;
    if (Math.hypot(x - mid, y - yFilament) < u(16)) return "filament";
    if (Math.abs(y - ySource) < u(12) && Math.abs(x - mid) < Math.abs(source / 2) * pxPerUm + u(12)) return "sources";
    if (Math.abs(y - yPlane) < u(12) && Math.abs(x - mid) < (overlap / 2) * pxPerUm + u(4)) return "overlap";
    if (y > yFilament && y < yPlane) return "deflection";
    return null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = tokens.fontHudSmall;

    // ── The beam
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, beamW, beamH);
    ctx.clip();
    const halves = [
      { side: 1, color: tokens.cyan },
      { side: -1, color: tokens.magenta },
    ];
    const outer = RAYS[RAYS.length - 1]!;
    for (const { side, color } of halves) {
      const inner = side * RAYS[0] * UM;
      const far = side * outer * UM;
      ctx.fillStyle = hexToRgba(color, 0.16);
      ctx.beginPath();
      ctx.moveTo(mid, ySource);
      ctx.lineTo(across(inner), yFilament);
      ctx.lineTo(across(rayAtPlane(inner, s)), yPlane);
      ctx.lineTo(across(rayAtPlane(far, s)), yPlane);
      ctx.lineTo(across(far), yFilament);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = u(key === "deflection" ? 2.2 : 1.2);
      for (const r of RAYS) {
        const x = side * r * UM;
        ctx.beginPath();
        ctx.moveTo(mid, ySource);
        ctx.lineTo(across(x), yFilament);
        ctx.lineTo(across(rayAtPlane(x, s)), yPlane);
        ctx.stroke();
      }
    }
    // The two places the bent halves seem to come from
    if (Math.abs(source) > 0.05) {
      const focus = key === "sources";
      for (const { side, color } of halves) {
        const x = across((side * source * UM) / 2);
        ctx.strokeStyle = focus ? color : hexToRgba(color, 0.7);
        ctx.lineWidth = u(focus ? 2 : 1);
        ctx.setLineDash([u(3), u(3)]);
        ctx.beginPath();
        ctx.moveTo(x, ySource);
        ctx.lineTo(across(side * RAYS[2] * UM), yFilament);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg;
        ctx.beginPath();
        ctx.arc(x, ySource, u(focus ? 5 : 4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(mid, ySource, u(3), 0, Math.PI * 2);
    ctx.fill();

    // Filament, to the scale of the drawing's width, and the sign of its charge
    const r = Math.max(u(3), (s.a / UM) * pxPerUm);
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(mid, yFilament, r * (key === "filament" ? 1.6 : 1), 0, Math.PI * 2);
    ctx.fill();
    // The plane, with the overlap marked on it
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(u(4), yPlane);
    ctx.lineTo(beamW - u(4), yPlane);
    ctx.stroke();
    if (overlap > 0) {
      // At low beam voltages the overlap is wider than the drawing.
      const half = Math.min(overlap / 2, BEAM_HALF) * UM;
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(key === "overlap" ? 6 : 4);
      ctx.beginPath();
      ctx.moveTo(across(-half), yPlane);
      ctx.lineTo(across(half), yPlane);
      ctx.stroke();
    }
    const plain = { bounds, color: tokens.textDim, font: small, direction: "inherit" as const };
    const plated = { ...plain, plate: tokens.bg, scale: tokens.scale };
    drawLabel(ctx, t("source"), mid, u(13), { ...plain, align: "center" });
    drawLabel(ctx, t("filament"), u(4), yFilament, { ...plated, color: tokens.amber });
    drawLabel(ctx, overlap > 0 ? t("overlap") : t("shadow"), mid, yPlane + u(14), {
      ...plain, align: "center", color: overlap > 0 ? tokens.mint : tokens.textDim,
    });
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (wide) {
      ctx.moveTo(beamW, u(8));
      ctx.lineTo(beamW, height - u(8));
    } else {
      ctx.moveTo(u(8), beamH + u(4));
      ctx.lineTo(width - u(8), beamH + u(4));
    }
    ctx.stroke();

    // ── The middle of the plane: as it would look, and as a graph
    const value = (um: number) => biprismIntensity(um * UM, s);
    drawLabel(ctx, t("intensity"), plot.left - u(28), stripTop - u(12), { ...plain, font: tokens.fontLabel });
    const pixels = Math.max(1, Math.ceil(plot.right - plot.left));
    for (let i = 0; i < pixels; i++) {
      const um = -GRAPH_HALF + ((i + 0.5) / pixels) * 2 * GRAPH_HALF;
      ctx.fillStyle = hexToRgba(tokens.cyan, Math.min(1, value(um) / 4));
      ctx.fillRect(plot.left + i, stripTop, 1.5, u(18));
    }
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.strokeRect(plot.left, stripTop, plot.right - plot.left, u(18));
    drawAxes(ctx, tokens, plot, { yTop: TOP, yTicks: [0, 1, 2, 3, 4], xTarget: 6, xTitle: t("position"), bounds });
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(key === "fringe" ? 2.6 : 1.8);
    traceCurve(ctx, plot, TOP, value);
    if (fringe !== null && fringe < GRAPH_HALF) {
      const y = plot.bottom - (4.15 / TOP) * (plot.bottom - plot.top);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(key === "fringe" ? 4 : 2.5);
      ctx.beginPath();
      ctx.moveTo(toX(plot, 0), y);
      ctx.lineTo(toX(plot, fringe), y);
      ctx.stroke();
    }
    const p = hover.pointer;
    if (p && inPlot(plot, p.x, p.y)) {
      drawProbe(ctx, tokens, plot, TOP, p.x, value, {
        x: (v) => `${v.toFixed(2)} µm`, y: (v) => v.toFixed(1),
      }, tokens.cyan, bounds);
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("fringe"), value: fringe === null ? "–" : `${fringe.toFixed(2)} µm`, color: "var(--color-amber)", guideKey: "fringe" },
              { label: t("deflection"), value: `${(alpha * 1e6).toFixed(1).replace("-", "−")} µrad`, guideKey: "deflection" },
              { label: t("overlapWidth"), value: `${overlap.toFixed(1)} µm`, color: "var(--color-mint)", guideKey: "overlap" },
              { label: t("sources"), value: `${Math.abs(source).toFixed(2)} µm`, guideKey: "sources" },
              { label: "λ", value: `${(biprismWavelength(s) * 1e12).toFixed(2)} pm`, guideKey: "wavelength" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("filamentVolts")}
            guideKey="filament"
            value={filament}
            min={-10}
            max={20}
            step={0.5}
            onChange={setFilament}
            display={`${filament < 0 ? "−" : ""}${Math.abs(filament).toFixed(1)} V`}
          />
          <SceneSlider
            label={t("beamVolts")}
            guideKey="beam"
            value={beamKv}
            min={20}
            max={100}
            step={1}
            onChange={setBeamKv}
            display={`${beamKv} kV`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
