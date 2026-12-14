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
  SLIT_FIGURE_SIZE,
  drawAxes,
  drawProbe,
  drawSlits,
  drawStrip,
  drawStripFrame,
  slitLayout,
  traceCurve,
  wallHit,
} from "@/components/physics/slit-figure";
import { bandHalfWidth, oneSlit } from "@/lib/physics/double-slit";
import { singleSlitFirstMinAngle } from "@/lib/physics/electromagnetism/diffraction";

/** Half of the screen shown, mm. */
const HALF = 25;
const TOP = 1.1;

/**
 * FIG.49a: one slit. Narrow it and the central band fans out; widen it and
 * the band closes up towards a plain beam. The shaded band runs to the first
 * dark line, λL/a on each side.
 */
export function SingleSlitScene() {
  const t = useTranslations("scenes.singleSlit");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, SLIT_FIGURE_SIZE);
  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  const [a, setA] = useState(0.05); // mm
  const [nm, setNm] = useState(550);
  const [distance, setDistance] = useState(1000); // mm

  const band = bandHalfWidth(a, nm, distance);
  const angle = (singleSlitFirstMinAngle(nm * 1e-6, a) * 180) / Math.PI;
  const intensity = (y: number) => oneSlit(y, a, nm, distance);

  const lay = slitLayout(width, height, scale, HALF);
  const inPlot = (x: number, y: number) =>
    x >= lay.left && x <= lay.right && y >= lay.plotTop && y <= lay.plotBottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < lay.left || x > lay.right) return null;
    if (y < lay.stripTop) {
      if (y > lay.wall + u(4) && x < lay.left + u(30)) return "distance";
      return wallHit(lay, { d: 0, a }, x, y);
    }
    if (y <= lay.stripBottom) return "pattern";
    if (!inPlot(x, y)) return null;
    return Math.abs(Math.abs(lay.toMm(x)) - band) * ((lay.right - lay.left) / (2 * HALF)) <= u(7)
      ? "band"
      : "pattern";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;

    drawSlits(ctx, lay, tokens, { d: 0, a, nm, activeKey });
    drawStrip(ctx, lay, nm, intensity);
    drawStripFrame(ctx, lay, tokens, activeKey === "pattern");

    const bandOn = activeKey === "band" || activeKey === "angle" || activeKey === "width";
    const x0 = Math.max(lay.left, lay.toX(-band));
    const x1 = Math.min(lay.right, lay.toX(band));
    ctx.fillStyle = hexToRgba(tokens.amber, bandOn ? 0.2 : 0.1);
    ctx.fillRect(x0, lay.plotTop, x1 - x0, lay.plotBottom - lay.plotTop);

    drawAxes(ctx, lay, tokens, {
      top: TOP,
      yTicks: [0, 0.5, 1],
      yTitle: t("intensityAxis"),
      xTitle: t("positionAxis"),
    });

    if (band <= HALF) {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(bandOn ? 2.5 : 1.5);
      ctx.setLineDash([u(5), u(4)]);
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(lay.toX(side * band), lay.plotTop);
        ctx.lineTo(lay.toX(side * band), lay.plotBottom);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "pattern" ? 3 : 2);
    ctx.lineJoin = "round";
    traceCurve(ctx, lay, TOP, intensity);

    if (band <= HALF) {
      drawLabel(ctx, "λL/a", lay.toX(band) + u(5), lay.plotTop + u(12), {
        bounds: { width, height },
        color: tokens.amber,
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale,
      });
    }
    if (pointer && inPlot(pointer.x, pointer.y)) {
      drawProbe(ctx, lay, tokens, pointer.x, TOP, intensity, tokens.cyan);
    }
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
              {
                label: t("band"),
                value: `λL/a = ${band.toFixed(1)} mm`,
                color: "var(--color-amber)",
                guideKey: "band",
              },
              { label: t("angle"), value: `θ = ${angle.toFixed(2)}°`, guideKey: "angle" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("width")}
            guideKey="width"
            value={a}
            min={0.02}
            max={0.2}
            step={0.01}
            onChange={setA}
            display={`a = ${a.toFixed(2)} mm`}
          />
          <SceneSlider
            label={t("wavelength")}
            guideKey="wavelength"
            value={nm}
            min={400}
            max={700}
            step={10}
            onChange={setNm}
            display={`λ = ${nm} nm`}
          />
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={distance}
            min={500}
            max={1500}
            step={50}
            onChange={setDistance}
            display={`L = ${(distance / 1000).toFixed(2)} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
