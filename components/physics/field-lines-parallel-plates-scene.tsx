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
  drawFocusRing,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { stripLineSeeds, stripsField, type ChargedStrip } from "@/lib/physics/charged-strip";
import { EPSILON_0 } from "@/lib/physics/constants";
import { alongPolyline, traceFieldLine, visiblePrefix } from "@/lib/physics/field-lines";
import type { Vec2 } from "@/lib/physics/coulomb";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 360;
/** Metres the view always shows across and up. */
const VIEW_W = 8;
const VIEW_H = 4.4;
/** Plate width, m. */
const L = 4;
/** Surface charge, chosen so an ideal (infinite) capacitor has E = 1000 N/C. */
const SIGMA = 1000 * EPSILON_0;
const IDEAL = SIGMA / EPSILON_0;
/** Lines leaving the positive plate, from both faces, each for the same share of its flux. */
const N_LINES = 20;
/** Metres off a plate where its lines start. */
const SEED = 0.03;
/** Tracing stops this far from the centre, m. */
const FAR = 10;
/** Height above the top plate where the outside field is read, m. */
const OUTSIDE = 0.6;

/**
 * FIG.02c — a parallel-plate capacitor in cross-section, plates of width 4 m
 * running far into the page. The field is computed exactly for two finite
 * charged strips, so the fringing at the edges is real, not drawn by hand.
 * Readouts compare the field in the middle with the ideal σ/ε₀ and show what
 * leaks outside as the gap widens. Every line stands for the same flux, and the
 * field has no component into the page, so here the spacing of the lines on
 * the page does follow the strength of the field.
 */
export function FieldLinesParallelPlatesScene() {
  const t = useTranslations("scenes.fieldLinesParallelPlates");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: MAX_HEIGHT,
    minHeight: 200,
    initialWidth: 640,
    fullView: "fill",
  });
  const [gap, setGap] = useState(1); // m

  const strips = useMemo<ChargedStrip[]>(
    () => [
      { x1: -L / 2, x2: L / 2, y0: gap / 2, sigma: SIGMA },
      { x1: -L / 2, x2: L / 2, y0: -gap / 2, sigma: -SIGMA },
    ],
    [gap],
  );
  const lines = useMemo(() => {
    const field = (p: Vec2) => stripsField(strips, p);
    const lower = -gap / 2;
    const landed = (p: Vec2) => Math.abs(p.x) <= L / 2 && Math.abs(p.y - lower) < 0.02;
    const opts = { step: 0.025, maxSteps: 2000, stop: (p: Vec2) => landed(p) || Math.hypot(p.x, p.y) > FAR };
    return stripLineSeeds(strips[0], [strips[1]], N_LINES, SEED).map(({ point, side }) => {
      const points = traceFieldLine(field, point, 1, opts);
      const prefix = visiblePrefix(points, VIEW_W / 2, VIEW_H / 2);
      return {
        points,
        prefix,
        edge: side === 1 || Math.abs(point.x) > L / 2 - 0.5,
        leaves: prefix.length < points.length,
        returns: landed(points[points.length - 1]),
      };
    });
  }, [strips, gap]);

  const centreField = Math.hypot(...Object.values(stripsField(strips, { x: 0, y: 0 })));
  const outsideField = Math.hypot(...Object.values(stripsField(strips, { x: 0, y: gap / 2 + OUTSIDE })));

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const pxPerM = Math.min(width / VIEW_W, height / VIEW_H);
  const cx = width / 2;
  const cy = height / 2;
  const toPx = (x: number, y: number) => ({ x: cx + x * pxPerM, y: cy - y * pxPerM });
  const plateH = Math.max(u(4), 0.06 * pxPerM);
  const top = toPx(-L / 2, gap / 2);
  const bottom = toPx(-L / 2, -gap / 2);
  const centre = toPx(0, 0);
  const outside = toPx(0, gap / 2 + OUTSIDE);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(9);
    if (Math.hypot(px - centre.x, py - centre.y) <= u(6) + near) return "centre";
    if (Math.hypot(px - outside.x, py - outside.y) <= u(6) + near) return "outside";
    const onPlate = (y: number) => Math.abs(py - y) <= plateH / 2 + near && Math.abs(px - cx) <= (L / 2) * pxPerM + near;
    if (onPlate(top.y) || onPlate(bottom.y)) return "plates";
    if (Math.abs(Math.abs(px - cx) - (L / 2) * pxPerM) <= 0.45 * pxPerM) return "fringe";
    return "lines";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (k: string) => activeKey === k;

    lines.forEach(({ points, prefix, edge, leaves, returns }) => {
      const bright = on("lines") || (on("fringe") && edge);
      const dim = on("fringe") && !edge;
      const color = hexToRgba(tokens.cyan, bright ? 0.95 : dim ? 0.25 : 0.6);
      // `mirror` −1 draws the same line upside down: the picture is its own
      // mirror image, so a line that leaves the view comes back in below.
      const stroke = (mirror: 1 | -1) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = bright ? u(1.8) : u(1.2);
        ctx.beginPath();
        points.forEach((p, k) => {
          const q = toPx(p.x, mirror * p.y);
          if (k === 0) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        });
        ctx.stroke();
      };
      const arrowhead = (mirror: 1 | -1) => {
        const mid = alongPolyline(prefix, 0.5);
        if (!mid) return;
        const a = toPx(mid.at.x, mirror * mid.at.y);
        const size = u(6);
        const dx = (mirror * mid.dir.x * size) / 2;
        const dy = (-mid.dir.y * size) / 2;
        drawArrow(ctx, a.x - dx, a.y - dy, a.x + dx, a.y + dy, color, u(1.2), size);
      };
      stroke(1);
      arrowhead(1);
      if (!returns) stroke(-1);
      if (leaves) arrowhead(-1);
    });

    // Plates
    const plateW = L * pxPerM;
    for (const [y, color, positive] of [[top.y, tokens.red, true], [bottom.y, tokens.blue, false]] as const) {
      ctx.fillStyle = hexToRgba(color, on("plates") ? 0.75 : 0.45);
      ctx.strokeStyle = color;
      ctx.lineWidth = on("plates") ? u(2) : u(1.2);
      ctx.fillRect(cx - plateW / 2, y - plateH / 2, plateW, plateH);
      ctx.strokeRect(cx - plateW / 2, y - plateH / 2, plateW, plateH);
      // Signs along the plate, outside it
      ctx.strokeStyle = color;
      ctx.lineWidth = u(1.5);
      const arm = u(4);
      const sy = positive ? y - plateH / 2 - u(9) : y + plateH / 2 + u(9);
      for (let k = 0; k < 5; k++) {
        const sx = cx - plateW / 2 + ((k + 0.5) * plateW) / 5;
        // A field line from the back of the plate may run behind the sign.
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(sx, sy, u(6), 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(sx - arm, sy);
        ctx.lineTo(sx + arm, sy);
        if (positive) {
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
        }
        ctx.stroke();
      }
    }

    // Where the two readouts are taken
    for (const [p, key] of [[centre, "centre"], [outside, "outside"]] as const) {
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(p.x, p.y, u(4), 0, Math.PI * 2);
      ctx.fill();
      if (on(key)) drawFocusRing(ctx, p.x, p.y, u(10), tokens.cyan, scale);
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
              { label: t("centre"), value: formatSi(centreField, "N/C"), color: "var(--color-amber)", guideKey: "centre" },
              { label: t("ideal"), value: `${Math.round((100 * centreField) / IDEAL)}%`, guideKey: "ideal" },
              { label: t("outside"), value: formatSi(outsideField, "N/C"), guideKey: "outside" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="d"
            ariaLabel={t("gap")}
            guideKey="gap"
            value={gap}
            min={0.4}
            max={2}
            step={0.05}
            onChange={setGap}
            display={`${gap.toFixed(2)} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
