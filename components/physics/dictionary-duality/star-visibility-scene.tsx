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
  MICHELSON_PEASE,
  MILLIARCSECOND,
  discCoherence,
  fringeBrightness,
  vanishingBaseline,
} from "@/lib/physics/quantum/star-visibility";

/** Fringes shown on each side of the middle. */
const FRINGES = 4;
const { wavelength, longestBaseline, fringeSpacing } = MICHELSON_PEASE;
const B_MAX = 6.1;
const B_MIN = 0.3;

/**
 * Fringe visibility as Michelson used it: a star is a small disc, and its
 * fringes fade as the mirrors that collect its light move apart. Static.
 */
export function StarVisibilityScene() {
  const t = useTranslations("scenes.starVisibility");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 440,
    minHeight: 430,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const [baseline, setBaseline] = useState(1.5);
  const [mas, setMas] = useState(47);

  const strength = (b: number) => discCoherence(b, mas * MILLIARCSECOND, wavelength);
  const g = strength(baseline);
  const v = Math.abs(g);
  const zero = vanishingBaseline(mas * MILLIARCSECOND, wavelength);
  const bright = (mm: number) => fringeBrightness((mm * 1e-3) / fringeSpacing, g);

  // Fringes above their graph; the visibility curve beside them, or below on a narrow canvas.
  const wide = width >= u(560);
  const colW = wide ? width * 0.5 : width;
  const half = (FRINGES * fringeSpacing) * 1e3;
  const stripTop = u(26);
  const lower = wide ? height - u(40) : height * 0.56 - u(40);
  const stripBottom = stripTop + (lower - stripTop) * 0.34;
  const fringe: PlotBox = {
    left: u(30),
    right: colW - u(wide ? 14 : 12),
    top: stripBottom + u(26),
    bottom: lower,
    x0: -half,
    x1: half,
  };
  const curve: PlotBox = {
    left: (wide ? colW : 0) + u(34),
    right: width - u(12),
    top: wide ? u(26) : lower + u(66),
    bottom: height - u(40),
    x0: 0,
    x1: B_MAX,
  };
  const V_TOP = 1.08;
  const B_TOP = 2.2;
  const point = { x: toX(curve, baseline), y: curve.bottom - (v / V_TOP) * (curve.bottom - curve.top) };
  const level = (b: number) => fringe.bottom - (b / B_TOP) * (fringe.bottom - fringe.top);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= fringe.left && x <= fringe.right && y >= stripTop && y <= stripBottom) return "fringes";
    if (inPlot(fringe, x, y)) return y < level(1) ? "brightest" : "darkest";
    if (!inPlot(curve, x, y)) return null;
    if (zero < B_MAX && Math.abs(x - toX(curve, zero)) < u(9)) return "vanishing";
    return "visibility";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const heading = (text: string, x: number, y: number) =>
      drawLabel(ctx, text, x, y, { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" });

    // The fringes as the eye sees them: brightness from dark to twice the mean
    const w = fringe.right - fringe.left;
    ctx.fillStyle = tokens.bg1;
    ctx.fillRect(fringe.left, stripTop, w, stripBottom - stripTop);
    for (let px = 0; px < w; px++) {
      const mm = fringe.x0 + ((px + 0.5) / w) * (fringe.x1 - fringe.x0);
      ctx.fillStyle = hexToRgba(tokens.amber, (bright(mm) / 2) * 0.95);
      ctx.fillRect(fringe.left + px, stripTop, Math.min(1.2, w - px), stripBottom - stripTop);
    }
    const stripOn = activeKey === "fringes";
    ctx.strokeStyle = stripOn ? tokens.textBright : tokens.gridHeavy;
    ctx.lineWidth = stripOn ? u(2) : 1;
    ctx.strokeRect(fringe.left, stripTop, w, stripBottom - stripTop);
    heading(t("fringesTitle"), fringe.left, stripTop - u(13));

    // Their brightness, with the brightest and darkest levels
    heading(t("brightnessTitle"), fringe.left, fringe.top - u(12));
    drawAxes(ctx, tokens, fringe, {
      yTop: B_TOP,
      yTicks: [0, 1, 2],
      xTarget: 5,
      xTitle: t("placeAxis"),
      bounds,
    });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(2);
    ctx.lineJoin = "round";
    traceCurve(ctx, fringe, B_TOP, bright);
    for (const [key, value, color] of [
      ["brightest", 1 + v, tokens.cyan],
      ["darkest", 1 - v, tokens.magenta],
    ] as const) {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(activeKey === key ? 3 : 1.5);
      ctx.setLineDash([u(5), u(3)]);
      ctx.beginPath();
      ctx.moveTo(fringe.left, level(value));
      ctx.lineTo(fringe.right, level(value));
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Visibility against mirror separation
    heading(t("curveTitle"), curve.left, curve.top - u(13));
    drawAxes(ctx, tokens, curve, {
      yTop: V_TOP,
      yTicks: [0, 0.5, 1],
      xTarget: 6,
      xTitle: t("separationAxis"),
      bounds,
    });
    if (zero < B_MAX) {
      const x = toX(curve, zero);
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(activeKey === "vanishing" ? 3 : 1.5);
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(x, curve.top + u(20));
      ctx.lineTo(x, curve.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, `${zero.toFixed(2)} m`, x, curve.top + u(10), {
        bounds,
        color: tokens.mint,
        font: tokens.fontHudSmall,
        align: "center",
        plate: tokens.bg,
        scale,
      });
    }
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "visibility" || activeKey === "diameter" ? 3 : 2);
    traceCurve(ctx, curve, V_TOP, (b) => Math.abs(strength(b)));
    if (pointer && inPlot(curve, pointer.x, pointer.y)) {
      drawProbe(
        ctx,
        tokens,
        curve,
        V_TOP,
        pointer.x,
        (b) => Math.abs(strength(b)),
        { x: (q) => q.toFixed(2), y: (q) => q.toFixed(2) },
        tokens.cyan,
        bounds,
      );
    }
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(point.x, point.y, u(activeKey === "separation" ? 7 : 5), 0, Math.PI * 2);
    ctx.fill();
  });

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
              { label: t("brightest"), value: (1 + v).toFixed(2), color: "var(--color-cyan)", guideKey: "brightest" },
              { label: t("darkest"), value: (1 - v).toFixed(2), color: "var(--color-magenta)", guideKey: "darkest" },
              { label: "V", value: v.toFixed(2), color: "var(--color-cyan)", guideKey: "visibility" },
              {
                label: t("vanishing"),
                value: `${zero.toFixed(2)} m`,
                color: "var(--color-mint)",
                guideKey: "vanishing",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("separation")}
            guideKey="separation"
            value={baseline}
            min={B_MIN}
            max={Math.min(B_MAX, longestBaseline)}
            step={0.01}
            onChange={setBaseline}
            display={`${baseline.toFixed(2)} m`}
          />
          <SceneSlider
            label={t("diameter")}
            guideKey="diameter"
            value={mas}
            min={5}
            max={60}
            step={1}
            onChange={setMas}
            display={`${(mas / 1000).toFixed(3)}″`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
