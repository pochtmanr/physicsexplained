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
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { electricFieldAtPoint, type Charge } from "@/lib/physics/electric-field";
import { alongPolyline, traceFieldLine, visiblePrefix } from "@/lib/physics/field-lines";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 380;
/** Metres the view always shows across and up. */
const VIEW_W = 6.4;
const VIEW_H = 4;
/** Each charge, C. */
const Q = 1e-9;
/** Lines leaving the positive charge, and as many arriving at the negative one. */
const N_LINES = 16;
/** Metres from a charge where its lines start or end, and from the centre where tracing stops. */
const SEED = 0.1;
const FAR = 12;

/**
 * FIG.02b — the field lines of a dipole: every line that leaves the positive
 * charge returns to the negative one, some of them far outside the view, except
 * the line along the axis, which never comes back. A probe, moved by tap or drag, reads the
 * field at one point; |E|·r³ settles far away, where the field falls as 1/r³.
 */
export function FieldLinesDipoleScene() {
  const t = useTranslations("scenes.fieldLinesDipole");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: MAX_HEIGHT,
    minHeight: 220,
    initialWidth: 640,
    fullView: "fill",
  });
  const [separation, setSeparation] = useState(2); // m
  const [probe, setProbe] = useState({ x: 2.2, y: 1.3 });
  const dragging = useRef(false);

  const sources = useMemo<Charge[]>(
    () => [
      { q: Q, x: -separation / 2, y: 0 },
      { q: -Q, x: separation / 2, y: 0 },
    ],
    [separation],
  );
  const lines = useMemo(() => {
    const minus = sources[1];
    return Array.from({ length: N_LINES }, (_, i) => {
      const a = (i / N_LINES) * 2 * Math.PI;
      const points = traceFieldLine(
        (p) => electricFieldAtPoint(sources, p),
        { x: sources[0].x + SEED * Math.cos(a), y: SEED * Math.sin(a) },
        1,
        {
          step: 0.03,
          maxSteps: 1500,
          stop: (p) => Math.hypot(p.x - minus.x, p.y - minus.y) < SEED || Math.hypot(p.x, p.y) > FAR,
        },
      );
      const prefix = visiblePrefix(points, VIEW_W / 2, VIEW_H / 2);
      const end = points[points.length - 1];
      return {
        points,
        prefix,
        leaves: prefix.length < points.length,
        returns: Math.hypot(end.x - minus.x, end.y - minus.y) < SEED,
      };
    });
  }, [sources]);

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const pxPerM = Math.min(width / VIEW_W, height / VIEW_H);
  const objectScale = Math.min(2, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;
  const cx = width / 2;
  const cy = height / 2;
  const toPx = (x: number, y: number) => ({ x: cx + x * pxPerM, y: cy - y * pxPerM });
  const chargeR = o(12);
  const plus = toPx(-separation / 2, 0);
  const minus = toPx(separation / 2, 0);
  const probePx = toPx(probe.x, probe.y);

  const e = electricFieldAtPoint(sources, probe);
  const eMag = Math.hypot(e.x, e.y);
  const r = Math.hypot(probe.x, probe.y);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(9);
    if (Math.hypot(px - probePx.x, py - probePx.y) <= u(8) + near) return "probe";
    if (Math.hypot(px - plus.x, py - plus.y) <= chargeR + near) return "plus";
    if (Math.hypot(px - minus.x, py - minus.y) <= chargeR + near) return "minus";
    return "lines";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (k: string) => activeKey === k;
    const color = hexToRgba(tokens.cyan, on("lines") ? 0.95 : on("probe") || on("field") ? 0.4 : 0.6);

    const stroke = (points: readonly { x: number; y: number }[], mirror: 1 | -1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = on("lines") ? u(1.8) : u(1.2);
      ctx.beginPath();
      points.forEach((p, i) => {
        const q = toPx(mirror * p.x, p.y);
        if (i === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
      });
      ctx.stroke();
    };
    /** Arrowhead halfway along `points`; on the mirrored half the field runs the other way along the line. */
    const head = (points: readonly { x: number; y: number }[], mirror: 1 | -1) => {
      const mid = alongPolyline(points, 0.5);
      if (!mid) return;
      const a = toPx(mirror * mid.at.x, mid.at.y);
      const size = u(7);
      const dx = (mid.dir.x * size) / 2;
      const dy = (-mirror * mid.dir.y * size) / 2;
      drawArrow(ctx, a.x - dx, a.y - dy, a.x + dx, a.y + dy, color, u(1.2), size);
    };
    for (const { points, prefix, leaves, returns } of lines) {
      stroke(points, 1);
      head(prefix, 1);
      // The picture is its own mirror image: a line that leaves the view on
      // one side comes back in on the other, toward the negative charge.
      if (!returns) stroke(points, -1);
      if (leaves) head(prefix, -1);
    }

    // The separation d, when its slider or the moment is pointed at.
    if (on("separation") || on("moment")) {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(2);
      ctx.setLineDash([u(4), u(4)]);
      ctx.beginPath();
      ctx.moveTo(plus.x, plus.y + chargeR + u(10));
      ctx.lineTo(minus.x, minus.y + chargeR + u(10));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    drawChargeGlyph(ctx, tokens, plus.x, plus.y, chargeR, 1, u(1.5));
    drawChargeGlyph(ctx, tokens, minus.x, minus.y, chargeR, -1, u(1.5));
    if (on("plus") || on("moment")) drawFocusRing(ctx, plus.x, plus.y, chargeR + u(5), tokens.cyan, scale);
    if (on("minus") || on("moment")) drawFocusRing(ctx, minus.x, minus.y, chargeR + u(5), tokens.cyan, scale);

    // Probe: its distance from the centre and the field's direction.
    ctx.strokeStyle = on("distance") ? tokens.amber : hexToRgba(tokens.amber, 0.45);
    ctx.lineWidth = on("distance") ? u(2) : 1;
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(probePx.x, probePx.y);
    ctx.stroke();
    ctx.setLineDash([]);
    if (eMag > 0) {
      const len = o(30);
      drawArrow(ctx, probePx.x, probePx.y, probePx.x + (e.x / eMag) * len, probePx.y - (e.y / eMag) * len,
        tokens.amber, on("field") ? u(3) : u(2), u(8));
    }
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(probePx.x, probePx.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (on("probe") || on("field") || on("cube")) drawFocusRing(ctx, probePx.x, probePx.y, u(11), tokens.cyan, scale);
  });

  const moveProbe = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = ev.currentTarget.getBoundingClientRect();
    const px = Math.min(Math.max(ev.clientX - rect.left, u(6)), width - u(6));
    const py = Math.min(Math.max(ev.clientY - rect.top, u(6)), height - u(6));
    const x = (px - cx) / pxPerM;
    const y = (cy - py) / pxPerM;
    if (sources.every((s) => Math.hypot(x - s.x, y - s.y) * pxPerM > chargeR)) setProbe({ x, y });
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
            onPointerDown={(ev) => {
              dragging.current = true;
              ev.currentTarget.setPointerCapture(ev.pointerId);
              moveProbe(ev);
            }}
            onPointerMove={(ev) => dragging.current && moveProbe(ev)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("field"), value: formatSi(eMag, "N/C"), color: "var(--color-amber)", guideKey: "field" },
              { label: t("distance"), value: `${r.toFixed(2)} m`, guideKey: "distance" },
              { label: "|E|·r³", value: formatSi(eMag * r ** 3, "N·m³/C"), guideKey: "cube" },
              { label: "p = q·d", value: formatSi(Q * separation, "C·m"), guideKey: "moment" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="d"
            ariaLabel={t("separation")}
            guideKey="separation"
            value={separation}
            min={0.6}
            max={2.4}
            step={0.05}
            onChange={setSeparation}
            display={`${separation.toFixed(2)} m`}
          />
          <p className="m-0 text-[length:var(--figure-fs-11,11px)] text-[var(--color-fg-2)]">{t("hint")}</p>
        </SceneControlGroup>
      </div>
    </div>
  );
}
