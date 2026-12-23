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
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ELECTRON_MASS, ELECTRON_VOLT, SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { ATOM_SPACING_RANGE, lightWavelengthEv } from "@/lib/physics/quantum/matter-scale";
import {
  C60_MASS,
  NEUTRON_MASS,
  momentumFromKinetic,
  speedFromMomentum,
  wavelengthFromKineticEv,
  wavelengthNonRelativisticEv,
} from "@/lib/physics/quantum/matter-waves";
import { formatEnergyEv, formatLength } from "./format";

// Axis ends, as exponents of ten: electronvolts across, metres up.
const X_LO = -3;
const X_HI = 7;
const Y_LO = -16;
const Y_HI = -2.6;
const X_TICKS = [[-3, "1 meV"], [0, "1 eV"], [3, "1 keV"], [6, "1 MeV"]] as const;
const Y_TICKS = [[-15, "1 fm"], [-12, "1 pm"], [-9, "1 nm"], [-6, "1 µm"], [-3, "1 mm"]] as const;
/** Where the slow-electron line starts to be drawn: it is hidden by the true one below. */
const SLOW_FROM = 4;
const REST_ENERGY_LOG = Math.log10((ELECTRON_MASS * SPEED_OF_LIGHT ** 2) / ELECTRON_VOLT);

const LINES = [
  { key: "light", at: -1, wavelength: lightWavelengthEv },
  { key: "electron", at: -0.5, wavelength: (ev: number) => wavelengthFromKineticEv(ELECTRON_MASS, ev) },
  { key: "neutron", at: 1.7, wavelength: (ev: number) => wavelengthFromKineticEv(NEUTRON_MASS, ev) },
  { key: "c60", at: 4, wavelength: (ev: number) => wavelengthFromKineticEv(C60_MASS, ev) },
] as const;

/**
 * FIG.06b — wavelength against kinetic energy on logarithmic axes. Slow matter
 * falls with slope −½, light with slope −1; the electron bends from one to the
 * other near its rest energy. A slider moves one energy across all four lines.
 */
export function WavelengthEnergyScene() {
  const t = useTranslations("scenes.wavelengthEnergy");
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
  const [logEnergy, setLogEnergy] = useState(2);
  const ev = 10 ** logEnergy;

  const u = (n: number) => n * tokens.scale;
  const gx = u(46);
  const gy = u(28);
  const gw = width - gx - u(14);
  const gh = height - gy - u(44);
  const px = (e: number) => gx + ((e - X_LO) / (X_HI - X_LO)) * gw;
  const py = (l: number) => gy + ((Y_HI - l) / (Y_HI - Y_LO)) * gh;
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;
  const energyAt = (x: number) => 10 ** (X_LO + ((x - gx) / gw) * (X_HI - X_LO));

  /** The line nearest to a point, if one is within reach. */
  const nearest = (x: number, y: number) => {
    let best: { key: string; d: number; wavelength: number } | null = null;
    for (const line of LINES) {
      const wavelength = line.wavelength(energyAt(x));
      const d = Math.abs(py(Math.log10(wavelength)) - y);
      if (d < u(11) && (!best || d < best.d)) best = { key: line.key, d, wavelength };
    }
    return best;
  };

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    const line = nearest(x, y);
    const slowGap = Math.abs(y - py(Math.log10(wavelengthNonRelativisticEv(ELECTRON_MASS, energyAt(x)))));
    if (x > px(REST_ENERGY_LOG) && slowGap < u(7) && slowGap < (line?.d ?? Infinity)) return "slow";
    if (line) return line.key;
    if (y > py(Math.log10(ATOM_SPACING_RANGE[1])) - u(4) && y < py(Math.log10(ATOM_SPACING_RANGE[0])) + u(4)) return "spacing";
    return null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = tokens.fontHudSmall;
    const colors: Record<string, string> = {
      light: tokens.amber, electron: tokens.cyan, neutron: tokens.mint, c60: tokens.magenta,
    };
    const lineFocused = LINES.some((l) => l.key === key);

    // Atom spacing band, then the grid.
    const bandTop = py(Math.log10(ATOM_SPACING_RANGE[1]));
    const bandBottom = py(Math.log10(ATOM_SPACING_RANGE[0]));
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

    // The electron's rest energy, where its line bends.
    ctx.strokeStyle = tokens.axes;
    ctx.setLineDash([u(2), u(4)]);
    ctx.beginPath();
    ctx.moveTo(px(REST_ENERGY_LOG), gy + u(20));
    ctx.lineTo(px(REST_ENERGY_LOG), gy + gh);
    ctx.stroke();

    // The chosen energy.
    const cx = px(logEnergy);
    ctx.strokeStyle = key === "energy" ? tokens.textBright : tokens.axes;
    ctx.lineWidth = u(key === "energy" ? 2 : 1);
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(cx, gy);
    ctx.lineTo(cx, gy + gh);
    ctx.stroke();

    const trace = (f: (ev: number) => number, from: number) => {
      ctx.beginPath();
      for (let i = 0; i <= 160; i++) {
        const e = from + ((X_HI - from) * i) / 160;
        const y = py(Math.log10(f(10 ** e)));
        if (i === 0) ctx.moveTo(px(e), y);
        else ctx.lineTo(px(e), y);
      }
      ctx.stroke();
    };
    // Slow formula for the electron, dashed.
    ctx.strokeStyle = hexToRgba(tokens.cyan, key === "slow" ? 1 : 0.6);
    ctx.lineWidth = u(key === "slow" ? 2.5 : 1.5);
    trace((e) => wavelengthNonRelativisticEv(ELECTRON_MASS, e), SLOW_FROM);
    ctx.setLineDash([]);

    for (const line of LINES) {
      ctx.strokeStyle = hexToRgba(colors[line.key], lineFocused && line.key !== key ? 0.35 : 1);
      ctx.lineWidth = u(line.key === key ? 3 : 2);
      trace(line.wavelength, X_LO);
    }

    // Names sit on their lines and step aside for the cursor's dots.
    ctx.font = small;
    for (const line of LINES) {
      const name = t(`line.${line.key}`);
      const half = ctx.measureText(name).width / 2 + u(4);
      let x = px(line.at);
      const clear = half + u(8);
      if (Math.abs(x - cx) < clear) x = x >= cx ? cx + clear : cx - clear;
      if (x - half < gx + u(2)) x = cx + clear;
      const e = X_LO + ((x - gx) / gw) * (X_HI - X_LO);
      drawLabel(ctx, name, x, py(Math.log10(line.wavelength(10 ** e))), {
        bounds, color: colors[line.key], font: small, align: "center", plate: tokens.bg, scale: tokens.scale, direction: "inherit",
      });
      ctx.font = small;
    }
    for (const line of LINES) {
      ctx.fillStyle = colors[line.key];
      ctx.beginPath();
      ctx.arc(cx, py(Math.log10(line.wavelength(ev))), u(line.key === key ? 5.5 : 4), 0, Math.PI * 2);
      ctx.fill();
    }

    // Axis text.
    for (const [e, text] of X_TICKS) {
      drawLabel(ctx, text, px(e), gy + gh + u(12), { bounds, color: tokens.textLabel, font: small, align: "center" });
    }
    for (const [l, text] of Y_TICKS) {
      drawLabel(ctx, text, gx - u(6), py(l), { bounds, color: tokens.textLabel, font: small, align: "right" });
    }
    drawLabel(ctx, t("yAxis"), u(6), u(13), { bounds, color: tokens.textLabel, font: small, direction: "inherit" });
    drawLabel(ctx, t("xAxis"), gx + gw, gy + gh + u(31), {
      bounds, color: tokens.textLabel, font: small, align: "right", direction: "inherit",
    });
    drawLabel(ctx, "mₑc²", px(REST_ENERGY_LOG), gy + u(11), { bounds, color: tokens.textLabel, font: small, align: "center" });
    drawLabel(ctx, gw > u(430) ? t("spacingLong") : t("spacingShort"), gx + gw - u(4), bandTop - u(9), {
      bounds, color: key === "spacing" ? tokens.textBright : tokens.textDim, font: small, align: "right", direction: "inherit",
    });

    // Measuring under the pointer.
    const p = hover.pointer;
    const hit = p && inPlot(p.x, p.y) ? nearest(p.x, p.y) : null;
    if (p && hit) {
      const y = py(Math.log10(hit.wavelength));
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
      drawLabel(ctx, formatLength(hit.wavelength), gx + u(4), y, {
        bounds, color: colors[hit.key], font: small, plate: tokens.bg1, scale: tokens.scale,
      });
      drawLabel(ctx, formatEnergyEv(energyAt(p.x)), p.x, gy + gh - u(10), {
        bounds, color: tokens.textBright, font: small, align: "center", plate: tokens.bg1, scale: tokens.scale,
      });
    }
  });

  const beta = speedFromMomentum(ELECTRON_MASS, momentumFromKinetic(ELECTRON_MASS, ev * ELECTRON_VOLT)) / SPEED_OF_LIGHT;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("line.light"), value: formatLength(lightWavelengthEv(ev)), color: "var(--color-amber)", guideKey: "light" },
              { label: t("line.electron"), value: formatLength(wavelengthFromKineticEv(ELECTRON_MASS, ev)), color: "var(--color-cyan)", guideKey: "electron" },
              { label: t("slow"), value: formatLength(wavelengthNonRelativisticEv(ELECTRON_MASS, ev)), guideKey: "slow" },
              { label: t("electronSpeed"), value: beta < 0.001 ? `${(beta * 1e6).toPrecision(3)} × 10⁻⁶ c` : `${beta.toPrecision(3)} c`, guideKey: "electronSpeed" },
              { label: t("line.neutron"), value: formatLength(wavelengthFromKineticEv(NEUTRON_MASS, ev)), color: "var(--color-mint)", guideKey: "neutron" },
              { label: t("line.c60"), value: formatLength(wavelengthFromKineticEv(C60_MASS, ev)), color: "var(--color-magenta)", guideKey: "c60" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="K"
            ariaLabel={t("energy")}
            guideKey="energy"
            value={logEnergy}
            min={X_LO}
            max={X_HI}
            step={0.05}
            onChange={setLogEnergy}
            display={formatEnergyEv(ev)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
