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
import { GAMMA_GASES } from "@/lib/physics/thermodynamics/gas-gamma";
import { gasEnergyShares, type EnergyGas } from "@/lib/physics/thermodynamics/dictionary-m2-1";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";

const T_MAX = 2000;
const U_MAX = 100_000;
const GASES: readonly EnergyGas[] = ["helium", "nitrogen", "carbonDioxide"];
const PARTS = ["translation", "rotation", "vibration"] as const;

/**
 * Dictionary figure (internal energy): the internal energy of one mole of a
 * gas against temperature, in three stacked bands for flight, tumbling and
 * vibration of the molecules.
 */
export function GasEnergySharesScene() {
  const t = useTranslations("scenes.gasEnergyShares");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 380, minHeight: 270, initialWidth: 600, fullView: "fill" });
  const [gas, setGas] = useState<EnergyGas>("nitrogen");
  const [tempK, setTempK] = useState(300);
  const now = gasEnergyShares(gas, tempK);
  const from = GAMMA_GASES[gas].from;
  const color = { translation: tokens.cyan, rotation: tokens.amber, vibration: tokens.magenta } as const;

  const u = (n: number) => n * tokens.scale;
  const gx = u(38);
  const gy = u(26);
  const gw = width - gx - u(14);
  const gh = height - gy - u(40);
  const xOf = (T: number) => gx + (T / T_MAX) * gw;
  const yOf = (J: number) => gy + gh - (J / U_MAX) * gh;
  /** Height of the top of each band at T. */
  const tops = (T: number) => {
    const e = gasEnergyShares(gas, T);
    return [0, e.translation, e.translation + e.rotation, e.total];
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const T = ((x - gx) / gw) * T_MAX;
    if (T < from || T > T_MAX || y < gy || y > gy + gh) return null;
    const J = ((gy + gh - y) / gh) * U_MAX;
    const b = tops(T);
    if (Math.abs(y - yOf(b[3])) < u(7)) return "total";
    const i = PARTS.findIndex((_, k) => J >= b[k] && J < b[k + 1]);
    return i < 0 ? null : PARTS[i];
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const small = { bounds: { width, height }, color: tokens.textLabel, font: tokens.fontHudSmall, scale: tokens.scale } as const;

    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const T of [500, 1000, 1500, 2000]) strokeLine(ctx, xOf(T), gy, xOf(T), gy + gh);
    for (const kJ of [25, 50, 75, 100]) strokeLine(ctx, gx, yOf(kJ * 1000), gx + gw, yOf(kJ * 1000));
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, gx, gy, gx, gy + gh);
    strokeLine(ctx, gx, gy + gh, gx + gw, gy + gh);

    const N = 90;
    const at = Array.from({ length: N + 1 }, (_, i) => {
      const T = from + ((T_MAX - from) * i) / N;
      return { x: xOf(T), b: tops(T) };
    });
    PARTS.forEach((part, k) => {
      ctx.fillStyle = hexToRgba(color[part], activeKey === part ? 0.42 : 0.2);
      ctx.beginPath();
      at.forEach((s, i) => (i === 0 ? ctx.moveTo(s.x, yOf(s.b[k + 1])) : ctx.lineTo(s.x, yOf(s.b[k + 1]))));
      for (let i = N; i >= 0; i--) ctx.lineTo(at[i].x, yOf(at[i].b[k]));
      ctx.closePath();
      ctx.fill();
    });
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(activeKey === "total" || activeKey === "cv" ? 3 : 2);
    ctx.beginPath();
    at.forEach((s, i) => (i === 0 ? ctx.moveTo(s.x, yOf(s.b[3])) : ctx.lineTo(s.x, yOf(s.b[3]))));
    ctx.stroke();

    // The chosen temperature as a stacked bar
    const mx = xOf(tempK);
    const b = tops(tempK);
    ctx.lineWidth = u(7);
    PARTS.forEach((part, k) => {
      if (b[k + 1] === b[k]) return;
      ctx.strokeStyle = color[part];
      strokeLine(ctx, mx, yOf(b[k]), mx, yOf(b[k + 1]));
    });
    hollowDot(ctx, mx, yOf(b[3]), u(5), tokens.textBright, tokens.bg1, u(2));

    for (const kJ of [0, 25, 50, 75, 100]) drawLabel(ctx, String(kJ), gx - u(6), yOf(kJ * 1000), { ...small, align: "right" });
    for (const T of [500, 1000, 1500, 2000]) drawLabel(ctx, String(T), xOf(T), gy + gh + u(12), { ...small, align: "center" });
    drawLabel(ctx, "U (kJ/mol)", u(6), u(11), small);
    drawLabel(ctx, "T (K)", gx + gw, gy + gh + u(29), { ...small, align: "right" });
    // Names of the bands, where they are thick enough to hold one
    const e = tops(1720);
    PARTS.forEach((part, k) => {
      if (yOf(e[k]) - yOf(e[k + 1]) < u(17)) return;
      drawLabel(ctx, t(part), xOf(1500), (yOf(tops(1500)[k]) + yOf(tops(1500)[k + 1])) / 2, {
        ...small, color: color[part], align: "center", direction: "inherit", plate: tokens.bg,
      });
    });
    if (pointer && pointer.x >= xOf(from) && pointer.x <= gx + gw && pointer.y >= gy && pointer.y <= gy + gh) {
      const T = ((pointer.x - gx) / gw) * T_MAX;
      const total = gasEnergyShares(gas, T).total;
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, gx, yOf(total), pointer.x, yOf(total));
      strokeLine(ctx, pointer.x, yOf(total), pointer.x, gy + gh);
      ctx.setLineDash([]);
      hollowDot(ctx, pointer.x, yOf(total), u(4), tokens.textBright, tokens.bg1, u(1.5));
      drawLabel(ctx, `${(total / 1000).toFixed(1)} kJ`, gx + u(4), yOf(total) - u(10), { ...small, color: tokens.textBright, plate: tokens.bg1 });
      drawLabel(ctx, `${T.toFixed(0)} K`, pointer.x, gy + gh - u(10), { ...small, color: tokens.textBright, align: "center", plate: tokens.bg1 });
    }
  });

  const kJ = (J: number) => `${(J / 1000).toFixed(2)} kJ`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("total"), value: kJ(now.total), guideKey: "total" },
              { label: t("translation"), value: kJ(now.translation), color: "var(--color-cyan)", guideKey: "translation" },
              { label: t("rotation"), value: kJ(now.rotation), color: "var(--color-amber)", guideKey: "rotation" },
              { label: t("vibration"), value: kJ(now.vibration), color: "var(--color-magenta)", guideKey: "vibration" },
              { label: "C_V", value: `${now.cv.toFixed(1)} J/(mol·K)`, guideKey: "cv" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label="T" ariaLabel={t("temperature")} guideKey="temperature" value={tempK} min={200} max={T_MAX} step={10} onChange={setTempK} display={`${tempK} K`} />
          <ChoiceRow guideKey="gas" label={t("gas")} value={gas} onChange={setGas} options={GASES.map((key) => ({ key, label: t(key) }))} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
