"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { GuideRow, drawLegend } from "@/components/physics/aharonov-bohm-kit";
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
} from "@/components/physics/_shared";
import { abCentreIntensity, abEnvelope, abIntensity } from "@/lib/physics/electromagnetism/aharonov-bohm";

/** Half of the screen shown, in fringe spacings. */
const S_MAX = 3.5;
/** Largest flux, in h/e. */
const FLUX_MAX = 2;
const STEPS = 280;
const GHOST_DASH = [4, 3];
const CHARGES = [1, 2] as const;

/**
 * The phase read off the fringes: above, the pattern on the screen under its
 * fixed envelope; below, the brightness in the middle against the flux, which
 * repeats every h/e for one electron charge and every h/2e for two.
 */
export function FluxPhaseShiftFringesScene() {
  const t = useTranslations("scenes.abFringes");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64,
    maxHeight: 450,
    minHeight: 390,
    initialWidth: 640,
    fullView: "fill",
  });
  const [flux, setFlux] = useState(0.25);
  const [charge, setCharge] = useState<1 | 2>(1);
  const shift = flux * charge;
  const middle = abCentreIntensity(flux, charge);

  // ---- Layout: the screen above, the periodic graph below ----
  const u = (n: number) => n * tokens.scale;
  const left = u(30);
  const right = width - u(14);
  const room = height - u(28 + 68 + 42);
  const screen = { top: u(28), bottom: u(28) + room * 0.6 };
  const period = { top: screen.bottom + u(68), bottom: height - u(42) };
  const sToX = (s: number) => left + ((s + S_MAX) / (2 * S_MAX)) * (right - left);
  const fToX = (f: number) => left + (f / FLUX_MAX) * (right - left);
  const toY = (i: number, box: { top: number; bottom: number }) => box.bottom - i * (box.bottom - box.top);
  const inBox = (x: number, y: number, box: { top: number; bottom: number }) =>
    x >= left && x <= right && y >= box.top && y <= box.bottom;
  const toS = (x: number) => -S_MAX + ((x - left) / (right - left)) * 2 * S_MAX;
  const toF = (x: number) => ((x - left) / (right - left)) * FLUX_MAX;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inBox(x, y, screen)) {
      return Math.abs(y - toY(abEnvelope(toS(x)), screen)) < u(8) ? "envelope" : "shift";
    }
    if (inBox(x, y, period)) return "middle";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const curve = (box: { top: number; bottom: number }, value: (part: number) => number) => {
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const x = left + (i / STEPS) * (right - left);
        const y = toY(value(i / STEPS), box);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    };
    const atS = (f: (s: number) => number) => (part: number) => f(-S_MAX + part * 2 * S_MAX);

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const box of [screen, period]) {
      ctx.strokeStyle = tokens.grid;
      line(left, box.top, right, box.top);
      ctx.strokeStyle = tokens.axes;
      line(left, box.top, left, box.bottom);
      line(left, box.bottom, right, box.bottom);
      for (const i of [0, 1]) drawLabel(ctx, String(i), left - u(6), toY(i, box), { ...small, align: "right" });
    }
    for (let s = -3; s <= 3; s++) {
      line(sToX(s), screen.bottom, sToX(s), screen.bottom + u(4));
      drawLabel(ctx, String(s).replace("-", "−"), sToX(s), screen.bottom + u(13), { ...small, align: "center" });
    }
    for (const f of [0, 0.5, 1, 1.5, 2]) {
      line(fToX(f), period.bottom, fToX(f), period.bottom + u(4));
      drawLabel(ctx, String(f), fToX(f), period.bottom + u(13), { ...small, align: "center" });
    }
    const middleX = (left + right) / 2;
    drawLabel(ctx, t("position"), middleX, screen.bottom + u(31), { ...prose, align: "center" });
    drawLabel(ctx, t("middleTitle"), middleX, period.top - u(13), { ...prose, align: "center" });
    drawLabel(ctx, t("fluxAxis"), middleX, period.bottom + u(31), { ...prose, align: "center" });

    // ---- Fringes on the screen ----
    const live = (s: number) => abIntensity(s, shift);
    curve(screen, atS(live));
    ctx.lineTo(right, screen.bottom);
    ctx.lineTo(left, screen.bottom);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.14);
    ctx.fill();
    ctx.strokeStyle = hexToRgba(tokens.textLabel, 0.8);
    ctx.lineWidth = u(1);
    ctx.setLineDash(GHOST_DASH.map(u));
    curve(screen, atS((s) => abIntensity(s, 0)));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = on("envelope") ? tokens.purple : hexToRgba(tokens.purple, 0.7);
    ctx.lineWidth = u(on("envelope") ? 3 : 1.25);
    curve(screen, atS((s) => abEnvelope(s)));
    ctx.stroke();
    ctx.strokeStyle = on("envelope") ? hexToRgba(tokens.cyan, 0.35) : tokens.cyan;
    ctx.lineWidth = u(on("shift") || on("phase") ? 3 : 2);
    curve(screen, atS(live));
    ctx.stroke();
    if (shift >= 0.15) {
      const y = screen.bottom - u(9);
      drawArrow(ctx, sToX(0), y, sToX(Math.min(shift, S_MAX)), y, tokens.mint, u(2), u(6));
    }
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(sToX(0), toY(middle, screen), u(4), 0, Math.PI * 2);
    ctx.fill();

    // ---- The middle of the screen against the flux ----
    for (const q of [charge === 1 ? 2 : 1, charge] as const) {
      const chosen = q === charge;
      ctx.strokeStyle = chosen ? tokens.amber : hexToRgba(tokens.textLabel, 0.4);
      ctx.lineWidth = u(chosen ? (on("middle") || on("charge") ? 3 : 2) : 1);
      curve(period, (part) => abCentreIntensity(part * FLUX_MAX, q));
      ctx.stroke();
    }
    const dot = { x: fToX(flux), y: toY(middle, period) };
    ctx.strokeStyle = on("flux") ? tokens.cyan : tokens.textDim;
    ctx.lineWidth = u(on("flux") ? 1.75 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line(dot.x, dot.y, dot.x, period.bottom);
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (on("middle")) {
      drawFocusRing(ctx, dot.x, dot.y, u(10), tokens.amber, tokens.scale);
      drawFocusRing(ctx, sToX(0), toY(middle, screen), u(9), tokens.amber, tokens.scale);
    }

    drawLegend(
      ctx,
      [
        { text: t("now"), color: tokens.cyan },
        { text: t("noFlux"), color: tokens.textLabel, dash: GHOST_DASH },
        { text: t("envelope"), color: tokens.purple },
      ],
      width / 2,
      u(12),
      tokens,
      bounds,
    );

    // ---- Measurement at the pointer ----
    if (pointer) {
      const box = inBox(pointer.x, pointer.y, screen) ? screen : inBox(pointer.x, pointer.y, period) ? period : null;
      if (box) {
        const upper = box === screen;
        const at = upper ? toS(pointer.x) : toF(pointer.x);
        const value = upper ? live(at) : abCentreIntensity(at, charge);
        const y = toY(value, box);
        const color = upper ? tokens.cyan : tokens.amber;
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(left, y, pointer.x, y);
        line(pointer.x, y, pointer.x, box.bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, value.toFixed(2), left - u(2), y, { ...plate, color, align: "right" });
        drawLabel(ctx, at.toFixed(2).replace("-", "−"), pointer.x, box.bottom + u(13), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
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
              { label: t("phase"), value: `${(2 * shift).toFixed(2)}π`, guideKey: "phase" },
              { label: t("shift"), value: shift.toFixed(2), color: "var(--color-mint)", guideKey: "shift" },
              {
                label: t("middle"),
                value: `${Math.round(100 * middle)}%`,
                color: "var(--color-amber)",
                guideKey: "middle",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("flux")}
            guideKey="flux"
            value={flux}
            min={0}
            max={FLUX_MAX}
            step={0.01}
            onChange={setFlux}
            display={`${flux.toFixed(2)} h/e`}
          />
          <GuideRow guideKey="charge">
            <span className="text-sm text-[var(--color-fg-2)]">{t("charge")}</span>
            {CHARGES.map((q) => (
              <Button key={q} active={charge === q} aria-pressed={charge === q} onClick={() => setCharge(q)}>
                {t(q === 1 ? "one" : "pair")}
              </Button>
            ))}
          </GuideRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
