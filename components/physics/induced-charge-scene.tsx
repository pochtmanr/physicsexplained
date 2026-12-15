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
  drawChargeGlyph,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 380;
/** The real charge, C, and half the width of the plane shown, m. */
const Q = 1e-9;
const HALF = 3;

/** Induced surface charge density on a grounded plane, at distance x from the foot of the charge. */
const sigma = (x: number, d: number) => (-Q * d) / (2 * Math.PI * Math.pow(x * x + d * d, 1.5));
/** Induced charge inside a disc of radius w centred under the charge. */
const enclosed = (w: number, d: number) => -Q * (1 - d / Math.hypot(w, d));

/**
 * FIG.07b — the charge a point charge induces on a grounded plane. Top: the
 * charge, the plane, and a disc of radius w on it. Bottom: σ along a line
 * through the foot of the charge. The readout adds up the induced charge
 * inside the disc; as the disc grows the total approaches −q.
 */
export function InducedChargeScene() {
  const t = useTranslations("scenes.inducedCharge");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: MAX_HEIGHT,
    minHeight: 240,
    initialWidth: 640,
    fullView: "fill",
  });
  const [d, setD] = useState(0.5);
  const [w, setW] = useState(1);

  const sigma0 = sigma(0, 0.25); // the deepest σ the slider can give, for the graph's scale
  const total = enclosed(w, d);

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const pad = u(40);
  const pxPerM = (width - 2 * pad) / (2 * HALF);
  const cx = width / 2;
  const planeY = height * 0.36;
  const xPx = (x: number) => cx + x * pxPerM;
  const chargeY = planeY - Math.min(d * pxPerM, planeY - u(20));
  const graph = { top: planeY + u(30), bottom: height - u(20) };
  const gy = (s: number) => graph.top + (s / sigma0) * (graph.bottom - graph.top);
  const chargeR = u(9);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(8);
    if (Math.hypot(px - cx, py - chargeY) <= chargeR + near) return "charge";
    if (Math.abs(py - planeY) <= near) return Math.abs(px - cx) <= w * pxPerM ? "disc" : "plane";
    if (py >= graph.top - near) return "curve";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => activeKey === k;

    // Plane, coloured by σ
    for (let x = pad; x < width - pad; x += u(3)) {
      const s = sigma((x - cx) / pxPerM, d) / sigma0;
      ctx.fillStyle = hexToRgba(tokens.blue, 0.1 + 0.85 * Math.min(1, s));
      ctx.fillRect(x, planeY - u(3), u(3), u(6));
    }
    ctx.strokeStyle = on("plane") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(1);
    ctx.strokeRect(pad, planeY - u(3), width - 2 * pad, u(6));
    // The disc, seen edge on
    const discOn = on("disc") || on("total") || on("window");
    ctx.strokeStyle = discOn ? tokens.amber : hexToRgba(tokens.amber, 0.7);
    ctx.lineWidth = discOn ? u(3) : u(2);
    ctx.beginPath();
    ctx.moveTo(xPx(-w), planeY + u(8));
    ctx.lineTo(xPx(w), planeY + u(8));
    ctx.stroke();
    drawLabel(ctx, "2w", cx, planeY + u(22), {
      bounds, color: tokens.amber, font: tokens.fontLabel, align: "center", scale,
    });

    drawChargeGlyph(ctx, tokens, cx, chargeY, chargeR, 1, u(1.5));
    if (on("charge") || on("height")) drawFocusRing(ctx, cx, chargeY, chargeR + u(5), tokens.cyan, scale);
    ctx.strokeStyle = hexToRgba(tokens.textDim, 0.6);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(cx, chargeY + chargeR);
    ctx.lineTo(cx, planeY - u(3));
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, "d", cx + u(8), (chargeY + planeY) / 2 + u(4), {
      bounds, color: tokens.textDim, font: tokens.fontLabel, align: "left", scale,
    });

    // Graph of σ(x), downward since σ is negative
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, graph.top);
    ctx.lineTo(width - pad, graph.top);
    ctx.moveTo(cx, graph.top);
    ctx.lineTo(cx, graph.bottom);
    ctx.stroke();
    // Shade the part inside the disc
    ctx.fillStyle = hexToRgba(tokens.amber, discOn ? 0.3 : 0.15);
    ctx.beginPath();
    ctx.moveTo(xPx(-w), graph.top);
    for (let x = -w; x <= w; x += 0.01) ctx.lineTo(xPx(x), gy(sigma(x, d)));
    ctx.lineTo(xPx(w), graph.top);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = tokens.blue;
    ctx.lineWidth = on("curve") || on("peak") ? u(2.6) : u(2);
    ctx.beginPath();
    for (let x = -HALF; x <= HALF; x += 0.01) {
      if (x === -HALF) ctx.moveTo(xPx(x), gy(sigma(x, d)));
      else ctx.lineTo(xPx(x), gy(sigma(x, d)));
    }
    ctx.stroke();
    drawLabel(ctx, "σ(x)", pad, graph.top + u(14), {
      bounds, color: tokens.blue, font: tokens.fontLabel, align: "left", scale,
    });
    if (on("peak")) drawFocusRing(ctx, cx, gy(sigma(0, d)), u(8), tokens.cyan, scale);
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
              { label: t("peak"), value: formatSi(sigma(0, d), "C/m²"), color: "var(--color-blue)", guideKey: "peak" },
              { label: t("total"), value: formatSi(total, "C"), color: "var(--color-amber)", guideKey: "total" },
              { label: t("share"), value: `${((total / -Q) * 100).toFixed(1)}%`, guideKey: "share" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label="d" ariaLabel={t("height")} guideKey="height" value={d} min={0.25} max={1.5} step={0.05}
            onChange={setD} display={`${d.toFixed(2)} m`} />
          <SceneSlider label="w" ariaLabel={t("window")} guideKey="window" value={w} min={0.1} max={HALF} step={0.05}
            onChange={setW} display={`${w.toFixed(2)} m`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
