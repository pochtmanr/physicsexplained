"use client";

import { useRef, useState } from "react";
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
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { glancingOutcome, type Vec } from "@/lib/physics/elastic-scattering";

const MAX_HEIGHT = 420;
/** Below this width the momentum diagram goes under the table. */
const STACK_BELOW = 560;
/** Projectile radius, m. The target's grows with the cube root of its mass. */
const R_PROJECTILE = 0.5;
/** Part of the table that is always in view, m either side of its centre. */
const VIEW_X = 3.4;
const VIEW_Y = 2.3;
/** Incoming speed, m/s. */
const SPEED = 1;
/** Seconds shown after the hit, at most. */
const AFTER = 2.6;
/** The momentum diagram: range in units of the incoming momentum. */
const P_BOX = { xLo: -0.75, xHi: 1.75, y: 0.95 };

const deg = (v: number) => `${v < -0.05 ? "−" : "+"}${Math.abs(v).toFixed(1)}°`;
/** Two decimals, and never "−0.00". */
const fixed = (v: number) => (Math.abs(v) < 0.005 ? "0.00" : v.toFixed(2));

/**
 * One disc hits another, at rest, off centre: the table from above with the
 * tracks before and after, and the two outgoing momenta adding up to the
 * incoming one.
 */
export function GlancingCollisionScene() {
  const t = useTranslations("scenes.glancingCollision");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: MAX_HEIGHT,
    minHeight: 400,
    initialWidth: 640,
    fullView: "fill",
  });
  /** Impact parameter over the sum of the radii. */
  const [offset, setOffset] = useState(0.5);
  /** Mass of the target over mass of the projectile. */
  const [ratio, setRatio] = useState(1);
  const out = glancingOutcome(ratio, offset);
  const reducedMotion = useReducedMotion();
  const staleRunRef = useRef(false);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ----
  const stacked = width < STACK_BELOW * scale;
  const gap = u(16);
  const titleRow = u(24);
  const table = stacked
    ? { x: u(8), y: titleRow, w: width - u(16), h: height * 0.54 - titleRow }
    : { x: u(8), y: titleRow, w: width * 0.58 - u(8), h: height - titleRow - u(8) };
  const panel = stacked
    ? { x: u(8), y: height * 0.54 + titleRow, w: width - u(16), h: height * 0.46 - titleRow - u(8) }
    : {
        x: width * 0.58 + gap,
        y: titleRow,
        w: width * 0.42 - gap - u(8),
        h: height - titleRow - u(8),
      };
  const m = Math.min(table.w / (2 * VIEW_X), table.h / (2 * VIEW_Y));
  const toPx = (p: Vec): Vec => ({
    x: table.x + table.w / 2 + p.x * m,
    y: table.y + table.h / 2 - p.y * m,
  });
  const pUnit = Math.min(panel.w / (P_BOX.xHi - P_BOX.xLo), panel.h / (2 * P_BOX.y));
  const pOrigin = {
    x: panel.x + panel.w / 2 - ((P_BOX.xHi + P_BOX.xLo) / 2) * pUnit,
    y: panel.y + panel.h / 2,
  };
  const toP = (p: Vec): Vec => ({ x: pOrigin.x + p.x * pUnit, y: pOrigin.y - p.y * pUnit });

  // ---- Motion, in metres; the target waits at the origin ----
  const rTarget = R_PROJECTILE * Math.cbrt(ratio);
  const reachSum = R_PROJECTILE + rTarget;
  const b = offset * reachSum;
  const contact: Vec = { x: -out.normal.x * reachSum, y: b };
  const halfW = table.w / 2 / m;
  const halfH = table.h / 2 / m;
  const startX = -halfW + R_PROJECTILE;
  const tHit = Math.max(0, (contact.x - startX) / SPEED);
  /** Time until a disc leaves the part of the table in view. */
  const timeToEdge = (from: Vec, v: Vec, r: number) =>
    Math.min(
      Math.abs(v.x) < 1e-9 ? Infinity : (Math.sign(v.x) * (halfW - r) - from.x) / v.x,
      Math.abs(v.y) < 1e-9 ? Infinity : (Math.sign(v.y) * (halfH - r) - from.y) / v.y,
    );
  const after = Math.max(
    0.3,
    Math.min(
      AFTER,
      timeToEdge(contact, out.projectile, R_PROJECTILE),
      timeToEdge({ x: 0, y: 0 }, out.target, rTarget),
    ),
  );
  const discsAt = (time: number) => {
    const dt = Math.max(0, time - tHit);
    return time < tHit
      ? { p: { x: startX + SPEED * time, y: b }, q: { x: 0, y: 0 } }
      : {
          p: { x: contact.x + out.projectile.x * dt, y: contact.y + out.projectile.y * dt },
          q: { x: out.target.x * dt, y: out.target.y * dt },
        };
  };

  const momentum = {
    projectile: out.projectile,
    target: { x: ratio * out.target.x, y: ratio * out.target.y },
  };

  const getTimeRef = useRef<() => number>(() => 0);
  const hover = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    const near = (a: Vec, c: Vec) => {
      const dx = c.x - a.x;
      const dy = c.y - a.y;
      const len2 = dx * dx + dy * dy;
      const f = len2 < 1 ? 0 : Math.min(1, Math.max(0, ((px - a.x) * dx + (py - a.y) * dy) / len2));
      return Math.hypot(px - a.x - f * dx, py - a.y - f * dy) <= reach;
    };
    // The momentum diagram
    const origin = toP({ x: 0, y: 0 });
    if (near(origin, toP(momentum.projectile))) return "projectile";
    if (near(origin, toP(momentum.target))) return "target";
    if (near(origin, toP({ x: 1, y: 0 }))) return "momentum";
    if (Math.hypot(px - origin.x, py - origin.y) <= u(44)) return "opening";
    // The table
    const { p, q } = discsAt(getTimeRef.current());
    const cp = toPx(p);
    const cq = toPx(q);
    if (Math.hypot(px - cp.x, py - cp.y) <= R_PROJECTILE * m + u(4)) return "projectile";
    if (Math.hypot(px - cq.x, py - cq.y) <= rTarget * m + u(4)) return "target";
    const at = toPx(contact);
    if (px < at.x && Math.abs(py - (at.y + toPx({ x: 0, y: 0 }).y) / 2) <= Math.abs(b * m) / 2 + reach) {
      return "offset";
    }
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: tHit + after,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const label = { bounds, font: tokens.fontHudSmall } as const;
      const line = (a: Vec, c: Vec, color: string, w: number, dash: number[] = []) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = w;
        ctx.setLineDash(dash.map(u));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(c.x, c.y);
        ctx.stroke();
        ctx.setLineDash([]);
      };
      const title = (text: string, x: number, y: number) =>
        drawLabel(ctx, text, x, y, {
          bounds,
          color: tokens.textDim,
          font: tokens.fontLabel,
          direction: "inherit",
        });

      // ---- The table ----
      title(t("tableTitle"), table.x, titleRow / 2);
      ctx.save();
      ctx.beginPath();
      ctx.rect(table.x, table.y, table.w, table.h);
      ctx.clip();
      const { p, q } = discsAt(time);
      const cp = toPx(p);
      const cq = toPx(q);
      const at = toPx(contact);
      const zero = toPx({ x: 0, y: 0 });
      const leftEdge = table.x;

      // Line through the target's centre, and the projectile's aim.
      line({ x: leftEdge, y: zero.y }, { x: table.x + table.w, y: zero.y }, tokens.gridHeavy, 1, [2, 4]);
      line({ x: at.x, y: at.y }, { x: table.x + table.w, y: at.y }, tokens.gridHeavy, 1, [2, 4]);
      if (activeKey === "offset" && b > 0) {
        const x = (leftEdge + at.x) / 2;
        line({ x, y: zero.y }, { x, y: at.y }, tokens.cyan, u(2));
      }

      // Tracks: solid where the centres have been.
      const hit = time >= tHit;
      const wide = (key: string) => u(activeKey === key ? 3 : 1.5);
      line(toPx({ x: startX, y: b }), hit ? at : cp, tokens.amber, wide("projectile"));
      if (hit) {
        line(at, cp, tokens.amber, wide("projectile"));
        line(zero, cq, tokens.cyan, wide("target"));
        // The moment of contact, kept as an outline, with the line of centres.
        ctx.strokeStyle = hexToRgba(tokens.amber, 0.6);
        ctx.lineWidth = 1;
        ctx.setLineDash([u(3), u(3)]);
        ctx.beginPath();
        ctx.arc(at.x, at.y, R_PROJECTILE * m, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = hexToRgba(tokens.cyan, 0.6);
        ctx.beginPath();
        ctx.arc(zero.x, zero.y, rTarget * m, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        line(at, zero, tokens.axes, 1, [3, 3]);
      }

      const disc = (c: Vec, r: number, color: string) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(c.x, c.y, r * m, 0, Math.PI * 2);
        ctx.fill();
      };
      disc(cq, rTarget, tokens.cyan);
      disc(cp, R_PROJECTILE, tokens.amber);
      if (activeKey === "projectile") {
        drawFocusRing(ctx, cp.x, cp.y, R_PROJECTILE * m + u(5), tokens.amber, scale);
      }
      if (activeKey === "target" || activeKey === "ratio") {
        drawFocusRing(ctx, cq.x, cq.y, rTarget * m + u(5), tokens.cyan, scale);
      }
      ctx.restore();
      if (activeKey === "offset") {
        drawLabel(ctx, `b = ${offset.toFixed(2)} (R₁ + R₂)`, leftEdge + u(4), at.y - R_PROJECTILE * m - u(10), {
          ...label,
          color: tokens.cyan,
          plate: tokens.bg1,
          scale,
        });
      }

      // ---- Momentum: the two outgoing arrows add up to the incoming one ----
      title(t("momentumTitle"), panel.x, panel.y - titleRow / 2);
      const origin = toP({ x: 0, y: 0 });
      const tipP = toP(momentum.projectile);
      const tipQ = toP(momentum.target);
      const tipSum = toP({ x: 1, y: 0 });
      line({ x: panel.x, y: origin.y }, { x: panel.x + panel.w, y: origin.y }, tokens.grid, 1);

      // Sides that complete the parallelogram.
      const sums = activeKey === "momentum";
      line(tipP, tipSum, sums ? tokens.textBright : tokens.axes, u(sums ? 1.5 : 1), [3, 3]);
      line(tipQ, tipSum, sums ? tokens.textBright : tokens.axes, u(sums ? 1.5 : 1), [3, 3]);

      const arrow = (tip: Vec, color: string, key: string, w = 2) => {
        const len = Math.hypot(tip.x - origin.x, tip.y - origin.y);
        if (len < u(2)) return;
        drawArrow(
          ctx,
          origin.x,
          origin.y,
          tip.x,
          tip.y,
          color,
          u(activeKey === key ? w + 1 : w),
          Math.min(u(9), len),
        );
      };
      arrow(tipSum, tokens.textBright, "momentum");
      arrow(tipP, tokens.amber, "projectile");
      arrow(tipQ, tokens.cyan, "target");

      // The angle between the two ways out; a square corner when it is 90°.
      if (out.opening !== null && out.projectileAngle !== null && out.targetAngle !== null) {
        const focused = activeKey === "opening";
        const color = focused ? tokens.mint : tokens.textDim;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(focused ? 2 : 1);
        const a1 = (-out.projectileAngle * Math.PI) / 180;
        const a2 = (-out.targetAngle * Math.PI) / 180;
        const r = u(20);
        ctx.beginPath();
        if (Math.abs(out.opening - 90) < 0.01) {
          const s = r * 0.7;
          ctx.moveTo(origin.x + Math.cos(a1) * s, origin.y + Math.sin(a1) * s);
          ctx.lineTo(
            origin.x + (Math.cos(a1) + Math.cos(a2)) * s,
            origin.y + (Math.sin(a1) + Math.sin(a2)) * s,
          );
          ctx.lineTo(origin.x + Math.cos(a2) * s, origin.y + Math.sin(a2) * s);
        } else {
          ctx.arc(origin.x, origin.y, r, a1, a2);
        }
        ctx.stroke();
        // In the corner of the diagram, clear of the arrows at every setting.
        drawLabel(ctx, `${out.opening.toFixed(1)}°`, panel.x + panel.w, panel.y + u(8), {
          bounds,
          color: focused ? tokens.mint : tokens.textBright,
          align: "right",
          font: tokens.fontLabel,
        });
      }
      const tipLabel = (tip: Vec, text: string, color: string, up: boolean) =>
        drawLabel(ctx, text, tip.x, tip.y + (up ? -u(11) : u(12)), {
          ...label,
          color,
          align: "center",
          plate: tokens.bg,
          scale,
        });
      if (Math.hypot(tipP.x - origin.x, tipP.y - origin.y) > u(12)) {
        tipLabel(tipP, "p₁′", tokens.amber, true);
      }
      if (Math.hypot(tipQ.x - origin.x, tipQ.y - origin.y) > u(12)) {
        tipLabel(tipQ, "p₂′", tokens.cyan, false);
      }
      drawLabel(ctx, "p₀", tipSum.x + u(6), tipSum.y, { ...label, color: tokens.textBright });
    },
  });
  getTimeRef.current = playback.getTime;

  // A new setting never restarts a run in progress. A finished one is played
  // again once the reader lets go of the slider.
  const change = (set: (v: number) => void, old: number) => (next: number) => {
    if (next === old) return;
    set(next);
    if (playback.status === "ended") staleRunRef.current = true;
  };
  const commit = () => {
    if (!staleRunRef.current) return;
    staleRunRef.current = false;
    if (playback.status !== "ended") return;
    if (reducedMotion) playback.seek(0);
    else playback.replay();
  };

  const way = (v: Vec, angle: number | null) =>
    angle === null ? "0.00 v₀" : `${Math.hypot(v.x, v.y).toFixed(2)} v₀, ${deg(angle)}`;
  const px = momentum.projectile.x + momentum.target.x;
  const py = momentum.projectile.y + momentum.target.y;
  const kept = out.projectile.x ** 2 + out.projectile.y ** 2;
  const given = ratio * (out.target.x ** 2 + out.target.y ** 2);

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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              {
                label: t("projectile"),
                value: way(out.projectile, out.projectileAngle),
                color: "var(--color-amber)",
                guideKey: "projectile",
              },
              {
                label: t("target"),
                value: way(out.target, out.targetAngle),
                color: "var(--color-cyan)",
                guideKey: "target",
              },
              {
                label: t("opening"),
                value: out.opening === null ? "–" : `${out.opening.toFixed(1)}°`,
                color: "var(--color-mint)",
                guideKey: "opening",
              },
              {
                label: t("momentum"),
                value: `(${fixed(px)}, ${fixed(py)}) p₀`,
                guideKey: "momentum",
              },
              {
                label: t("energy"),
                value: `${(kept * 100).toFixed(1)}% + ${(given * 100).toFixed(1)}%`,
                guideKey: "energy",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("offset")}
            guideKey="offset"
            value={offset}
            min={0}
            max={0.95}
            step={0.05}
            onChange={change(setOffset, offset)}
            onCommit={commit}
            display={offset.toFixed(2)}
          />
          <SceneSlider
            label={t("ratio")}
            guideKey="ratio"
            value={ratio}
            min={0.25}
            max={4}
            step={0.25}
            onChange={change(setRatio, ratio)}
            onCommit={commit}
            display={ratio.toFixed(2)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
