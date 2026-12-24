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
import { g_SI } from "@/lib/physics/constants";
import { NORMAL_CASES, type NormalCaseId } from "@/lib/physics/dictionary-forces";
import { drawAxes, drawCurve, drawGuidelines, drawPoint, drawingAndGraph, graphOn, minus } from "./force-graph";

const CASES: readonly NormalCaseId[] = ["slope", "lift", "hand"];
const START = {
  slope: NORMAL_CASES.slope.start,
  lift: NORMAL_CASES.lift.start,
  hand: NORMAL_CASES.hand.start,
} satisfies Record<NormalCaseId, number>;
/** Length of the weight arrow as a share of the drawing's height. */
const WEIGHT_SHARE: Record<NormalCaseId, number> = { slope: 0.27, lift: 0.24, hand: 0.2 };

/** The normal force against the slope angle, a lift's acceleration or a hand's push, beside the body it acts on. Static. */
export function NormalForceScene() {
  const t = useTranslations("scenes.normalForce");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.25 : 0.52,
    maxHeight: tall ? 470 : 350,
    minHeight: tall ? 390 : 270,
    initialWidth: 640,
    fullView: "fill",
  });
  const [kind, setKind] = useState<NormalCaseId>("slope");
  const [values, setValues] = useState<Record<NormalCaseId, number>>(START);

  const spec = NORMAL_CASES[kind];
  const x = values[kind];
  const normal = spec.normal(x);
  const weight = spec.mass * g_SI;
  const lost = kind !== "slope" && normal === 0;

  const u = (n: number) => n * tokens.scale;
  const layout = drawingAndGraph(width, height, tokens.scale);
  useEffect(() => setTall(layout.stacked), [layout.stacked]);
  const d = layout.drawing;
  const g = graphOn(layout.graph, [spec.min, spec.max], [0, spec.forceMax]);
  const pxPerNewton = (WEIGHT_SHARE[kind] * d.h) / weight;
  const midX = d.x + d.w / 2;

  // The body's centre and the direction in which the surface pushes.
  const theta = kind === "slope" ? (x * Math.PI) / 180 : 0;
  const size = Math.min(d.w, d.h);
  const half = kind === "lift" ? 0.17 * size : 0.09 * size;
  const push = { x: Math.sin(theta), y: -Math.cos(theta) };
  const upSlope = { x: -Math.cos(theta), y: -Math.sin(theta) };
  const plank = 0.62 * size;
  const foot = {
    x: midX + (plank / 2) * Math.cos(theta),
    y: d.y + d.h * (kind === "slope" ? 0.6 : kind === "lift" ? 0.68 : 0.62) + (kind === "slope" ? 0.15 * d.h * Math.sin(theta) : 0),
  };
  const lift = lost ? u(7) : 0;
  const centre =
    kind === "slope"
      ? { x: foot.x + upSlope.x * plank * 0.5 + push.x * half, y: foot.y + upSlope.y * plank * 0.5 + push.y * half }
      : { x: midX, y: foot.y - half - lift };

  const format = (v: number) => `${minus(v.toFixed(spec.digits))}${kind === "slope" ? "" : " "}${spec.unit}`;

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (g.inside(px, py)) {
      const v = g.xAt(px);
      if (Math.abs(py - g.py(spec.normal(v))) < u(9)) return "normal";
      return Math.abs(py - g.py(weight)) < u(7) ? "weight" : null;
    }
    if (px < d.x || px > d.x + d.w || py < d.y || py > d.y + d.h) return null;
    const along = (px - centre.x) * push.x + (py - centre.y) * push.y;
    const aside = Math.abs(-(px - centre.x) * push.y + (py - centre.y) * push.x);
    if (along > half && aside < u(12)) return "normal";
    if (py > centre.y + u(6) && Math.abs(px - centre.x) < u(12)) return "weight";
    return "amount";
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const onNormal = key === "normal" || key === "ratio";
    const onWeight = key === "weight" || key === "ratio";
    const onAmount = key === "amount";
    const name = (text: string, lx: number, ly: number, color: string) =>
      drawLabel(ctx, text, lx, ly, { bounds, color, align: "center", font: tokens.fontLabel, plate: tokens.bg, scale: tokens.scale });
    const arrow = (dx: number, dy: number, len: number, color: string, w: number, from = centre) => {
      if (len > u(1.5)) drawArrow(ctx, from.x, from.y, from.x + dx * len, from.y + dy * len, color, u(w), Math.min(u(9), len * 0.7));
    };

    // ── The surface.
    ctx.strokeStyle = onAmount ? tokens.cyan : tokens.axes;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    if (kind === "slope") {
      ctx.moveTo(foot.x, foot.y);
      ctx.lineTo(foot.x + upSlope.x * plank, foot.y + upSlope.y * plank);
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(foot.x, foot.y);
      ctx.lineTo(foot.x - 0.5 * plank, foot.y);
      ctx.stroke();
      if (x > 3) {
        ctx.strokeStyle = onAmount ? tokens.cyan : tokens.axes;
        ctx.lineWidth = u(onAmount ? 2 : 1);
        ctx.beginPath();
        ctx.arc(foot.x, foot.y, u(22), Math.PI, Math.PI + theta);
        ctx.stroke();
        // Below the foot, clear of the weight arrow and its letter, which come close on a steep slope.
        const toWeight = centre.x - foot.x;
        const aside = toWeight > -u(4) ? -u(20) : toWeight > -u(18) ? u(30) : u(12);
        name("θ", foot.x + aside, foot.y + u(14), onAmount ? tokens.cyan : tokens.textLabel);
      }
    } else if (kind === "hand") {
      ctx.moveTo(midX - 0.36 * d.w, foot.y);
      ctx.lineTo(midX + 0.36 * d.w, foot.y);
      for (const side of [-0.3, 0.3]) {
        ctx.moveTo(midX + side * d.w, foot.y);
        ctx.lineTo(midX + side * d.w, d.y + d.h - u(4));
      }
      ctx.stroke();
    } else {
      const cab = 0.3 * size;
      const roof = foot.y - 0.62 * d.h;
      ctx.strokeRect(midX - cab, roof, 2 * cab, foot.y - roof);
      ctx.lineWidth = u(1);
      ctx.beginPath();
      ctx.moveTo(midX, roof);
      ctx.lineTo(midX, d.y);
      ctx.stroke();
      // Acceleration of the lift: dashed, a scale of its own.
      const len = Math.abs(x) * 0.025 * d.h;
      if (len > u(2)) {
        const ax = midX + cab + u(18);
        const ay = (roof + foot.y) / 2;
        const s = Math.sign(x);
        ctx.save();
        ctx.setLineDash([u(4), u(3)]);
        drawArrow(ctx, ax, ay + (s * len) / 2, ax, ay - (s * len) / 2, tokens.cyan, u(onAmount ? 3 : 2), Math.min(u(9), len * 0.7));
        ctx.restore();
        name("a", ax + u(14), ay, tokens.cyan);
      }
    }

    // ── The body.
    ctx.fillStyle = hexToRgba(tokens.textDim, 0.2);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.2);
    if (kind === "lift") {
      ctx.beginPath();
      ctx.roundRect(centre.x - 0.4 * half, centre.y - 0.45 * half, 0.8 * half, 1.45 * half, 0.3 * half);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(centre.x, centre.y - 0.85 * half, 0.32 * half, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.save();
      ctx.translate(centre.x, centre.y);
      ctx.rotate(theta);
      ctx.beginPath();
      ctx.roundRect(-1.4 * half, -half, 2.8 * half, 2 * half, u(2));
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // ── The forces, on one scale.
    arrow(0, 1, weight * pxPerNewton, tokens.amber, onWeight ? 3.5 : 2.5);
    arrow(push.x, push.y, normal * pxPerNewton, tokens.mint, onNormal ? 3.5 : 2.5);
    name("W", centre.x + u(kind === "slope" ? 13 : -13), centre.y + weight * pxPerNewton - u(6), tokens.amber);
    if (normal * pxPerNewton > u(4)) {
      const len = normal * pxPerNewton;
      // The hand's arrow stands on the other side of the block.
      const side = kind === "hand" ? -u(13) : u(13);
      name("N", centre.x + push.x * len - push.y * side, centre.y + push.y * len + push.x * side + u(4), tokens.mint);
    }
    if (kind === "hand" && x !== 0) {
      const from = { x: centre.x + half, y: centre.y - half - (x > 0 ? x * pxPerNewton : 0) };
      arrow(0, Math.sign(x), Math.abs(x) * pxPerNewton, tokens.cyan, onAmount ? 3.5 : 2.5, from);
      name("P", from.x + u(13), centre.y - half - Math.abs(x) * pxPerNewton * 0.5, tokens.cyan);
    }
    drawPoint(ctx, centre.x, centre.y, u(2.5), tokens.textBright);

    // ── The graph.
    drawAxes(ctx, tokens, bounds, g, { x: t(`axis.${kind}`), y: t("normalAxis") });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(onWeight ? 2.5 : 1.5);
    ctx.setLineDash([u(5), u(4)]);
    ctx.beginPath();
    ctx.moveTo(g.x, g.py(weight));
    ctx.lineTo(g.x + g.w, g.py(weight));
    ctx.stroke();
    ctx.setLineDash([]);
    drawCurve(ctx, g, spec.normal, { color: tokens.mint, width: u(onNormal ? 3 : 2.2) });
    drawLabel(ctx, "mg", kind === "slope" ? g.x + g.w - u(6) : g.x + u(6), g.py(weight) - u(10), {
      bounds,
      color: tokens.amber,
      align: kind === "slope" ? "right" : "left",
      font: tokens.fontLabel,
      plate: tokens.bg,
      scale: tokens.scale,
    });
    const px = g.px(x);
    const py = g.py(normal);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(onAmount ? 2 : 1);
    ctx.setLineDash([u(2), u(3)]);
    ctx.beginPath();
    ctx.moveTo(px, g.y + g.h);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.setLineDash([]);
    drawPoint(ctx, px, py, u(5), tokens.textBright);
    if (onNormal) drawFocusRing(ctx, px, py, u(11), tokens.mint, tokens.scale);

    const p = hover.pointer;
    if (p && g.inside(p.x, p.y)) {
      const v = g.xAt(p.x);
      const n = spec.normal(v);
      drawGuidelines(ctx, tokens, bounds, g, { x: v, y: n, xText: format(v), yText: `${n.toFixed(0)} N`, color: tokens.mint });
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t(`aria.${kind}`)} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "N", value: `${normal.toFixed(1)} N`, color: "var(--color-mint)", guideKey: "normal" },
              { label: "W = mg", value: `${weight.toFixed(1)} N`, color: "var(--color-amber)", guideKey: "weight" },
              { label: "N / W", value: (normal / weight).toFixed(2), guideKey: "ratio" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow guideKey="kind" value={kind} onChange={setKind} options={CASES.map((id) => ({ id, label: t(id) }))} />
          <SceneSlider
            label={t(`amount.${kind}`)}
            guideKey="amount"
            value={x}
            min={spec.min}
            max={spec.max}
            step={spec.step}
            onChange={(next) => setValues((prev) => ({ ...prev, [kind]: next }))}
            display={format(x)}
          />
          {lost ? <p className="text-xs text-[var(--color-fg-2)]">{t(`lost.${kind}`)}</p> : null}
        </SceneControlGroup>
      </div>
    </div>
  );
}
