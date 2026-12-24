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
  drawFocusRing,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared";
import { coulombMagnitude, superpose, type Charge } from "@/lib/physics/coulomb";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height cap; the view grows past it in full view. */
const MAX_HEIGHT = 380;
/** Metres the view always shows across and up. */
const VIEW_W = 3.2;
const VIEW_H = 2.08;
/** Size of each dipole charge, C, and of the test charge, C. */
const Q = 1e-6;
const TEST_Q = 1e-9;
/** Grid spacing on the canvas, px at scale 1. */
const CELL = 36;

function drawCharge(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  x: number,
  y: number,
  radius: number,
  positive: boolean,
  lineWidth: number,
) {
  const color = positive ? tokens.red : tokens.blue;
  ctx.fillStyle = hexToRgba(color, 0.25);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  const arm = radius * 0.45;
  ctx.beginPath();
  ctx.moveTo(x - arm, y);
  ctx.lineTo(x + arm, y);
  if (positive) {
    ctx.moveTo(x, y - arm);
    ctx.lineTo(x, y + arm);
  }
  ctx.stroke();
}

/**
 * FIG.01d — the force a small positive test charge would feel at each point
 * near a dipole (+1 µC and −1 µC). Arrow length is compressed
 * logarithmically, on a scale that does not change with the separation, so
 * the weak far field still shows and can be compared between settings. A probe, moved by tap
 * or drag, reports the exact force at one point, and how it falls off.
 */
export function DipoleFieldScene() {
  const t = useTranslations("scenes.dipoleField");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.65,
    maxHeight: MAX_HEIGHT,
    minHeight: 240,
    initialWidth: 640,
    fullView: "fill",
  });
  const [separation, setSeparation] = useState(0.5); // m
  const [probe, setProbe] = useState({ x: 1.0, y: 0.55 }); // m from the centre, y up
  const dragging = useRef(false);

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const pxPerM = Math.min(width / VIEW_W, height / VIEW_H);
  const objectScale = Math.min(2, Math.max(scale, pxPerM / 200));
  const o = (n: number) => n * objectScale;
  const cx = width / 2;
  const cy = height / 2;
  const toPx = (x: number, y: number) => ({ x: cx + x * pxPerM, y: cy - y * pxPerM });
  const chargeR = o(14);
  const sources: Charge[] = [
    { q: Q, x: -separation / 2, y: 0 },
    { q: -Q, x: separation / 2, y: 0 },
  ];
  const plus = toPx(-separation / 2, 0);
  const minus = toPx(separation / 2, 0);
  const probePx = toPx(probe.x, probe.y);

  const probeForce = superpose(sources, { q: TEST_Q, x: probe.x, y: probe.y });
  const probeMag = Math.hypot(probeForce.x, probeForce.y);
  const probeR = Math.hypot(probe.x, probe.y);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (Math.hypot(px - probePx.x, py - probePx.y) <= u(8) + reach) return "probe";
    if (Math.hypot(px - plus.x, py - plus.y) <= chargeR + reach) return "plus";
    if (Math.hypot(px - minus.x, py - minus.y) <= chargeR + reach) return "minus";
    return "field";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;

    // Sampled force on a + test charge, on a grid fixed to the canvas.
    const cell = u(CELL);
    const cols = Math.floor(width / cell);
    const rows = Math.floor(height / cell);
    const x0 = (width - cols * cell) / 2 + cell / 2;
    const y0 = (height - rows * cell) / 2 + cell / 2;
    const keepOut = Math.max(chargeR * 1.4, cell * 0.6);
    const samples: { x: number; y: number; fx: number; fy: number; mag: number }[] = [];
    // Full length: the push of one charge alone at the edge of the kept-out disc.
    const maxMag = coulombMagnitude(Q, TEST_Q, keepOut / pxPerM);
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const sx = x0 + i * cell;
        const sy = y0 + j * cell;
        if (Math.hypot(sx - plus.x, sy - plus.y) < keepOut || Math.hypot(sx - minus.x, sy - minus.y) < keepOut) {
          continue;
        }
        const f = superpose(sources, { q: TEST_Q, x: (sx - cx) / pxPerM, y: (cy - sy) / pxPerM });
        const mag = Math.hypot(f.x, f.y);
        samples.push({ x: sx, y: sy, fx: f.x, fy: f.y, mag });
      }
    }
    const minMag = maxMag * 1e-3;
    const fieldAlpha = on("field") ? 1 : on("probe") ? 0.45 : 0.85;
    for (const s of samples) {
      if (s.mag === 0) continue;
      const share = Math.min(1, Math.max(0, Math.log10(s.mag / minMag) / Math.log10(maxMag / minMag)));
      const len = Math.max(u(4), share * cell * 0.7);
      const alpha = (0.3 + 0.6 * share) * fieldAlpha;
      // Canvas y runs down; the force's y runs up.
      drawArrow(
        ctx, s.x - (s.fx / s.mag) * len / 2, s.y + (s.fy / s.mag) * len / 2,
        s.x + (s.fx / s.mag) * len / 2, s.y - (s.fy / s.mag) * len / 2,
        hexToRgba(tokens.cyan, alpha), on("field") ? u(1.6) : u(1.2), u(4.5),
      );
    }

    // The dipole axis, faint
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(5)]);
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(width, cy);
    ctx.stroke();
    ctx.setLineDash([]);

    drawCharge(ctx, tokens, plus.x, plus.y, chargeR, true, u(1.5));
    drawCharge(ctx, tokens, minus.x, minus.y, chargeR, false, u(1.5));
    if (on("plus")) drawFocusRing(ctx, plus.x, plus.y, chargeR + u(5), tokens.cyan, scale);
    if (on("minus")) drawFocusRing(ctx, minus.x, minus.y, chargeR + u(5), tokens.cyan, scale);

    // Probe: a line back to the centre (its distance) and its force arrow.
    const probeOn = on("probe") || on("distance") || on("cube") || on("force");
    ctx.strokeStyle = on("distance") ? tokens.amber : hexToRgba(tokens.amber, 0.45);
    ctx.lineWidth = on("distance") ? u(2) : 1;
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(probePx.x, probePx.y);
    ctx.stroke();
    ctx.setLineDash([]);
    if (probeMag > 0) {
      const len = o(34);
      drawArrow(
        ctx, probePx.x, probePx.y,
        probePx.x + (probeForce.x / probeMag) * len, probePx.y - (probeForce.y / probeMag) * len,
        tokens.amber, on("force") ? u(3) : u(2), u(8),
      );
    }
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(probePx.x, probePx.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (probeOn) drawFocusRing(ctx, probePx.x, probePx.y, u(11), tokens.cyan, scale);
  });

  const moveProbe = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = Math.min(Math.max(e.clientX - rect.left, u(6)), width - u(6));
    const py = Math.min(Math.max(e.clientY - rect.top, u(6)), height - u(6));
    const x = (px - cx) / pxPerM;
    const y = (cy - py) / pxPerM;
    // Not inside either charge.
    const clear = sources.every((s) => Math.hypot(x - s.x, y - s.y) * pxPerM > chargeR);
    if (clear) setProbe({ x, y });
  };

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={`${SCENE_CANVAS_CLASS} cursor-crosshair`}
            style={{ width, height, touchAction: "pan-y" }}
            onPointerDown={(e) => {
              dragging.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              moveProbe(e);
            }}
            onPointerMove={(e) => dragging.current && moveProbe(e)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("force"), value: formatSi(probeMag, "N"), color: "var(--color-amber)", guideKey: "force" },
              { label: t("distance"), value: `${probeR.toFixed(2)} m`, guideKey: "distance" },
              { label: "|F|·r³", value: formatSi(probeMag * probeR ** 3, "N·m³"), guideKey: "cube" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="d"
            ariaLabel={t("separation")}
            guideKey="separation"
            value={separation}
            min={0.2}
            max={0.8}
            step={0.01}
            onChange={setSeparation}
            display={`${separation.toFixed(2)} m`}
          />
          <p className="m-0 text-[length:var(--figure-fs-11,11px)] text-[var(--color-fg-2)]">{t("hint")}</p>
        </SceneControlGroup>
      </div>
    </div>
  );
}
