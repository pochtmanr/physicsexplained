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
  drawChargeGlyph,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { pointChargeField } from "@/lib/physics/electric-field";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 360;
/** Metres from the charge to the nearest edge of the view. */
const VIEW_R = 1.6;
/** Field lines drawn per nanocoulomb: the count follows the charge. */
const LINES_PER_NC = 8;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.02a — the field lines of a point charge: straight, evenly spread,
 * outward from a positive charge and inward to a negative one. Their number
 * follows the charge. A dashed circle of radius r is crossed by every line
 * whatever its size, while the field on it falls as 1/r². The gap between
 * neighbouring lines on the circle grows only as r: a flat drawing thins out
 * as 1/r, not as the field does.
 */
export function FieldLinesPointScene() {
  const t = useTranslations("scenes.fieldLinesPoint");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: MAX_HEIGHT,
    minHeight: 220,
    initialWidth: 640,
    fullView: "fill",
  });
  const [sign, setSign] = useState<1 | -1>(1);
  const [charge, setCharge] = useState(2); // nC, size
  const [radius, setRadius] = useState(1); // m

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const pxPerM = Math.min(width, height) / 2 / VIEW_R;
  const objectScale = Math.min(2.2, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;
  const cx = width / 2;
  const cy = height / 2;
  const chargeR = o(12);
  const lineCount = Math.round(LINES_PER_NC * charge);
  const reach = Math.hypot(width, height) / 2;
  const circlePx = radius * pxPerM;
  const field = pointChargeField(charge * 1e-9, radius);
  const lineGap = (2 * Math.PI * radius) / lineCount;

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const d = Math.hypot(px - cx, py - cy);
    const near = u(9);
    if (d <= chargeR + near) return "charge";
    if (Math.abs(d - circlePx) <= near) return "radius";
    return "lines";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (k: string) => activeKey === k;
    const lineColor = hexToRgba(tokens.cyan, on("lines") ? 0.95 : 0.6);

    for (let i = 0; i < lineCount; i++) {
      const a = (2 * Math.PI * i) / lineCount + Math.PI / lineCount;
      const ux = Math.cos(a);
      const uy = Math.sin(a);
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = on("lines") ? u(1.8) : u(1.2);
      ctx.beginPath();
      ctx.moveTo(cx + ux * chargeR, cy + uy * chargeR);
      ctx.lineTo(cx + ux * reach, cy + uy * reach);
      ctx.stroke();
      // One arrowhead per line, just outside the circle: the field's direction.
      // Outside the circle, or inside it when the circle nears the edge of the view.
      const at = circlePx + u(40) < VIEW_R * pxPerM ? circlePx + u(26) : circlePx - u(34);
      const head = u(7);
      const tipR = sign > 0 ? at + head : at;
      const tailR = sign > 0 ? at : at + head;
      drawArrow(
        ctx, cx + ux * tailR, cy + uy * tailR, cx + ux * tipR, cy + uy * tipR,
        lineColor, u(1.2), head,
      );
    }

    // The circle of radius r, and the crossing marks on it.
    const rOn = on("radius") || on("field") || on("product") || on("crossings");
    ctx.strokeStyle = rOn ? tokens.amber : hexToRgba(tokens.amber, 0.7);
    ctx.lineWidth = rOn ? u(2) : u(1.2);
    ctx.setLineDash([u(5), u(5)]);
    ctx.beginPath();
    ctx.arc(cx, cy, circlePx, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    if (on("crossings")) {
      ctx.fillStyle = tokens.amber;
      for (let i = 0; i < lineCount; i++) {
        const a = (2 * Math.PI * i) / lineCount + Math.PI / lineCount;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * circlePx, cy + Math.sin(a) * circlePx, u(3), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // The gap between two neighbouring lines, measured along the circle
    if (on("gap")) {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(4);
      ctx.beginPath();
      ctx.arc(cx, cy, circlePx, -Math.PI / lineCount, Math.PI / lineCount);
      ctx.stroke();
    }
    // Radius marker, running between two lines
    const ra = Math.PI / 4 + Math.PI / lineCount / 2;
    ctx.strokeStyle = hexToRgba(tokens.amber, rOn ? 1 : 0.7);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(ra) * circlePx, cy + Math.sin(ra) * circlePx);
    ctx.stroke();
    // Named just outside the circle, where even the smallest one leaves room.
    drawLabel(ctx, "r", cx + Math.cos(ra) * (circlePx + u(13)), cy + Math.sin(ra) * (circlePx + u(13)), {
      bounds: { width, height },
      color: tokens.amber,
      font: tokens.fontLabel,
      align: "center",
      plate: tokens.bg1,
      scale,
    });

    drawChargeGlyph(ctx, tokens, cx, cy, chargeR, sign, u(1.5));
    if (on("charge")) drawFocusRing(ctx, cx, cy, chargeR + u(5), tokens.cyan, scale);
  }, [tokens, width, height, activeKey, sign, lineCount, circlePx, chargeR, cx, cy, reach, scale, pxPerM]);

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
              { label: t("fieldAtR"), value: formatSi(field, "N/C"), color: "var(--color-amber)", guideKey: "field" },
              { label: "E·r²", value: formatSi(field * radius * radius, "N·m²/C"), guideKey: "product" },
              { label: t("crossings"), value: String(lineCount), guideKey: "crossings" },
              { label: t("gap"), value: `${(lineGap * 100).toFixed(1)} cm`, guideKey: "gap" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="sign">
            <span className="text-sm text-[var(--color-fg-2)]">{t("sign")}</span>
            <Button active={sign === 1} aria-pressed={sign === 1} onClick={() => setSign(1)}>
              +
            </Button>
            <Button active={sign === -1} aria-pressed={sign === -1} onClick={() => setSign(-1)}>
              −
            </Button>
          </LinkedRow>
          <SceneSlider
            label="|Q|"
            ariaLabel={t("charge")}
            guideKey="charge"
            value={charge}
            min={1}
            max={4}
            step={0.5}
            onChange={setCharge}
            display={`${charge.toFixed(1)} nC`}
          />
          <SceneSlider
            label="r"
            ariaLabel={t("radius")}
            guideKey="radius"
            value={radius}
            min={0.4}
            max={1.5}
            step={0.05}
            onChange={setRadius}
            display={`${radius.toFixed(2)} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
