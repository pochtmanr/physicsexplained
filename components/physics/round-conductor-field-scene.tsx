"use client";

import { useEffect, useRef, useState } from "react";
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
import { wireFieldByAmpere } from "@/lib/physics/electromagnetism/ampere";
import {
  ROUND_CONDUCTORS,
  enclosedCurrent,
  peakField,
  roundConductorField,
  type RoundConductor,
} from "@/lib/physics/electromagnetism/ampere-loops";
import { LinkedRow, drawWireEnd, drawingAndGraph, inPanel, signed } from "./ampere-figure-kit";

const KINDS: readonly RoundConductor[] = ["wire", "tube", "coax"];
/** Largest circle, mm. It is also the end of the distance axis. */
const R_MAX = 10;
const MAX_CURRENT = 15;
/** Points on the curve. A multiple of 10 puts one on every edge of the metal. */
const STEPS = 400;

/**
 * The field in and around a round conductor from Ampère's law: draw a circle
 * of radius r, count the current inside it, divide by the circumference.
 */
export function RoundConductorFieldScene() {
  const t = useTranslations("scenes.roundConductorField");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 420,
    minHeight: 400,
    initialWidth: 640,
    fullView: "fill",
  });
  const [kind, setKind] = useState<RoundConductor>("wire");
  const [mm, setMm] = useState(2);
  const [current, setCurrent] = useState(10);

  const conductors = ROUND_CONDUCTORS[kind];
  const inside = enclosedCurrent(conductors, current, mm / 1000);
  const milli = (r: number) => roundConductorField(conductors, current, r / 1000) * 1000;
  /** The same current in a wire of no thickness, mT at r mm. */
  const thinWire = (r: number) => (r > 0 ? wireFieldByAmpere(current, r / 1000) * 1000 : Infinity);
  const field = milli(mm);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const { drawing, graph } = drawingAndGraph(width, height, tokens.scale, { down: 0.52 });
  const centre = { x: drawing.x + drawing.w / 2, y: drawing.y + drawing.h / 2 };
  const k = (Math.min(drawing.w, drawing.h) / 2 - u(10)) / R_MAX;
  const plot = {
    left: graph.x + u(40),
    right: graph.x + graph.w - u(16),
    top: graph.y + u(26),
    bottom: graph.y + graph.h - u(40),
  };
  const top = peakField(conductors, MAX_CURRENT) * 1000 * 1.08;
  const toX = (r: number) => plot.left + (r / R_MAX) * (plot.right - plot.left);
  const toY = (b: number) => plot.bottom - (b / top) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) {
      const at = ((x - plot.left) / (plot.right - plot.left)) * R_MAX;
      const toThin = Math.abs(y - toY(thinWire(at)));
      return toThin <= u(8) && toThin < Math.abs(y - toY(milli(at))) - u(2) ? "thin" : "field";
    }
    if (!inPanel(drawing, x, y)) return null;
    const r = Math.hypot(x - centre.x, y - centre.y) / k;
    if (Math.abs(r - mm) * k <= u(8)) return "around";
    return r < mm ? "enclosed" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const ring = (inner: number, outer: number) => {
      ctx.beginPath();
      ctx.arc(centre.x, centre.y, outer * k, 0, Math.PI * 2);
      if (inner > 0) {
        ctx.moveTo(centre.x + inner * k, centre.y);
        ctx.arc(centre.x, centre.y, inner * k, 0, Math.PI * 2, true);
      }
    };
    const metal = { "1": tokens.magenta, "-1": tokens.blue } as const;

    // ---- Cross-section ----
    for (const c of conductors) {
      const inner = c.inner * 1000;
      const outer = c.outer * 1000;
      const color = metal[`${c.share}`];
      ring(inner, outer);
      ctx.fillStyle = hexToRgba(color, 0.14);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(color, 0.7);
      ctx.lineWidth = u(1);
      ctx.stroke();
      // The part of the metal inside the circle
      if (mm > inner) {
        ring(inner, Math.min(mm, outer));
        ctx.fillStyle = hexToRgba(color, on("enclosed") ? 0.6 : 0.38);
        ctx.fill();
      }
      // Current coming out of the page or going in
      const middle = inner === 0 ? 0 : (inner + outer) / 2;
      const count = inner === 0 ? 1 : 8;
      for (let i = 0; i < count; i++) {
        const a = ((i + 0.5) / count) * 2 * Math.PI;
        const x = centre.x + middle * k * Math.cos(a);
        const y = centre.y + middle * k * Math.sin(a);
        drawWireEnd(ctx, x, y, Math.min(u(5), (outer - middle) * k * 0.8), current * c.share, color, tokens.bg, u(1.25));
      }
    }

    // ---- The circle, and the field along it ----
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("around") || on("radius") ? 3 : 2);
    ctx.setLineDash([u(6), u(4)]);
    ctx.beginPath();
    ctx.arc(centre.x, centre.y, mm * k, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    if (field > 1e-9) {
      const len = u(10) + u(24) * Math.min(1, field / top);
      const count = mm * k < u(14) ? 2 : mm * k < u(26) ? 4 : 8;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * 2 * Math.PI;
        const x = centre.x + mm * k * Math.cos(a);
        const y = centre.y - mm * k * Math.sin(a);
        // Counter-clockwise around current that comes out of the page
        const dx = (-Math.sin(a) * len) / 2;
        const dy = (-Math.cos(a) * len) / 2;
        drawArrow(ctx, x - dx, y - dy, x + dx, y + dy, tokens.cyan, u(on("field") ? 2.75 : 2), u(6.5));
      }
    }

    // ---- Graph ----
    for (const c of conductors) {
      ctx.fillStyle = hexToRgba(metal[`${c.share}`], 0.14);
      ctx.fillRect(toX(c.inner * 1000), plot.top, toX(c.outer * 1000) - toX(c.inner * 1000), plot.bottom - plot.top);
    }
    const { ticks, step } = niceTicks(0, top, 4);
    ctx.lineWidth = 1;
    for (const v of ticks) {
      ctx.strokeStyle = v === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.3);
      line(plot.left, toY(v), plot.right, toY(v));
      drawLabel(ctx, formatTick(v, step), plot.left - u(6), toY(v), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    for (let r = 0; r <= R_MAX; r += 2) {
      line(toX(r), plot.bottom, toX(r), plot.bottom + u(4));
      drawLabel(ctx, String(r), toX(r), plot.bottom + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, t("fieldAxis"), graph.x + u(6), plot.top - u(14), prose);
    drawLabel(ctx, t("radiusAxis"), (plot.left + plot.right) / 2, plot.bottom + u(29), { ...prose, align: "center" });

    // What a thin wire with the same current would give
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(on("thin") ? 2.5 : 1.25);
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    for (let i = 1; i <= STEPS; i++) {
      const r = (i / STEPS) * R_MAX;
      const y = toY(thinWire(r));
      if (i === 1) ctx.moveTo(toX(r), y);
      else ctx.lineTo(toX(r), y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("field") ? 3 : 2);
    ctx.beginPath();
    for (let i = 0; i <= STEPS; i++) {
      const r = (i / STEPS) * R_MAX;
      if (i === 0) ctx.moveTo(toX(r), toY(milli(r)));
      else ctx.lineTo(toX(r), toY(milli(r)));
    }
    ctx.stroke();
    ctx.restore();

    // The chosen circle
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("radius") || on("around") ? 2.5 : 1.5);
    ctx.setLineDash([u(4), u(3)]);
    line(toX(mm), toY(field), toX(mm), plot.bottom);
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(toX(mm), toY(field), u(4.5), 0, Math.PI * 2);
    ctx.fill();
    if (on("field")) drawFocusRing(ctx, toX(mm), toY(field), u(10), tokens.cyan, tokens.scale);

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const r = ((pointer.x - plot.left) / (plot.right - plot.left)) * R_MAX;
      const b = milli(r);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, toY(b), pointer.x, toY(b));
      line(pointer.x, toY(b), pointer.x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, toY(b), u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, b.toFixed(2), plot.left - u(2), toY(b), { ...plate, color: tokens.cyan, align: "right" });
      drawLabel(ctx, r.toFixed(1), pointer.x, plot.bottom + u(12), {
        ...plate,
        color: tokens.textBright,
        align: "center",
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
              {
                label: t("enclosed"),
                value: `${signed(inside, 2)} A`,
                color: "var(--color-magenta)",
                guideKey: "enclosed",
              },
              {
                label: t("around"),
                value: `${(2 * Math.PI * mm).toFixed(1)} mm`,
                color: "var(--color-amber)",
                guideKey: "around",
              },
              { label: t("field"), value: `${signed(field, 3)} mT`, color: "var(--color-cyan)", guideKey: "field" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="kind">
            {KINDS.map((key) => (
              <Button key={key} active={kind === key} aria-pressed={kind === key} onClick={() => setKind(key)}>
                {t(`kinds.${key}`)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("radius")}
            guideKey="radius"
            value={mm}
            min={0.2}
            max={R_MAX}
            step={0.1}
            onChange={setMm}
            display={`${mm.toFixed(1)} mm`}
          />
          <SceneSlider
            label={t("current")}
            guideKey="current"
            value={current}
            min={0}
            max={MAX_CURRENT}
            step={1}
            onChange={setCurrent}
            display={`${current} A`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
