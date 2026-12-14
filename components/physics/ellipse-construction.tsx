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
  drawFocusRing,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { pencilPoint, stringSemiMinor } from "@/lib/physics/ellipse";

const MAX_HEIGHT = 380;
/** Length shown for a = 1, cm. The string is twice the half-width a. */
const CM_PER_UNIT = 10;
/** Widest the pins can stand, as a share of the string. */
const MAX_SHARE = 0.95;

export interface EllipseConstructionProps {
  /** Half the long axis, in units of 10 cm: the string is 2a long. */
  a?: number;
  /** Distance between the pins at the start, as a share of the string. */
  e?: number;
  /** Seconds for one trip of the pencil round the curve. */
  T?: number;
}

/**
 * Two pins, a string and a pencil. The pencil keeps the string tight, so the
 * two pieces always add up to its length, and the curve it leaves is an
 * ellipse. The pencil moves at a steady drawing pace, not like a planet.
 */
export function EllipseConstruction({ a = 1, e = 0.5, T = 12 }: EllipseConstructionProps) {
  const t = useTranslations("scenes.ellipseConstruction");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: MAX_HEIGHT,
    minHeight: 240,
    initialWidth: 640,
    fullView: "fill",
  });
  const halfString = a * CM_PER_UNIT;
  const string = 2 * halfString;
  const [pins, setPins] = useState(Math.min(MAX_SHARE, Math.max(0, e)) * string);
  const c = pins / 2;
  const b = stringSemiMinor(halfString, c);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout: room for the circle, so the scale holds at every setting ----
  const centerX = width / 2;
  const centerY = height / 2;
  const reach = Math.min(width / 2 - u(30), height / 2 - u(26));
  const perCm = reach / halfString;
  const toX = (x: number) => centerX + x * perCm;
  const toY = (y: number) => centerY - y * perCm;

  const getTimeRef = useRef<() => number>(() => 0);
  const pencilAt = (time: number) => pencilPoint((2 * Math.PI * time) / T, halfString, c);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(9);
    const p = pencilAt(getTimeRef.current());
    const x = toX(p.x);
    const y = toY(p.y);
    if (Math.hypot(px - x, py - y) <= near) return "sum";
    for (const s of [-1, 1]) {
      if (Math.hypot(px - toX(s * c), py - centerY) <= near) return "pins";
    }
    const toSegment = (x0: number) => {
      const dx = x - x0;
      const dy = y - centerY;
      const len2 = dx * dx + dy * dy || 1;
      const f = Math.min(1, Math.max(0, ((px - x0) * dx + (py - centerY) * dy) / len2));
      return Math.hypot(px - x0 - f * dx, py - centerY - f * dy);
    };
    const left = toSegment(toX(-c));
    const right = toSegment(toX(c));
    if (Math.min(left, right) <= near) return left <= right ? "left" : "right";
    const onAxis =
      (Math.abs(py - centerY) <= near && Math.abs(px - centerX) <= reach) ||
      (Math.abs(px - centerX) <= near && Math.abs(py - centerY) <= b * perCm);
    const r = Math.hypot((px - centerX) / reach, (py - centerY) / Math.max(b * perCm, 1));
    return onAxis || Math.abs(r - 1) <= 0.06 ? "size" : null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const p = pencilAt(now);
      const x = toX(p.x);
      const y = toY(p.y);
      const sizeOn = activeKey === "size";
      const sumOn = activeKey === "sum";

      // The whole curve, faint, with its two axes
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, reach, b * perCm, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = sizeOn ? tokens.mint : tokens.axes;
      ctx.lineWidth = sizeOn ? u(2) : 1;
      ctx.beginPath();
      ctx.moveTo(centerX - reach, centerY);
      ctx.lineTo(centerX + reach, centerY);
      ctx.moveTo(centerX, centerY - b * perCm);
      ctx.lineTo(centerX, centerY + b * perCm);
      ctx.stroke();
      ctx.setLineDash([]);

      // The part drawn so far, anticlockwise from the right end
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(sizeOn ? 3 : 2);
      ctx.beginPath();
      ctx.ellipse(
        centerX,
        centerY,
        reach,
        b * perCm,
        0,
        0,
        -2 * Math.PI * Math.min(1, now / T),
        true,
      );
      ctx.stroke();

      // The two pieces of string
      const piece = (key: "left" | "right", from: number, color: string) => {
        const other = activeKey === (key === "left" ? "right" : "left");
        ctx.globalAlpha = other ? 0.35 : 1;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(activeKey === key || sumOn ? 3.5 : 2);
        ctx.beginPath();
        ctx.moveTo(toX(from), centerY);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.globalAlpha = 1;
      };
      piece("left", -c, tokens.cyan);
      piece("right", c, tokens.amber);

      // Pins, named on the side the string is not on
      const below = y <= centerY ? 1 : -1;
      const together = pins === 0;
      const inward = c / halfString > 0.5;
      for (const side of together ? [1] : [-1, 1]) {
        const pinX = toX(side * c);
        ctx.fillStyle = side < 0 ? tokens.cyan : tokens.amber;
        ctx.beginPath();
        ctx.arc(pinX, centerY, u(4.5), 0, Math.PI * 2);
        ctx.fill();
        if (activeKey === "pins") {
          drawFocusRing(ctx, pinX, centerY, u(9), tokens.textBright, scale);
        }
        const toRight = inward ? side < 0 : side > 0;
        drawLabel(
          ctx,
          together ? "F₁ = F₂" : side < 0 ? "F₁" : "F₂",
          pinX + (together ? 0 : (toRight ? 1 : -1) * u(3)),
          centerY + below * u(17),
          {
            bounds,
            color: tokens.textBright,
            align: together ? "center" : toRight ? "left" : "right",
            font: tokens.fontHud,
            plate: tokens.bg,
            scale,
          },
        );
      }

      // Pencil, named straight out from the curve
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(x, y, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (sumOn) drawFocusRing(ctx, x, y, u(10), tokens.textBright, scale);
      const outX = p.x / (halfString * halfString);
      const outY = p.y / (b * b);
      const out = Math.hypot(outX, outY);
      drawLabel(ctx, "P", x + (outX / out) * u(16), y - (outY / out) * u(16), {
        bounds,
        color: tokens.textBright,
        align: "center",
        font: tokens.fontHudLarge,
      });
    },
  });
  getTimeRef.current = playback.getTime;

  const now = pencilAt(playback.getTime());
  // Round one piece and take the other from the total, so the numbers add up.
  const leftCm = now.left.toFixed(1);
  const rightCm = (string - Number(leftCm)).toFixed(1);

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
              { label: "PF₁", value: `${leftCm} cm`, color: "var(--color-cyan)", guideKey: "left" },
              {
                label: "PF₂",
                value: `${rightCm} cm`,
                color: "var(--color-amber)",
                guideKey: "right",
              },
              { label: t("sum"), value: `${string.toFixed(1)} cm`, guideKey: "sum" },
              {
                label: t("size"),
                value: `${string.toFixed(1)} × ${(2 * b).toFixed(1)} cm`,
                guideKey: "size",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("pins")}
            guideKey="pins"
            value={pins}
            min={0}
            max={MAX_SHARE * string}
            step={string / 200}
            onChange={setPins}
            display={`${pins.toFixed(1)} cm`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
