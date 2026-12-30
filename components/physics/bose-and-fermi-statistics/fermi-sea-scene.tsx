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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
  useFigureLinkTarget,
} from "@/components/physics/_shared";
import {
  PLOT_MARGIN,
  drawPlotFrame,
  plotX,
  plotY,
  type Plot,
} from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import { ELECTRON_VOLT } from "@/lib/physics/constants";
import { K_B, fermiDiracOccupation } from "@/lib/physics/thermodynamics/distributions";
import {
  METALS,
  electronStatesPerEv,
  fermiChemicalPotential,
  fermiEnergy,
  fermiHeatCapacity,
  shareAboveFermiEnergy,
  type MetalId,
} from "@/lib/physics/thermodynamics/quantum-gases";

/**
 * FIG.24c — the free electrons of a metal. Upwards: energy. Outwards: states
 * per eV and m³, one curve for every metal. The filled part is what is
 * occupied, so its area is the number of electrons.
 */

const E_MAX = 16;
const T_MAX = 30000;
const IDS = Object.keys(METALS) as MetalId[];

const percent = (share: number) =>
  share === 0 ? "0 %" : share < 0.01 ? `${(share * 100).toFixed(2)} %` : `${(share * 100).toFixed(1)} %`;

export function FermiSeaScene() {
  const { props: buttonsLink } = useFigureLinkTarget("metal", "scene");
  const t = useTranslations("scenes.fermiSea");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 320,
    fullView: "fill",
  });
  const [metal, setMetal] = useState<MetalId>("copper");
  const [T, setT] = useState(300);

  const { eF, muEv, excited, heat, ratio } = useMemo(() => {
    const E = fermiEnergy(METALS[metal].n);
    const r = (K_B * T) / E;
    const mu = fermiChemicalPotential(r);
    return {
      eF: E / ELECTRON_VOLT,
      muEv: (mu * E) / ELECTRON_VOLT,
      excited: shareAboveFermiEnergy(r, mu),
      heat: fermiHeatCapacity(r),
      ratio: r,
    };
  }, [metal, T]);
  const kT = (K_B * T) / ELECTRON_VOLT;
  const occupied = (e: number) => (T === 0 ? (e <= eF ? 1 : 0) : fermiDiracOccupation((e - muEv) / kT));

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = {
    left: u(PLOT_MARGIN.left),
    top: u(PLOT_MARGIN.top),
    width: width - u(PLOT_MARGIN.left + PLOT_MARGIN.right),
    height: height - u(PLOT_MARGIN.top + PLOT_MARGIN.bottom),
    xMax: 3,
    yMin: 0,
    yMax: E_MAX,
  };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x < plot.left || x > plot.left + plot.width || y < plot.top || y > plot.top + plot.height) return null;
    const e = ((plot.top + plot.height - y) / plot.height) * E_MAX;
    const beyond = x > plotX(plot, electronStatesPerEv(e));
    if (beyond && Math.abs(y - plotY(plot, eF)) < u(9)) return y <= plotY(plot, eF) ? "fermi" : "mu";
    if (Math.abs(y - plotY(plot, muEv)) < u(5)) return "mu";
    if (!beyond) return e > eF && occupied(e) > 0.02 ? "excited" : e < eF ? "states" : null;
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    drawPlotFrame(ctx, tokens, plot, { bounds, title: "E (eV)", xLabel: t("axisStates") });

    /** Filled part between two energies. */
    const fill = (from: number, to: number, color: string) => {
      if (to <= from) return;
      const steps = Math.max(2, Math.ceil(((to - from) / E_MAX) * plot.height * 2));
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(plotX(plot, 0), plotY(plot, from));
      for (let i = 0; i <= steps; i++) {
        const e = from + (i / steps) * (to - from);
        ctx.lineTo(plotX(plot, electronStatesPerEv(e) * occupied(e)), plotY(plot, e));
      }
      ctx.lineTo(plotX(plot, 0), plotY(plot, to));
      ctx.closePath();
      ctx.fill();
    };
    fill(0, eF, hexToRgba(tokens.cyan, activeKey === "states" ? 0.6 : 0.4));
    if (T > 0) fill(eF, E_MAX, hexToRgba(tokens.red, activeKey === "excited" ? 0.95 : 0.65));

    // All states there are, filled or not.
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "states" ? 3 : 1.75);
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const e = (i / 200) * E_MAX;
      if (i === 0) ctx.moveTo(plotX(plot, 0), plotY(plot, 0));
      else ctx.lineTo(plotX(plot, electronStatesPerEv(e)), plotY(plot, e));
    }
    ctx.stroke();

    const across = (e: number, color: string, dash: number[], wide: boolean) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(wide ? 3 : 1.5);
      ctx.setLineDash(dash.map(u));
      ctx.beginPath();
      ctx.moveTo(plot.left, plotY(plot, e));
      ctx.lineTo(plot.left + plot.width, plotY(plot, e));
      ctx.stroke();
      ctx.setLineDash([]);
    };
    across(muEv, tokens.amber, [], activeKey === "mu");
    across(eF, tokens.textBright, [5, 4], activeKey === "fermi");
    const end = { bounds, align: "right", font: tokens.fontLabel } as const;
    drawLabel(ctx, "E_F", plot.left + plot.width, plotY(plot, eF) - u(9), { ...end, color: tokens.textBright });
    drawLabel(ctx, "μ", plot.left + plot.width, plotY(plot, muEv) + u(10), { ...end, color: tokens.amber });
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { metal: t(metal), T })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("fermi"), value: `${eF.toFixed(2)} eV`, guideKey: "fermi" },
              { label: t("mu"), value: `${muEv.toFixed(2)} eV`, color: "var(--color-amber)", guideKey: "mu" },
              { label: "T/T_F", value: ratio.toFixed(4), guideKey: "ratio" },
              { label: t("excited"), value: percent(excited), color: "var(--color-red)", guideKey: "excited" },
              { label: t("heat"), value: `${heat.toFixed(heat < 0.1 ? 3 : 2)} k_B`, guideKey: "heat" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={T}
            min={0}
            max={T_MAX}
            step={100}
            onChange={setT}
            display={`${T} K`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...buttonsLink}>
            {IDS.map((id) => (
              <Button key={id} active={id === metal} onClick={() => setMetal(id)}>
                {t(id)}
              </Button>
            ))}
            <Button onClick={() => setT(0)}>0 K</Button>
            <Button onClick={() => setT(300)}>300 K</Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
