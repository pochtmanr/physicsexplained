"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  syncCanvas,
  useFigureLinkTarget,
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
import {
  bandHalfWidth,
  brightFringes,
  envelope,
  fringeSpacing,
  oneSlit,
  twoSlits,
} from "@/lib/physics/double-slit";

/** Distance to the screen, mm. */
const L = 1000;
/** Half of the screen shown, mm. */
const HALF = 15;
/** Top of the graph: room above the peak of 4 for the fringe-spacing mark. */
const TOP = 4.8;

/**
 * Two slits of finite width: the fringes they make together, under the dashed
 * envelope each one makes alone. Covering one slit leaves the envelope, at a
 * quarter of the height.
 */
export function DoubleSlitEnvelopeScene() {
  const t = useTranslations("scenes.doubleSlitEnvelope");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, SLIT_FIGURE_SIZE);
  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  const [both, setBoth] = useState(true);
  const [d, setD] = useState(0.25);
  const [a, setA] = useState(0.05);
  const [nm, setNm] = useState(650);

  const spacing = fringeSpacing(d, nm, L);
  const band = bandHalfWidth(a, nm, L);
  const intensity = (y: number) => (both ? twoSlits(y, d, a, nm, L) : oneSlit(y, a, nm, L));
  const dashed = (y: number) => envelope(y, a, nm, L);

  const lay = slitLayout(width, height, scale, HALF, { legend: true });
  const toY = (v: number) => lay.plotBottom - (v / TOP) * (lay.plotBottom - lay.plotTop);
  const markY = toY(4.4);
  const inPlot = (x: number, y: number) =>
    x >= lay.left && x <= lay.right && y >= lay.plotTop - u(6) && y <= lay.plotBottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < lay.left || x > lay.right) return null;
    if (y < lay.stripTop) return wallHit(lay, { d, a }, x, y);
    if (y <= lay.stripBottom) return "pattern";
    if (!inPlot(x, y)) return null;
    const mm = lay.toMm(x);
    if (both && Math.abs(y - markY) <= u(8) && mm >= 0 && mm <= spacing) return "fringe";
    if (Math.abs(y - toY(dashed(mm))) <= u(7) && Math.abs(y - toY(intensity(mm))) > u(7)) return "band";
    return "pattern";
  });
  const linkSlits = useFigureLinkTarget("slits", "scene");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;

    drawSlits(ctx, lay, tokens, { d, a, nm, covered: !both, showWidth: true, activeKey });
    drawStrip(ctx, lay, nm, (mm) => intensity(mm) / 4);
    drawStripFrame(ctx, lay, tokens, activeKey === "pattern");
    drawAxes(ctx, lay, tokens, {
      top: TOP,
      yTicks: [0, 1, 2, 3, 4],
      yTitle: t("intensityAxis"),
      xTitle: t("positionAxis"),
    });

    // Legend of the dashed curve
    const bandOn = activeKey === "band" || activeKey === "width";
    const legendY = lay.stripBottom + u(30);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(2);
    ctx.setLineDash([u(5), u(4)]);
    ctx.beginPath();
    ctx.moveTo(u(8), legendY);
    ctx.lineTo(u(31), legendY);
    ctx.stroke();
    drawLabel(ctx, t("envelope"), u(37), legendY, {
      bounds: { width, height },
      color: tokens.amber,
      font: tokens.fontHudSmall,
      direction: "inherit",
    });

    ctx.lineWidth = u(bandOn ? 3 : 1.8);
    traceCurve(ctx, lay, TOP, dashed);
    ctx.setLineDash([]);

    // First dark edge of the envelope, on both sides
    if (band <= HALF) {
      ctx.lineWidth = u(bandOn ? 2 : 1);
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(lay.toX(side * band), lay.plotBottom - u(12));
        ctx.lineTo(lay.toX(side * band), lay.plotBottom + u(5));
        ctx.stroke();
      }
    }

    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "pattern" ? 3 : 2);
    ctx.lineJoin = "round";
    traceCurve(ctx, lay, TOP, intensity);

    if (both) {
      // Distance from the middle fringe to the next
      const on = activeKey === "fringe" || activeKey === "spacing";
      const x0 = lay.toX(0);
      const x1 = lay.toX(spacing);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(on ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.moveTo(x0, markY - u(4));
      ctx.lineTo(x0, markY + u(4));
      ctx.moveTo(x0, markY);
      ctx.lineTo(x1, markY);
      ctx.moveTo(x1, markY - u(4));
      ctx.lineTo(x1, markY + u(4));
      ctx.stroke();
      drawLabel(ctx, "Δy", x1 + u(7), markY, {
        bounds: { width, height },
        color: tokens.textBright,
        font: tokens.fontHudLarge,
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
                label: t("fringe"),
                value: both ? `Δy = ${spacing.toFixed(2)} mm` : "–",
                color: "var(--color-cyan)",
                guideKey: "fringe",
              },
              {
                label: t("band"),
                value: `${band.toFixed(1)} mm`,
                color: "var(--color-amber)",
                guideKey: "band",
              },
              {
                label: t("count"),
                value: both ? String(brightFringes(d, a)) : "–",
                guideKey: "count",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...linkSlits.props}>
            <Button active={both} aria-pressed={both} onClick={() => setBoth(true)}>
              {t("bothOpen")}
            </Button>
            <Button active={!both} aria-pressed={!both} onClick={() => setBoth(false)}>
              {t("oneCovered")}
            </Button>
          </div>
          <SceneSlider
            label={t("spacing")}
            guideKey="spacing"
            value={d}
            min={0.15}
            max={0.5}
            step={0.01}
            onChange={setD}
            display={`d = ${d.toFixed(2)} mm`}
          />
          <SceneSlider
            label={t("width")}
            guideKey="width"
            value={a}
            min={0.02}
            max={0.1}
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
        </SceneControlGroup>
      </div>
    </div>
  );
}
