"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { significant } from "@/lib/physics/thermodynamics/dictionary-m5-2";
import { SYSTEMS, stateShares, type SystemName } from "@/lib/physics/thermodynamics/dictionary-m5-3";
import { strokeLine } from "./heat-kit";
import { SceneShell, toX, toY, type Plot } from "./m33-kit";
import { ChoiceRow } from "./m14-choice-row";
import { drawGraphFrame } from "./m41-kit";
import { ticks } from "./m53-kit";

const NAMES = Object.keys(SYSTEMS) as SystemName[];
const E_TICKS = ticks(0, 8, 2, (v) => (v === 0 ? "0" : `${v}ε`));
const P_TICKS = ticks(0, 100, 50);

/**
 * Boltzmann distribution, dictionary figure: the states of a small system at
 * their energies, and under each the probability of finding the system there.
 * The probabilities always add up to 1, and raising all energies together
 * changes the sum Z and nothing else.
 */
export function LevelSharesScene() {
  const t = useTranslations("scenes.levelShares");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64, maxHeight: 450, minHeight: 390, initialWidth: 640, fullView: "fill",
  });
  const [system, setSystem] = useState<SystemName>("ladder");
  const [kT, setKT] = useState(1);
  const [shift, setShift] = useState(0);
  const energies = SYSTEMS[system].map((e) => e + shift);
  const { Z, shares } = stateShares(energies, kT);
  const above = 1 - shares[0];

  const u = (n: number) => n * tokens.scale;
  const n = energies.length;
  const upper = (height - u(34 + 46 + 40)) * 0.52;
  const frame = { left: u(38), right: width - u(14), x: [0, n] as const };
  const levels: Plot = { ...frame, top: u(34), bottom: u(34) + upper, y: [0, 8.4] };
  const bars: Plot = { ...frame, top: levels.bottom + u(46), bottom: height - u(40), y: [0, 112] };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x < frame.left || x > frame.right) return null;
    if (y > levels.top && y < levels.bottom) return y > toY(levels, shift) ? "shift" : "system";
    if (y < bars.top || y > bars.bottom) return null;
    return x < toX(bars, 1) ? "lowest" : "above";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawGraphFrame(ctx, tokens, levels, { bounds, xTicks: [], yTicks: E_TICKS, yName: t("energyAxis") });
    drawGraphFrame(ctx, tokens, bars, {
      bounds, yTicks: P_TICKS, yName: t("shareAxis"), xName: t("stateAxis"),
      xTicks: energies.map((_, i) => ({ at: i + 0.5, text: String(i + 1) })),
    });

    const slot = (frame.right - frame.left) / n;
    const w = Math.min(slot * 0.66, u(74));
    energies.forEach((e, i) => {
      const x = toX(bars, i + 0.5);
      const color = i === 0 ? tokens.mint : tokens.amber;
      const on = activeKey === (i === 0 ? "lowest" : "above");
      const y = toY(levels, e);
      ctx.strokeStyle = hexToRgba(tokens.axes, activeKey === "shift" ? 0.9 : 0.4);
      ctx.lineWidth = 1;
      strokeLine(ctx, x, levels.bottom, x, y);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on || activeKey === "system" ? 5 : 3);
      strokeLine(ctx, x - w / 2, y, x + w / 2, y);

      const share = 100 * shares[i];
      ctx.fillStyle = hexToRgba(color, on ? 0.8 : 0.55);
      ctx.fillRect(x - w / 2, toY(bars, share), w, bars.bottom - toY(bars, share));
      drawLabel(ctx, share >= 9.95 ? share.toFixed(0) : share >= 0.05 ? share.toFixed(1) : "< 0.1", x, toY(bars, share) - u(8), {
        bounds, font: tokens.fontHudSmall, color: tokens.textBright, align: "center",
      });
    });
  });

  const percent = (p: number) => `${(100 * p).toFixed(1)} %`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("sum"), value: Z >= 0.01 ? Z.toFixed(3) : significant(Z, 2), guideKey: "sum" },
            { label: t("lowest"), value: percent(shares[0]), color: "var(--color-mint)", guideKey: "lowest" },
            { label: t("above"), value: percent(above), color: "var(--color-amber)", guideKey: "above" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={kT} min={0.2} max={10} step={0.1} onChange={setKT} display={`kT = ${kT.toFixed(1)} ε`} />
        <SceneSlider label={t("shift")} guideKey="shift" value={shift} min={0} max={3} step={0.5} onChange={setShift} display={`+${shift} ε`} />
        <ChoiceRow guideKey="system" label={t("system")} options={NAMES.map((key) => ({ key, label: t(`systems.${key}`) }))} value={system} onChange={setSystem} />
      </SceneControlGroup>
    </SceneShell>
  );
}
