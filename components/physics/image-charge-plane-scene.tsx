"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
import { electricFieldAtPoint, type Charge } from "@/lib/physics/electric-field";
import { alongPolyline, traceFieldLine } from "@/lib/physics/field-lines";
import { formatSi } from "@/lib/physics/format-si";
import { forceOnRealCharge, imageChargeForPlane, inducedSigmaPlane } from "@/lib/physics/method-of-images";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 400;
/** Metres the view shows across, and above and below the plane. */
const VIEW_W = 4;
const VIEW_UP = 1.6;
const VIEW_DOWN = 1.4;
/** The real charge, C. */
const Q = 1e-9;
const N_LINES = 18;

type View = "real" | "image";

/** A row of buttons linked to its guide entry. */
export function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.07a — a point charge above a grounded metal plane. In the real view the
 * field lines end on the plane, on the induced charge. In the image view the
 * plane is gone and a charge −q sits at the mirror point; above the plane the
 * lines are the same curves.
 */
export function ImageChargePlaneScene() {
  const t = useTranslations("scenes.imageChargePlane");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: MAX_HEIGHT,
    minHeight: 240,
    initialWidth: 640,
    fullView: "fill",
  });
  const [view, setView] = useState<View>("real");
  const [d, setD] = useState(0.5);

  const image = imageChargeForPlane(Q, d);
  const sources = useMemo<Charge[]>(() => [{ q: Q, x: 0, y: d }, { q: image.q, x: image.x, y: image.y }], [d, image.q, image.x, image.y]);

  // Lines traced once, through to the image; the real view cuts them at the plane.
  const lines = useMemo(() => {
    const seed = 0.05;
    return Array.from({ length: N_LINES }, (_, i) => {
      const a = ((i + 0.5) / N_LINES) * 2 * Math.PI;
      return traceFieldLine(
        (p) => electricFieldAtPoint(sources, p),
        { x: seed * Math.cos(a), y: d + seed * Math.sin(a) },
        1,
        { step: 0.01, maxSteps: 4000, stop: (p) => Math.hypot(p.x, p.y + d) < seed || Math.abs(p.x) > 8 || Math.abs(p.y) > 8 },
      );
    });
  }, [sources, d]);

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const pxPerM = Math.min(width / VIEW_W, height / (VIEW_UP + VIEW_DOWN));
  const cx = width / 2;
  const planeY = height * (VIEW_UP / (VIEW_UP + VIEW_DOWN));
  const toPx = (x: number, y: number) => ({ x: cx + x * pxPerM, y: planeY - y * pxPerM });
  const realPx = toPx(0, d);
  const imagePx = toPx(0, -d);
  const chargeR = Math.max(u(9), 0.05 * pxPerM);
  const F = forceOnRealCharge(Q, d);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(8);
    if (Math.hypot(px - realPx.x, py - realPx.y) <= chargeR + near) return "real";
    if (view === "image" && Math.hypot(px - imagePx.x, py - imagePx.y) <= chargeR + near) return "image";
    if (Math.abs(py - planeY) <= near) return view === "real" ? "plane" : "mirror";
    if (view === "real" && py > planeY) return "metal";
    return "lines";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => activeKey === k;
    const real = view === "real";

    // The metal, or the empty mirror world
    if (real) {
      ctx.fillStyle = hexToRgba(tokens.textDim, on("metal") || on("plane") ? 0.22 : 0.12);
      ctx.fillRect(0, planeY, width, height - planeY);
    }
    ctx.strokeStyle = real ? (on("plane") ? tokens.textBright : tokens.textDim) : hexToRgba(tokens.textDim, on("mirror") ? 0.9 : 0.45);
    ctx.lineWidth = real ? u(2.5) : u(1.2);
    if (!real) ctx.setLineDash([u(5), u(5)]);
    ctx.beginPath();
    ctx.moveTo(0, planeY);
    ctx.lineTo(width, planeY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Field lines
    const color = hexToRgba(tokens.cyan, on("lines") ? 0.95 : 0.6);
    for (const line of lines) {
      const cut = real ? line.findIndex((p) => p.y < 0) : -1;
      const shown = cut >= 0 ? line.slice(0, cut + 1) : line;
      if (shown.length < 2) continue;
      ctx.strokeStyle = color;
      ctx.lineWidth = on("lines") ? u(1.8) : u(1.2);
      ctx.beginPath();
      shown.forEach((p, i) => {
        const q = toPx(p.x, Math.max(real ? 0 : -Infinity, p.y));
        if (i === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
      });
      ctx.stroke();
      const above = shown.filter((p) => p.y >= 0);
      const mid = alongPolyline(above.length > 1 ? above : shown, 0.5);
      if (mid) {
        const a = toPx(mid.at.x, mid.at.y);
        const head = u(7);
        drawArrow(ctx, a.x - (mid.dir.x * head) / 2, a.y + (mid.dir.y * head) / 2,
          a.x + (mid.dir.x * head) / 2, a.y - (mid.dir.y * head) / 2, color, u(1.2), head);
      }
    }

    // Induced charge on the plane's surface: minus signs, largest under the charge
    if (real) {
      const lit = on("induced") || on("plane");
      const peak = inducedSigmaPlane(Q, d, 0);
      const n = Math.round(width / u(14));
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n) * width;
        const share = inducedSigmaPlane(Q, d, (x - cx) / pxPerM) / peak;
        if (share < 0.04) continue;
        const arm = u(1.5) + u(3) * share;
        ctx.strokeStyle = hexToRgba(tokens.blue, Math.min(1, (lit ? 0.5 : 0.3) + 0.7 * share));
        ctx.lineWidth = u(1) + u(1) * share;
        ctx.beginPath();
        ctx.moveTo(x - arm, planeY + u(7));
        ctx.lineTo(x + arm, planeY + u(7));
        ctx.stroke();
      }
    }

    drawChargeGlyph(ctx, tokens, realPx.x, realPx.y, chargeR, 1, u(1.5));
    if (on("real") || on("force")) drawFocusRing(ctx, realPx.x, realPx.y, chargeR + u(5), tokens.cyan, scale);
    if (!real) {
      ctx.globalAlpha = 0.85;
      ctx.setLineDash([u(3), u(3)]);
      drawChargeGlyph(ctx, tokens, imagePx.x, imagePx.y, chargeR, -1, u(1.5));
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      if (on("image")) drawFocusRing(ctx, imagePx.x, imagePx.y, chargeR + u(5), tokens.cyan, scale);
      drawLabel(ctx, "−q", imagePx.x + chargeR + u(6), imagePx.y + u(4), {
        bounds, color: tokens.blue, font: tokens.fontLabel, align: "left", plate: tokens.bg, scale,
      });
    }
    drawLabel(ctx, "+q", realPx.x + chargeR + u(6), realPx.y + u(4), {
      bounds, color: tokens.red, font: tokens.fontLabel, align: "left", plate: tokens.bg, scale,
    });

    // Height bracket
    if (on("height") || on("separation")) {
      const bx = realPx.x - chargeR - u(16);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(bx, realPx.y);
      ctx.lineTo(bx, on("separation") ? imagePx.y : planeY);
      ctx.stroke();
    }
    // Force on the real charge, toward the plane: direction only, and never past the plane
    const room = planeY - u(3) - (realPx.y + chargeR);
    const reach = Math.min(u(26), room);
    if (reach > u(4)) {
      drawArrow(ctx, realPx.x, realPx.y + chargeR, realPx.x, realPx.y + chargeR + reach, tokens.amber, on("force") ? u(3) : u(2), Math.min(u(8), reach));
    }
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
              { label: "|F|", value: formatSi(Math.abs(F), "N"), color: "var(--color-amber)", guideKey: "force" },
              { label: t("separation"), value: `${(2 * d).toFixed(2)} m`, guideKey: "separation" },
              { label: t("induced"), value: formatSi(image.q, "C"), color: "var(--color-blue)", guideKey: "induced" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="view">
            <span className="text-sm text-[var(--color-fg-2)]">{t("view")}</span>
            {(["real", "image"] as const).map((v) => (
              <Button key={v} active={view === v} aria-pressed={view === v} onClick={() => setView(v)}>
                {t(`views.${v}`)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider label="d" ariaLabel={t("height")} guideKey="height" value={d} min={0.25} max={1.2} step={0.05}
            onChange={setD} display={`${d.toFixed(2)} m`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
