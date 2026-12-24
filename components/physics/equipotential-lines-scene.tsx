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
  drawContour,
  drawFocusRing,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { electricFieldAtPoint } from "@/lib/physics/electric-field";
import { potentialAtPoint, type Charge, type Vec2 } from "@/lib/physics/electric-potential";
import { alongPolyline, traceFieldLine } from "@/lib/physics/field-lines";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 420;
/** Metres the view always shows across and up. */
const VIEW_W = 3;
const VIEW_H = 2;
/** The dipole: ±5 nC at x = ∓0.45 m. */
const Q = 5e-9;
const X = 0.45;
/** Equipotentials every STEP volts, out to ±MAX. */
const STEP = 25;
const MAX = 250;
const N_LINES = 16;
/** Distance of an arrowhead from the end of a long line, m. */
const ARROW_AT = 0.7;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

const SOURCES: Charge[] = [
  { q: Q, x: -X, y: 0 },
  { q: -Q, x: X, y: 0 },
];

/**
 * FIG.04d — a dipole's equipotentials, evenly spaced in voltage, and its
 * field lines. Where they meet they cross at right angles, and where the
 * equipotentials crowd together the field is strong. A probe reads V and |E|,
 * and the distance to the next equipotential along the field.
 */
export function EquipotentialLinesScene() {
  const t = useTranslations("scenes.equipotentialLines");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: MAX_HEIGHT,
    minHeight: 240,
    initialWidth: 640,
    fullView: "fill",
  });
  const [showLines, setShowLines] = useState(true);
  const [showEquis, setShowEquis] = useState(true);
  const [probe, setProbe] = useState<Vec2>({ x: 0, y: 0.5 });
  const dragging = useRef(false);

  const lines = useMemo(() => {
    const seed = 0.06;
    const traced = Array.from({ length: N_LINES }, (_, i) => {
      const a = ((i + 0.5) / N_LINES) * 2 * Math.PI;
      return traceFieldLine(
        (p) => electricFieldAtPoint(SOURCES, p),
        { x: -X + seed * Math.cos(a), y: seed * Math.sin(a) },
        1,
        {
          step: 0.015,
          maxSteps: 3000,
          stop: (p) => Math.hypot(p.x - X, p.y) < seed || Math.abs(p.x) > 6 || Math.abs(p.y) > 6,
        },
      );
    });
    // A line that leaves the traced region returns to the negative charge from
    // far away. The field is its own mirror image, so its last stretch is the
    // first one reflected and run backwards; both charges then carry N_LINES.
    const returning = traced
      .filter((line) => {
        const end = line[line.length - 1];
        return Math.hypot(end.x - X, end.y) > 2 * seed;
      })
      .map((line) => line.map((p) => ({ x: -p.x, y: p.y })).reverse());
    return [...traced, ...returning];
  }, []);

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const pxPerM = Math.min(width / VIEW_W, height / VIEW_H);
  const cx = width / 2;
  const cy = height / 2;
  const toPx = (p: Vec2) => ({ x: cx + p.x * pxPerM, y: cy - p.y * pxPerM });
  const chargeR = Math.max(u(9), 0.05 * pxPerM);

  // Potential samples over the visible area, for the contours.
  const contour = useMemo(() => {
    const cols = Math.max(40, Math.round(width / 5));
    const rows = Math.max(30, Math.round(height / 5));
    const samples = new Float64Array(cols * rows);
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = ((i / (cols - 1)) * width - cx) / pxPerM;
        const y = (cy - (j / (rows - 1)) * height) / pxPerM;
        const v = potentialAtPoint(SOURCES, { x, y });
        samples[j * cols + i] = Number.isFinite(v) ? v : Math.sign(v) * 1e6;
      }
    }
    return { samples, cols, rows };
  }, [width, height, cx, cy, pxPerM]);

  const v = potentialAtPoint(SOURCES, probe);
  const e = electricFieldAtPoint(SOURCES, probe);
  const eMag = Math.hypot(e.x, e.y);
  const gap = STEP / eMag; // metres to the next equipotential, along the field
  const probePx = toPx(probe);
  const plus = toPx(SOURCES[0]);
  const minus = toPx(SOURCES[1]);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(8);
    if (Math.hypot(px - probePx.x, py - probePx.y) <= u(7) + near) return "probe";
    if (Math.hypot(px - plus.x, py - plus.y) <= chargeR + near) return "plus";
    if (Math.hypot(px - minus.x, py - minus.y) <= chargeR + near) return "minus";
    if (showEquis && Math.abs(px - cx) <= near) return "zero";
    return showEquis ? "equipotentials" : showLines ? "lines" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (k: string) => activeKey === k;

    if (showEquis) {
      const { samples, cols, rows } = contour;
      const at = (i: number, j: number) => ({ x: (i / (cols - 1)) * width, y: (j / (rows - 1)) * height });
      for (let level = -MAX; level <= MAX; level += STEP) {
        const zero = level === 0;
        const lit = zero ? on("zero") : on("equipotentials");
        const color = zero ? tokens.textBright : level > 0 ? tokens.red : tokens.blue;
        ctx.strokeStyle = hexToRgba(color, lit ? 0.95 : zero ? 0.5 : 0.55);
        ctx.lineWidth = lit ? u(1.8) : u(1.1);
        if (zero) ctx.setLineDash([u(4), u(4)]);
        drawContour(ctx, samples, cols, rows, level, at);
        ctx.setLineDash([]);
      }
    }

    if (showLines) {
      const color = hexToRgba(tokens.cyan, on("lines") ? 0.95 : 0.6);
      for (const line of lines) {
        ctx.strokeStyle = color;
        ctx.lineWidth = on("lines") ? u(1.8) : u(1.1);
        ctx.beginPath();
        line.forEach((p, i) => {
          const q = toPx(p);
          if (i === 0) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        });
        ctx.stroke();
        // One arrow in the middle of a short line; on a long one, an arrow near
        // each end, where the drawing still shows it.
        const length = line.reduce(
          (sum, p, i) => (i === 0 ? 0 : sum + Math.hypot(p.x - line[i - 1].x, p.y - line[i - 1].y)), 0);
        const f = Math.min(0.5, ARROW_AT / length);
        for (const mid of (f === 0.5 ? [f] : [f, 1 - f]).map((at) => alongPolyline(line, at))) {
          if (!mid) continue;
          const a = toPx(mid.at);
          const head = u(7);
          drawArrow(ctx, a.x - (mid.dir.x * head) / 2, a.y + (mid.dir.y * head) / 2,
            a.x + (mid.dir.x * head) / 2, a.y - (mid.dir.y * head) / 2, color, u(1.1), head);
        }
      }
    }

    drawChargeGlyph(ctx, tokens, plus.x, plus.y, chargeR, 1, u(1.5));
    drawChargeGlyph(ctx, tokens, minus.x, minus.y, chargeR, -1, u(1.5));
    if (on("plus")) drawFocusRing(ctx, plus.x, plus.y, chargeR + u(5), tokens.cyan, scale);
    if (on("minus")) drawFocusRing(ctx, minus.x, minus.y, chargeR + u(5), tokens.cyan, scale);

    // Probe: E along the field, and the equipotential through it at right angles.
    const ux = e.x / eMag;
    const uy = e.y / eMag;
    const len = u(34);
    const tick = u(16);
    ctx.strokeStyle = hexToRgba(tokens.textBright, on("right") ? 1 : 0.8);
    ctx.lineWidth = on("right") ? u(2) : u(1.4);
    ctx.beginPath();
    ctx.moveTo(probePx.x - uy * tick, probePx.y - ux * tick);
    ctx.lineTo(probePx.x + uy * tick, probePx.y + ux * tick);
    ctx.stroke();
    const gapPx = Math.min(gap * pxPerM, u(80));
    if (on("gap")) {
      ctx.strokeStyle = tokens.amber;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(probePx.x, probePx.y);
      ctx.lineTo(probePx.x + ux * gapPx, probePx.y - uy * gapPx);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    drawArrow(ctx, probePx.x, probePx.y, probePx.x + ux * len, probePx.y - uy * len, tokens.amber, u(2), u(9));
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(probePx.x, probePx.y, u(4.5), 0, Math.PI * 2);
    ctx.fill();
    if (on("probe") || on("potential") || on("field")) {
      drawFocusRing(ctx, probePx.x, probePx.y, u(10), tokens.amber, scale);
    }
  });

  const moveProbe = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = ev.currentTarget.getBoundingClientRect();
    const p = {
      x: (Math.min(Math.max(ev.clientX - rect.left, u(6)), width - u(6)) - cx) / pxPerM,
      y: (cy - Math.min(Math.max(ev.clientY - rect.top, u(6)), height - u(6))) / pxPerM,
    };
    for (const s of SOURCES) if (Math.hypot(p.x - s.x, p.y - s.y) < 0.07) return;
    setProbe(p);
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
              {
                label: "V",
                value: `${Math.abs(v) < 0.5 ? "0" : v.toFixed(0).replace("-", "−")} V`,
                guideKey: "potential",
              },
              { label: "|E|", value: formatSi(eMag, "V/m"), color: "var(--color-amber)", guideKey: "field" },
              { label: t("gap"), value: gap < 10 ? formatSi(gap, "m") : "—", guideKey: "gap" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="layers">
            <span className="text-sm text-[var(--color-fg-2)]">{t("layers")}</span>
            <Button active={showLines} aria-pressed={showLines} onClick={() => setShowLines((s) => !s)}>
              {t("showLines")}
            </Button>
            <Button active={showEquis} aria-pressed={showEquis} onClick={() => setShowEquis((s) => !s)}>
              {t("showEquis")}
            </Button>
          </LinkedRow>
          <p className="m-0 text-[length:var(--figure-fs-11,11px)] text-[var(--color-fg-2)]">{t("hint")}</p>
        </SceneControlGroup>
      </div>
    </div>
  );
}
