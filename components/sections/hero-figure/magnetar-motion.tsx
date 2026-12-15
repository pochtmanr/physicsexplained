"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useInViewport } from "@/lib/hooks/use-in-viewport";
import styles from "./magnetar-figure.module.css";
import {
  FIT_BOX,
  STILL_TIME,
  VIEW,
  createDot,
  createFrame,
  createPosedPoint,
  dotOf,
  frameAt,
  magnetarPoints,
  posePoint,
} from "./magnetar-points";

const FRAME_MS = 1000 / 30;
/** Dark teal on the off-white panel reads more strongly than pale cyan on the dark one. */
const LIGHT_THEME_ALPHA = 0.8;
const LIGHT_THEME_RADIUS = 1.08;
/** Radius of the soft glow round the star, in drawing units, and its peak opacity. */
const GLOW_RADIUS = 46;
const GLOW_ALPHA = 0.2;

interface Props {
  className?: string;
  /** The static SVG, shown until the canvas is running and whenever motion is reduced. */
  children: ReactNode;
}

/** "rgb(111, 184, 198)" → "111,184,198"; null if the colour is in some other form. */
function rgbChannels(color: string): string | null {
  const match = color.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/);
  return match ? `${match[1]},${match[2]},${match[3]}` : null;
}

export function MagnetarMotion({ className, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  /** Kept in a ref so scrolling away and back resumes instead of restarting. */
  const elapsed = useRef(STILL_TIME);
  const visible = useInViewport(ref, "120px");

  useEffect(() => {
    const host = ref.current;
    const canvas = canvasRef.current;
    if (!host || !canvas || !visible) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const points = magnetarPoints();

    // Everything a frame needs is allocated here, once.
    const frameState = createFrame();
    const posed = createPosedPoint();
    const dot = createDot();
    let color = "";

    let frame = 0;
    let previous = 0;
    let isLight = false;
    let glow: CanvasGradient | null = null;
    let scale = 1;
    let offsetX = 0;
    let offsetY = 0;

    const readColors = () => {
      const style = getComputedStyle(host);
      color = style.color;
      isLight = document.documentElement.getAttribute("data-theme") === "light";
      const channels = rgbChannels(style.color);
      if (channels) {
        glow = context.createRadialGradient(VIEW / 2, VIEW / 2, 0, VIEW / 2, VIEW / 2, GLOW_RADIUS);
        glow.addColorStop(0, `rgba(${channels},1)`);
        glow.addColorStop(0.3, `rgba(${channels},0.42)`);
        glow.addColorStop(1, `rgba(${channels},0)`);
      } else {
        glow = null;
      }
    };

    /** Draws every dot as it is at the current frame. One colour, so order does not matter. */
    const drawDots = (target: CanvasRenderingContext2D) => {
      const alphaGain = isLight ? LIGHT_THEME_ALPHA : 1;
      const radiusGain = isLight ? LIGHT_THEME_RADIUS : 1;
      target.fillStyle = color;
      for (let i = 0; i < points.length; i++) {
        posePoint(points[i], frameState, posed);
        if (posed.light <= 0) continue;
        dotOf(posed, dot);
        target.globalAlpha = Math.min(1, dot.opacity * alphaGain);
        target.beginPath();
        target.arc(dot.cx, dot.cy, dot.r * radiusGain, 0, Math.PI * 2);
        target.fill();
      }
      target.globalAlpha = 1;
    };

    const draw = () => {
      frameAt(elapsed.current, frameState);

      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.setTransform(scale, 0, 0, scale, offsetX, offsetY);

      if (glow) {
        const strength = (isLight ? 0.55 : 1) * GLOW_ALPHA;
        context.globalAlpha = Math.min(0.6, strength);
        context.fillStyle = glow;
        context.fillRect(VIEW / 2 - GLOW_RADIUS, VIEW / 2 - GLOW_RADIUS, GLOW_RADIUS * 2, GLOW_RADIUS * 2);
      }

      drawDots(context);
    };

    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      // One scale for both axes, centred: the figure fills the smaller side.
      scale = Math.min(canvas.width, canvas.height) / FIT_BOX;
      offsetX = canvas.width / 2 - (VIEW / 2) * scale;
      offsetY = canvas.height / 2 - (VIEW / 2) * scale;
      draw();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - previous < FRAME_MS) return;
      const dt = previous ? Math.min((now - previous) / 1000, 0.1) : 0;
      previous = now;
      elapsed.current += dt;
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
      readColors();
      draw();
    };

    const themeObserver = new MutationObserver(updateColor);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    readColors();
    resize();
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      delete host.dataset.animated;
    };
  }, [visible]);

  return (
    <div ref={ref} className={`${styles.figure} ${className ?? ""}`} aria-hidden="true">
      {children}
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
