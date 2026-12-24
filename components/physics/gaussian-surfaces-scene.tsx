"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawArrow,
  drawChargeGlyph,
  drawFocusRing,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { enclosedFlux, fieldFromLineSymmetry } from "@/lib/physics/gauss";
import type { Vec2 } from "@/lib/physics/coulomb";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 380;
/** Metres the view always shows across and up. */
const VIEW_W = 4.6;
const VIEW_H = 3;
/** Line charge running into the page, C/m. */
const LAMBDA = 1e-9;
/** Points on each outline. */
const N = 1440;
/** Arrows across the outline, and the least share of the strongest crossing that gets one. */
const ARROWS = 24;
const FAINT = 0.02;

const SHAPES = ["circle", "square", "tall", "star"] as const;
type Shape = (typeof SHAPES)[number];

/** A closed outline, counter-clockwise (y up), in metres around the origin. */
function outline(shape: Shape): Vec2[] {
  return Array.from({ length: N }, (_, i) => {
    const a = (2 * Math.PI * i) / N;
    const c = Math.cos(a);
    const s = Math.sin(a);
    switch (shape) {
      case "circle":
        return { x: 0.9 * c, y: 0.9 * s };
      case "square": {
        const k = 0.85 / Math.max(Math.abs(c), Math.abs(s));
        return { x: k * c, y: k * s };
      }
      case "tall": {
        const k = 1 / Math.max(Math.abs(c) / 0.45, Math.abs(s) / 1.2);
        return { x: k * c, y: k * s };
      }
      case "star": {
        const r = 0.82 + 0.32 * Math.cos(5 * a);
        return { x: r * c, y: r * s };
      }
    }
  });
}

/** Ray-casting test: is p inside the polygon? */
function inside(poly: readonly Vec2[], p: Vec2): boolean {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i];
    const b = poly[j];
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) hit = !hit;
  }
  return hit;
}

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.03b — Gauss's law checked by adding up. In cross-section: a line of
 * charge running into the page, and a closed surface (also running into the
 * page) seen as an outline. The outline is thicker where more field crosses
 * it, with small arrows for the way it crosses; the readout adds it all up.
 * Every shape gives λ/ε₀ while the charge is inside, and zero once it is out.
 */
export function GaussianSurfacesScene() {
  const t = useTranslations("scenes.gaussianSurfaces");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: MAX_HEIGHT,
    minHeight: 220,
    initialWidth: 600,
    fullView: "fill",
  });
  const [shape, setShape] = useState<Shape>("circle");
  const [charge, setCharge] = useState<Vec2>({ x: 0, y: 0 });
  const dragging = useRef(false);

  const poly = useMemo(() => outline(shape), [shape]);
  // Field across each segment (E·n), and the total, per metre of depth.
  const { crossing, flux, peak } = useMemo(() => {
    const values: number[] = [];
    let total = 0;
    let max = 0;
    for (let i = 0; i < N; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % N];
      const mx = (a.x + b.x) / 2 - charge.x;
      const my = (a.y + b.y) / 2 - charge.y;
      // Outward normal of a counter-clockwise outline, times the segment length.
      const nx = b.y - a.y;
      const ny = -(b.x - a.x);
      const len = Math.hypot(nx, ny);
      const r = Math.max(1e-6, Math.hypot(mx, my));
      const e = fieldFromLineSymmetry(LAMBDA, r) / r; // |E|/r, so E = e·(mx, my)
      const en = (e * (mx * nx + my * ny)) / len;
      values.push(en);
      total += en * len;
      max = Math.max(max, Math.abs(en));
    }
    return { crossing: values, flux: total, peak: max };
  }, [poly, charge]);
  const enclosed = inside(poly, charge);
  const predicted = enclosed ? enclosedFlux(LAMBDA) : 0;

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const pxPerM = Math.min(width / VIEW_W, height / VIEW_H);
  const cx = width / 2;
  const cy = height / 2;
  const toPx = (p: Vec2) => ({ x: cx + p.x * pxPerM, y: cy - p.y * pxPerM });
  const chargePx = toPx(charge);
  const chargeR = Math.max(u(9), 0.08 * pxPerM);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (Math.hypot(px - chargePx.x, py - chargePx.y) <= chargeR + u(8)) return "charge";
    const m = { x: (px - cx) / pxPerM, y: (cy - py) / pxPerM };
    let best = Infinity;
    let at = 0;
    poly.forEach((p, i) => {
      const d = Math.hypot(p.x - m.x, p.y - m.y);
      if (d < best) {
        best = d;
        at = i;
      }
    });
    if (best * pxPerM <= u(10)) return crossing[at] >= 0 ? "outward" : "inward";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (k: string) => activeKey === k;

    // Faint radial field lines from the charge
    ctx.strokeStyle = hexToRgba(tokens.cyan, 0.22);
    ctx.lineWidth = 1;
    const far = Math.hypot(width, height);
    for (let k = 0; k < 24; k++) {
      const a = (k * Math.PI) / 12;
      ctx.beginPath();
      ctx.moveTo(chargePx.x + Math.cos(a) * chargeR, chargePx.y + Math.sin(a) * chargeR);
      ctx.lineTo(chargePx.x + Math.cos(a) * far, chargePx.y + Math.sin(a) * far);
      ctx.stroke();
    }

    // Outline, coloured by the field crossing it
    const focus = on("outward") || on("inward") || on("flux");
    for (let i = 0; i < N; i++) {
      const a = toPx(poly[i]);
      const b = toPx(poly[(i + 1) % N]);
      const v = crossing[i];
      const share = Math.min(1, Math.sqrt(Math.abs(v) / peak));
      const outward = v >= 0;
      const lit = !focus || on("flux") || on(outward ? "outward" : "inward");
      ctx.strokeStyle = hexToRgba(outward ? tokens.amber : tokens.blue, (0.25 + 0.75 * share) * (lit ? 1 : 0.3));
      ctx.lineWidth = u(1.5) + u(4) * share;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    // Which way the field crosses, along the normal; all arrows the same length.
    for (let k = 0; k < ARROWS; k++) {
      const i = Math.round(((k + 0.5) * N) / ARROWS);
      const v = crossing[i];
      if (Math.abs(v) < FAINT * peak) continue;
      const a = toPx(poly[i]);
      const b = toPx(poly[(i + 1) % N]);
      const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      // Outward normal of the counter-clockwise outline, with the canvas's y running down.
      const way = v >= 0 ? 1 : -1;
      const ox = ((a.y - b.y) / len) * way;
      const oy = ((b.x - a.x) / len) * way;
      const lit = !focus || on("flux") || on(v >= 0 ? "outward" : "inward");
      const color = hexToRgba(v >= 0 ? tokens.amber : tokens.blue, lit ? 1 : 0.3);
      drawArrow(ctx, a.x + ox * u(4), a.y + oy * u(4), a.x + ox * u(17), a.y + oy * u(17), color, u(1.5), u(6));
    }

    drawChargeGlyph(ctx, tokens, chargePx.x, chargePx.y, chargeR, 1, u(1.5));
    if (on("charge") || on("predicted")) drawFocusRing(ctx, chargePx.x, chargePx.y, chargeR + u(5), tokens.cyan, scale);
  });

  const moveCharge = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = ev.currentTarget.getBoundingClientRect();
    const x = (Math.min(Math.max(ev.clientX - rect.left, chargeR), width - chargeR) - cx) / pxPerM;
    const y = (cy - Math.min(Math.max(ev.clientY - rect.top, chargeR), height - chargeR)) / pxPerM;
    setCharge({ x, y });
  };

  const fmt = (v: number) => `${(Math.abs(v) < 0.05 ? 0 : v).toFixed(1).replace("-", "−")} N·m/C`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={`${SCENE_CANVAS_CLASS} cursor-grab`}
            style={{ width, height, touchAction: "pan-y" }}
            onPointerDown={(ev) => {
              dragging.current = true;
              ev.currentTarget.setPointerCapture(ev.pointerId);
              moveCharge(ev);
            }}
            onPointerMove={(ev) => dragging.current && moveCharge(ev)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("flux"), value: fmt(flux), color: "var(--color-amber)", guideKey: "flux" },
              { label: "λ_enc/ε₀", value: fmt(predicted), guideKey: "predicted" },
              { label: t("charge"), value: enclosed ? t("inside") : t("outside"), guideKey: "charge" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="shape">
            <span className="text-sm text-[var(--color-fg-2)]">{t("shape")}</span>
            {SHAPES.map((s) => (
              <Button key={s} active={shape === s} aria-pressed={shape === s} onClick={() => setShape(s)}>
                {t(`shapes.${s}`)}
              </Button>
            ))}
          </LinkedRow>
          <p className="m-0 text-[length:var(--figure-fs-11,11px)] text-[var(--color-fg-2)]">{t("hint")}</p>
        </SceneControlGroup>
      </div>
    </div>
  );
}
