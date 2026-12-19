"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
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
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  HG_IONISATION_EV,
  HG_LEVELS,
  HG_RESONANCE_AIR_NM,
  hgLevelEv,
  hydrogenExcitationEv,
  photonWavelengthNm,
  wavenumberToEv,
  type HgLevel,
} from "@/lib/physics/quantum/franck-hertz";

/** Guide key for each mercury level. */
const LEVEL_KEY: Record<HgLevel["id"], string | null> = {
  "6s2-1S0": null,
  "6s6p-3P0": "metastable",
  "6s6p-3P1": "resonance",
  "6s6p-3P2": "metastable",
  "6s6p-1P1": "singlet",
  ionisation: "ionisation",
};
const H_LEVELS = [1, 2, 3, 4, 5, 6];

function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Spread label positions (canvas y, any order) so neighbours are at least
 * `gap` apart, keeping each as close as possible to where it belongs.
 */
function spreadLabels(ys: number[], gap: number, top: number, bottom: number): number[] {
  const order = ys.map((y, i) => ({ y, i })).sort((a, b) => b.y - a.y);
  const placed: number[] = new Array(ys.length);
  let prev = Infinity;
  for (const { y, i } of order) {
    const at = Math.min(y, prev - gap, bottom);
    placed[i] = at;
    prev = at;
  }
  // If the top label ran off the top, push the stack back down.
  const minY = Math.min(...placed);
  if (minY < top) {
    let shift = top - minY;
    for (const { i } of [...order].reverse()) {
      placed[i] += shift;
      shift = Math.max(0, shift - gap);
    }
  }
  return placed;
}

export function MercuryLevelsScene() {
  const t = useTranslations("scenes.mercuryLevels");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.8,
    maxHeight: 480,
    minHeight: 320,
    initialWidth: 560,
    fullView: "fill",
  });
  const [energy, setEnergy] = useState(5);
  const [hydrogen, setHydrogen] = useState(false);

  const levels = useMemo(() => HG_LEVELS.map((l) => ({ ...l, ev: wavenumberToEv(l.wavenumber) })), []);
  const excited = levels.filter((l) => l.kind !== "ground" && l.kind !== "limit");
  const reachable = excited.filter((l) => l.ev <= energy).length;
  const eMax = hydrogen ? 14.2 : 11.2;

  const u = (n: number) => n * tokens.scale;
  const plotT = u(26);
  const plotB = height - u(18);
  const axisX = u(40);
  const yOf = (e: number) => plotB - (e / eMax) * (plotB - plotT);
  const elecX = axisX + u(22);
  const usable = width - elecX - u(12);
  const hgL = elecX + u(26);
  const hgR = hgL + usable * (hydrogen ? 0.36 : 0.48);
  const hgLabelX = hgR + u(8);
  const hL = hgL + usable * 0.68;
  const hR = width - u(70);
  const arrow253X = hgL + (hgR - hgL) * 0.55;
  const arrow185X = hgL + (hgR - hgL) * 0.82;

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (Math.abs(px - elecX) <= u(10) && py >= yOf(energy) - u(8) && py <= plotB) return "electronEnergy";
    if (Math.abs(px - arrow253X) <= u(9) && py >= yOf(hgLevelEv("6s6p-3P1")) && py <= plotB) return "resonance";
    if (Math.abs(px - arrow185X) <= u(9) && py >= yOf(hgLevelEv("6s6p-1P1")) && py <= plotB) return "singlet";
    if (hydrogen && px >= hL - u(6) && px <= width) return "hydrogen";
    if (px >= hgL - u(4) && px <= hgLabelX + u(90)) {
      let best: { key: string | null; d: number } = { key: null, d: u(7) };
      for (const l of levels) {
        const d = Math.abs(py - yOf(l.ev));
        if (d < best.d) best = { key: LEVEL_KEY[l.id], d };
      }
      if (best.key) return best.key;
    }
    return null;
  });
  const { activeKey } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // Energy axis
    const { ticks, step } = niceTicks(0, eMax, plotB - plotT > u(260) ? 7 : 4);
    for (const tick of ticks) {
      const y = yOf(tick);
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      if (tick > 0) {
        ctx.beginPath();
        ctx.moveTo(axisX, y);
        ctx.lineTo(axisX + u(5), y);
        ctx.stroke();
      }
      drawLabel(ctx, formatTick(tick, step), axisX - u(5), y, {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
    }
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(axisX, plotT);
    ctx.lineTo(axisX, plotB);
    ctx.stroke();
    drawLabel(ctx, "E (eV)", axisX - u(5), plotT - u(14), {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
    });

    // Column titles
    drawLabel(ctx, t("mercury"), (hgL + hgR) / 2, plotT - u(14), {
      bounds,
      color: tokens.textDim,
      align: "center",
      direction: "inherit",
      font: tokens.fontHudLarge,
    });
    if (hydrogen) {
      drawLabel(ctx, t("hydrogen"), (hL + hR) / 2, plotT - u(14), {
        bounds,
        color: activeKey === "hydrogen" ? tokens.textBright : tokens.textDim,
        align: "center",
        direction: "inherit",
        font: tokens.fontHudLarge,
      });
    }

    // Continuum above the ionisation limit
    const ionY = yOf(HG_IONISATION_EV);
    ctx.fillStyle = hexToRgba(tokens.magenta, activeKey === "ionisation" ? 0.14 : 0.06);
    ctx.fillRect(hgL, plotT, hgR - hgL, ionY - plotT);

    // Electron energy: an arrow from the ground state, and a line across.
    const ey = yOf(energy);
    const elecFocus = activeKey === "electronEnergy" || activeKey === "energy" || activeKey === "reach";
    ctx.strokeStyle = tokens.cyan;
    ctx.fillStyle = tokens.cyan;
    ctx.lineWidth = u(elecFocus ? 3 : 2);
    ctx.beginPath();
    ctx.moveTo(elecX, plotB);
    ctx.lineTo(elecX, ey + u(6));
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(elecX, ey);
    ctx.lineTo(elecX - u(5), ey + u(8));
    ctx.lineTo(elecX + u(5), ey + u(8));
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = elecFocus ? u(1.5) : 1;
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(elecX, ey);
    ctx.lineTo(hydrogen ? hR : hgR, ey);
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, "e⁻", elecX, plotB + u(9), {
      bounds,
      color: tokens.cyan,
      align: "center",
      font: tokens.fontHudSmall,
    });

    // Mercury levels
    const labelYs = spreadLabels(
      levels.map((l) => yOf(l.ev)),
      u(13),
      plotT,
      plotB - u(2),
    );
    levels.forEach((l, i) => {
      const y = yOf(l.ev);
      const key = LEVEL_KEY[l.id];
      const focus = key !== null && activeKey === key;
      const within = l.kind === "ground" || (l.kind !== "limit" && l.ev <= energy) || (l.kind === "limit" && energy >= l.ev);
      const color = l.kind === "ground" ? tokens.textDim : tokens.magenta;
      ctx.strokeStyle = within || focus ? color : hexToRgba(color, 0.4);
      ctx.lineWidth = u(focus ? 3 : 2);
      if (l.kind === "metastable" || l.kind === "limit") ctx.setLineDash([u(5), u(3)]);
      ctx.beginPath();
      ctx.moveTo(hgL, y);
      ctx.lineTo(hgR, y);
      ctx.stroke();
      ctx.setLineDash([]);
      // Leader to the label when it had to move.
      const ly = labelYs[i];
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hgR, y);
      ctx.lineTo(hgLabelX - u(2), ly);
      ctx.stroke();
      const name = l.kind === "limit" ? t("ionisation") : l.label;
      drawLabel(ctx, `${name}  ${l.ev.toFixed(2)}`, hgLabelX, ly, {
        bounds,
        color: focus ? tokens.textBright : tokens.textLabel,
        direction: l.kind === "limit" ? "inherit" : "ltr",
        font: tokens.fontHudSmall,
      });
    });

    // Transitions to the ground state. Both are ultraviolet: drawn in the
    // quantum accent and labelled, never in an invented colour.
    const drawDown = (x: number, fromEv: number, key: string, label: string, heavy: boolean) => {
      const focus = activeKey === key;
      const y0 = yOf(fromEv);
      const y1 = plotB;
      ctx.strokeStyle = tokens.magenta;
      ctx.fillStyle = tokens.magenta;
      ctx.lineWidth = u(focus ? 3.5 : heavy ? 2.5 : 1.5);
      ctx.globalAlpha = heavy || focus ? 1 : 0.7;
      // A gentle wiggle marks a photon.
      ctx.beginPath();
      const n = 40;
      for (let k = 0; k <= n; k++) {
        const y = y0 + ((y1 - u(8) - y0) * k) / n;
        const xx = x + u(3) * Math.sin((k / n) * Math.PI * 8);
        if (k === 0) ctx.moveTo(xx, y);
        else ctx.lineTo(xx, y);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y1);
      ctx.lineTo(x - u(5), y1 - u(9));
      ctx.lineTo(x + u(5), y1 - u(9));
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
      drawLabel(ctx, label, x - u(7), (y0 + y1) / 2, {
        bounds,
        color: focus ? tokens.textBright : tokens.magenta,
        align: "right",
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
      });
    };
    drawDown(arrow253X, hgLevelEv("6s6p-3P1"), "resonance", `${HG_RESONANCE_AIR_NM.toFixed(1)} nm`, true);
    drawDown(
      arrow185X,
      hgLevelEv("6s6p-1P1"),
      "singlet",
      `${photonWavelengthNm(hgLevelEv("6s6p-1P1")).toFixed(1)} nm`,
      false,
    );
    drawLabel(ctx, t("uv"), arrow253X, plotB + u(9), {
      bounds,
      color: tokens.magenta,
      align: "center",
      direction: "inherit",
      font: tokens.fontHudSmall,
    });
    drawLabel(ctx, t("dashedMetastable"), hgL, plotT + u(6), {
      bounds,
      color: tokens.textLabel,
      direction: "inherit",
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
    });

    // Hydrogen, for comparison, on the same scale.
    if (hydrogen) {
      const focus = activeKey === "hydrogen";
      const hEvs = H_LEVELS.map((n) => hydrogenExcitationEv(n));
      const limit = hydrogenExcitationEv(Infinity);
      ctx.strokeStyle = focus ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(focus ? 2.5 : 1.5);
      for (const e of hEvs) {
        ctx.beginPath();
        ctx.moveTo(hL, yOf(e));
        ctx.lineTo(hR, yOf(e));
        ctx.stroke();
      }
      ctx.setLineDash([u(5), u(3)]);
      ctx.beginPath();
      ctx.moveTo(hL, yOf(limit));
      ctx.lineTo(hR, yOf(limit));
      ctx.stroke();
      ctx.setLineDash([]);
      for (const [label, e] of [
        ["n = 1", hEvs[0]],
        [`n = 2  ${hEvs[1].toFixed(2)}`, hEvs[1]],
        [`∞  ${limit.toFixed(2)}`, limit],
      ] as const) {
        drawLabel(ctx, label, hR + u(5), yOf(e) + (label.startsWith("∞") ? -u(7) : 0), {
          bounds,
          color: focus ? tokens.textBright : tokens.textLabel,
          font: tokens.fontHudSmall,
        });
      }
    }
  }, [tokens, width, height, energy, hydrogen, activeKey, levels, eMax, t]);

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
              {
                label: t("electronEnergy"),
                value: `${energy.toFixed(2)} eV`,
                color: "var(--color-cyan)",
                guideKey: "electronEnergy",
              },
              {
                label: t("reach"),
                value: `${reachable} / ${excited.length}`,
                guideKey: "reach",
              },
              {
                label: t("resonance"),
                value: `${HG_RESONANCE_AIR_NM.toFixed(2)} nm`,
                color: "var(--color-magenta)",
                guideKey: "resonance",
              },
              {
                label: t("ionisation"),
                value: `${HG_IONISATION_EV.toFixed(2)} eV`,
                guideKey: "ionisation",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("energyShort")}
            ariaLabel={t("energy")}
            guideKey="energy"
            value={energy}
            min={0}
            max={hydrogen ? 14 : 11}
            step={0.01}
            onChange={setEnergy}
            display={`${energy.toFixed(2)} eV`}
          />
          <LinkedRow guideKey="hydrogen">
            <Button active={hydrogen} onClick={() => {
                if (hydrogen) setEnergy((e) => Math.min(e, 11));
                setHydrogen(!hydrogen);
              }}>
              {t("compareHydrogen")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
