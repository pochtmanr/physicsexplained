"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
import { K_COULOMB } from "@/lib/physics/constants";
import { electricFieldAtPoint, type Charge } from "@/lib/physics/electric-field";
import { alongPolyline, traceFieldLine } from "@/lib/physics/field-lines";
import { formatSi } from "@/lib/physics/format-si";
import { imageChargeForSphere } from "@/lib/physics/method-of-images";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 380;
/** Sphere radius, m, and the real charge, C. */
const R = 0.5;
const Q = 1e-9;
/** Metres the view shows across and up. */
const VIEW_W = 3.4;
const VIEW_H = 1.9;
const N_LINES = 20;

/**
 * FIG.07c — Kelvin's image for a grounded sphere. A real +q at distance a
 * from the centre; inside the sphere, an image −q·R/a at R²/a. Outside the
 * sphere their combined field is the true field, and its lines meet the
 * sphere square on.
 */
export function ImageChargeSphereScene() {
  const t = useTranslations("scenes.imageChargeSphere");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: MAX_HEIGHT,
    minHeight: 220,
    initialWidth: 640,
    fullView: "fill",
  });
  const [a, setA] = useState(1.2);

  const image = imageChargeForSphere(Q, a, R);
  // The sphere's centre sits left of the middle; the real charge to its right.
  const centreX = -0.8;
  const sources = useMemo<Charge[]>(
    () => [
      { q: Q, x: centreX + a, y: 0 },
      { q: image.q, x: centreX + image.distance, y: 0 },
    ],
    [a, image.q, image.distance],
  );
  const lines = useMemo(() => {
    const seed = 0.04;
    return Array.from({ length: N_LINES }, (_, i) => {
      const ang = ((i + 0.5) / N_LINES) * 2 * Math.PI;
      return traceFieldLine(
        (p) => electricFieldAtPoint(sources, p),
        { x: sources[0].x + seed * Math.cos(ang), y: seed * Math.sin(ang) },
        1,
        { step: 0.01, maxSteps: 2500, stop: (p) => Math.hypot(p.x - centreX, p.y) < R || Math.abs(p.x) > 6 || Math.abs(p.y) > 6 },
      );
    });
  }, [sources]);

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const pxPerM = Math.min(width / VIEW_W, height / VIEW_H);
  const cx = width / 2;
  const cy = height / 2;
  const toPx = (x: number, y: number) => ({ x: cx + x * pxPerM, y: cy - y * pxPerM });
  const centre = toPx(centreX, 0);
  const realPx = toPx(sources[0].x, 0);
  const imagePx = toPx(sources[1].x, 0);
  const chargeR = Math.max(u(8), 0.045 * pxPerM);
  const imageR = Math.max(u(5), chargeR * Math.sqrt(R / a));
  const force = (K_COULOMB * Q * Math.abs(image.q)) / Math.pow(a - image.distance, 2);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(8);
    if (Math.hypot(px - realPx.x, py - realPx.y) <= chargeR + near) return "real";
    if (Math.hypot(px - imagePx.x, py - imagePx.y) <= imageR + near) return "image";
    const r = Math.hypot(px - centre.x, py - centre.y);
    if (Math.abs(r - R * pxPerM) <= near) return "sphere";
    if (r < R * pxPerM) return "inside";
    return "lines";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => activeKey === k;

    // Sphere
    ctx.fillStyle = hexToRgba(tokens.textDim, on("inside") ? 0.2 : 0.1);
    ctx.strokeStyle = on("sphere") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(2.2);
    ctx.beginPath();
    ctx.arc(centre.x, centre.y, R * pxPerM, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Field lines outside the sphere
    const color = hexToRgba(tokens.cyan, on("lines") ? 0.95 : 0.6);
    for (const line of lines) {
      ctx.strokeStyle = color;
      ctx.lineWidth = on("lines") ? u(1.8) : u(1.2);
      ctx.beginPath();
      line.forEach((p, i) => {
        const q = toPx(p.x, p.y);
        if (i === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
      });
      ctx.stroke();
      const mid = alongPolyline(line, 0.4);
      if (mid) {
        const m = toPx(mid.at.x, mid.at.y);
        const head = u(7);
        drawArrow(ctx, m.x - (mid.dir.x * head) / 2, m.y + (mid.dir.y * head) / 2,
          m.x + (mid.dir.x * head) / 2, m.y - (mid.dir.y * head) / 2, color, u(1.2), head);
      }
    }

    // Distances along the axis
    const axisY = centre.y + R * pxPerM + u(18);
    const bracket = (x0: number, x1: number, y: number, label: string, lit: boolean) => {
      ctx.strokeStyle = lit ? tokens.amber : hexToRgba(tokens.textDim, 0.7);
      ctx.lineWidth = u(1.2);
      ctx.beginPath();
      ctx.moveTo(x0, y - u(4));
      ctx.lineTo(x0, y + u(4));
      ctx.moveTo(x0, y);
      ctx.lineTo(x1, y);
      ctx.moveTo(x1, y - u(4));
      ctx.lineTo(x1, y + u(4));
      ctx.stroke();
      drawLabel(ctx, label, (x0 + x1) / 2, y + u(16), {
        bounds, color: lit ? tokens.amber : tokens.textDim, font: tokens.fontLabel, align: "center", scale,
      });
    };
    bracket(centre.x, realPx.x, axisY, "a", on("distance") || on("real"));
    bracket(centre.x, imagePx.x, axisY + u(30), "R²/a", on("depth") || on("image"));

    ctx.globalAlpha = 0.9;
    drawChargeGlyph(ctx, tokens, imagePx.x, imagePx.y, imageR, -1, u(1.3));
    ctx.globalAlpha = 1;
    drawChargeGlyph(ctx, tokens, realPx.x, realPx.y, chargeR, 1, u(1.5));
    if (on("real") || on("force")) drawFocusRing(ctx, realPx.x, realPx.y, chargeR + u(5), tokens.cyan, scale);
    if (on("image") || on("imageQ")) drawFocusRing(ctx, imagePx.x, imagePx.y, imageR + u(5), tokens.cyan, scale);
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
              { label: "q′", value: `${(image.q / Q).toFixed(2).replace("-", "−")} q`, color: "var(--color-blue)", guideKey: "imageQ" },
              { label: "R²/a", value: `${image.distance.toFixed(3)} m`, guideKey: "depth" },
              { label: "|F|", value: formatSi(force, "N"), color: "var(--color-amber)", guideKey: "force" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label="a" ariaLabel={t("distance")} guideKey="distance" value={a} min={0.6} max={2.2} step={0.02}
            onChange={setA} display={`${a.toFixed(2)} m`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
