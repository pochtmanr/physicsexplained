"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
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
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { electricFieldAtPoint } from "@/lib/physics/electric-field";
import { potentialAtPoint, potentialSlopeX, type Charge } from "@/lib/physics/electric-potential";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 520;
/** Half the length of line shown, m. */
const HALF = 1;
/** Size of each charge, C, and its distance from the centre, m (as in FIG.04b). */
const Q = 5e-9;
const X = 0.5;
/** The graphs stop at these values; near a charge both really grow without limit. */
const V_MAX = 520;
const E_MAX = 1600;
/** The cursor keeps this far from a charge, m. */
const GAP = 0.1;

const PAIRS = ["like", "opposite", "single"] as const;
type Pair = (typeof PAIRS)[number];
const SOURCES: Record<Pair, readonly Charge[]> = {
  like: [{ q: Q, x: -X, y: 0 }, { q: Q, x: X, y: 0 }],
  opposite: [{ q: Q, x: -X, y: 0 }, { q: -Q, x: X, y: 0 }],
  single: [{ q: Q, x: -X, y: 0 }],
};

/** Moves the cursor to `next`, stepping over the space right beside a charge. */
function moveCursor(next: number, prev: number, sources: readonly Charge[]): number {
  for (const s of sources) {
    if (Math.abs(next - s.x) < GAP - 1e-9) {
      return Math.round((s.x + (next > prev ? GAP : -GAP)) * 100) / 100;
    }
  }
  return next;
}

const minus = (s: string) => s.replace("-", "−");
const fmt = (v: number, unit: string) => `${Math.abs(v) < 0.5 ? "0" : minus(v.toFixed(0))} ${unit}`;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.04c — V along the line through one or two charges, above the field
 * component along the same line. One cursor runs through both; the tangent on
 * V has the slope whose negative is the field below.
 */
export function PotentialProfileScene() {
  const t = useTranslations("scenes.potentialProfile");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.9,
    maxHeight: MAX_HEIGHT,
    minHeight: 380,
    initialWidth: 560,
    fullView: "fill",
  });
  const [pair, setPair] = useState<Pair>("like");
  const [x, setX] = useState(-0.2);
  const dragging = useRef(false);

  const sources = SOURCES[pair];
  const v = potentialAtPoint(sources, { x, y: 0 });
  const slope = potentialSlopeX(sources, { x, y: 0 });
  const field = electricFieldAtPoint(sources, { x, y: 0 }).x;

  // ---- Layout: the line itself, then V, then E, then the x numbers ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const graphX = u(50);
  const graphW = width - graphX - u(16);
  const stripY = u(32);
  const stripH = u(50);
  const titleRow = u(18);
  const between = u(8);
  const tickRow = u(22);
  const graphH = (height - stripH - 2 * titleRow - between - tickRow) / 2;
  const vTop = stripH + titleRow;
  const eTop = vTop + graphH + between + titleRow;
  const toX = (xx: number) => graphX + ((xx + HALF) / (2 * HALF)) * graphW;
  const toV = (value: number) => vTop + graphH / 2 - (value / V_MAX) * (graphH / 2);
  const toE = (value: number) => eTop + graphH / 2 - (value / E_MAX) * (graphH / 2);
  const chargeR = u(9);
  const cursorX = toX(x);

  // Both curves, broken at the charges, with the values in physical units.
  const curves = useMemo(() => {
    const n = 800;
    const pieces: { x: number; v: number; e: number }[][] = [[]];
    for (let i = 0; i <= n; i++) {
      const xx = -HALF + (2 * HALF * i) / n;
      const prev = xx - (2 * HALF) / n;
      if (sources.some((s) => prev < s.x && xx >= s.x)) pieces.push([]);
      if (sources.some((s) => Math.abs(xx - s.x) < 1e-6)) continue;
      const p = { x: xx, y: 0 };
      pieces[pieces.length - 1].push({
        x: xx,
        v: potentialAtPoint(sources, p),
        e: electricFieldAtPoint(sources, p).x,
      });
    }
    return pieces;
  }, [sources]);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const near = u(9);
    if (py < stripH) {
      if (sources.some((s) => Math.hypot(px - toX(s.x), py - stripY) <= chargeR + near)) return "charges";
      return "position";
    }
    if (px < graphX || px > graphX + graphW) return null;
    if (py >= vTop - titleRow && py <= vTop + graphH) {
      return Math.hypot(px - cursorX, py - toV(v)) <= u(14) ? "slope" : "potential";
    }
    if (py >= eTop - titleRow && py <= eTop + graphH) return "field";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => activeKey === k;
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel };

    // ---- The line with its charges, and the field's direction at the cursor ----
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(graphX, stripY);
    ctx.lineTo(graphX + graphW, stripY);
    ctx.stroke();
    for (const s of sources) {
      drawChargeGlyph(ctx, tokens, toX(s.x), stripY, chargeR, s.q, u(1.5));
      if (on("charges")) drawFocusRing(ctx, toX(s.x), stripY, chargeR + u(4), tokens.cyan, scale);
    }

    // ---- Graphs ----
    const drawGraph = (
      top: number,
      title: string,
      max: number,
      toY: (value: number) => number,
      pick: (p: { v: number; e: number }) => number,
      color: string,
      focused: boolean,
      other: boolean,
      unit: string,
      valueAt: (xx: number) => number,
    ) => {
      const { ticks, step } = niceTicks(-max, max, graphH > u(180) ? 6 : 4);
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const tick of ticks) {
        if (tick === 0) continue;
        ctx.moveTo(graphX, toY(tick));
        ctx.lineTo(graphX + graphW, toY(tick));
      }
      for (const xx of [-0.5, 0, 0.5, 1]) {
        ctx.moveTo(toX(xx), top);
        ctx.lineTo(toX(xx), top + graphH);
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(graphX, top);
      ctx.lineTo(graphX, top + graphH);
      ctx.stroke();
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.moveTo(graphX, toY(0));
      ctx.lineTo(graphX + graphW, toY(0));
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.rect(graphX, top, graphW, graphH);
      ctx.clip();
      ctx.strokeStyle = tokens.axes;
      ctx.setLineDash([u(2), u(4)]);
      for (const s of sources) {
        ctx.beginPath();
        ctx.moveTo(toX(s.x), top);
        ctx.lineTo(toX(s.x), top + graphH);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(focused ? 3 : 2);
      ctx.globalAlpha = other ? 0.35 : 1;
      for (const piece of curves) {
        ctx.beginPath();
        piece.forEach((p, i) => {
          if (i === 0) ctx.moveTo(toX(p.x), toY(pick(p)));
          else ctx.lineTo(toX(p.x), toY(pick(p)));
        });
        ctx.stroke();
      }
      ctx.restore();

      drawLabel(ctx, title, graphX, top - titleRow / 2, {
        bounds, font: tokens.fontLabel, color: focused ? tokens.textBright : tokens.textDim, scale,
      });
      for (const tick of ticks) {
        drawLabel(ctx, minus(formatTick(tick, step)), graphX - u(6), toY(tick), { ...small, align: "right" });
      }

      // Measurement guidelines under the pointer
      if (pointer && !dragging.current && pointer.x >= graphX && pointer.x <= graphX + graphW && pointer.y >= top && pointer.y <= top + graphH) {
        const xx = ((pointer.x - graphX) / graphW) * 2 * HALF - HALF;
        const value = valueAt(xx);
        if (Math.abs(value) <= max) {
          const py = toY(value);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          ctx.beginPath();
          ctx.moveTo(graphX, py);
          ctx.lineTo(pointer.x, py);
          ctx.lineTo(pointer.x, top + graphH);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = tokens.bg1;
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(pointer.x, py, u(5), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          drawLabel(ctx, fmt(value, unit), graphX - u(4), py, {
            bounds, color, align: "right", font: tokens.fontHudSmall, plate: tokens.bg1, scale,
          });
          drawLabel(ctx, `${minus(xx.toFixed(2))} m`, pointer.x, top + graphH - u(3), {
            bounds, color: tokens.textBright, align: "center", baseline: "bottom",
            font: tokens.fontHudSmall, plate: tokens.bg1, scale,
          });
        }
      }
    };

    drawGraph(vTop, t("graphV"), V_MAX, toV, (p) => p.v, tokens.amber,
      on("potential") || on("slope"), on("field"), "V", (xx) => potentialAtPoint(sources, { x: xx, y: 0 }));
    drawGraph(eTop, t("graphE"), E_MAX, toE, (p) => p.e, tokens.cyan,
      on("field"), on("potential"), "V/m", (xx) => electricFieldAtPoint(sources, { x: xx, y: 0 }).x);

    // ---- Shared cursor ----
    const lit = on("position");
    ctx.strokeStyle = lit ? tokens.textBright : tokens.axes;
    ctx.lineWidth = lit ? u(1.5) : 1;
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(cursorX, stripY);
    ctx.lineTo(cursorX, eTop + graphH);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(cursorX, stripY, u(4), 0, Math.PI * 2);
    ctx.fill();
    if (Math.abs(field) >= 0.5) {
      const dir = Math.sign(field);
      const y = u(12);
      drawArrow(ctx, cursorX - dir * u(13), y, cursorX + dir * u(13), y, tokens.cyan, u(on("field") ? 2.6 : 1.8), u(8));
      // Past the tip, or past the tail where the tip is at the edge
      const side = cursorX + dir * u(21) > width - u(8) ? -dir : dir;
      drawLabel(ctx, "E", cursorX + side * u(21), y, {
        bounds, color: tokens.cyan, font: tokens.fontLabel, align: "center", scale,
      });
    }

    // Tangent on V: slope in pixels from the slope in V/m.
    ctx.save();
    ctx.beginPath();
    ctx.rect(graphX, vTop, graphW, graphH);
    ctx.clip();
    const run = graphW / (2 * HALF);
    const rise = -slope * (graphH / (2 * V_MAX));
    const len = Math.hypot(run, rise);
    const reach = u(on("slope") ? 56 : 42);
    const tx = (run / len) * reach;
    const ty = (rise / len) * reach;
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("slope") ? 2.6 : 1.8);
    ctx.beginPath();
    ctx.moveTo(cursorX - tx, toV(v) - ty);
    ctx.lineTo(cursorX + tx, toV(v) + ty);
    ctx.stroke();
    if (on("slope")) {
      // The step along the line and the step in V whose ratio is the slope
      ctx.strokeStyle = hexToRgba(tokens.textBright, 0.7);
      ctx.lineWidth = u(1.2);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(cursorX - tx, toV(v) - ty);
      ctx.lineTo(cursorX + tx, toV(v) - ty);
      ctx.lineTo(cursorX + tx, toV(v) + ty);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(cursorX, toV(v), u(4.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Dot on E; hollow at the edge when the value is off the graph.
    const inside = Math.abs(field) <= E_MAX;
    const ey = toE(Math.max(-E_MAX, Math.min(E_MAX, field)));
    ctx.fillStyle = inside ? tokens.cyan : tokens.bg1;
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(1.8);
    ctx.beginPath();
    ctx.arc(cursorX, ey, u(4.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // ---- Numbers along the line ----
    const tickY = eTop + graphH + tickRow / 2 + u(2);
    for (const xx of [-1, -0.5, 0, 0.5, 1]) {
      drawLabel(ctx, minus(String(xx)), toX(xx), tickY, { ...small, align: "center" });
    }
    drawLabel(ctx, "x (m)", graphX - u(12), tickY, { ...small, align: "right" });
  });

  const dragTo = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const px = ev.clientX - ev.currentTarget.getBoundingClientRect().left;
    const raw = ((px - graphX) / graphW) * 2 * HALF - HALF;
    const next = Math.round(Math.max(-HALF, Math.min(HALF, raw)) * 100) / 100;
    setX((prev) => moveCursor(next, prev, sources));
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
              dragTo(ev);
            }}
            onPointerMove={(ev) => dragging.current && dragTo(ev)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "V", value: fmt(v, "V"), color: "var(--color-amber)", guideKey: "potential" },
              { label: t("slope"), value: fmt(slope, "V/m"), guideKey: "slope" },
              { label: <>E<sub>x</sub></>, value: fmt(field, "V/m"), color: "var(--color-cyan)", guideKey: "field" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="charges">
            <span className="text-sm text-[var(--color-fg-2)]">{t("charges")}</span>
            {PAIRS.map((p) => (
              <Button
                key={p}
                active={pair === p}
                aria-pressed={pair === p}
                onClick={() => {
                  setPair(p);
                  setX((prev) => moveCursor(prev, prev, SOURCES[p]));
                }}
              >
                {t(`pairs.${p}`)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label="x"
            ariaLabel={t("position")}
            guideKey="position"
            value={x}
            min={-HALF}
            max={HALF}
            step={0.01}
            onChange={(next) => setX((prev) => moveCursor(next, prev, sources))}
            display={`${minus(x.toFixed(2))} m`}
          />
          <p className="m-0 text-[length:var(--figure-fs-11,11px)] text-[var(--color-fg-2)]">{t("hint")}</p>
        </SceneControlGroup>
      </div>
    </div>
  );
}
