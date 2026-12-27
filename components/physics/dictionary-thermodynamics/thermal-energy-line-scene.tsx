"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { powerOfTen } from "@/lib/physics/thermodynamics/boltzmann-figures";
import { ENERGY_MARKS, temperatureOfEnergy, thermalEnergy, toElectronvolts } from "@/lib/physics/thermodynamics/dictionary-m4-3";
import { strokeLine } from "./heat-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, drawPoint, fromX, tenTo } from "./m43-kit";

const X_TICKS = [0, 2, 4, 6, 8, 10].map((at) => ({ at, text: tenTo(at) }));
const Y_TICKS = [-4, -2, 0, 2, 4, 6].map((at) => ({ at, text: tenTo(at) }));
const lineAt = (logT: number) => Math.log10(toElectronvolts(thermalEnergy(10 ** logT)));

/** Three figures, with a unit that suits the size. */
function energyText(eV: number): string {
  const [value, unit] = eV < 0.1 ? [eV * 1e3, "meV"] : eV < 1e3 ? [eV, "eV"] : eV < 1e6 ? [eV / 1e3, "keV"] : [eV / 1e6, "MeV"];
  return `${value >= 100 ? value.toFixed(0) : value.toPrecision(3)} ${unit}`;
}
const temperatureText = (T: number) => (T < 1e6 ? `${Number(T.toPrecision(3)).toLocaleString("en-US")} K` : `${powerOfTen(T)} K`);

/**
 * Boltzmann constant, dictionary figure: the thermal energy kT against the
 * temperature, beside the energies it takes to change matter. The constant is
 * what joins the two axes.
 */
export function ThermalEnergyLineScene() {
  const t = useTranslations("scenes.thermalEnergyLine");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66, maxHeight: 440, minHeight: 360, initialWidth: 640, fullView: "fill",
  });
  const [logT, setLogT] = useState(Math.log10(300));
  const [markIndex, setMarkIndex] = useState(1);
  const T = 10 ** logT;
  const kT = thermalEnergy(T);
  const mark = ENERGY_MARKS[markIndex];

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(42), right: width - u(16), top: u(32), bottom: height - u(40), x: [0, 10.6], y: [-5, 7] };
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const near = ENERGY_MARKS.some((m) => Math.abs(toY(plot, Math.log10(toElectronvolts(m.energy))) - y) < u(6));
    return near ? "mark" : "thermal";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, { bounds, xTicks: X_TICKS, yTicks: Y_TICKS, title: t("energyAxis"), xTitle: t("temperatureAxis") });
    // The energies to compare with, named at the end the line does not reach.
    ENERGY_MARKS.forEach((m, i) => {
      const chosen = i === markIndex;
      const y = toY(plot, Math.log10(toElectronvolts(m.energy)));
      ctx.strokeStyle = chosen ? tokens.cyan : tokens.textDim;
      ctx.lineWidth = u(chosen ? (activeKey === "mark" ? 3 : 2) : 1);
      ctx.setLineDash(chosen ? [] : [u(5), u(4)]);
      strokeLine(ctx, plot.left, y, plot.right, y);
      ctx.setLineDash([]);
      const start = i > 0;
      drawLabel(ctx, t(`marks.${m.id}`), start ? plot.left + u(5) : plot.right - u(3), y - u(7), {
        bounds, font: tokens.fontHudSmall, color: chosen ? tokens.cyan : tokens.textLabel, align: start ? "left" : "right", direction: "inherit",
      });
    });
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "thermal" ? 3.4 : 2.4);
    strokeLine(ctx, toX(plot, 0), toY(plot, lineAt(0)), toX(plot, 10.6), toY(plot, lineAt(10.6)));
    drawPoint(ctx, tokens, plot, logT, lineAt(logT), tokens.amber, activeKey === "temperature");
    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const x = fromX(plot, pointer.x);
      drawPlate(ctx, tokens, plot, x, lineAt(x), `${temperatureText(10 ** x)} · ${energyText(10 ** lineAt(x))}`, tokens.amber, bounds);
    }
  });

  const ratio = mark.energy / kT;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("thermal"), value: `${powerOfTen(kT, 2)} J = ${energyText(toElectronvolts(kT))}`, color: "var(--color-amber)", guideKey: "thermal" },
            { label: t("flight"), value: energyText(toElectronvolts(1.5 * kT)), guideKey: "flight" },
            { label: t("ratio"), value: ratio >= 1e4 || ratio < 0.001 ? powerOfTen(ratio) : Number(ratio.toPrecision(2)).toString(), color: "var(--color-cyan)", guideKey: "ratio" },
            { label: t("equal"), value: temperatureText(temperatureOfEnergy(mark.energy)), guideKey: "equal" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={logT} min={0} max={10.5} step={0.01} onChange={setLogT} display={temperatureText(T)} />
        <SceneSlider label={t("mark")} guideKey="mark" value={markIndex} min={0} max={ENERGY_MARKS.length - 1} step={1} onChange={setMarkIndex} display={`${t(`marks.${mark.id}`)}, ${energyText(toElectronvolts(mark.energy))}`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
