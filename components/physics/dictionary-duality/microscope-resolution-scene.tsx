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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { formatEnergyEv, formatLength } from "@/components/physics/de-broglie-matter-waves/format";
import { ATOM_SPACING_RANGE } from "@/lib/physics/quantum/matter-scale";
import { electronWavelength } from "@/lib/physics/quantum/matter-waves";
import { LIGHT_LIMIT, MICROSCOPES, microscopeResolution } from "@/lib/physics/quantum/microscope-resolution";

// Axis ends, as exponents of ten: volts across, metres up.
const X_LO = 4;
const X_HI = 6.3;
const Y_LO = -12.6;
const Y_HI = -6;
const X_TICKS = [[4, "10 kV"], [5, "100 kV"], [6, "1 MV"]] as const;
const Y_TICKS = [[-12, "1 pm"], [-10, "0.1 nm"], [-8, "10 nm"], [-6, "1 µm"]] as const;
/** Where each line carries its name. */
const NAME_AT = { light: 4.6, detail: 4.55, wavelength: 4.55 } as const;

const formatVolts = (v: number) => formatEnergyEv(v).replace("eV", "V");

/**
 * Smallest detail against accelerating voltage on logarithmic axes: the
 * electron's wavelength, what an uncorrected lens can show, the limit of a
 * light microscope, and the stated resolution of six real microscopes.
 */
export function MicroscopeResolutionScene() {
  const t = useTranslations("scenes.microscopeResolution");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64,
    maxHeight: 440,
    minHeight: 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const [logVolts, setLogVolts] = useState(Math.log10(200e3));
  const [csMm, setCsMm] = useState(1.2);
  const volts = 10 ** logVolts;
  const cs = csMm * 1e-3;

  const u = (n: number) => n * tokens.scale;
  const gx = u(48);
  const gy = u(28);
  const gw = width - gx - u(14);
  const gh = height - gy - u(44);
  const px = (e: number) => gx + ((e - X_LO) / (X_HI - X_LO)) * gw;
  const py = (l: number) => gy + ((Y_HI - l) / (Y_HI - Y_LO)) * gh;
  const yOf = (m: number) => py(Math.log10(m));
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;
  const voltsAt = (x: number) => 10 ** (X_LO + ((x - gx) / gw) * (X_HI - X_LO));

  const lines = [
    { key: "light", at: NAME_AT.light, size: () => LIGHT_LIMIT },
    { key: "detail", at: NAME_AT.detail, size: (v: number) => microscopeResolution(v, cs) },
    { key: "wavelength", at: NAME_AT.wavelength, size: electronWavelength },
  ] as const;

  /** The line nearest to a point, if one is within reach. */
  const nearest = (x: number, y: number) => {
    let best: { key: string; d: number; size: number } | null = null;
    for (const line of lines) {
      const size = line.size(voltsAt(x));
      const d = Math.abs(yOf(size) - y);
      if (d < u(9) && (!best || d < best.d)) best = { key: line.key, d, size };
    }
    return best;
  };

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    if (MICROSCOPES.some((m) => Math.hypot(px(Math.log10(m.volts)) - x, yOf(m.resolution) - y) < u(8))) return "real";
    const line = nearest(x, y);
    if (line) return line.key;
    if (y > yOf(ATOM_SPACING_RANGE[1]) && y < yOf(ATOM_SPACING_RANGE[0])) return "spacing";
    return null;
  });
  // The lens slider moves the lens line, so it marks that line.
  const key = hover.activeKey === "aberration" ? "detail" : hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = tokens.fontHudSmall;
    const colors: Record<string, string> = {
      light: tokens.amber, detail: tokens.cyan, wavelength: tokens.magenta,
    };
    const lineFocused = lines.some((l) => l.key === key);

    // Atom spacing band, then the grid.
    const bandTop = yOf(ATOM_SPACING_RANGE[1]);
    const bandBottom = yOf(ATOM_SPACING_RANGE[0]);
    ctx.fillStyle = hexToRgba(tokens.textBright, key === "spacing" ? 0.3 : 0.14);
    ctx.fillRect(gx, bandTop, gw, bandBottom - bandTop);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const [e] of X_TICKS) {
      if (e === X_LO) continue;
      ctx.moveTo(px(e), gy);
      ctx.lineTo(px(e), gy + gh);
    }
    for (const [l] of Y_TICKS) {
      ctx.moveTo(gx, py(l));
      ctx.lineTo(gx + gw, py(l));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // The chosen voltage.
    const cx = px(logVolts);
    ctx.strokeStyle = key === "voltage" ? tokens.textBright : tokens.axes;
    ctx.lineWidth = u(key === "voltage" ? 2 : 1);
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(cx, gy);
    ctx.lineTo(cx, gy + gh);
    ctx.stroke();
    ctx.setLineDash([]);

    // The gap between the wavelength and what the lens lets through.
    if (key === "ratio") {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(3);
      ctx.beginPath();
      ctx.moveTo(cx, yOf(microscopeResolution(volts, cs)));
      ctx.lineTo(cx, yOf(electronWavelength(volts)));
      ctx.stroke();
    }

    for (const line of lines) {
      ctx.strokeStyle = hexToRgba(colors[line.key], lineFocused && line.key !== key ? 0.35 : 1);
      ctx.lineWidth = u(line.key === key ? 3 : 2);
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const e = X_LO + ((X_HI - X_LO) * i) / 120;
        const y = yOf(line.size(10 ** e));
        if (i === 0) ctx.moveTo(px(e), y);
        else ctx.lineTo(px(e), y);
      }
      ctx.stroke();
    }

    // Real microscopes: open squares without lens correction, filled with it.
    ctx.lineWidth = u(1.5);
    const half = u(key === "real" ? 4.5 : 3.5);
    for (const m of MICROSCOPES) {
      const x = px(Math.log10(m.volts));
      const y = yOf(m.resolution);
      ctx.fillStyle = m.corrected ? tokens.textBright : tokens.bg;
      ctx.strokeStyle = tokens.textBright;
      ctx.fillRect(x - half, y - half, 2 * half, 2 * half);
      ctx.strokeRect(x - half, y - half, 2 * half, 2 * half);
      if (key === "real") drawFocusRing(ctx, x, y, u(9), tokens.textBright, tokens.scale);
    }

    // Names sit on their lines and step aside for the cursor's dots.
    ctx.font = small;
    for (const line of lines) {
      const name = t(`line.${line.key}`);
      ctx.font = small;
      const clear = ctx.measureText(name).width / 2 + u(12);
      let x = Math.max(px(line.at), gx + clear - u(4));
      if (Math.abs(x - cx) < clear) x = cx + clear;
      const e = X_LO + ((x - gx) / gw) * (X_HI - X_LO);
      drawLabel(ctx, name, x, yOf(line.size(10 ** e)), {
        bounds, color: colors[line.key], font: small, align: "center", plate: tokens.bg, scale: tokens.scale, direction: "inherit",
      });
    }
    for (const line of lines) {
      ctx.fillStyle = colors[line.key];
      ctx.beginPath();
      ctx.arc(cx, yOf(line.size(volts)), u(line.key === key ? 5.5 : 4), 0, Math.PI * 2);
      ctx.fill();
    }

    // Axis text.
    for (const [e, text] of X_TICKS) {
      drawLabel(ctx, text, px(e), gy + gh + u(12), { bounds, color: tokens.textLabel, font: small, align: "center" });
    }
    for (const [l, text] of Y_TICKS) {
      drawLabel(ctx, text, gx - u(6), py(l), { bounds, color: tokens.textLabel, font: small, align: "right" });
    }
    drawLabel(ctx, t("yAxis"), u(6), u(11), { bounds, color: tokens.textLabel, font: small, direction: "inherit" });
    drawLabel(ctx, t("xAxis"), gx + gw, gy + gh + u(31), {
      bounds, color: tokens.textLabel, font: small, align: "right", direction: "inherit",
    });
    drawLabel(ctx, gw > u(430) ? t("spacing") : t("spacingShort"), gx + gw - u(4), bandTop - u(9), {
      bounds, color: key === "spacing" ? tokens.textBright : tokens.textDim, font: small, align: "right", direction: "inherit",
    });
    drawLabel(ctx, t("corrected"), px(Math.log10(300e3)) + u(12), yOf(0.33e-10), {
      bounds, color: key === "real" ? tokens.textBright : tokens.textDim, font: small, direction: "inherit",
    });

    // Measuring under the pointer.
    const p = hover.pointer;
    const hit = p && inPlot(p.x, p.y) ? nearest(p.x, p.y) : null;
    if (p && hit) {
      const y = yOf(hit.size);
      ctx.strokeStyle = colors[hit.key];
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(gx, y);
      ctx.lineTo(p.x, y);
      ctx.lineTo(p.x, gy + gh);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(p.x, y, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, formatLength(hit.size), gx + u(4), y, {
        bounds, color: colors[hit.key], font: small, plate: tokens.bg1, scale: tokens.scale,
      });
      drawLabel(ctx, formatVolts(voltsAt(p.x)), p.x, gy + gh - u(10), {
        bounds, color: tokens.textBright, font: small, align: "center", plate: tokens.bg1, scale: tokens.scale,
      });
    }
  });

  const wavelength = electronWavelength(volts);
  const detail = microscopeResolution(volts, cs);
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("line.detail"), value: formatLength(detail), color: "var(--color-cyan)", guideKey: "detail" },
              { label: t("line.wavelength"), value: formatLength(wavelength), color: "var(--color-magenta)", guideKey: "wavelength" },
              { label: t("ratio"), value: `${(detail / wavelength).toFixed(0)}×`, guideKey: "ratio" },
              { label: t("line.light"), value: formatLength(LIGHT_LIMIT), color: "var(--color-amber)", guideKey: "light" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="V"
            ariaLabel={t("voltage")}
            guideKey="voltage"
            value={logVolts}
            min={X_LO}
            max={X_HI}
            step={0.01}
            onChange={setLogVolts}
            display={formatVolts(volts)}
          />
          <SceneSlider
            label="Cₛ"
            ariaLabel={t("aberration")}
            guideKey="aberration"
            value={csMm}
            min={0.3}
            max={5}
            step={0.1}
            onChange={setCsMm}
            display={`${csMm.toFixed(1)} mm`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
