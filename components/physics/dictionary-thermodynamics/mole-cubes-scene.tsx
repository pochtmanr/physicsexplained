"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { GAS_MOLE_CM3, MOLE_DATA, MOLE_SAMPLES, moleAmount, type MoleSample } from "@/lib/physics/thermodynamics/dictionary-m5-1";
import { strokeLine } from "./heat-kit";
import { SceneShell } from "./m33-kit";

const MOST = 2;
/** Depth of the drawn cube beside its edge. */
const SLANT = 0.25;
const volumeText = (cm3: number) =>
  cm3 >= 1000 ? `${(cm3 / 1000).toFixed(1)} L` : `${cm3 >= 100 ? cm3.toFixed(0) : cm3.toFixed(1)} cm³`;
const gramText = (g: number) => `${g >= 100 ? g.toFixed(0) : g >= 10 ? g.toFixed(1) : g.toFixed(2)} g`;
const particleText = (n: number) => {
  const e = Math.floor(Math.log10(n));
  return `${(n / 10 ** e).toFixed(2)} × 10${e === 24 ? "²⁴" : e === 23 ? "²³" : "²²"}`;
};

/**
 * Mole, dictionary figure: the same number of particles of different
 * substances as cubes drawn to one scale, beside the cube any gas would fill.
 */
export function MoleCubesScene() {
  const t = useTranslations("scenes.moleCubes");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55, maxHeight: 380, minHeight: 230, initialWidth: 640, fullView: "fill",
  });
  const [sample, setSample] = useState<MoleSample>("water");
  const [moles, setMoles] = useState(1);
  const now = moleAmount(sample, moles);
  const gasEdge = Math.cbrt(moles * GAS_MOLE_CM3);

  const u = (n: number) => n * tokens.scale;
  const largest = Math.cbrt(MOST * GAS_MOLE_CM3) * (1 + SLANT);
  const perCm = Math.min((width - u(36)) / (2 * largest), (height - u(70)) / largest);
  const floor = height - u(34);
  const slot = (width - u(12)) / 2;
  const place = (index: 0 | 1, edge: number) => ({
    x: u(6) + slot * (index + 0.5) - (edge * perCm * (1 + SLANT)) / 2,
    edge: edge * perCm,
  });
  const own = place(0, now.edge);
  const gas = place(1, gasEdge);
  const over = (c: { x: number; edge: number }, x: number, y: number) =>
    x >= c.x - u(8) && x <= c.x + c.edge * (1 + SLANT) + u(8) && y <= floor + u(4) && y >= floor - c.edge * (1 + SLANT) - u(8);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => (over(own, x, y) ? "volume" : over(gas, x, y) ? "gas" : null));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    strokeLine(ctx, u(6), floor, width - u(6), floor);

    const cube = ({ x, edge }: { x: number; edge: number }, color: string, alpha: number, line: number, dash: number[]) => {
      const s = edge * SLANT;
      const top = floor - edge;
      const face = (points: readonly (readonly [number, number])[], a: number) => {
        ctx.beginPath();
        points.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        ctx.closePath();
        ctx.fillStyle = hexToRgba(color, a);
        ctx.fill();
        ctx.stroke();
      };
      ctx.strokeStyle = color;
      ctx.lineWidth = line;
      ctx.setLineDash(dash);
      face([[x, floor], [x + edge, floor], [x + edge, top], [x, top]], alpha);
      face([[x, top], [x + s, top - s], [x + edge + s, top - s], [x + edge, top]], alpha * 1.5);
      face([[x + edge, floor], [x + edge + s, floor - s], [x + edge + s, top - s], [x + edge, top]], alpha * 0.6);
      ctx.setLineDash([]);
    };
    cube(gas, tokens.amber, activeKey === "gas" ? 0.16 : 0.05, u(activeKey === "gas" ? 2 : 1), [u(4), u(3)]);
    cube(own, tokens.cyan, 0.4, u(activeKey === "volume" ? 2.4 : 1.4), []);
    const name = (c: { x: number; edge: number }, index: 0 | 1, text: string, color: string) =>
      drawLabel(ctx, text, u(6) + slot * (index + 0.5), floor - c.edge * (1 + SLANT) - u(14), { ...small, color, align: "center", direction: "inherit" });
    name(own, 0, MOLE_DATA[sample].formula, tokens.cyan);
    name(gas, 1, t("anyGas"), tokens.amber);

    // The scale of both cubes.
    const bar = 10 * perCm;
    const y = floor + u(10);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    strokeLine(ctx, u(8), y, u(8) + bar, y);
    strokeLine(ctx, u(8), y - u(3), u(8), y + u(3));
    strokeLine(ctx, u(8) + bar, y - u(3), u(8) + bar, y + u(3));
    drawLabel(ctx, "10 cm", u(14) + bar, y + u(3), small);
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("mass"), value: gramText(now.grams), guideKey: "mass" },
            { label: t("particles"), value: particleText(now.particles), guideKey: "particles" },
            { label: t("volume"), value: volumeText(now.volume), color: "var(--color-cyan)", guideKey: "volume" },
            { label: t("gas"), value: volumeText(moles * GAS_MOLE_CM3), color: "var(--color-amber)", guideKey: "gas" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <OptionRow guideKey="sample" label={t("sample")} options={MOLE_SAMPLES.map((key) => ({ key, label: t(`names.${key}`) }))} value={sample} onChange={setSample} />
        <SceneSlider label={t("amount")} guideKey="amount" value={moles} min={0.1} max={MOST} step={0.1} onChange={setMoles} display={`${moles.toFixed(1)} mol`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
