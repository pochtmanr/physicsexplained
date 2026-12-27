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
import { K_B } from "@/lib/physics/thermodynamics/distributions";
import { MASS, type GasName } from "@/lib/physics/thermodynamics/dictionary-m5-3";
import { vRms } from "@/lib/physics/thermodynamics/maxwell-boltzmann";
import { hollowDot } from "./heat-kit";
import { SceneShell, drawGuides, toX, toY, type Plot } from "./m33-kit";
import { ChoiceRow } from "./m14-choice-row";
import { drawGraphFrame } from "./m41-kit";
import { drawCurve, pointedX, ticks } from "./m53-kit";

const GASES = Object.keys(MASS) as GasName[];
const X_TICKS = ticks(0, 1000, 250);
const Y_TICKS = ticks(0, 3000, 1000);

/**
 * rms speed, dictionary figure: rms speed against temperature for five gases.
 * Four times the temperature doubles the speed; the mean energy of the
 * molecules is the same for every gas at one temperature.
 */
export function RmsGasesScene() {
  const t = useTranslations("scenes.rmsGases");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56, maxHeight: 400, minHeight: 320, initialWidth: 640, fullView: "fill",
  });
  const [gas, setGas] = useState<GasName>("N₂");
  const [T, setT] = useState(300);
  const m = MASS[gas];
  const v = vRms(T, m);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(44), right: width - u(38), top: u(30), bottom: height - u(40), x: [0, 1000], y: [0, 3700] };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x > plot.right) return "gas";
    if (x < plot.left || y < plot.top || y > plot.bottom) return null;
    if (Math.hypot(x - toX(plot, T), y - toY(plot, v)) < u(12)) return "rms";
    if (Math.abs(x - toX(plot, T)) < u(8)) return "temperature";
    return "gas";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawGraphFrame(ctx, tokens, plot, { bounds, xTicks: X_TICKS, yTicks: Y_TICKS, yName: t("speedAxis"), xName: t("temperatureAxis") });

    for (const name of GASES) {
      const on = name === gas;
      drawCurve(ctx, plot, (x) => vRms(x, MASS[name]), {
        stroke: on ? tokens.cyan : tokens.textLabel,
        width: u(on ? (activeKey === "gas" ? 3.6 : 2.5) : 1.25),
        dash: on ? [] : [u(5), u(4)],
      });
      drawLabel(ctx, name, plot.right + u(5), toY(plot, vRms(1000, MASS[name])), {
        bounds, font: on ? tokens.fontLabel : tokens.fontHudSmall, color: on ? tokens.cyan : tokens.textLabel, margin: 1,
      });
    }

    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "temperature" ? 2.5 : 1.25);
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(toX(plot, T), plot.bottom);
    ctx.lineTo(toX(plot, T), toY(plot, v));
    ctx.lineTo(plot.left, toY(plot, v));
    ctx.stroke();
    ctx.setLineDash([]);
    hollowDot(ctx, toX(plot, T), toY(plot, v), u(activeKey === "rms" ? 7 : 5), tokens.cyan, tokens.bg1, u(2.5));

    const x = pointedX(plot, pointer);
    if (x !== null && x > 1) {
      const y = vRms(x, m);
      drawGuides(ctx, tokens, plot, { x, y, xText: `${x.toFixed(0)} K`, yText: `${y.toFixed(0)} m/s` }, tokens.cyan, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("rms"), value: `${v.toFixed(0)} m/s`, color: "var(--color-cyan)", guideKey: "rms" },
            { label: t("energy"), value: `${(1.5 * K_B * T * 1e21).toFixed(2)} × 10⁻²¹ J`, guideKey: "energy" },
            { label: t("double"), value: `${4 * T} K`, color: "var(--color-amber)", guideKey: "double" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={T} min={50} max={1000} step={10} onChange={setT} display={`${T} K`} />
        <ChoiceRow guideKey="gas" label={t("gas")} options={GASES.map((key) => ({ key, label: key }))} value={gas} onChange={setGas} />
      </SceneControlGroup>
    </SceneShell>
  );
}
