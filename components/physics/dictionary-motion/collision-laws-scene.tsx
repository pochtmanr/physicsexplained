"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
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
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  CART_A_MASS,
  CONTACT_START,
  buffered,
  contactTime,
  peakForce,
} from "@/lib/physics/dictionary-forces";
import { drawAxes, drawCurve, drawGuidelines, drawPoint, drawSpring, graphOn, minus } from "./force-graph";

const TIME_END = 2;
const FORCE_MAX = 14;
const MOMENTUM_RANGE = [-0.8, 1.8] as const;
/** Cart length and free length of the buffer, m, and the track that is shown. */
const CART = 0.3;
const BUFFER = 0.2;
const X_MIN = -1;
const X_MAX = 2.25;
const PLAY_RATE = 0.4;

/** One collision that shows all three laws: steady motion, forces that change it, and equal and opposite forces. */
export function CollisionLawsScene() {
  const t = useTranslations("scenes.collisionLaws");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.4 : 0.6,
    maxHeight: tall ? 540 : 390,
    minHeight: tall ? 450 : 310,
    initialWidth: 640,
    fullView: "fill",
  });
  const [massB, setMassB] = useState(2);
  const [stiffness, setStiffness] = useState(100);

  const u = (n: number) => n * tokens.scale;
  const stacked = width < u(520);
  useEffect(() => setTall(stacked), [stacked]);
  const trackH = height * (stacked ? 0.27 : 0.4);
  const railY = trackH - u(12);
  const pxPerMetre = Math.min((width - u(16)) / (X_MAX - X_MIN), (trackH - u(40)) / 0.42);
  const left = (width - (X_MAX - X_MIN) * pxPerMetre) / 2;
  const sx = (x: number) => left + (x - X_MIN) * pxPerMetre;
  const cartHeight = (m: number) => 0.2 * Math.cbrt(m) * pxPerMetre;
  const graphH = stacked ? (height - trackH) / 2 : height - trackH;
  const graphW = stacked ? width : width / 2;
  const inner = { w: graphW - u(58), h: graphH - u(24 + 40) };
  const force = graphOn({ x: u(42), y: trackH + u(24), ...inner }, [0, TIME_END], [-FORCE_MAX, FORCE_MAX]);
  const momentum = graphOn(
    { x: (stacked ? 0 : graphW) + u(42), y: trackH + (stacked ? graphH : 0) + u(24), ...inner },
    [0, TIME_END],
    MOMENTUM_RANGE,
  );
  const at = (time: number) => buffered(time, massB, stiffness);
  const FORCES = [
    { key: "forceA", value: (time: number) => at(time).forceOnA, color: tokens.amber },
    { key: "forceB", value: (time: number) => at(time).forceOnB, color: tokens.cyan },
  ] as const;
  const MOMENTA = [
    { key: "momentumA", value: (time: number) => CART_A_MASS * at(time).vA, color: tokens.amber },
    { key: "momentumB", value: (time: number) => massB * at(time).vB, color: tokens.cyan },
    { key: "total", value: (time: number) => CART_A_MASS * at(time).vA + massB * at(time).vB, color: tokens.mint },
  ] as const;

  /** The curve nearest to a point of a graph, within reach. */
  const nearest = (px: number, py: number) => {
    const g = force.inside(px, py) ? force : momentum.inside(px, py) ? momentum : null;
    if (!g) return null;
    const time = g.xAt(px);
    const curves = g === force ? FORCES : MOMENTA;
    const best = curves
      .map((c) => ({ c, gap: Math.abs(py - g.py(c.value(time))) }))
      .sort((a, b) => a.gap - b.gap)[0];
    return best.gap < u(10) ? { g, time, curve: best.c } : null;
  };

  const timeRef = useRef(0);
  const hover = useSceneHover(canvasRef, (px, py) => {
    if (py > trackH) return nearest(px, py)?.curve.key ?? null;
    const s = at(timeRef.current);
    const a = sx(s.xA);
    const b = sx(BUFFER + s.xB);
    if (py < railY - u(4) - cartHeight(4) - u(14)) return null;
    if (px > a - CART * pxPerMetre && px < a) return "momentumA";
    if (px > b && px < b + CART * pxPerMetre) return "massB";
    if (px >= a && px <= b) return "stiffness";
    return null;
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: TIME_END,
    rate: PLAY_RATE,
    draw: (time) => {
      timeRef.current = time;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const s = at(time);

      // ── The two carts and the buffer between them.
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(u(8), railY);
      ctx.lineTo(width - u(8), railY);
      ctx.stroke();
      const wheel = u(4);
      const cart = (x: number, m: number, color: string, text: string, on: boolean) => {
        const w = CART * pxPerMetre;
        const h = cartHeight(m);
        const top = railY - wheel - h;
        ctx.fillStyle = hexToRgba(color, on ? 0.5 : 0.3);
        ctx.strokeStyle = color;
        ctx.lineWidth = u(on ? 2.5 : 1.5);
        ctx.beginPath();
        ctx.roundRect(x, top, w, h, u(3));
        ctx.fill();
        ctx.stroke();
        for (const f of [0.22, 0.78]) drawPoint(ctx, x + f * w, railY - wheel, wheel, tokens.textDim);
        drawLabel(ctx, stacked ? text : `${text} ${m.toFixed(1)} kg`, x + w / 2, top - u(10), {
          bounds,
          color,
          align: "center",
          font: tokens.fontHudSmall,
        });
      };
      const a = sx(s.xA);
      const b = sx(BUFFER + s.xB);
      const bufferEnd = a + (BUFFER - s.squeeze) * pxPerMetre;
      const midY = railY - wheel - cartHeight(0.5) * 0.5;
      drawSpring(ctx, a, bufferEnd, midY, u(5), key === "stiffness" ? tokens.textBright : tokens.textDim, u(key === "stiffness" ? 2.5 : 1.5), 5);
      cart(a - CART * pxPerMetre, CART_A_MASS, tokens.amber, "A", key === "momentumA" || key === "forceA");
      cart(b, massB, tokens.cyan, "B", key === "massB" || key === "momentumB" || key === "forceB");
      const len = (Math.abs(s.forceOnB) / FORCE_MAX) * CART * pxPerMetre;
      if (len > u(2)) {
        // Each arrow starts at the face that is pushed and lies on the cart it acts on.
        drawArrow(ctx, a, midY, a - len, midY, tokens.textBright, u(2.5), Math.min(u(8), len * 0.7));
        drawArrow(ctx, b, midY, b + len, midY, tokens.textBright, u(2.5), Math.min(u(8), len * 0.7));
      }

      // ── The graphs: whole curves faint, the part already run in full.
      const plot = (g: typeof force, curves: typeof FORCES | typeof MOMENTA, y: string) => {
        drawAxes(ctx, tokens, bounds, g, { x: t("timeAxis"), y });
        const focused = curves.some((c) => c.key === key);
        for (const c of curves) {
          const dim = focused && c.key !== key;
          drawCurve(ctx, g, c.value, { color: hexToRgba(c.color, 0.3), width: 1 });
          drawCurve(ctx, g, c.value, {
            color: dim ? hexToRgba(c.color, 0.35) : c.color,
            width: u(c.key === key ? 3 : 2),
            dash: c.key === "total" ? [u(6), u(4)] : undefined,
            to: time,
          });
          drawPoint(ctx, g.px(time), g.py(c.value(time)), u(3.5), dim ? hexToRgba(c.color, 0.35) : c.color);
        }
        if (key === "scrub") {
          ctx.strokeStyle = tokens.textDim;
          ctx.lineWidth = u(1.5);
          ctx.setLineDash([u(2), u(3)]);
          ctx.beginPath();
          ctx.moveTo(g.px(time), g.y);
          ctx.lineTo(g.px(time), g.y + g.h);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      };
      plot(force, FORCES, t("forceAxis"));
      plot(momentum, MOMENTA, t("momentumAxis"));
      const tag = (g: typeof force, text: string, time0: number, y: number, color: string) =>
        drawLabel(ctx, text, g.px(time0), y, { bounds, color, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale });
      tag(force, t("onB"), 1.3, force.py(FORCE_MAX * 0.6), tokens.cyan);
      tag(force, t("onA"), 1.3, force.py(-FORCE_MAX * 0.6), tokens.amber);
      tag(momentum, "A", 0.06, momentum.py(0.8), tokens.amber);
      tag(momentum, "B", 0.06, momentum.py(0.2), tokens.cyan);
      tag(momentum, "A + B", 0.06, momentum.py(1.22), tokens.mint);

      const p = hover.pointer;
      const near = p ? nearest(p.x, p.y) : null;
      if (near) {
        const value = near.curve.value(near.time);
        drawGuidelines(ctx, tokens, bounds, near.g, {
          x: near.time,
          y: value,
          xText: `${near.time.toFixed(2)} s`,
          yText: `${minus(value.toFixed(2))} ${near.g === force ? "N" : "kg·m/s"}`,
          color: near.curve.color,
        });
      }
      if (key === "peak") {
        const mid = CONTACT_START + contactTime(massB, stiffness) / 2;
        for (const c of FORCES) drawFocusRing(ctx, force.px(mid), force.py(c.value(mid)), u(9), c.color, tokens.scale);
      }
    },
  });

  const now = at(playback.time);
  const value = (n: number, unit: string) => `${minus(n.toFixed(2))} ${unit}`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("rate")} noteKey="rate" />
          <SceneReadout
            items={[
              { label: t("onA"), value: value(now.forceOnA, "N"), color: "var(--color-amber)", guideKey: "forceA" },
              { label: t("onB"), value: value(now.forceOnB, "N"), color: "var(--color-cyan)", guideKey: "forceB" },
              { label: "m_A·v_A", value: value(CART_A_MASS * now.vA, "kg·m/s"), color: "var(--color-amber)", guideKey: "momentumA" },
              { label: "m_B·v_B", value: value(massB * now.vB, "kg·m/s"), color: "var(--color-cyan)", guideKey: "momentumB" },
              { label: t("total"), value: value(CART_A_MASS * now.vA + massB * now.vB, "kg·m/s"), color: "var(--color-mint)", guideKey: "total" },
              { label: t("peak"), value: value(peakForce(massB, stiffness), "N"), guideKey: "peak" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("massB")}
            guideKey="massB"
            value={massB}
            min={0.5}
            max={4}
            step={0.5}
            onChange={setMassB}
            display={`${massB.toFixed(1)} kg`}
          />
          <SceneSlider
            label={t("stiffness")}
            guideKey="stiffness"
            value={stiffness}
            min={40}
            max={200}
            step={10}
            onChange={setStiffness}
            display={`${stiffness} N/m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
