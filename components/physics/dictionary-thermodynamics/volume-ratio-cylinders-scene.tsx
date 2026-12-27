"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { sameAmount } from "@/lib/physics/thermodynamics/dictionary-m5-2";
import { LINE_GASES, type LineGas } from "@/lib/physics/thermodynamics/gas-isobars";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell } from "./m33-kit";

const SYMBOL: Record<LineGas, string> = { helium: "He", hydrogen: "H₂", nitrogen: "N₂", carbonDioxide: "CO₂" };
/** Places of the drawn molecules, as shares of the width and height of the gas. */
const DOTS = (() => {
  const rng = createRng(1873);
  // One to each cell of a grid, so that they never clump.
  return Array.from({ length: 48 }, (_, i) => [((i % 6) + 0.2 + 0.6 * rng()) / 6, (Math.floor(i / 6) + 0.2 + 0.6 * rng()) / 8] as const);
})();
/** Three figures, whatever the size. */
const three = (v: number) => (v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : v.toFixed(3));
const litres = (v: number) => (v >= 1 ? `${three(v)} L` : `${three(v * 1000)} mL`);
const barText = (p: number) => `${p < 10 ? p.toFixed(1) : p.toFixed(0)} bar`;

/**
 * Compressibility factor, dictionary figure: a mole of a real gas and a mole
 * of ideal gas under pistons with the same load, at 300 K. The heights are in
 * the ratio Z.
 */
export function VolumeRatioCylindersScene() {
  const t = useTranslations("scenes.volumeRatioCylinders");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 380, minHeight: 300, initialWidth: 640, fullView: "fill",
  });
  const [gas, setGas] = useState<LineGas>("carbonDioxide");
  const [pressure, setPressure] = useState(50);
  const s = sameAmount(gas, pressure);

  // ---- Layout: the ideal gas always fills half of its cylinder ----
  const u = (n: number) => n * tokens.scale;
  const floor = height - u(40);
  const ceiling = u(48);
  const unit = (floor - ceiling) / 2;
  const boxWidth = Math.min(width * 0.3, u(190));
  const cylinders = [
    { key: "ideal", x: width * 0.27 - boxWidth / 2, top: floor - unit, color: tokens.amber },
    { key: "real", x: width * 0.73 - boxWidth / 2, top: floor - unit * s.z, color: tokens.cyan },
  ] as const;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const hit = cylinders.find((c) => x >= c.x && x <= c.x + boxWidth && y >= ceiling && y <= floor);
    if (hit) return hit.key;
    return Math.abs(y - (floor - unit)) < u(10) ? "z" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const text = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, align: "center", direction: "inherit" } as const;

    for (const { key, x, top, color } of cylinders) {
      const strong = activeKey === key;
      ctx.fillStyle = hexToRgba(color, strong ? 0.24 : 0.12);
      ctx.fillRect(x, top, boxWidth, floor - top);
      ctx.fillStyle = color;
      const r = u(2.6);
      for (const [fx, fy] of DOTS) {
        ctx.beginPath();
        ctx.arc(x + fx * boxWidth, top + r + fy * (floor - top - 2 * r), r, 0, Math.PI * 2);
        ctx.fill();
      }
      // Walls, open at the top, and the piston.
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(x - u(1), ceiling);
      ctx.lineTo(x - u(1), floor + u(1));
      ctx.lineTo(x + boxWidth + u(1), floor + u(1));
      ctx.lineTo(x + boxWidth + u(1), ceiling);
      ctx.stroke();
      ctx.fillStyle = tokens.textDim;
      ctx.fillRect(x, top - u(5), boxWidth, u(5));
      drawLabel(ctx, key === "ideal" ? t("ideal") : `${SYMBOL[gas]}${s.liquid ? ` (${t("liquid")})` : ""}`, x + boxWidth / 2, u(16), {
        ...text, font: tokens.fontLabel, color,
      });
      drawLabel(ctx, litres(key === "ideal" ? s.ideal : s.real), x + boxWidth / 2, floor + u(18), { ...text, color });
    }

    // The level of the ideal piston, carried across.
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "z" ? 2 : 1);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, cylinders[0].x + boxWidth, floor - unit, cylinders[1].x + boxWidth, floor - unit);
    ctx.setLineDash([]);
    // Z as the height of the real gas against that level.
    const x = (cylinders[0].x + boxWidth + cylinders[1].x) / 2;
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "z" ? 3 : 2);
    strokeLine(ctx, x, floor, x, cylinders[1].top);
    strokeLine(ctx, x - u(5), cylinders[1].top, x + u(5), cylinders[1].top);
    strokeLine(ctx, x - u(5), floor, x + u(5), floor);
    drawLabel(ctx, `Z = ${s.z.toFixed(2)}`, x, u(36), { ...text, direction: undefined, font: tokens.fontLabel, color: tokens.cyan });
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("readout.ideal"), value: litres(s.ideal), color: "var(--color-amber)", guideKey: "ideal" },
            { label: t("readout.real"), value: litres(s.real), color: "var(--color-cyan)", guideKey: "real" },
            { label: t("readout.z"), value: s.z.toFixed(2), guideKey: "z" },
            { label: t("readout.bottle"), value: `${three(s.realMass)} kg (${three(s.idealMass)} kg)`, guideKey: "bottle" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider
          label={t("pressure")} guideKey="pressure" value={Math.log10(pressure)} min={0} max={3} step={0.01}
          onChange={(v) => setPressure(Math.min(1000, Math.max(1, 10 ** v)))} display={barText(pressure)}
        />
        <ChoiceRow guideKey="gas" label={t("gas")} options={LINE_GASES.map((key) => ({ key, label: SYMBOL[key] }))} value={gas} onChange={setGas} />
      </SceneControlGroup>
    </SceneShell>
  );
}
