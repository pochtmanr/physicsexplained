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
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { formatSi } from "@/lib/physics/format-si";
import { inducedChargeInDisc, inducedSigmaPlane } from "@/lib/physics/method-of-images";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 380;
/** The real charge, C, and half the width of the plane shown, m. */
const Q = 1e-9;
const HALF = 3;

const sigma = (x: number, d: number) => inducedSigmaPlane(Q, d, x);
/** The graph is in nC/m². */
const NANO = 1e9;
const D_MIN = 0.25;
const D_MAX = 1.5;

/**
 * FIG.07b: the charge a point charge induces on a grounded plane. Top: the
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

  const sigma0 = sigma(0, D_MIN); // the deepest σ the slider can give, for the graph's scale
  const total = inducedChargeInDisc(Q, d, w);

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  // One scale for the height and the plane, so that d and w can be compared;
  // on a wide, low canvas the height decides and the drawing is narrower.
  const pxPerM = Math.min((width - 2 * u(40)) / (2 * HALF), (height * 0.5 - u(24)) / D_MAX);
  const cx = width / 2;
  const pad = cx - HALF * pxPerM;
  const planeY = Math.max(height * 0.36, D_MAX * pxPerM + u(24));
  const xPx = (x: number) => cx + x * pxPerM;
  const chargeY = planeY - d * pxPerM;
  const graph = { top: planeY + u(32), bottom: height - u(26) };
  const gy = (s: number) => graph.top + (s / sigma0) * (graph.bottom - graph.top);
  const chargeR = u(9);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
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
    ctx.lineTo(cx, Math.max(chargeY + chargeR, planeY - u(3)));
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, "d", cx + chargeR + u(6), Math.min((chargeY + planeY) / 2, planeY - u(11)), {
      bounds, color: tokens.textDim, font: tokens.fontLabel, align: "left", scale,
    });

    // Graph of σ(x), downward since σ is negative
    const xAxis = niceTicks(-HALF, HALF, 6);
    for (const tick of xAxis.ticks) {
      const last = tick === xAxis.ticks[xAxis.ticks.length - 1];
      drawLabel(ctx, `${formatTick(tick, xAxis.step).replace("-", "−")}${last ? " m" : ""}`, xPx(tick), graph.bottom + u(13), {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center", scale,
      });
    }
    const sAxis = niceTicks(0, -sigma0 * NANO, 2);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (const tick of sAxis.ticks) {
      const y = gy(-tick / NANO);
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(width - pad, y);
      ctx.stroke();
      drawLabel(ctx, `${tick > 0 ? "−" : ""}${formatTick(tick, sAxis.step)}`, pad - u(5), y, {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right", scale,
      });
    }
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
    drawLabel(ctx, "σ(x), nC/m²", pad + u(4), graph.top + u(14), {
      bounds, color: tokens.blue, font: tokens.fontLabel, align: "left", scale,
    });
    if (on("peak")) drawFocusRing(ctx, cx, gy(sigma(0, d)), u(8), tokens.cyan, scale);
    // Read the curve at the pointer
    if (pointer && pointer.y >= graph.top && Math.abs(pointer.x - cx) <= HALF * pxPerM) {
      const x = (pointer.x - cx) / pxPerM;
      const y = gy(sigma(x, d));
      ctx.strokeStyle = tokens.blue;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(pointer.x, y);
      ctx.lineTo(pointer.x, graph.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, `${x.toFixed(2).replace("-", "−")} m`, pointer.x, graph.bottom + u(13), {
        bounds, color: tokens.textBright, font: tokens.fontHudSmall, align: "center", plate: tokens.bg1, scale,
      });
      drawLabel(ctx, (sigma(x, d) * NANO).toFixed(2).replace("-", "−"), pad - u(4), y, {
        bounds, color: tokens.blue, font: tokens.fontHudSmall, align: "right", plate: tokens.bg1, scale,
      });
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
              { label: t("peak"), value: formatSi(sigma(0, d), "C/m²"), color: "var(--color-blue)", guideKey: "peak" },
              { label: t("total"), value: formatSi(total, "C"), color: "var(--color-amber)", guideKey: "total" },
              { label: t("share"), value: `${((total / -Q) * 100).toFixed(1)}%`, guideKey: "share" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label="d" ariaLabel={t("height")} guideKey="height" value={d} min={D_MIN} max={D_MAX} step={0.05}
            onChange={setD} display={`${d.toFixed(2)} m`} />
          <SceneSlider label="w" ariaLabel={t("window")} guideKey="window" value={w} min={0.1} max={HALF} step={0.05}
            onChange={setW} display={`${w.toFixed(2)} m`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
