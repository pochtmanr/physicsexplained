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
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { wavelengthToRGB } from "@/lib/physics/electromagnetism/visible-color";
import { formatSi } from "@/lib/physics/format-si";
import {
  VISIBLE_NM,
  planckLambda,
  rayleighJeansLambda,
  stefanBoltzmannExitance,
  visibleFraction,
  wienApproxLambda,
  wienPeakLambda,
} from "@/lib/physics/quantum/blackbody";
import {
  axisPower,
  formatKelvin,
  formatWavelength,
  powerPrefix,
  roundKelvin,
} from "./plot-helpers";

/** Wavelength axis, metres, logarithmic: 100 nm to 100 µm. */
const LAM_MIN = 1e-7;
const LAM_MAX = 1e-4;
const LOG_MIN = Math.log10(LAM_MIN);
const LOG_MAX = Math.log10(LAM_MAX);
/** Temperature slider, kelvin. */
const T_MIN = 300;
const T_MAX = 10000;
/** Axis ticks in µm: decades always, 2 and 5 when there is room. */
const TICKS_MAJOR = [0.1, 1, 10, 100];
const TICKS_MINOR = [0.2, 0.5, 2, 5, 20, 50];
/** B_λ is drawn in W·sr⁻¹·m⁻²·µm⁻¹: SI value × 10⁻⁶. */
const PER_UM = 1e-6;

/**
 * FIG.01b — the black-body spectrum at one temperature, on a logarithmic
 * wavelength axis, with the two classical formulas it replaced: Rayleigh–Jeans
 * (right at long wavelengths, infinite at short ones) and Wien's 1896 law
 * (right at short wavelengths, too low at long ones). The vertical axis
 * rescales with temperature so the curve always fits; the readout gives σT⁴.
 */
export function PlanckSpectrumScene() {
  const t = useTranslations("scenes.planckSpectrum");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 430,
    minHeight: 280,
    initialWidth: 640,
    fullView: "fill",
  });
  const [T, setT] = useState(5780);

  const u = (n: number) => n * tokens.scale;
  const padL = u(48);
  const padR = u(16);
  const padT = u(40);
  const stripH = u(9);
  const padB = u(46) + stripH;
  const plotW = Math.max(10, width - padL - padR);
  const plotH = Math.max(10, height - padT - padB);
  const x0 = padL;
  const yBase = padT + plotH; // the B = 0 line
  const stripTop = yBase + u(4);

  const lamPeak = wienPeakLambda(T);
  const bPeak = planckLambda(lamPeak, T) * PER_UM;
  const yMaxRaw = bPeak * 1.18;
  const power = axisPower(yMaxRaw);
  const unit = 10 ** power;
  const yMax = yMaxRaw / unit;

  const toX = (lam: number) => x0 + ((Math.log10(lam) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * plotW;
  const toLam = (px: number) => 10 ** (LOG_MIN + ((px - x0) / plotW) * (LOG_MAX - LOG_MIN));
  const toY = (v: number) => yBase - (v / yMax) * plotH;
  const val = (f: (l: number, T: number) => number, lam: number) => (f(lam, T) * PER_UM) / unit;

  const curves = {
    planck: (lam: number) => val(planckLambda, lam),
    rayleighJeans: (lam: number) => val(rayleighJeansLambda, lam),
    wien: (lam: number) => val(wienApproxLambda, lam),
  } as const;
  type CurveKey = keyof typeof curves;

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px < x0 - u(4) || px > x0 + plotW + u(4)) return null;
    if (py >= stripTop - u(2) && py <= stripTop + stripH + u(4)) {
      const lam = toLam(px) * 1e9;
      return lam >= VISIBLE_NM[0] && lam <= VISIBLE_NM[1] ? "visible" : null;
    }
    if (py < padT - u(10) || py > yBase + u(2)) return null;
    if (Math.abs(px - toX(lamPeak)) <= u(5) && py > toY(curves.planck(lamPeak)) + u(8)) {
      return "peak";
    }
    const lam = toLam(px);
    let best: CurveKey | null = null;
    let bestD = u(9);
    for (const key of Object.keys(curves) as CurveKey[]) {
      const y = toY(Math.min(curves[key](lam), yMax * 1.5));
      const d = Math.abs(py - y);
      if (d < bestD) {
        bestD = d;
        best = key;
      }
    }
    if (best) return best;
    const lamNm = lam * 1e9;
    if (lamNm >= VISIBLE_NM[0] && lamNm <= VISIBLE_NM[1]) return "visible";
    return null;
  });
  const active = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => active === k || (k === "visible" && active === "visibleShare");
    const marks = ["planck", "rayleighJeans", "wien", "peak"];
    const dim = (k: string) => (active && marks.includes(active) && active !== k ? 0.35 : 1);

    // ---- Visible band: faint column in the plot, coloured strip under the axis ----
    const xv0 = toX(VISIBLE_NM[0] * 1e-9);
    const xv1 = toX(VISIBLE_NM[1] * 1e-9);
    ctx.fillStyle = hexToRgba(tokens.textBright, on("visible") ? 0.1 : 0.045);
    ctx.fillRect(xv0, padT, xv1 - xv0, plotH);
    for (let px = Math.floor(xv0); px < xv1; px++) {
      const { r, g, b } = wavelengthToRGB(toLam(px + 0.5) * 1e9);
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(px, stripTop, 1, stripH);
    }
    // Ultraviolet and infrared: labelled bands, not invented colours.
    ctx.fillStyle = hexToRgba(tokens.textBright, 0.12);
    ctx.fillRect(x0, stripTop, xv0 - x0, stripH);
    ctx.fillRect(xv1, stripTop, x0 + plotW - xv1, stripH);
    if (on("visible")) {
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(1.5);
      ctx.strokeRect(xv0 - u(1), stripTop - u(1), xv1 - xv0 + u(2), stripH + u(2));
    }
    const stripMid = stripTop + stripH / 2;
    drawLabel(ctx, t("uv"), (x0 + xv0) / 2, stripMid, {
      bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center",
    });
    drawLabel(ctx, t("infrared"), (xv1 + x0 + plotW) / 2, stripMid, {
      bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center",
    });

    // ---- Grid and axes ----
    const { ticks: yTicks, step: yStep } = niceTicks(0, yMax, plotH > u(200) ? 5 : 4);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const tick of yTicks) {
      if (tick === 0) continue;
      const y = toY(tick);
      ctx.moveTo(x0, y);
      ctx.lineTo(x0 + plotW, y);
    }
    const roomy = plotW > u(380);
    for (const um of [...TICKS_MAJOR, ...(roomy ? TICKS_MINOR : [])]) {
      const x = toX(um * 1e-6);
      ctx.moveTo(x, padT);
      ctx.lineTo(x, yBase);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(x0, padT);
    ctx.lineTo(x0, yBase);
    ctx.lineTo(x0 + plotW, yBase);
    ctx.stroke();

    // ---- Curves (Planck last, on top) ----
    const drawCurve = (key: CurveKey, color: string, dash: number[]) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, padT - u(14), plotW, plotH + u(14));
      ctx.clip();
      ctx.strokeStyle = color;
      ctx.globalAlpha = dim(key);
      ctx.lineWidth = u(on(key) ? 3 : 2);
      ctx.setLineDash(dash.map(u));
      ctx.beginPath();
      const n = Math.max(200, Math.round(plotW));
      let started = false;
      for (let i = 0; i <= n; i++) {
        const px = x0 + (i / n) * plotW;
        const v = curves[key](toLam(px));
        const y = toY(Math.min(v, yMax * 1.2));
        if (!started) {
          ctx.moveTo(px, y);
          started = true;
        } else ctx.lineTo(px, y);
      }
      ctx.stroke();
      ctx.restore();
    };
    drawCurve("rayleighJeans", tokens.orange, []);
    drawCurve("wien", tokens.purple, [6, 4]);
    drawCurve("planck", tokens.cyan, []);

    // ---- Wien peak marker ----
    const xp = toX(lamPeak);
    const yp = toY(curves.planck(lamPeak));
    ctx.strokeStyle = tokens.amber;
    ctx.globalAlpha = dim("peak");
    ctx.lineWidth = on("peak") ? u(2) : u(1.25);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(xp, yp);
    ctx.lineTo(xp, yBase);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(xp, yp, u(on("peak") ? 5 : 4), 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    drawLabel(ctx, `λ_max ${formatWavelength(lamPeak)}`, xp, yp - u(12), {
      bounds, color: tokens.amber, font: tokens.fontHudSmall, align: "center",
      plate: tokens.bg1, scale: tokens.scale,
    });

    // ---- Curve names ----
    // Rayleigh–Jeans: where it leaves the top of the plot.
    let lamExit = LAM_MIN;
    for (let i = 0; i <= 400; i++) {
      const lam = 10 ** (LOG_MIN + (i / 400) * (LOG_MAX - LOG_MIN));
      if (curves.rayleighJeans(lam) <= yMax) {
        lamExit = lam;
        break;
      }
    }
    drawLabel(ctx, `${t("rayleighJeans")} → ∞`, Math.min(toX(lamExit) + u(6), x0 + plotW), padT - u(10), {
      bounds, color: tokens.orange, font: tokens.fontHudSmall, align: "left",
      plate: tokens.bg1, scale: tokens.scale,
    });
    // Wien: in the long-wavelength tail, where it has dropped below Planck.
    const lamW = Math.min(lamPeak * 5, LAM_MAX / 1.5);
    drawLabel(ctx, t("wien"), toX(lamW), toY(curves.wien(lamW)) + u(14), {
      bounds, color: tokens.purple, font: tokens.fontHudSmall, align: "left",
      plate: tokens.bg1, scale: tokens.scale,
    });
    // Planck: just past the peak, above the curve.
    const lamP = lamPeak * 2.2;
    drawLabel(ctx, t("planck"), toX(lamP) + u(4), toY(curves.planck(lamP)) - u(10), {
      bounds, color: tokens.cyan, font: tokens.fontLabel, align: "left",
      plate: tokens.bg1, scale: tokens.scale,
    });

    // ---- Axis numbers ----
    for (const tick of yTicks) {
      drawLabel(ctx, formatTick(tick, yStep), x0 - u(6), toY(tick), {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right",
      });
    }
    const tickY = stripTop + stripH + u(11);
    for (const um of [...TICKS_MAJOR, ...(roomy ? TICKS_MINOR : [])]) {
      drawLabel(ctx, String(um), toX(um * 1e-6), tickY, {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center",
      });
    }
    drawLabel(ctx, t("xAxis"), x0 + plotW, tickY + u(16), {
      bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right",
    });
    drawLabel(ctx, `B_λ  (${powerPrefix(power)}W·sr⁻¹·m⁻²·µm⁻¹)`, x0, padT - u(28), {
      bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "left",
    });

    // ---- Measurement guideline under the pointer ----
    const p = hover.pointer;
    if (p && p.x >= x0 && p.x <= x0 + plotW && p.y >= padT && p.y <= yBase) {
      const lam = toLam(p.x);
      const v = curves.planck(lam);
      const y = toY(Math.min(v, yMax));
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.lineTo(p.x, y);
      ctx.lineTo(p.x, yBase);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(p.x, y, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      drawLabel(ctx, v.toPrecision(3), x0 - u(4), y, {
        bounds, color: tokens.cyan, font: tokens.fontHudSmall, align: "right",
        plate: tokens.bg1, scale: tokens.scale,
      });
      drawLabel(ctx, formatWavelength(lam), p.x, yBase - u(3), {
        bounds, color: tokens.textBright, font: tokens.fontHudSmall, align: "center",
        baseline: "bottom", plate: tokens.bg1, scale: tokens.scale,
      });
      const ratio = rayleighJeansLambda(lam, T) / planckLambda(lam, T);
      if (Number.isFinite(ratio)) {
        drawLabel(ctx, `${t("ratio")} ${ratio < 100 ? ratio.toFixed(2) : ratio.toExponential(1)}`, p.x + u(10), y - u(14), {
          bounds, color: tokens.orange, font: tokens.fontHudSmall, align: "left",
          plate: tokens.bg1, scale: tokens.scale,
        });
      }
    }
  });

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
              { label: "λ_max", value: formatWavelength(lamPeak), color: "var(--color-amber)", guideKey: "peak" },
              { label: "σT⁴", value: formatSi(stefanBoltzmannExitance(T), "W/m²"), guideKey: "power" },
              { label: t("visibleShare"), value: `${(share * 100).toFixed(share < 0.01 ? 3 : 1)} %`, guideKey: "visibleShare" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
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
