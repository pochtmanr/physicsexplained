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
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  MO_K_ALPHA,
  comptonSpectrumIntensity,
  comptonSpectrumPeaks,
} from "@/lib/physics/quantum/compton-quantum";

/** Compton's graphite spectra (Phys. Rev. 22, 409, 1923): the primary beam (0°) and 45°, 90°, 135°. */
const COMPTON_ANGLES = [0, 45, 90, 135];
const LAMBDA0_PM = MO_K_ALPHA * 1e12;
const X_LO = LAMBDA0_PM - 2.5;
const X_HI = LAMBDA0_PM + 7.5;
const Y_MAX = 1.1;

/**
 * FIG.03a — what Compton's spectrometer recorded. Mo Kα scattered by
 * graphite, intensity against wavelength at angle θ: an unshifted peak at
 * λ₀ (tightly bound electrons; the whole atom recoils) and a shifted peak at
 * λ₀ + λ_C(1 − cos θ). Peak positions are exact; widths and heights are
 * schematic (the guide says so).
 */
export function ComptonSpectrumScene() {
  const t = useTranslations("scenes.comptonSpectrum");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: 400,
    minHeight: 260,
    initialWidth: 600,
    fullView: "fill",
  });
  const [thetaDeg, setThetaDeg] = useState(90);
  const theta = (thetaDeg * Math.PI) / 180;
  const peaks = comptonSpectrumPeaks(MO_K_ALPHA, theta);
  const unPm = peaks.unshiftedCentre * 1e12;
  const shPm = peaks.shiftedCentre * 1e12;

  const u = (n: number) => n * tokens.scale;
  const gx = u(40);
  const gy = u(50);
  const gw = width - gx - u(18);
  const gh = height - gy - u(44);
  const toPx = (lPm: number, y: number) => ({
    x: gx + ((lPm - X_LO) / (X_HI - X_LO)) * gw,
    y: gy + gh - (y / Y_MAX) * gh,
  });
  const intensity = (lPm: number) => comptonSpectrumIntensity(lPm * 1e-12, peaks);

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px < gx || px > gx + gw || py < gy - u(30) || py > gy + gh) return null;
    const xu = toPx(unPm, 0).x;
    const xs = toPx(shPm, 0).x;
    if (py < gy && Math.abs(xs - xu) > u(8) && px > Math.min(xu, xs) && px < Math.max(xu, xs)) return "separation";
    if (Math.abs(px - xs) < u(12) && Math.abs(xs - xu) > u(8)) return "shifted";
    if (Math.abs(px - xu) < u(12)) return "unshifted";
    return null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // Grid and axes
    const { ticks, step } = niceTicks(X_LO, X_HI, gw > u(420) ? 8 : 5);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const tk of ticks) {
      const p = toPx(tk, 0);
      if (p.x <= gx) continue;
      ctx.moveTo(p.x, gy);
      ctx.lineTo(p.x, gy + gh);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // Components (dashed), then the recorded total
    const drawCurve = (f: (l: number) => number, color: string, lw: number, dash: number[]) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.setLineDash(dash);
      ctx.beginPath();
      for (let i = 0; i <= 300; i++) {
        const l = X_LO + ((X_HI - X_LO) * i) / 300;
        const p = toPx(l, f(l));
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };
    const g = (l: number, c: number, w: number) => Math.exp(-0.5 * ((l - c) / w) ** 2);
    const unW = peaks.unshiftedWidth * 1e12;
    const shW = peaks.shiftedWidth * 1e12;
    drawCurve(
      (l) => peaks.unshiftedHeight * g(l, unPm, unW),
      key === "unshifted" ? tokens.textBright : tokens.textDim,
      u(key === "unshifted" ? 2.5 : 1.25),
      [u(4), u(3)],
    );
    drawCurve(
      (l) => peaks.shiftedHeight * g(l, shPm, shW),
      key === "shifted" ? tokens.magenta : hexToRgba(tokens.magenta, 0.7),
      u(key === "shifted" ? 2.5 : 1.25),
      [u(4), u(3)],
    );
    // Fill under the total
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.1);
    ctx.beginPath();
    ctx.moveTo(gx, gy + gh);
    for (let i = 0; i <= 300; i++) {
      const l = X_LO + ((X_HI - X_LO) * i) / 300;
      const p = toPx(l, intensity(l));
      ctx.lineTo(p.x, p.y);
    }
    ctx.lineTo(gx + gw, gy + gh);
    ctx.closePath();
    ctx.fill();
    drawCurve(intensity, tokens.cyan, u(2), []);

    // Exact peak positions
    const markers: [number, string, string][] = [
      [unPm, "λ₀", "unshifted"],
      [shPm, "λ′", "shifted"],
    ];
    for (const [l, label, k] of markers) {
      if (k === "shifted" && thetaDeg === 0) continue;
      const p = toPx(l, 0);
      const color = k === "shifted" ? tokens.magenta : tokens.textDim;
      ctx.strokeStyle = color;
      ctx.lineWidth = key === k ? u(1.5) : 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(p.x, gy);
      ctx.lineTo(p.x, gy + gh);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, label, p.x + (k === "shifted" ? u(6) : -u(6)), gy + u(10), {
        bounds,
        color,
        align: k === "shifted" ? "left" : "right",
        font: tokens.fontHud,
        plate: tokens.bg,
        scale: tokens.scale,
      });
    }

    // Separation bracket above the plot
    const xu = toPx(unPm, 0).x;
    const xs = toPx(shPm, 0).x;
    if (xs - xu > u(10)) {
      const by = gy - u(12);
      const col = key === "separation" ? tokens.textBright : tokens.axes;
      drawArrow(ctx, (xu + xs) / 2, by, xu, by, col, u(1.25), u(6));
      drawArrow(ctx, (xu + xs) / 2, by, xs, by, col, u(1.25), u(6));
      drawLabel(ctx, `Δλ = ${(shPm - unPm).toFixed(2)} pm`, (xu + xs) / 2, by - u(10), {
        bounds,
        color: col,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
      });
    }

    // Axis labels
    for (const tk of ticks) {
      const p = toPx(tk, 0);
      if (p.x < gx - 1 || p.x > gx + gw + 1) continue;
      drawLabel(ctx, formatTick(tk, step), p.x, gy + gh + u(12), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, "λ (pm)", gx + gw, gy + gh + u(30), {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
    });
    drawLabel(ctx, t("intensity"), gx, gy - u(40), {
      bounds,
      color: tokens.textLabel,
      align: "left",
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
    drawLabel(ctx, `θ = ${thetaDeg}°`, gx + gw - u(4), gy + u(30), {
      bounds,
      color: key === "angle" ? tokens.textBright : tokens.textDim,
      align: "right",
      font: tokens.fontHudLarge,
    });

    // Measurement guideline: the recorded intensity at the pointer
    const p = hover.pointer;
    if (p && p.x >= gx && p.x <= gx + gw && p.y >= gy && p.y <= gy + gh) {
      const l = X_LO + ((p.x - gx) / gw) * (X_HI - X_LO);
      const at = toPx(l, intensity(l));
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(at.x, gy + gh);
      ctx.lineTo(at.x, at.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(at.x, at.y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      drawLabel(ctx, `${l.toFixed(2)} pm`, at.x, gy + gh - u(10), {
        bounds,
        color: tokens.textBright,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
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
              { label: t("unshifted"), value: `${unPm.toFixed(2)} pm`, guideKey: "unshifted" },
              { label: t("shifted"), value: `${shPm.toFixed(2)} pm`, color: "var(--color-magenta)", guideKey: "shifted" },
              { label: "Δλ", value: `${(shPm - unPm).toFixed(2)} pm`, guideKey: "separation" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="θ"
            ariaLabel={t("angle")}
            guideKey="angle"
            value={thetaDeg}
            min={0}
            max={180}
            step={1}
            onChange={setThetaDeg}
            display={`${thetaDeg}°`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[var(--color-fg-2)]">{t("comptonAngles")}</span>
            {COMPTON_ANGLES.map((a) => (
              <Button key={a} active={thetaDeg === a} onClick={() => setThetaDeg(a)}>
                {`${a}°`}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
