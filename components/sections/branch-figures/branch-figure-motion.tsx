"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useInViewport } from "@/lib/hooks/use-in-viewport";
import styles from "./branch-figure.module.css";
import {
  FIT_BOX,
  VIEW_H,
  VIEW_W,
  dotOf,
  figurePoints,
  posePoint,
  type BranchFigureKind,
  type PosedPoint,
} from "./points";

const FRAME_MS = 1000 / 30;
/** How much faster the figure runs while its card is hovered or focused. */
const HOVER_RATE = 2.6;

interface Props {
  kind: BranchFigureKind;
  className?: string;
  /** The static SVG, shown until the canvas is running and whenever motion is reduced. */
  children: ReactNode;
}

export function BranchFigureMotion({ kind, className, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  /** Kept in a ref so scrolling away and back resumes instead of restarting. */
  const elapsed = useRef(1.6);
  const visible = useInViewport(ref, "120px");

  useEffect(() => {
    const host = ref.current;
    const canvas = canvasRef.current;
    if (!host || !canvas || !visible) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const points = figurePoints(kind);
    const posed: PosedPoint[] = points.map(() => ({ x: 0, y: 0, z: 0, light: 1, size: 1 }));
    const ordered = [...posed];
    const card = host.closest("a");

    let frame = 0;
    let previous = 0;
    let color = getComputedStyle(host).color;
    let rate = 1;
    let targetRate = 1;

    const draw = () => {
      const t = elapsed.current;
      for (let i = 0; i < points.length; i++) posePoint(kind, points[i], t, posed[i]);
      ordered.sort((a, b) => a.z - b.z);

      context.save();
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.restore();
      context.fillStyle = color;
      // Hovering brightens the whole figure a little as it speeds up.
      const lift = 1 + (rate - 1) * 0.12;
      for (const p of ordered) {
        const dot = dotOf(p);
        context.globalAlpha = Math.min(1, dot.opacity * lift);
        context.beginPath();
        context.arc(dot.cx, dot.cy, dot.r, 0, Math.PI * 2);
        context.fill();
      }
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(host.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(host.clientHeight * ratio));
      // One scale for both axes, centred: the figure fills the smaller side.
      const scale = Math.min(canvas.width, canvas.height) / FIT_BOX;
      context.setTransform(
        scale,
        0,
        0,
        scale,
        canvas.width / 2 - (VIEW_W / 2) * scale,
        canvas.height / 2 - (VIEW_H / 2) * scale,
      );
      draw();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - previous < FRAME_MS) return;
      const dt = previous ? Math.min((now - previous) / 1000, 0.1) : 0;
      previous = now;
      rate += (targetRate - rate) * Math.min(1, dt * 5);
      elapsed.current += dt * rate;
      draw();
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (reducedMotion.matches) {
        delete host.dataset.animated;
        return;
      }
      host.dataset.animated = "true";
      if (!document.hidden) frame = requestAnimationFrame(tick);
    };

    const updateColor = () => {
      color = getComputedStyle(host).color;
      draw();
    };
    const speedUp = () => {
      targetRate = HOVER_RATE;
    };
    const slowDown = () => {
      targetRate = 1;
    };

    const themeObserver = new MutationObserver(updateColor);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    resize();
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    card?.addEventListener("pointerenter", speedUp);
    card?.addEventListener("pointerleave", slowDown);
    card?.addEventListener("focus", speedUp);
    card?.addEventListener("blur", slowDown);
    // The card's colour changes on hover through a CSS transition.
    card?.addEventListener("transitionend", updateColor);
    sync();

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      card?.removeEventListener("pointerenter", speedUp);
      card?.removeEventListener("pointerleave", slowDown);
      card?.removeEventListener("focus", speedUp);
      card?.removeEventListener("blur", slowDown);
      card?.removeEventListener("transitionend", updateColor);
      delete host.dataset.animated;
    };
  }, [kind, visible]);

  return (
    <div ref={ref} className={`${styles.figure} ${className ?? ""}`} aria-hidden="true">
      {children}
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
