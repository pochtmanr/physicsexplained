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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { FORCE_LAWS, SLIP_PUSH, type ForceLawId } from "@/lib/physics/dictionary-forces";
import { drawAxes, drawCurve, drawGuidelines, drawPoint, drawSpring, drawingAndGraph, graphOn } from "./force-graph";

const LAWS: readonly ForceLawId[] = ["gravity", "spring", "drag", "friction"];
const START = {
  gravity: FORCE_LAWS.gravity.start,
  spring: FORCE_LAWS.spring.start,
  drag: FORCE_LAWS.drag.start,
  friction: FORCE_LAWS.friction.start,
} satisfies Record<ForceLawId, number>;

/** Four forces, each with its own law: a sketch of the situation beside the force against the quantity it depends on. Static. */
export function ForceLawsScene() {
  const t = useTranslations("scenes.forceLaws");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.15 : 0.5,
    maxHeight: tall ? 440 : 340,
    minHeight: tall ? 360 : 260,
    initialWidth: 640,
    fullView: "fill",
  });
  const [law, setLaw] = useState<ForceLawId>("gravity");
  const [values, setValues] = useState<Record<ForceLawId, number>>(START);

  const spec = FORCE_LAWS[law];
  const x = values[law];
  const force = spec.force(x);

  const u = (n: number) => n * tokens.scale;
  const layout = drawingAndGraph(width, height, tokens.scale);
  useEffect(() => setTall(layout.stacked), [layout.stacked]);
  const d = layout.drawing;
  const g = graphOn(layout.graph, [law === "gravity" ? 0 : spec.min, spec.max], [0, spec.forceMax]);
  const cy = d.y + d.h * 0.5;
  /** Longest arrow, for a force at the top of the axis. */
  const arrowMax = d.w * 0.36;
  // The push on the block goes past the force axis; both arrows share its scale.
  const pxPerNewton = arrowMax / (law === "friction" ? spec.max : spec.forceMax);
  const arrowLen = force * pxPerNewton;

  const format = (v: number) => `${v.toFixed(spec.digits)} ${spec.unit}`;

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (g.inside(px, py)) {
      if (Math.hypot(px - g.px(x), py - g.py(force)) < u(11)) return "force";
      const v = g.xAt(px);
      return v >= spec.min && Math.abs(py - g.py(spec.force(v))) < u(9) ? "force" : null;
    }
    if (px >= d.x && px <= d.x + d.w && py >= d.y && py <= d.y + d.h) return Math.abs(py - cy) < u(16) ? "force" : "quantity";
    return null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const onForce = key === "force";
    const onQuantity = key === "quantity";
    const label = (text: string, lx: number, ly: number, color: string, align: "left" | "center" | "right" = "center") =>
      drawLabel(ctx, text, lx, ly, { bounds, color, align, font: tokens.fontLabel, plate: tokens.bg, scale: tokens.scale });
    const forceArrow = (from: number, to: number, y: number) => {
      const len = Math.abs(to - from);
      if (len > u(1.5)) drawArrow(ctx, from, y, to, y, tokens.amber, u(onForce ? 3.5 : 2.5), Math.min(u(9), len * 0.7));
    };
    const body = (bx: number, by: number, w: number, h: number) => {
      ctx.fillStyle = tokens.bg;
      ctx.fillRect(bx, by, w, h);
      ctx.fillStyle = hexToRgba(tokens.textDim, 0.2);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.2);
      ctx.beginPath();
      ctx.roundRect(bx, by, w, h, u(2));
      ctx.fill();
      ctx.stroke();
    };
    const measure = (from: number, to: number, y: number, text: string) => {
      ctx.strokeStyle = onQuantity ? tokens.cyan : tokens.axes;
      ctx.lineWidth = u(onQuantity ? 2 : 1);
      ctx.beginPath();
      ctx.moveTo(from, y);
      ctx.lineTo(to, y);
      for (const p of [from, to]) {
        ctx.moveTo(p, y - u(4));
        ctx.lineTo(p, y + u(4));
      }
      ctx.stroke();
      label(text, (from + to) / 2, y + u(13), onQuantity ? tokens.cyan : tokens.textLabel);
    };

    // ── The situation.
    if (law === "gravity") {
      const R = d.w / 7.6;
      const cx = d.x + R * 1.1;
      ctx.fillStyle = hexToRgba(tokens.blue, 0.22);
      ctx.strokeStyle = tokens.blue;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawPoint(ctx, cx, cy, u(2), tokens.textDim);
      const bx = cx + x * R;
      forceArrow(bx, bx - arrowLen, cy);
      drawPoint(ctx, bx, cy, u(5), tokens.textBright);
      measure(cx, bx, cy + R + u(16), "r");
      label("F", bx, cy - u(16), tokens.amber);
    } else if (law === "spring") {
      const wall = d.x + d.w * 0.06;
      const rest = d.w * 0.4;
      const reach = d.w * 0.32;
      const end = wall + rest + (x / spec.max) * reach;
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(3);
      ctx.beginPath();
      ctx.moveTo(wall, cy - u(30));
      ctx.lineTo(wall, cy + u(30));
      ctx.stroke();
      drawSpring(ctx, wall, end, cy, u(9), tokens.textDim, u(1.5));
      body(end, cy - u(15), d.w * 0.12, u(30));
      forceArrow(end, end - arrowLen, cy - u(24));
      label("F", end + d.w * 0.06, cy - u(26), tokens.amber);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(wall + rest, cy - u(16));
      ctx.lineTo(wall + rest, cy + u(34));
      ctx.stroke();
      ctx.setLineDash([]);
      measure(wall + rest, end, cy + u(34), "x");
    } else if (law === "drag") {
      const bx = d.x + d.w * 0.5;
      const r = u(13);
      const vLen = (x / spec.max) * arrowMax;
      forceArrow(bx - r, bx - r - arrowLen, cy);
      if (vLen > u(1.5)) {
        ctx.save();
        ctx.setLineDash([u(4), u(3)]);
        drawArrow(ctx, bx + r, cy, bx + r + vLen, cy, tokens.cyan, u(onQuantity ? 3 : 2), Math.min(u(9), vLen * 0.7));
        ctx.restore();
      }
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(bx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      label("F", bx - r - arrowLen / 2, cy - u(16), tokens.amber);
      label("v", bx + r + vLen / 2, cy - u(16), tokens.cyan);
    } else {
      const w = d.w * 0.2;
      const h = u(38);
      const bx = d.x + d.w * 0.5 - w / 2;
      const floor = cy + h / 2;
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(d.x + u(4), floor);
      ctx.lineTo(d.x + d.w - u(4), floor);
      ctx.stroke();
      body(bx, cy - h / 2, w, h);
      const push = x * pxPerNewton;
      if (push > u(1.5)) {
        drawArrow(ctx, bx - push, cy - u(8), bx, cy - u(8), tokens.cyan, u(onQuantity ? 3 : 2), Math.min(u(9), push * 0.7));
      }
      forceArrow(bx + w, bx + w - arrowLen, floor - u(6));
      label("P", bx - push / 2, cy - u(24), tokens.cyan);
      label("F", bx + w + u(12), floor - u(8), tokens.amber);
      label(t(x > SLIP_PUSH ? "slides" : "stays"), d.x + d.w / 2, floor + u(18), tokens.textLabel);
    }

    // ── The law of force.
    drawAxes(ctx, tokens, bounds, g, { x: t(`axis.${law}`), y: t("forceAxis") });
    const jumps = law === "friction" ? [SLIP_PUSH] : [];
    drawCurve(ctx, g, spec.force, { color: tokens.amber, width: u(onForce ? 3 : 2.2), from: spec.min, jumps });
    const px = g.px(x);
    const py = g.py(force);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(onQuantity ? 2 : 1);
    ctx.setLineDash([u(2), u(3)]);
    ctx.beginPath();
    ctx.moveTo(px, g.y + g.h);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.setLineDash([]);
    drawPoint(ctx, px, py, u(5), tokens.textBright);
    if (onForce) drawFocusRing(ctx, px, py, u(11), tokens.amber, tokens.scale);

    const p = hover.pointer;
    if (p && g.inside(p.x, p.y)) {
      const v = Math.max(spec.min, g.xAt(p.x));
      const f = spec.force(v);
      drawGuidelines(ctx, tokens, bounds, g, { x: v, y: f, xText: format(v), yText: `${f.toFixed(2)} N`, color: tokens.amber });
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t(`aria.${law}`)} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t(`quantity.${law}`), value: format(x), color: "var(--color-cyan)", guideKey: "quantity" },
              { label: t("force"), value: `${force.toFixed(2)} N`, color: "var(--color-amber)", guideKey: "force" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow guideKey="law" value={law} onChange={setLaw} options={LAWS.map((id) => ({ id, label: t(id) }))} />
          <SceneSlider
            label={t(`quantity.${law}`)}
            guideKey="quantity"
            value={x}
            min={spec.min}
            max={spec.max}
            step={spec.step}
            onChange={(next) => setValues((prev) => ({ ...prev, [law]: next }))}
            display={format(x)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
