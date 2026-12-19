"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { Button } from "@/components/ui/button";
import { wavelengthToRGB } from "@/lib/physics/electromagnetism/visible-color";
import {
  VISIBLE_NM,
  planckLambda,
  visibleFraction,
  wienPeakLambda,
} from "@/lib/physics/quantum/blackbody";
import {
  DRAPER_POINT_K,
  blackbodyChromaticity,
  blackbodyCss,
} from "@/lib/physics/quantum/blackbody-color";
import { formatKelvin, formatWavelength, roundKelvin } from "./plot-helpers";

const T_MIN = 500;
const T_MAX = 12000;
/** Temperature bar: logarithmic, these ends and ticks. */
const BAR_MIN = 500;
const BAR_MAX = 12000;
const BAR_TICKS = [500, 1000, 2000, 5000, 10000];
/** Spectrum inset: wavelength range, nm (linear). */
const SPEC_MIN = 200;
const SPEC_MAX = 3000;
/** Glow fades in between the Draper point and this temperature (drawing only). */
const FULL_GLOW_K = 1000;

/** Reference bodies, by message key. Temperatures in kelvin. */
const REFERENCES = [
  ["candle", 1900],
  ["bulb", 2800],
  ["sun", 5772],
  ["blueStar", 10000],
] as const;

function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.01a — the colour of a glowing body at one temperature. The Planck
 * spectrum is weighted by the CIE 1931 colour-matching functions and turned
 * into a screen colour at fixed brightness (lib/physics/quantum/blackbody-color.ts).
 * Beside it, the visible slice of the spectrum; below, every temperature's
 * colour on one bar, with familiar sources marked.
 */
export function GlowColorScene() {
  const t = useTranslations("scenes.glowColor");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 420,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [T, setT] = useState(2800);

  const u = (n: number) => n * tokens.scale;
  const pad = u(16);
  // Bottom: the temperature bar with its markers and ticks.
  const barH = u(14);
  const barBlock = u(90);
  const barTop = height - barBlock + u(36);
  const barX0 = pad + u(8);
  const barX1 = width - pad - u(8);
  // Top: the body on the start side, the spectrum inset on the other.
  const topH = height - barBlock - u(8);
  const bodyW = Math.min(width * 0.34, topH + u(20));
  const bodyCx = pad + bodyW / 2;
  const bodyCy = topH / 2 + u(4);
  const bodyR = Math.max(u(18), Math.min(bodyW / 2 - u(18), topH / 2 - u(22)));
  const specX0 = pad + bodyW + u(28);
  const specX1 = width - pad;
  const specTop = u(26);
  const specBase = topH - u(22);
  const specW = Math.max(10, specX1 - specX0);
  const specH = Math.max(10, specBase - specTop);

  const toBarX = (K: number) =>
    barX0 + ((Math.log10(K) - Math.log10(BAR_MIN)) / (Math.log10(BAR_MAX) - Math.log10(BAR_MIN))) * (barX1 - barX0);
  const toSpecX = (nm: number) => specX0 + ((nm - SPEC_MIN) / (SPEC_MAX - SPEC_MIN)) * specW;
  const toNm = (px: number) => SPEC_MIN + ((px - specX0) / specW) * (SPEC_MAX - SPEC_MIN);

  const lamPeakNm = wienPeakLambda(T) * 1e9;
  // Normalise the inset to the largest value it shows.
  const specPeakNm = Math.min(Math.max(lamPeakNm, SPEC_MIN), SPEC_MAX);
  const specNorm = planckLambda(specPeakNm * 1e-9, T);
  const specVal = (nm: number) => planckLambda(nm * 1e-9, T) / specNorm;
  const toSpecY = (v: number) => specBase - v * specH * 0.88;

  const glow = T < DRAPER_POINT_K ? 0 : Math.min(1, (T - DRAPER_POINT_K) / (FULL_GLOW_K - DRAPER_POINT_K));

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (Math.hypot(px - bodyCx, py - bodyCy) <= bodyR + u(6)) return "body";
    if (py >= barTop - u(32) && py <= barTop + barH + u(6) && px >= barX0 - u(4) && px <= barX1 + u(4)) {
      for (const [, K] of REFERENCES) {
        if (Math.abs(px - toBarX(K)) <= u(6) && py < barTop + u(2)) return "references";
      }
      return "locus";
    }
    if (px >= specX0 && px <= specX1 && py >= specTop - u(6) && py <= specBase + u(14)) {
      if (lamPeakNm <= SPEC_MAX && Math.abs(px - toSpecX(lamPeakNm)) <= u(5)) return "peak";
      const nm = toNm(px);
      if (py > specBase) return nm >= VISIBLE_NM[0] && nm <= VISIBLE_NM[1] ? "visible" : null;
      if (Math.abs(py - toSpecY(specVal(nm))) <= u(9)) return "spectrum";
      if (nm >= VISIBLE_NM[0] && nm <= VISIBLE_NM[1]) return "visible";
    }
    return null;
  });
  const active = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => active === k;

    // ======== The glowing body ========
    if (glow > 0) {
      ctx.save();
      ctx.shadowColor = blackbodyCss(T, 0.75 * glow);
      ctx.shadowBlur = u(28) * glow;
      const grad = ctx.createRadialGradient(
        bodyCx - bodyR * 0.25, bodyCy - bodyR * 0.25, bodyR * 0.1,
        bodyCx, bodyCy, bodyR,
      );
      grad.addColorStop(0, blackbodyCss(T, glow));
      grad.addColorStop(1, blackbodyCss(T, 0.82 * glow));
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bodyCx, bodyCy, bodyR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (glow < 1) {
      // The unlit body: an outline, so the reader sees there is something there.
      ctx.strokeStyle = tokens.textFaint;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(bodyCx, bodyCy, bodyR, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (on("body")) drawFocusRing(ctx, bodyCx, bodyCy, bodyR + u(6), tokens.cyan, tokens.scale);
    if (T < DRAPER_POINT_K) {
      drawLabel(ctx, t("invisible"), bodyCx, bodyCy, {
        bounds, color: tokens.textDim, font: tokens.fontHudSmall, align: "center",
      });
    }
    drawLabel(ctx, formatKelvin(T), bodyCx, bodyCy + bodyR + u(14), {
      bounds, color: tokens.textBright, font: tokens.fontLabel, align: "center",
    });

    // ======== Spectrum inset ========
    const xv0 = toSpecX(VISIBLE_NM[0]);
    const xv1 = toSpecX(VISIBLE_NM[1]);
    const visOn = on("visible") || on("visibleShare");
    // Fill under the curve: spectral colours inside the visible band, neutral outside.
    for (let px = Math.floor(specX0); px < specX1; px++) {
      const nm = toNm(px + 0.5);
      const y = toSpecY(specVal(nm));
      if (nm >= VISIBLE_NM[0] && nm <= VISIBLE_NM[1]) {
        const { r, g, b } = wavelengthToRGB(nm);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${visOn ? 0.95 : 0.75})`;
      } else {
        ctx.fillStyle = hexToRgba(tokens.textBright, 0.12);
      }
      ctx.fillRect(px, y, 1, specBase - y);
    }
    // Axis and band labels.
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(specX0, specBase);
    ctx.lineTo(specX1, specBase);
    ctx.stroke();
    if (visOn) {
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(1.5);
      ctx.strokeRect(xv0, specTop, xv1 - xv0, specH);
    }
    // Curve
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("spectrum") ? 2.5 : 1.5);
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const nm = SPEC_MIN + (i / 200) * (SPEC_MAX - SPEC_MIN);
      const x = toSpecX(nm);
      const y = toSpecY(specVal(nm));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // Peak
    if (lamPeakNm <= SPEC_MAX) {
      const xp = toSpecX(lamPeakNm);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("peak") ? 2 : 1.25);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(xp, toSpecY(specVal(lamPeakNm)));
      ctx.lineTo(xp, specBase);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, `λ_max ${formatWavelength(lamPeakNm * 1e-9)}`, xp, toSpecY(specVal(lamPeakNm)) - u(11), {
        bounds, color: tokens.amber, font: tokens.fontHudSmall, align: "center",
        plate: tokens.bg1, scale: tokens.scale,
      });
    } else {
      drawLabel(ctx, `λ_max ${formatWavelength(lamPeakNm * 1e-9)} →`, specX1, specTop - u(10), {
        bounds, color: tokens.amber, font: tokens.fontHudSmall, align: "right",
        plate: tokens.bg1, scale: tokens.scale,
      });
    }
    const bandY = specBase + u(11);
    drawLabel(ctx, t("uv"), (specX0 + xv0) / 2, bandY, {
      bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center",
    });
    drawLabel(ctx, t("visible"), (xv0 + xv1) / 2, bandY, {
      bounds, color: visOn ? tokens.cyan : tokens.textLabel, font: tokens.fontHudSmall, align: "center",
    });
    drawLabel(ctx, t("infrared"), (xv1 + specX1) / 2, bandY, {
      bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center",
    });
    drawLabel(ctx, t("specTitle"), specX0, specTop - u(10), {
      bounds, color: tokens.textDim, font: tokens.fontHudSmall, align: "left",
    });

    // ======== Temperature bar ========
    const n = Math.max(100, Math.round(barX1 - barX0));
    for (let i = 0; i < n; i++) {
      const x = barX0 + (i / n) * (barX1 - barX0);
      const K = 10 ** (Math.log10(BAR_MIN) + (i / n) * (Math.log10(BAR_MAX) - Math.log10(BAR_MIN)));
      const g = K < DRAPER_POINT_K ? 0 : Math.min(1, (K - DRAPER_POINT_K) / (FULL_GLOW_K - DRAPER_POINT_K));
      ctx.fillStyle = g > 0 ? blackbodyCss(K, g) : hexToRgba(tokens.textBright, 0.06);
      ctx.fillRect(x, barTop, (barX1 - barX0) / n + 1, barH);
    }
    ctx.strokeStyle = on("locus") ? tokens.cyan : tokens.panelBorder;
    ctx.lineWidth = on("locus") ? u(1.5) : 1;
    ctx.strokeRect(barX0, barTop, barX1 - barX0, barH);
    // Draper point
    const xd = toBarX(DRAPER_POINT_K);
    ctx.strokeStyle = tokens.textDim;
    ctx.setLineDash([u(2), u(2)]);
    ctx.beginPath();
    ctx.moveTo(xd, barTop);
    ctx.lineTo(xd, barTop + barH);
    ctx.stroke();
    ctx.setLineDash([]);
    // Reference markers above the bar.
    const refOn = on("references");
    REFERENCES.forEach(([key, K], i) => {
      const x = toBarX(K);
      ctx.fillStyle = refOn ? tokens.cyan : tokens.textDim;
      ctx.beginPath();
      ctx.moveTo(x, barTop - u(2));
      ctx.lineTo(x - u(4), barTop - u(9));
      ctx.lineTo(x + u(4), barTop - u(9));
      ctx.closePath();
      ctx.fill();
      // Alternate heights so neighbouring names do not collide.
      drawLabel(ctx, t(key), x, barTop - u(16) - (i % 2) * u(13), {
        bounds, color: refOn ? tokens.cyan : tokens.textLabel, font: tokens.fontHudSmall,
        align: "center", plate: tokens.bg1, scale: tokens.scale,
      });
    });
    // Current temperature
    const xt = toBarX(Math.min(BAR_MAX, Math.max(BAR_MIN, T)));
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(2);
    ctx.strokeRect(xt - u(2.5), barTop - u(3), u(5), barH + u(6));
    // Ticks
    const tickY = barTop + barH + u(11);
    for (const K of BAR_TICKS) {
      drawLabel(ctx, K >= 1000 ? `${K / 1000}k` : String(K), toBarX(K), tickY, {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center",
      });
    }
    drawLabel(ctx, t("barAxis"), barX1, tickY + u(15), {
      bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right",
    });
  });

  const { x: cx, y: cy } = blackbodyChromaticity(T);
  const share = visibleFraction(T);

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
              { label: "λ_max", value: formatWavelength(lamPeakNm * 1e-9), color: "var(--color-amber)", guideKey: "peak" },
              { label: "(x, y)", value: `(${cx.toFixed(3)}, ${cy.toFixed(3)})`, guideKey: "chromaticity" },
              {
                label: t("visibleShare"),
                value: `${(share * 100).toFixed(share < 0.01 ? 3 : 1)} %`,
                guideKey: "visibleShare",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="presets">
            {REFERENCES.map(([key, K]) => (
              <Button key={key} active={T === K} onClick={() => setT(K)}>
                {t(key)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label="T"
            ariaLabel={t("temperature")}
            guideKey="temperature"
            value={Math.log10(T)}
            min={Math.log10(T_MIN)}
            max={Math.log10(T_MAX)}
            step={0.001}
            onChange={(v) => setT(Math.min(T_MAX, Math.max(T_MIN, roundKelvin(10 ** v))))}
            display={formatKelvin(T)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
