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
import { formatSi } from "@/lib/physics/format-si";
import {
  BOLTZMANN_CONSTANT,
  ELECTRON_VOLT,
  PLANCK_CONSTANT,
} from "@/lib/physics/constants";
import {
  X_PEAK_NU,
  energyDensityClassicalBelow,
  energyDensityClassicalNu,
  energyDensityPlanckBelow,
  energyDensityPlanckNu,
  energyDensityTotal,
  meanModeEnergyClassical,
  meanModeEnergyPlanck,
} from "@/lib/physics/quantum/blackbody";
import { axisPower, formatKelvin, powerPrefix, roundKelvin } from "./plot-helpers";

/** The frequency axis runs to this many times kT/h, whatever the temperature. */
const X_AXIS = 10;
const T_MIN = 300;
const T_MAX = 10000;
/** Cutoff slider, in units of kT/h. */
const CUT_MIN = 0.5;
const CUT_MAX = 10;

const meV = (joules: number) => (joules / ELECTRON_VOLT) * 1e3;

/**
 * FIG.01c — why the ultraviolet is cut off. Top: the average energy of one
 * cavity mode against its frequency, kT for every mode in classical physics,
 * hν/(e^{hν/kT} − 1) in Planck's. Bottom: the number of modes (∝ ν²) times
 * that energy, the spectral energy density. Summed up to a movable cutoff,
 * the classical total grows as ν³ without end; Planck's settles at aT⁴.
 */
export function ModeEnergyScene() {
  const t = useTranslations("scenes.modeEnergy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.9,
    maxHeight: 560,
    minHeight: 380,
    initialWidth: 600,
    fullView: "fill",
  });
  const [T, setT] = useState(5780);
  const [xCut, setXCut] = useState(6);

  const kT = BOLTZMANN_CONSTANT * T;
  const nuUnit = kT / PLANCK_CONSTANT; // frequency where hν = kT, Hz
  const nuAxis = X_AXIS * nuUnit;
  const nuCut = xCut * nuUnit;

  const u = (n: number) => n * tokens.scale;
  const padL = u(48);
  const padR = u(16);
  const titleRow = u(20);
  const gap = u(14);
  const tickRow = u(40);
  const plotW = Math.max(10, width - padL - padR);
  const panelH = Math.max(40, (height - titleRow * 2 - gap - tickRow - u(6)) / 2);
  const top1 = titleRow + u(6);
  const base1 = top1 + panelH;
  const top2 = base1 + gap + titleRow;
  const base2 = top2 + panelH;
  const x0 = padL;

  const toX = (nu: number) => x0 + (nu / nuAxis) * plotW;
  const toNu = (px: number) => ((px - x0) / plotW) * nuAxis;

  // Top panel: mean energy per mode, meV.
  const eMax = meV(kT) * 1.3;
  const toY1 = (e: number) => base1 - (e / eMax) * panelH;
  // Bottom panel: spectral energy density, J·m⁻³·Hz⁻¹, as a mantissa × 10ⁿ.
  const uPeak = energyDensityPlanckNu(X_PEAK_NU * nuUnit, T);
  const power = axisPower(uPeak * 1.3);
  const scaleU = 10 ** power;
  const uMax = (uPeak * 1.3) / scaleU;
  const toY2 = (v: number) => base2 - (v / uMax) * panelH;

  const classicalE = meV(meanModeEnergyClassical(T));
  const planckE = (nu: number) => meV(meanModeEnergyPlanck(nu, T));
  const classicalU = (nu: number) => energyDensityClassicalNu(nu, T) / scaleU;
  const planckU = (nu: number) => energyDensityPlanckNu(nu, T) / scaleU;
  // Rungs n·hν at the cutoff frequency, meV.
  const rung = meV(PLANCK_CONSTANT * nuCut);

  // The rungs stand beside the cutoff line, on the side with room.
  const ladderAt = (xCutPx: number) => xCutPx + (xCut > 8.5 ? -u(12) : u(12));

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px < x0 - u(4) || px > x0 + plotW + u(4)) return null;
    const inTop = py >= top1 - u(4) && py <= base1 + u(4);
    const inBottom = py >= top2 - u(4) && py <= base2 + u(4);
    if (!inTop && !inBottom) return null;
    const reach = u(8);
    if (inTop && Math.abs(px - ladderAt(toX(nuCut))) <= u(8)) return "ladder";
    if (Math.abs(px - toX(nuCut)) <= u(5)) return "cutoff";
    if (Math.abs(px - toX(nuUnit)) <= u(4)) return "crossover";
    const nu = toNu(px);
    if (inTop) {
      if (Math.abs(py - toY1(classicalE)) <= reach) return "classical";
      if (Math.abs(py - toY1(planckE(nu))) <= reach) return "planck";
    } else {
      if (Math.abs(py - toY2(Math.min(classicalU(nu), uMax * 1.2))) <= reach) return "classical";
      if (Math.abs(py - toY2(planckU(nu))) <= reach) return "planck";
      if (px <= toX(nuCut) && py <= base2 && py >= toY2(Math.min(classicalU(nu), uMax))) {
        return py >= toY2(planckU(nu)) ? "planckTotal" : "classicalTotal";
      }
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
    const isClassical = active === "classical" || active === "classicalTotal" || active === "kT";
    const isPlanck = active === "planck" || active === "planckTotal" || active === "planckAll";
    const anyCurve = isClassical || isPlanck;
    const xCutPx = toX(nuCut);
    const n = Math.max(200, Math.round(plotW));

    const { ticks: nuTicks, step: nuStep } = niceTicks(0, nuAxis / 1e12, plotW > u(360) ? 8 : 4);

    const frame = (top: number, base: number, yTicks: number[], toY: (v: number) => number) => {
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const tick of yTicks) {
        if (tick === 0) continue;
        ctx.moveTo(x0, toY(tick));
        ctx.lineTo(x0 + plotW, toY(tick));
      }
      for (const tick of nuTicks) {
        if (tick === 0) continue;
        const x = toX(tick * 1e12);
        ctx.moveTo(x, top);
        ctx.lineTo(x, base);
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(x0, top);
      ctx.lineTo(x0, base);
      ctx.lineTo(x0 + plotW, base);
      ctx.stroke();
    };

    const plot = (
      f: (nu: number) => number,
      toY: (v: number) => number,
      top: number,
      color: string,
      emphasised: boolean,
      faded: boolean,
      dash: number[] = [],
    ) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, top - u(4), plotW, panelH + u(4));
      ctx.clip();
      ctx.strokeStyle = color;
      ctx.lineWidth = u(emphasised ? 3 : 2);
      ctx.globalAlpha = faded ? 0.35 : 1;
      ctx.setLineDash(dash.map(u));
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const nu = (i / n) * nuAxis;
        const y = toY(f(nu));
        if (i === 0) ctx.moveTo(toX(nu), y);
        else ctx.lineTo(toX(nu), y);
      }
      ctx.stroke();
      ctx.restore();
    };

    // ======== Top panel: energy per mode ========
    const { ticks: eTicks, step: eStep } = niceTicks(0, eMax, panelH > u(150) ? 4 : 3);
    frame(top1, base1, eTicks, toY1);
    plot(() => classicalE, toY1, top1, tokens.orange, isClassical, isPlanck);
    plot(planckE, toY1, top1, tokens.cyan, isPlanck, isClassical);
    drawLabel(ctx, t("topTitle"), x0, titleRow / 2 + u(2), {
      bounds, color: tokens.textDim, font: tokens.fontLabel, align: "left",
    });
    for (const tick of eTicks) {
      drawLabel(ctx, formatTick(tick, eStep), x0 - u(6), toY1(tick), {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right",
      });
    }
    drawLabel(ctx, t("equipartition"), x0 + plotW - u(4), toY1(classicalE) - u(10), {
      bounds, color: tokens.orange, font: tokens.fontHudSmall, align: "right",
      plate: tokens.bg1, scale: tokens.scale,
    });
    drawLabel(ctx, t("planck"), toX(3.2 * nuUnit), toY1(planckE(3.2 * nuUnit)) - u(12), {
      bounds, color: tokens.cyan, font: tokens.fontHudSmall, align: "left",
      plate: tokens.bg1, scale: tokens.scale,
    });

    // The oscillator's allowed energies at the cutoff frequency: 0, hν, 2hν, …
    const ladderX = ladderAt(xCutPx);
    const ladderOn = active === "ladder";
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(ladderOn ? 2.5 : 1.75);
    ctx.beginPath();
    for (let k = 0; k * rung <= eMax && k < 40; k++) {
      const y = toY1(k * rung);
      ctx.moveTo(ladderX - u(6), y);
      ctx.lineTo(ladderX + u(6), y);
    }
    ctx.stroke();
    if (ladderOn || rung > eMax * 0.12) {
      drawLabel(ctx, rung > eMax ? "hν ↑" : "hν", ladderX + (xCut > 8.5 ? -u(9) : u(9)), toY1(Math.min(rung, eMax)) + (rung > eMax ? u(8) : 0), {
        bounds, color: tokens.magenta, font: tokens.fontHudSmall, align: xCut > 8.5 ? "right" : "left",
        plate: tokens.bg1, scale: tokens.scale,
      });
    }

    // ======== Bottom panel: energy density ========
    const { ticks: uTicks, step: uStep } = niceTicks(0, uMax, panelH > u(150) ? 4 : 3);
    frame(top2, base2, uTicks, toY2);
    // Shaded totals below the cutoff.
    const fillUnder = (f: (nu: number) => number, color: string, alpha: number) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, top2, plotW, panelH);
      ctx.clip();
      ctx.fillStyle = hexToRgba(color, alpha);
      ctx.beginPath();
      ctx.moveTo(x0, base2);
      const m = Math.max(40, Math.round(xCutPx - x0));
      for (let i = 0; i <= m; i++) {
        const nu = (i / m) * nuCut;
        ctx.lineTo(toX(nu), toY2(Math.min(f(nu), uMax * 1.2)));
      }
      ctx.lineTo(xCutPx, base2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    fillUnder(classicalU, tokens.orange, active === "classicalTotal" ? 0.22 : 0.1);
    fillUnder(planckU, tokens.cyan, active === "planckTotal" ? 0.32 : 0.16);
    plot(classicalU, toY2, top2, tokens.orange, isClassical, isPlanck);
    plot(planckU, toY2, top2, tokens.cyan, isPlanck || active === "planckAll", isClassical);
    drawLabel(ctx, `${t("bottomTitle")}  (${powerPrefix(power)}J·m⁻³·Hz⁻¹)`, x0, top2 - titleRow / 2, {
      bounds, color: tokens.textDim, font: tokens.fontLabel, align: "left",
    });
    for (const tick of uTicks) {
      drawLabel(ctx, formatTick(tick, uStep), x0 - u(6), toY2(tick), {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right",
      });
    }
    // Where the classical parabola leaves the panel.
    const nuExit = Math.sqrt(uMax / classicalU(nuUnit)) * nuUnit;
    if (nuExit < nuAxis) {
      drawLabel(ctx, `${t("rayleighJeans")} → ∞`, toX(nuExit) + u(6), top2 + u(8), {
        bounds, color: tokens.orange, font: tokens.fontHudSmall, align: "left",
        plate: tokens.bg1, scale: tokens.scale,
      });
    }

    // ======== Shared markers ========
    // hν = kT
    const xc = toX(nuUnit);
    const crossOn = active === "crossover";
    ctx.strokeStyle = tokens.magenta;
    ctx.globalAlpha = anyCurve ? 0.4 : 1;
    ctx.lineWidth = u(crossOn ? 2 : 1);
    ctx.setLineDash([u(2), u(3)]);
    ctx.beginPath();
    ctx.moveTo(xc, top1);
    ctx.lineTo(xc, base1);
    ctx.moveTo(xc, top2);
    ctx.lineTo(xc, base2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    drawLabel(ctx, "hν = kT", xc + u(4), base1 - u(10), {
      bounds, color: tokens.magenta, font: tokens.fontHudSmall, align: "left",
      plate: tokens.bg1, scale: tokens.scale,
    });
    // Cutoff
    const cutOn = active === "cutoff";
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(cutOn ? 2.5 : 1.5);
    ctx.beginPath();
    ctx.moveTo(xCutPx, top1);
    ctx.lineTo(xCutPx, base1);
    ctx.moveTo(xCutPx, top2);
    ctx.lineTo(xCutPx, base2);
    ctx.stroke();
    drawLabel(ctx, `ν_cut ${(nuCut / 1e12).toPrecision(3)} THz`, xCutPx, base2 - u(10), {
      bounds, color: tokens.textBright, font: tokens.fontHudSmall, align: "center",
      plate: tokens.bg1, scale: tokens.scale,
    });

    // Frequency axis numbers under the bottom panel.
    const tickY = base2 + u(12);
    for (const tick of nuTicks) {
      drawLabel(ctx, formatTick(tick, nuStep), toX(tick * 1e12), tickY, {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center",
      });
    }
    drawLabel(ctx, t("xAxis"), x0 + plotW, tickY + u(16), {
      bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right",
    });

    // Measurement guideline in whichever panel the pointer is in.
    const p = hover.pointer;
    if (p && p.x >= x0 && p.x <= x0 + plotW) {
      const nu = toNu(p.x);
      const inTop = p.y >= top1 && p.y <= base1;
      const inBottom = p.y >= top2 && p.y <= base2;
      if (inTop || inBottom) {
        const v = inTop ? planckE(nu) : planckU(nu);
        const y = inTop ? toY1(v) : toY2(v);
        const base = inTop ? base1 : base2;
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(p.x, y);
        ctx.lineTo(p.x, base);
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
        drawLabel(ctx, `${(nu / 1e12).toPrecision(3)} THz · hν/kT ${(nu / nuUnit).toFixed(2)}`, p.x, base - u(3), {
          bounds, color: tokens.textBright, font: tokens.fontHudSmall, align: "center",
          baseline: "bottom", plate: tokens.bg1, scale: tokens.scale,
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
              { label: "kT", value: `${meV(kT).toPrecision(3)} meV`, color: "var(--color-orange)", guideKey: "kT" },
              {
                label: t("classicalTotal"),
                value: formatSi(energyDensityClassicalBelow(nuCut, T), "J/m³"),
                color: "var(--color-orange)",
                guideKey: "classicalTotal",
              },
              {
                label: t("planckTotal"),
                value: formatSi(energyDensityPlanckBelow(nuCut, T), "J/m³"),
                color: "var(--color-cyan)",
                guideKey: "planckTotal",
              },
              { label: "aT⁴", value: formatSi(energyDensityTotal(T), "J/m³"), guideKey: "planckAll" },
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
          <SceneSlider
            label="ν_cut"
            ariaLabel={t("cutoff")}
            guideKey="cutoff"
            value={xCut}
            min={CUT_MIN}
            max={CUT_MAX}
            step={0.1}
            onChange={setXCut}
            display={`${xCut.toFixed(1)} kT/h`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
