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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { fluxThroughFlatSurface } from "@/lib/physics/gauss";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 340;
/** Field strength, N/C, and area of the patch, m². */
const E = 200;
const AREA = 0.5;
/** Field lines drawn across the view, top to bottom. */
const ROWS = 15;

/**
 * FIG.03a — a flat patch in a uniform field, seen edge-on. Turning its
 * normal away from the field lets fewer field lines through: the flux is
 * E·A·cos θ, and goes negative once the normal points against the field.
 * Turn it with the slider or by dragging the normal's arrow.
 */
export function FluxThroughSurfaceScene() {
  const t = useTranslations("scenes.fluxThroughSurface");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: MAX_HEIGHT,
    minHeight: 200,
    initialWidth: 600,
    fullView: "fill",
  });
  const [angle, setAngle] = useState(30); // degrees between the normal and the field
  const dragging = useRef(false);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const cx = width / 2;
  const cy = height / 2;
  const half = Math.min(width, height) * 0.36; // half the patch's drawn length
  const rad = (angle * Math.PI) / 180;
  // The normal at θ from the field (+x), turned counter-clockwise; the patch is across it.
  const nx = Math.cos(rad);
  const ny = -Math.sin(rad); // canvas y runs down
  const tx = -ny;
  const ty = nx;
  const normalLen = half * 0.8;
  const rowGap = height / ROWS;
  const rowY = (i: number) => (i + 0.5) * rowGap;
  // A field line threads the patch if its height is inside the patch's vertical extent.
  const reachY = Math.abs(ty) * half;
  const threads = (y: number) => reachY > 1 && Math.abs(y - cy) <= reachY;
  const threading = Array.from({ length: ROWS }, (_, i) => rowY(i)).filter(threads).length;
  const cos = Math.cos(rad);
  const flux = fluxThroughFlatSurface(E, AREA, rad);
  // θ stands clear of the normal and of the patch: below the field direction
  // for small angles, half-way between, then half-way from normal to patch.
  const thetaDir = ((angle > 110 ? angle - 45 : angle / 2) * Math.PI) / 180;
  const thetaAt =
    angle < 40
      ? { x: cx + u(42), y: cy + u(16) }
      : { x: cx + u(36) * Math.cos(thetaDir), y: cy - u(36) * Math.sin(thetaDir) };

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(10);
    const tipX = cx + nx * normalLen;
    const tipY = cy + ny * normalLen;
    if (Math.hypot(px - tipX, py - tipY) <= near * 1.5) return "normal";
    // Distance to the patch segment
    const along = (px - cx) * tx + (py - cy) * ty;
    const across = (px - cx) * nx + (py - cy) * ny;
    if (Math.abs(along) <= half && Math.abs(across) <= near) return "surface";
    if (Math.hypot(px - cx, py - cy) <= u(36)) return "angle";
    return "field";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (k: string) => activeKey === k;
    const bounds = { width, height };

    // Uniform field along +x; the lines that thread the patch are brighter.
    for (let i = 0; i < ROWS; i++) {
      const y = rowY(i);
      const through = threads(y);
      const bright = through && (on("threading") || on("flux"));
      const color = hexToRgba(
        tokens.cyan,
        on("field") ? 0.9 : bright ? 1 : through ? 0.75 : 0.3,
      );
      ctx.strokeStyle = color;
      ctx.lineWidth = bright ? u(2) : u(1.2);
      ctx.beginPath();
      ctx.moveTo(u(8), y);
      ctx.lineTo(width - u(8), y);
      ctx.stroke();
      for (const x of [width * 0.16, width * 0.84]) {
        drawArrow(ctx, x - u(4), y, x + u(4), y, color, u(1.2), u(7));
      }
    }
    drawLabel(ctx, "E", width - u(14), rowY(0), {
      bounds, color: tokens.cyan, font: tokens.fontLabel, align: "right", plate: tokens.bg1, scale,
    });

    // The angle between the normal and the field
    const angleOn = on("angle") || on("cos");
    ctx.strokeStyle = angleOn ? tokens.amber : hexToRgba(tokens.amber, 0.6);
    ctx.lineWidth = angleOn ? u(2) : u(1.2);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + normalLen, cy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(cx, cy, u(26), Math.min(0, -rad), Math.max(0, -rad));
    ctx.stroke();
    drawLabel(ctx, "θ", thetaAt.x, thetaAt.y, {
      bounds, color: tokens.amber, font: tokens.fontLabel, align: "center", plate: tokens.bg1, scale,
    });

    // The patch, edge-on
    ctx.strokeStyle = on("surface") ? tokens.textBright : tokens.magenta;
    ctx.lineWidth = on("surface") ? u(5) : u(4);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx - tx * half, cy - ty * half);
    ctx.lineTo(cx + tx * half, cy + ty * half);
    ctx.stroke();
    ctx.lineCap = "butt";

    // Its normal
    drawArrow(ctx, cx, cy, cx + nx * normalLen, cy + ny * normalLen, tokens.magenta, on("normal") ? u(3) : u(2), u(10));
    drawLabel(ctx, "n̂", cx + nx * (normalLen + u(16)), cy + ny * (normalLen + u(16)), {
      bounds, color: tokens.magenta, font: tokens.fontHudLarge, align: "center", plate: tokens.bg1, scale,
    });
  });

  const angleFromPointer = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = ev.currentTarget.getBoundingClientRect();
    const dx = ev.clientX - rect.left - cx;
    const dy = cy - (ev.clientY - rect.top);
    const a = (Math.atan2(dy, dx) * 180) / Math.PI;
    // The slider runs 0–180°: a normal below the axis mirrors to above it.
    setAngle(Math.round(Math.abs(a)));
  };

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={`${SCENE_CANVAS_CLASS} cursor-grab`}
            style={{ width, height, touchAction: "pan-y" }}
            onPointerDown={(ev) => {
              dragging.current = true;
              ev.currentTarget.setPointerCapture(ev.pointerId);
              angleFromPointer(ev);
            }}
            onPointerMove={(ev) => dragging.current && angleFromPointer(ev)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "cos θ", value: cos.toFixed(2).replace("-", "−"), guideKey: "cos" },
              {
                label: "Φ",
                value: `${flux.toFixed(1).replace("-", "−")} N·m²/C`,
                color: "var(--color-magenta)",
                guideKey: "flux",
              },
              { label: t("threading"), value: `${threading} / ${ROWS}`, guideKey: "threading" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="θ"
            ariaLabel={t("angle")}
            guideKey="angle"
            value={angle}
            min={0}
            max={180}
            step={1}
            onChange={setAngle}
            display={`${angle}°`}
          />
          <p className="m-0 text-[length:var(--figure-fs-11,11px)] text-[var(--color-fg-2)]">{t("hint")}</p>
        </SceneControlGroup>
      </div>
    </div>
  );
}
