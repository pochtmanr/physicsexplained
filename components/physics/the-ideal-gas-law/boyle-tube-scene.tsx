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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import {
  BOYLE_PRODUCT,
  BOYLE_READINGS,
  boyleExcess,
  boyleHypothesis,
} from "@/lib/physics/thermodynamics/boyle-tube";

type Graph = "inverse" | "volume";

/** Top of the pressure axis, inches of mercury. */
const P_TOP = 125;
const P_TICKS = [0, 30, 60, 90, 120];
/** Volume at the start, in quarter inches. */
const V_START = BOYLE_READINGS[0]!.spaces;
/** Inches of glass that must fit in the drawing: the tallest mercury and a little more. */
const TUBE_INCHES = 106;
const PER_INCH = 4;

const signedPercent = (x: number) => {
  const text = (Math.abs(x) * 100).toFixed(1);
  return text === "0.0" ? "0.0 %" : `${x < 0 ? "−" : "+"}${text} %`;
};

/**
 * FIG.16a — Boyle's bent tube, drawn to scale, and his own 25 readings of
 * 1662 on a graph. Each step of the slider is one of his readings, so nothing
 * between them is invented.
 */
export function BoyleTubeScene() {
  const t = useTranslations("scenes.boyleTube");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 340,
    initialWidth: 640,
    fullView: "fill",
  });
  const [step, setStep] = useState(8);
  const [graph, setGraph] = useState<Graph>("inverse");
  const reading = BOYLE_READINGS[step]!;

  // ---- Layout: the tube in a strip of its own, the graph in the rest ----
  const u = (n: number) => n * tokens.scale;
  const tubeW = Math.max(u(92), Math.min(width * 0.26, u(150)));
  const top = u(30);
  const bottom = height - u(42);
  const bore = Math.max(u(9), Math.min(tubeW * 0.12, u(15)));
  const longX = tubeW * 0.22;
  const shortX = tubeW * 0.62;
  const bend = u(16);
  /** Pixels per inch of glass. The base is the mercury level before any is poured. */
  const perInch = (bottom - bend - top) / TUBE_INCHES;
  const base = bottom - bend;
  const airInches = reading.spaces / PER_INCH;
  const airTop = base - (V_START / PER_INCH) * perInch;
  const shortLevel = airTop + airInches * perInch;
  const longLevel = shortLevel - reading.mercury * perInch;

  const left = tubeW + u(40);
  const right = width - u(12);
  const xMax = graph === "inverse" ? 4.3 : 13;
  const xOf = (spaces: number) => (graph === "inverse" ? V_START / spaces : spaces / PER_INCH);
  const toX = (v: number) => left + (v / xMax) * (right - left);
  const toY = (p: number) => bottom - (p / P_TOP) * (bottom - top);
  const spacesAt = (x: number) => {
    const v = ((x - left) / (right - left)) * xMax;
    return graph === "inverse" ? V_START / v : v * PER_INCH;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < tubeW) {
      if (Math.abs(x - shortX) <= bore + u(8) && y >= airTop - u(8) && y <= shortLevel + u(4)) return "air";
      if (y >= longLevel - u(8) && y <= bottom) return "mercury";
      return null;
    }
    if (x < left || x > right || y < top || y > bottom) return null;
    if (Math.hypot(x - toX(xOf(reading.spaces)), y - toY(reading.pressure)) <= u(11)) return "pressure";
    return Math.abs(y - toY(boyleHypothesis(spacesAt(x)))) <= u(10) ? "law" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // ---- The tube ----
    const mid = (longX + shortX) / 2;
    const outer = (shortX - longX) / 2 + bore / 2;
    const inner = Math.max(1, outer - bore);
    const squash = (bottom - base) / outer;
    ctx.fillStyle = hexToRgba(tokens.textDim, activeKey === "mercury" ? 0.95 : 0.65);
    ctx.fillRect(longX - bore / 2, longLevel, bore, base - longLevel);
    ctx.fillRect(shortX - bore / 2, shortLevel, bore, base - shortLevel);
    ctx.beginPath();
    ctx.ellipse(mid, base, outer, outer * squash, 0, 0, Math.PI);
    ctx.ellipse(mid, base, inner, inner * squash, 0, Math.PI, 0, true);
    ctx.fill();
    // The air: a tint with dots that crowd together as it is squeezed.
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "air" ? 0.45 : 0.22);
    ctx.fillRect(shortX - bore / 2, airTop, bore, shortLevel - airTop);
    ctx.fillStyle = tokens.cyan;
    for (let i = 0; i < 12; i++) {
      const fx = [0.25, 0.7, 0.45][i % 3]!;
      ctx.beginPath();
      ctx.arc(shortX - bore / 2 + fx * bore, airTop + ((i + 0.5) / 12) * (shortLevel - airTop), u(1), 0, Math.PI * 2);
      ctx.fill();
    }
    // Glass: open at the top of the long arm, sealed at the top of the short one.
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(longX - bore / 2, top - u(6));
    ctx.lineTo(longX - bore / 2, base);
    ctx.ellipse(mid, base, outer, outer * squash, 0, Math.PI, 0, true);
    ctx.lineTo(shortX + bore / 2, airTop);
    ctx.lineTo(shortX - bore / 2, airTop);
    ctx.lineTo(shortX - bore / 2, base);
    ctx.ellipse(mid, base, inner, inner * squash, 0, 0, Math.PI);
    ctx.lineTo(longX + bore / 2, top - u(6));
    ctx.stroke();
    // The height h, between the two mercury levels.
    if (reading.mercury * perInch > u(4)) {
      const on = activeKey === "mercury";
      const hx = longX + bore / 2 + u(7);
      ctx.strokeStyle = on ? tokens.amber : tokens.textDim;
      ctx.lineWidth = u(on ? 2 : 1);
      line(hx, longLevel, hx, shortLevel);
      line(hx - u(4), longLevel, hx + u(4), longLevel);
      line(hx - u(4), shortLevel, shortX - bore / 2, shortLevel);
      if (reading.mercury * perInch > u(34)) {
        drawLabel(ctx, "h", hx + u(6), (longLevel + Math.min(shortLevel, airTop - u(8))) / 2, {
          ...small,
          color: on ? tokens.amber : tokens.textLabel,
        });
      }
    }
    drawLabel(ctx, t("air"), shortX - bore / 2, airTop - u(10), {
      ...small,
      color: tokens.cyan,
      align: "left",
      direction: "inherit",
    });

    // ---- The graph ----
    const xTicks = graph === "inverse" ? [0, 1, 2, 3, 4] : [0, 3, 6, 9, 12];
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const p of P_TICKS.slice(1)) line(left, toY(p), right, toY(p));
    for (const v of xTicks.slice(1)) line(toX(v), top, toX(v), bottom);
    ctx.strokeStyle = tokens.gridHeavy;
    line(left, top, left, bottom);
    line(left, bottom, right, bottom);
    for (const p of P_TICKS) drawLabel(ctx, String(p), left - u(6), toY(p), { ...small, align: "right" });
    for (const v of xTicks) drawLabel(ctx, String(v), toX(v), bottom + u(12), { ...small, align: "center" });
    drawLabel(ctx, t("pressureAxis"), left, top - u(14), { ...small, direction: "inherit" });
    drawLabel(ctx, t(`axis.${graph}`), right, bottom + u(29), { ...small, align: "right", direction: "inherit" });

    // PV constant: the straight line, or the hyperbola, through the first reading.
    const lawOn = activeKey === "law";
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, top, right - left, bottom - top);
    ctx.clip();
    ctx.strokeStyle = hexToRgba(tokens.amber, lawOn ? 1 : 0.8);
    ctx.lineWidth = u(lawOn ? 3 : 1.5);
    ctx.setLineDash([u(6), u(4)]);
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const x = left + (Math.max(i, 0.01) / 120) * (right - left);
      const y = toY(BOYLE_PRODUCT / spacesAt(x));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    BOYLE_READINGS.slice(0, step + 1).forEach((r, i) => {
      ctx.fillStyle = hexToRgba(tokens.cyan, i === step ? 1 : 0.75);
      ctx.beginPath();
      ctx.arc(toX(xOf(r.spaces)), toY(r.pressure), u(i === step ? 5 : 2.5), 0, Math.PI * 2);
      ctx.fill();
    });
    const px = toX(xOf(reading.spaces));
    const py = toY(reading.pressure);
    if (activeKey === "pressure" || activeKey === "pour") {
      drawFocusRing(ctx, px, py, u(9), tokens.cyan, tokens.scale);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(left, py, px, py);
      line(px, py, px, bottom);
      ctx.setLineDash([]);
    }
    if (lawOn && pointer && pointer.x > left) {
      const p = BOYLE_PRODUCT / spacesAt(pointer.x);
      if (p <= P_TOP) {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(left, toY(p), pointer.x, toY(p));
        line(pointer.x, toY(p), pointer.x, bottom);
        ctx.setLineDash([]);
        drawLabel(ctx, `${p.toFixed(1)} in`, left + u(4), toY(p) - u(10), { ...plate, color: tokens.amber });
      }
    }
    // Its name, in the corner that the line leaves free.
    drawLabel(ctx, "PV = const", right - u(4), graph === "inverse" ? bottom - u(14) : top + u(12), {
      ...plate,
      color: tokens.amber,
      align: "right",
    });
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
              { label: t("readout.air"), value: `${airInches} in`, color: "var(--color-cyan)", guideKey: "air" },
              { label: t("readout.mercury"), value: `${reading.mercury.toFixed(1)} in`, guideKey: "mercury" },
              { label: t("readout.pressure"), value: `${reading.pressure.toFixed(1)} in`, color: "var(--color-cyan)", guideKey: "pressure" },
              { label: t("readout.law"), value: signedPercent(boyleExcess(reading)), color: "var(--color-amber)", guideKey: "law" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("pour")}
            guideKey="pour"
            value={step}
            min={0}
            max={BOYLE_READINGS.length - 1}
            step={1}
            onChange={(v) => setStep(Math.round(v))}
            display={`${step + 1} / ${BOYLE_READINGS.length}`}
          />
          <OptionRow
            guideKey="graph"
            label={t("graph")}
            options={(["inverse", "volume"] as const).map((key) => ({ key, label: t(`option.${key}`) }))}
            value={graph}
            onChange={setGraph}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
