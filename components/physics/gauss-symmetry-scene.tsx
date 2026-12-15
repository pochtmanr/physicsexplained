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
  drawArrow,
  drawChargeGlyph,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  fieldFromLineSymmetry,
  fieldFromPlaneSymmetry,
} from "@/lib/physics/gauss";
import { K_COULOMB } from "@/lib/physics/constants";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 300;
/** Point charge (C), line density (C/m), surface density (C/m²). */
const Q = 1e-9;
const LAMBDA = 1e-9;
const SIGMA = 1e-9;
/** Metres from the centre of each panel to its side edge. */
const HALF = 1.1;
/** Distances at which sample arrows are drawn, m. */
const SAMPLES = [0.3, 0.6, 0.9];

type Kind = "sphere" | "line" | "plane";
const KINDS: readonly Kind[] = ["sphere", "line", "plane"];

const fieldAt = (kind: Kind, d: number) =>
  kind === "sphere" ? (K_COULOMB * Q) / (d * d) : kind === "line" ? fieldFromLineSymmetry(LAMBDA, d) : fieldFromPlaneSymmetry(SIGMA);

/**
 * FIG.03b — the three symmetries Gauss's law can solve in one line: a point
 * (sphere), a long line (cylinder) and a flat sheet (pillbox). The arrows are
 * drawn to scale within each panel, so their shrinking shows 1/r², 1/s and
 * no fall-off at all. One slider sets the size of all three Gaussian surfaces.
 */
export function GaussSymmetryScene() {
  const t = useTranslations("scenes.gaussSymmetry");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.42,
    maxHeight: MAX_HEIGHT,
    minHeight: 200,
    initialWidth: 720,
    fullView: "fill",
  });
  const [distance, setDistance] = useState(0.5); // m

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const panelW = width / 3;
  const titleH = u(24);
  const pxPerM = Math.min((panelW / 2 - u(8)) / HALF, (height - titleH - u(10)) / 2 / HALF);
  const centre = (i: number) => ({ x: panelW * (i + 0.5), y: titleH + (height - titleH) / 2 });

  const { activeKey } = useSceneHover(canvasRef, (px) => {
    const i = Math.min(2, Math.max(0, Math.floor(px / panelW)));
    return KINDS[i];
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => activeKey === k;
    const maxLen = 0.26 * pxPerM;

    KINDS.forEach((kind, i) => {
      const c = centre(i);
      const focused = on(kind);
      const dim = activeKey !== null && KINDS.includes(activeKey as Kind) && !focused;
      const alpha = dim ? 0.4 : 1;

      if (i > 0) {
        ctx.strokeStyle = tokens.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(panelW * i, u(6));
        ctx.lineTo(panelW * i, height - u(6));
        ctx.stroke();
      }
      drawLabel(ctx, t(`panel.${kind}`), c.x, u(12), {
        bounds, color: hexToRgba(tokens.textDim, alpha), font: tokens.fontLabel, align: "center", scale,
      });

      const reference = fieldAt(kind, SAMPLES[0]);
      const len = (d: number) => Math.max(u(5), (maxLen * fieldAt(kind, d)) / reference);
      const arrowColor = hexToRgba(tokens.cyan, 0.8 * alpha);

      // Source
      if (kind === "sphere") {
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4;
          for (const d of SAMPLES) {
            const x = c.x + Math.cos(a) * d * pxPerM;
            const y = c.y - Math.sin(a) * d * pxPerM;
            const l = len(d);
            drawArrow(ctx, x, y, x + Math.cos(a) * l, y - Math.sin(a) * l, arrowColor, u(1.3), u(5));
          }
        }
        drawChargeGlyph(ctx, tokens, c.x, c.y, u(8), 1, u(1.3));
      } else {
        for (const row of [-0.6, 0, 0.6]) {
          for (const side of [-1, 1]) {
            for (const d of SAMPLES) {
              const x = c.x + side * d * pxPerM;
              const y = c.y - row * pxPerM;
              drawArrow(ctx, x, y, x + side * len(d), y, arrowColor, u(1.3), u(5));
            }
          }
        }
        ctx.strokeStyle = hexToRgba(tokens.red, alpha);
        ctx.fillStyle = hexToRgba(tokens.red, 0.35 * alpha);
        if (kind === "line") {
          ctx.lineWidth = u(3);
          ctx.beginPath();
          ctx.moveTo(c.x, c.y - HALF * pxPerM);
          ctx.lineTo(c.x, c.y + HALF * pxPerM);
          ctx.stroke();
        } else {
          const w = u(8);
          ctx.fillRect(c.x - w / 2, c.y - HALF * pxPerM, w, 2 * HALF * pxPerM);
          ctx.lineWidth = u(1.3);
          ctx.strokeRect(c.x - w / 2, c.y - HALF * pxPerM, w, 2 * HALF * pxPerM);
        }
      }

      // Gaussian surface, sized by the slider
      const surfOn = on(kind) || on("distance");
      ctx.strokeStyle = hexToRgba(tokens.amber, (surfOn ? 1 : 0.75) * alpha);
      ctx.lineWidth = surfOn ? u(2.2) : u(1.5);
      ctx.setLineDash([u(5), u(4)]);
      const d = distance * pxPerM;
      if (kind === "sphere") {
        ctx.beginPath();
        ctx.arc(c.x, c.y, d, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        const h = kind === "line" ? 0.8 * pxPerM : 0.35 * pxPerM;
        ctx.strokeRect(c.x - d, c.y - h, 2 * d, 2 * h);
      }
      ctx.setLineDash([]);
      if (on(kind)) drawFocusRing(ctx, c.x, c.y, u(12), tokens.cyan, scale);
    });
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
            items={KINDS.map((kind) => ({
              label: t(`readout.${kind}`),
              value: formatSi(fieldAt(kind, distance), "N/C"),
              guideKey: kind,
            }))}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="r"
            ariaLabel={t("distance")}
            guideKey="distance"
            value={distance}
            min={0.2}
            max={1}
            step={0.05}
            onChange={setDistance}
            display={`${distance.toFixed(2)} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
