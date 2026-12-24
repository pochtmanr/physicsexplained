"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { LinkedRow } from "@/components/physics/image-charge-plane-scene";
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
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { electricFieldAtPoint, type Charge } from "@/lib/physics/electric-field";
import { alongPolyline, traceFieldLine } from "@/lib/physics/field-lines";
import { formatSi } from "@/lib/physics/format-si";
import {
  centreImageForSphere,
  forceFromGroundedSphere,
  forceFromInsulatedSphere,
  imageChargeForSphere,
  leavingLineAngles,
} from "@/lib/physics/method-of-images";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 380;
/** Sphere radius, m, and the real charge, C. */
const R = 0.5;
const Q = 1e-9;
/** Metres the view shows across and up. */
const VIEW_W = 3.4;
const VIEW_H = 1.9;
const N_LINES = 20;
/** The sphere's centre, m from the middle of the view; the real charge is on the other side. */
const CENTRE_X = -0.8;

type Mode = "grounded" | "insulated";

/**
 * FIG.07d: the image in a sphere. A real +q at distance a from the centre;
 * inside the sphere, an image −q·R/a at R²/a. Outside the sphere their
 * combined field is the true field, and its lines meet the sphere square on.
 * An insulated neutral sphere has a second image +q·R/a at the centre, and
 * as many lines leave its far side as land on its near side.
 */
export function ImageChargeSphereScene() {
  const t = useTranslations("scenes.imageChargeSphere");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: MAX_HEIGHT,
    minHeight: 220,
    initialWidth: 640,
    fullView: "fill",
  });
  const [a, setA] = useState(1.2);
  const [mode, setMode] = useState<Mode>("grounded");

  const image = imageChargeForSphere(Q, a, R);
  const insulated = mode === "insulated";
  const second = insulated ? centreImageForSphere(Q, a, R) : 0;
  const sources = useMemo<Charge[]>(
    () => [
      { q: Q, x: CENTRE_X + a, y: 0 },
      { q: image.q, x: CENTRE_X + image.distance, y: 0 },
      { q: second, x: CENTRE_X, y: 0 },
    ],
    [a, image.q, image.distance, second],
  );
  const lines = useMemo(() => {
    const seed = 0.04;
    const field = (p: { x: number; y: number }) => electricFieldAtPoint(sources, p);
    const opts = {
      step: 0.01,
      maxSteps: 2500,
      stop: (p: { x: number; y: number }) => Math.hypot(p.x - CENTRE_X, p.y) < R || Math.abs(p.x) > 6 || Math.abs(p.y) > 6,
    };
    const fromCharge = Array.from({ length: N_LINES }, (_, i) => {
      const ang = ((i + 0.5) / N_LINES) * 2 * Math.PI;
      return traceFieldLine(field, { x: sources[0].x + seed * Math.cos(ang), y: seed * Math.sin(ang) }, 1, opts);
    });
    if (second === 0) return fromCharge;
    // A neutral sphere sends out as many lines as land on it.
    const landed = fromCharge.filter((line) => {
      const end = line[line.length - 1];
      return Math.hypot(end.x - CENTRE_X, end.y) < R;
    }).length;
    const leaving = leavingLineAngles(a, R, Math.round(landed / 2)).flatMap((theta) =>
      [theta, -theta].map((ang) =>
        traceFieldLine(field, { x: CENTRE_X + 1.002 * R * Math.cos(ang), y: 1.002 * R * Math.sin(ang) }, 1, opts),
      ),
    );
    return [...fromCharge, ...leaving];
  }, [sources, second, a]);

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const pxPerM = Math.min(width / VIEW_W, height / VIEW_H);
  const cx = width / 2;
  const cy = height / 2;
  const toPx = (x: number, y: number) => ({ x: cx + x * pxPerM, y: cy - y * pxPerM });
  const centre = toPx(CENTRE_X, 0);
  const realPx = toPx(sources[0].x, 0);
  const imagePx = toPx(sources[1].x, 0);
  const chargeR = Math.max(u(8), 0.045 * pxPerM);
  const imageR = Math.max(u(5), chargeR * Math.sqrt(R / a));
  const centreR = Math.max(u(5), chargeR * Math.sqrt(R / a));
  const force = Math.abs(insulated ? forceFromInsulatedSphere(Q, a, R) : forceFromGroundedSphere(Q, a, R));

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(8);
    if (Math.hypot(px - realPx.x, py - realPx.y) <= chargeR + near) return "real";
    if (Math.hypot(px - imagePx.x, py - imagePx.y) <= imageR + u(3)) return "image";
    if (insulated && Math.hypot(px - centre.x, py - centre.y) <= centreR + u(3)) return "second";
    const r = Math.hypot(px - centre.x, py - centre.y);
    if (Math.abs(r - R * pxPerM) <= near) return "sphere";
    if (r < R * pxPerM) return "inside";
    return "lines";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => activeKey === k;

    // Sphere
    ctx.fillStyle = hexToRgba(tokens.textDim, on("inside") ? 0.2 : 0.1);
    ctx.strokeStyle = on("sphere") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(2.2);
    ctx.beginPath();
    ctx.arc(centre.x, centre.y, R * pxPerM, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Field lines outside the sphere
    const color = hexToRgba(tokens.cyan, on("lines") ? 0.95 : 0.6);
    for (const line of lines) {
      ctx.strokeStyle = color;
      ctx.lineWidth = on("lines") ? u(1.8) : u(1.2);
      ctx.beginPath();
      line.forEach((p, i) => {
        const q = toPx(p.x, p.y);
        if (i === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
      });
      ctx.stroke();
      const mid = alongPolyline(line, 0.4);
      if (mid) {
        const m = toPx(mid.at.x, mid.at.y);
        const head = u(7);
        drawArrow(ctx, m.x - (mid.dir.x * head) / 2, m.y + (mid.dir.y * head) / 2,
          m.x + (mid.dir.x * head) / 2, m.y - (mid.dir.y * head) / 2, color, u(1.2), head);
      }
    }

    // Distances from the centre: a below the sphere, R²/a above it
    const bracket = (x1: number, side: 1 | -1, label: string, lit: boolean) => {
      const y = centre.y + side * (R * pxPerM + u(16));
      ctx.strokeStyle = lit ? tokens.amber : hexToRgba(tokens.textDim, 0.8);
      ctx.lineWidth = u(1.2);
      ctx.beginPath();
      ctx.moveTo(centre.x, y - u(4));
      ctx.lineTo(centre.x, y + u(4));
      ctx.moveTo(centre.x, y);
      ctx.lineTo(x1, y);
      ctx.moveTo(x1, y - u(4));
      ctx.lineTo(x1, y + u(4));
      ctx.stroke();
      drawLabel(ctx, label, (centre.x + x1) / 2, y + side * u(15), {
        bounds, color: lit ? tokens.amber : tokens.textDim, font: tokens.fontLabel, align: "center", plate: tokens.bg, scale,
      });
    };
    bracket(realPx.x, 1, "a", on("distance") || on("real"));
    bracket(imagePx.x, -1, "R²/a", on("depth") || on("image"));

    ctx.globalAlpha = 0.9;
    drawChargeGlyph(ctx, tokens, imagePx.x, imagePx.y, imageR, -1, u(1.3));
    if (insulated) {
      drawChargeGlyph(ctx, tokens, centre.x, centre.y, centreR, 1, u(1.3));
      if (on("second")) drawFocusRing(ctx, centre.x, centre.y, centreR + u(5), tokens.cyan, scale);
    }
    ctx.globalAlpha = 1;
    drawLabel(ctx, "q′", imagePx.x, centre.y + imageR + u(11), {
      bounds, color: tokens.blue, font: tokens.fontLabel, align: "center", scale,
    });
    drawLabel(ctx, "+q", realPx.x + chargeR + u(4), realPx.y - chargeR - u(10), {
      bounds, color: tokens.red, font: tokens.fontLabel, align: "left", plate: tokens.bg, scale,
    });
    drawChargeGlyph(ctx, tokens, realPx.x, realPx.y, chargeR, 1, u(1.5));
    if (on("real") || on("force")) drawFocusRing(ctx, realPx.x, realPx.y, chargeR + u(5), tokens.cyan, scale);
    if (on("image") || on("imageQ")) drawFocusRing(ctx, imagePx.x, imagePx.y, imageR + u(5), tokens.cyan, scale);
  });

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
              { label: "q′", value: `${(image.q / Q).toFixed(2).replace("-", "−")} q`, color: "var(--color-blue)", guideKey: "imageQ" },
              { label: "R²/a", value: `${image.distance.toFixed(3)} m`, guideKey: "depth" },
              ...(insulated
                ? [{ label: t("second"), value: `+${(second / Q).toFixed(2)} q`, color: "var(--color-red)", guideKey: "second" }]
                : []),
              { label: "|F|", value: formatSi(force, "N"), color: "var(--color-amber)", guideKey: "force" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="mode">
            <span className="text-sm text-[var(--color-fg-2)]">{t("mode")}</span>
            {(["grounded", "insulated"] as const).map((m) => (
              <Button key={m} active={mode === m} aria-pressed={mode === m} onClick={() => setMode(m)}>
                {t(`modes.${m}`)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider label="a" ariaLabel={t("distance")} guideKey="distance" value={a} min={0.6} max={2.2} step={0.02}
            onChange={setA} display={`${a.toFixed(2)} m`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
