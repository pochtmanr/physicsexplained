"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
import { argonPart, type GasPart } from "@/lib/physics/thermodynamics/dictionary-m4-2";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { strokeLine } from "./heat-kit";
import { SceneShell } from "./m33-kit";

const MAX_MOLES = 3;
const DOTS_PER_MOLE = 24;
const FULL = argonPart(2 * MAX_MOLES);
const ROWS: readonly { key: keyof GasPart; unit: string; digits: number; adds: boolean }[] = [
  { key: "mass", unit: "g", digits: 1, adds: true },
  { key: "volume", unit: "L", digits: 1, adds: true },
  { key: "energy", unit: "J", digits: 0, adds: true },
  { key: "heatCapacity", unit: "J/K", digits: 1, adds: true },
  { key: "entropy", unit: "J/K", digits: 0, adds: true },
  { key: "temperature", unit: "K", digits: 0, adds: false },
  { key: "pressure", unit: "bar", digits: 2, adds: false },
  { key: "density", unit: "g/L", digits: 2, adds: false },
];

/**
 * Extensive and intensive quantities, dictionary figure: two parts of one gas
 * in the same state. Laid end to end, the bars of the extensive quantities
 * give the whole. The intensive ones have the same length in each part.
 */
export function AddingUpScene() {
  const t = useTranslations("scenes.addingUp");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.7, maxHeight: 470, minHeight: 440, initialWidth: 640, fullView: "fill",
  });
  const [molesA, setMolesA] = useState(1);
  const [molesB, setMolesB] = useState(2);
  const a = argonPart(molesA);
  const b = argonPart(molesB);
  const both = argonPart(molesA + molesB);
  const dots = useMemo(() => {
    const rng = createRng(39);
    // Spread along the whole strip, so the density looks the same wherever it is cut.
    return Array.from({ length: 2 * MAX_MOLES * DOTS_PER_MOLE }, (_, i) => ({
      along: (i + 0.15 + 0.7 * rng()) / DOTS_PER_MOLE,
      up: rng(),
    }));
  }, []);

  // ---- Layout: the gas, then one row for every quantity ----
  const u = (n: number) => n * tokens.scale;
  const left = u(8);
  const right = width - u(8);
  const gas = { top: u(22), bottom: u(22) + Math.max(u(40), height * 0.11) };
  const perMole = (right - left) / (2 * MAX_MOLES);
  const border = left + molesA * perMole;
  const listTop = gas.bottom + u(6);
  const group = u(20);
  const rowH = (height - listTop - 2 * group - u(4)) / ROWS.length;
  const rowTop = (i: number) => listTop + group + i * rowH + (ROWS[i].adds ? 0 : group);
  const barH = Math.min(u(16), rowH - u(17));

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < gas.top) return null;
    if (y < gas.bottom) return x < border ? "partA" : x < border + molesB * perMole ? "partB" : null;
    const i = ROWS.findIndex((_, k) => y >= rowTop(k) && y < rowTop(k) + rowH);
    return i < 0 ? null : ROWS[i].key;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, scale: tokens.scale } as const;

    // ---- The gas in its two parts ----
    const end = border + molesB * perMole;
    const mid = (gas.top + gas.bottom) / 2;
    drawLabel(ctx, `A ${molesA} mol`, left, u(11), { ...small, color: tokens.cyan });
    drawLabel(ctx, `B ${molesB} mol`, right, u(11), { ...small, color: tokens.amber, align: "right" });
    for (const [x0, x1, color, key] of [[left, border, tokens.cyan, "partA"], [border, end, tokens.amber, "partB"]] as const) {
      ctx.fillStyle = hexToRgba(color, activeKey === key ? 0.3 : 0.14);
      ctx.fillRect(x0, gas.top, x1 - x0, gas.bottom - gas.top);
    }
    const r = u(1.9);
    for (const d of dots) {
      if (d.along >= molesA + molesB) continue;
      ctx.fillStyle = d.along < molesA ? tokens.cyan : tokens.amber;
      ctx.beginPath();
      ctx.arc(left + d.along * perMole, mid + (d.up - 0.5) * (gas.bottom - gas.top - 3 * r), r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    ctx.strokeRect(left, gas.top, end - left, gas.bottom - gas.top);
    ctx.setLineDash([u(4), u(3)]);
    strokeLine(ctx, border, gas.top, border, gas.bottom);
    ctx.setLineDash([]);

    // ---- The quantities ----
    drawLabel(ctx, t("extensive"), left, rowTop(0) - group / 2, { ...small, color: tokens.textBright, direction: "inherit" });
    drawLabel(ctx, t("intensive"), left, rowTop(5) - group / 2, { ...small, color: tokens.textBright, direction: "inherit" });
    ROWS.forEach((row, i) => {
      const y = rowTop(i);
      const lit = activeKey === row.key;
      drawLabel(ctx, t(row.key), left, y + u(7), { ...small, color: lit ? tokens.textBright : tokens.textLabel, direction: "inherit" });
      drawLabel(ctx, `${both[row.key].toFixed(row.digits)} ${row.unit}`, right, y + u(7), { ...small, color: lit ? tokens.textBright : tokens.textLabel, align: "right" });
      const top = y + u(15);
      const long = (v: number) => ((right - left) * v) / (row.adds ? FULL[row.key] : both[row.key] * 2);
      ctx.fillStyle = hexToRgba(tokens.cyan, lit ? 1 : 0.7);
      ctx.fillRect(left, top, long(a[row.key]), row.adds ? barH : barH / 2 - u(0.5));
      ctx.fillStyle = hexToRgba(tokens.amber, lit ? 1 : 0.7);
      if (row.adds) ctx.fillRect(left + long(a[row.key]), top, long(b[row.key]), barH);
      else ctx.fillRect(left, top + barH / 2 + u(0.5), long(b[row.key]), barH / 2 - u(0.5));
    });
  });

  const sum = (key: keyof GasPart, digits: number, unit: string) =>
    `${a[key].toFixed(digits)} + ${b[key].toFixed(digits)} = ${both[key].toFixed(digits)} ${unit}`;
  const same = (key: keyof GasPart, digits: number, unit: string) => `${both[key].toFixed(digits)} ${unit}`;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={ROWS.map((row) => ({
            label: t(row.key),
            value: row.adds ? sum(row.key, row.digits, row.unit) : same(row.key, row.digits, row.unit),
            color: row.adds ? undefined : "var(--color-mint)",
            guideKey: row.key,
          }))}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("partA")} guideKey="partA" value={molesA} min={0.5} max={MAX_MOLES} step={0.5} onChange={setMolesA} display={`${molesA} mol`} />
        <SceneSlider label={t("partB")} guideKey="partB" value={molesB} min={0.5} max={MAX_MOLES} step={0.5} onChange={setMolesB} display={`${molesB} mol`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
