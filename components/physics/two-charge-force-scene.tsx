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
  type SceneTokens,
} from "@/components/physics/_shared";
import { coulombForce } from "@/lib/physics/coulomb";
import { K_COULOMB } from "@/lib/physics/constants";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height cap; objects grow past it in full view. */
const MAX_HEIGHT = 360;
/** Largest separation on the slider, m. It spans this share of the plot. */
const R_MAX = 1;
const SPAN = 0.62;
/** Force range the arrows cover, N: the weakest and strongest pair the sliders allow. */
const F_MIN = 1e-4;
const F_MAX = (K_COULOMB * 3e-6 * 3e-6) / 0.1 ** 2;

/** Arrow length as a share of its longest, on a logarithmic scale of force. */
export function arrowShare(force: number): number {
  if (force <= 0) return 0;
  const share = Math.log10(force / F_MIN) / Math.log10(F_MAX / F_MIN);
  return Math.min(1, Math.max(0.08, share));
}

function chargeColor(tokens: SceneTokens, q: number): string {
  return q > 0 ? tokens.red : q < 0 ? tokens.blue : tokens.textMute;
}

/** A charge as a disc with its sign. */
function drawCharge(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  x: number,
  y: number,
  radius: number,
  q: number,
  lineWidth: number,
) {
  const color = chargeColor(tokens, q);
  ctx.fillStyle = hexToRgba(color, 0.22);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  const arm = radius * 0.45;
  ctx.beginPath();
  if (q !== 0) {
    ctx.moveTo(x - arm, y);
    ctx.lineTo(x + arm, y);
  }
  if (q > 0) {
    ctx.moveTo(x, y - arm);
    ctx.lineTo(x, y + arm);
  }
  ctx.stroke();
}

/**
 * FIG.01b — two point charges on an axis. The arrows are the forces each
 * charge feels: equal in size, opposite in direction, outward for like signs
 * and inward for unlike ones. Arrow length follows the force on a
 * logarithmic scale, because the force spans five powers of ten over the
 * sliders' range; the readouts give the exact value.
 */
export function TwoChargeForceScene() {
  const t = useTranslations("scenes.twoChargeForce");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: MAX_HEIGHT,
    minHeight: 200,
    initialWidth: 640,
    fullView: "fill",
  });
  const [q1, setQ1] = useState(1); // µC
  const [q2, setQ2] = useState(1); // µC
  const [r, setR] = useState(0.5); // m

  const f2 = coulombForce({ q: q1 * 1e-6, x: 0, y: 0 }, { q: q2 * 1e-6, x: r, y: 0 });
  const force = Math.abs(f2.x);
  const sign = Math.sign(q1 * q2); // +1 repel, −1 attract, 0 none

  // ---- Layout (shared by the drawing and the hit test) ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;
  const padX = u(40);
  const plotW = width - 2 * padX;
  const axisY = height * 0.5;
  const radius = (q: number) => o(10 + Math.min(6, Math.abs(q) * 2));
  const r1 = radius(q1);
  const r2 = radius(q2);
  const sepPx = Math.max((r / R_MAX) * plotW * SPAN, r1 + r2 + u(6));
  const x1 = width / 2 - sepPx / 2;
  const x2 = width / 2 + sepPx / 2;
  const rMax = o(16);
  // Force on q₁ above the axis, force on q₂ below: they never cross.
  const arrowGap = u(14);
  const arrow1Y = axisY - rMax - arrowGap;
  const arrow2Y = axisY + rMax + arrowGap;
  // Names above the bracket, whose ticks stand over the charges.
  const bracketY = arrow1Y - u(24);
  const maxArrow = Math.min(o(110), plotW * 0.2);
  const arrowLen = sign === 0 ? 0 : o(10) + (maxArrow - o(10)) * arrowShare(force);
  // Repulsion pushes q₁ left and q₂ right; attraction the other way.
  const dir1 = sign > 0 ? -1 : 1;
  const dir2 = -dir1;

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (Math.hypot(px - x1, py - axisY) <= r1 + reach) return "q1";
    if (Math.hypot(px - x2, py - axisY) <= r2 + reach) return "q2";
    const onArrow = (x0: number, dir: number, y: number) =>
      arrowLen > 0 &&
      Math.abs(py - y) <= reach &&
      px >= Math.min(x0, x0 + dir * arrowLen) - reach &&
      px <= Math.max(x0, x0 + dir * arrowLen) + reach;
    if (onArrow(x1, dir1, arrow1Y) || onArrow(x2, dir2, arrow2Y)) return "force";
    if (Math.abs(py - bracketY) <= reach && px >= x1 - reach && px <= x2 + reach) return "r";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // Axis
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX, axisY);
    ctx.lineTo(width - padX, axisY);
    ctx.stroke();

    // Separation bracket
    const rColor = on("r") ? tokens.cyan : tokens.textLabel;
    ctx.strokeStyle = rColor;
    ctx.lineWidth = on("r") ? u(2) : 1;
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    ctx.moveTo(x1, bracketY);
    ctx.lineTo(x2, bracketY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(x1, bracketY - u(6));
    ctx.lineTo(x1, bracketY + u(6));
    ctx.moveTo(x2, bracketY - u(6));
    ctx.lineTo(x2, bracketY + u(6));
    ctx.stroke();
    drawLabel(ctx, "r", (x1 + x2) / 2, bracketY, {
      bounds,
      color: rColor,
      font: tokens.fontLabel,
      align: "center",
      plate: tokens.bg1,
      scale,
    });

    // Charges
    drawCharge(ctx, tokens, x1, axisY, r1, q1, u(1.5));
    drawCharge(ctx, tokens, x2, axisY, r2, q2, u(1.5));
    if (on("q1")) drawFocusRing(ctx, x1, axisY, r1 + u(5), tokens.cyan, scale);
    if (on("q2")) drawFocusRing(ctx, x2, axisY, r2 + u(5), tokens.cyan, scale);
    drawLabel(ctx, "q₁", x1, bracketY - u(18), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontHudLarge,
      align: "center",
      scale,
    });
    drawLabel(ctx, "q₂", x2, bracketY - u(18), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontHudLarge,
      align: "center",
      scale,
    });

    // The force pair
    if (arrowLen > 0) {
      const width2 = on("force") ? u(3) : u(2);
      drawArrow(ctx, x1, arrow1Y, x1 + dir1 * arrowLen, arrow1Y, tokens.amber, width2, u(9));
      drawArrow(ctx, x2, arrow2Y, x2 + dir2 * arrowLen, arrow2Y, tokens.amber, width2, u(9));
    }
  }, [
    tokens, width, height, activeKey, q1, q2, r, scale, padX, axisY, x1, x2, r1, r2,
    arrow1Y, arrow2Y, bracketY, arrowLen, dir1, dir2,
  ]);

  const nature = sign > 0 ? t("repulsive") : sign < 0 ? t("attractive") : t("none");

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
              { label: "|F|", value: formatSi(force, "N"), color: "var(--color-amber)", guideKey: "force" },
              { label: t("nature"), value: nature, guideKey: "nature" },
              { label: "|F|·r²", value: formatSi(force * r * r, "N·m²"), guideKey: "product" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="q₁"
            ariaLabel={t("q1")}
            guideKey="q1"
            value={q1}
            min={-3}
            max={3}
            step={0.1}
            onChange={setQ1}
            display={`${q1.toFixed(1).replace("-", "−")} µC`}
          />
          <SceneSlider
            label="q₂"
            ariaLabel={t("q2")}
            guideKey="q2"
            value={q2}
            min={-3}
            max={3}
            step={0.1}
            onChange={setQ2}
            display={`${q2.toFixed(1).replace("-", "−")} µC`}
          />
          <SceneSlider
            label="r"
            ariaLabel={t("r")}
            guideKey="r"
            value={r}
            min={0.1}
            max={R_MAX}
            step={0.01}
            onChange={setR}
            display={`${r.toFixed(2)} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
