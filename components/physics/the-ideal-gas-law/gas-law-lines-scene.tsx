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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { ABSOLUTE_ZERO_C } from "@/lib/physics/thermodynamics/ideal-gas";
import {
  ISOBARS,
  LINE_GASES,
  LINE_PRESSURES,
  idealLitres,
  isobarRange,
  measuredVolume,
  twoPointLine,
  type LineGas,
  type LinePressure,
} from "@/lib/physics/thermodynamics/gas-isobars";

/** Ends of the temperature axis, °C, and top of the volume axis, L. */
const T_LOW = -295;
const T_HIGH = 235;
const V_TOP = 44;
const V_TICKS = [0, 10, 20, 30, 40];
const C_TICKS = [ABSOLUTE_ZERO_C, -200, -100, 0, 100, 200];
const SYMBOL: Record<LineGas, string> = { helium: "He", hydrogen: "H₂", nitrogen: "N₂", carbonDioxide: "CO₂" };

const CSS_COLOR: Record<LineGas, string> = {
  helium: "var(--color-cyan)",
  hydrogen: "var(--color-mint)",
  nitrogen: "var(--color-amber)",
  carbonDioxide: "var(--color-magenta)",
};

const kelvin = (c: number) => c - ABSOLUTE_ZERO_C;
const celsius = (k: number) => k + ABSOLUTE_ZERO_C;
const minus = (text: string) => text.replace("-", "−");
const litres = (v: number) => `${v.toFixed(v < 10 ? 2 : 1)} L`;

/** One mark for each gas, so that they differ by shape as well as by colour. */
function mark(ctx: CanvasRenderingContext2D, gas: LineGas, x: number, y: number, r: number) {
  ctx.beginPath();
  if (gas === "helium") ctx.arc(x, y, r, 0, Math.PI * 2);
  else if (gas === "hydrogen") {
    ctx.moveTo(x, y - r * 1.25);
    ctx.lineTo(x + r * 1.15, y + r * 0.8);
    ctx.lineTo(x - r * 1.15, y + r * 0.8);
    ctx.closePath();
  } else if (gas === "nitrogen") ctx.rect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
  else {
    ctx.moveTo(x, y - r * 1.3);
    ctx.lineTo(x + r * 1.3, y);
    ctx.lineTo(x, y + r * 1.3);
    ctx.lineTo(x - r * 1.3, y);
    ctx.closePath();
  }
}

/**
 * FIG.16b — volume against temperature for four real gases at constant
 * pressure. The points are reference data; the dashed line is drawn through
 * the chosen gas's own volumes at 0 and 100 °C, and where it meets the axis is
 * a result, not an input.
 */
export function GasLawLinesScene() {
  const t = useTranslations("scenes.gasLawLines");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 420,
    minHeight: 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const [gas, setGas] = useState<LineGas>("nitrogen");
  const [bar, setBar] = useState<LinePressure>(1);
  const [moles, setMoles] = useState(1);
  const [tempC, setTempC] = useState(27);

  const line = twoPointLine(gas, bar, moles);
  const slope = (line.atSteam - line.atIce) / 100;
  const T = kelvin(tempC);
  const [turnK, topK] = isobarRange(gas, bar);
  const volume = measuredVolume(gas, bar, moles, T);
  const ideal = idealLitres(bar, moles, T);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const left = u(34);
  const right = width - u(12);
  const top = u(30);
  const bottom = height - u(58);
  const toX = (c: number) => left + ((c - T_LOW) / (T_HIGH - T_LOW)) * (right - left);
  const toY = (v: number) => bottom - (v / V_TOP) * (bottom - top);
  const toC = (x: number) => T_LOW + ((x - left) / (right - left)) * (T_HIGH - T_LOW);
  const zeroX = toX(line.zero);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < left - u(6) || x > right || y < top || y > bottom + u(10)) return null;
    if (Math.hypot(x - zeroX, y - bottom) <= u(11)) return "zero";
    if (volume !== null && Math.hypot(x - toX(tempC), y - toY(volume)) <= u(10)) return "volume";
    if (Math.abs(x - toX(tempC)) <= u(5)) return "temperature";
    const c = toC(x);
    if (c > line.zero && Math.abs(y - toY(line.atIce + slope * c)) <= u(10)) return "gas";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
    const color: Record<LineGas, string> = {
      helium: tokens.cyan,
      hydrogen: tokens.mint,
      nitrogen: tokens.amber,
      carbonDioxide: tokens.magenta,
    };
    const stroke = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // Grid, axes and numbers: °C on the first row, kelvin on the second.
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const v of V_TICKS.slice(1)) stroke(left, toY(v), right, toY(v));
    for (const c of C_TICKS.slice(1)) stroke(toX(c), top, toX(c), bottom);
    ctx.strokeStyle = tokens.gridHeavy;
    stroke(left, top, left, bottom);
    stroke(left, bottom, right, bottom);
    for (const v of V_TICKS) drawLabel(ctx, String(v), left - u(6), toY(v), { ...small, align: "right" });
    for (const c of C_TICKS) {
      const bright = c === ABSOLUTE_ZERO_C ? { ...small, color: tokens.textBright } : small;
      drawLabel(ctx, minus(c.toFixed(0)), toX(c), bottom + u(12), { ...bright, align: "center" });
      drawLabel(ctx, kelvin(c).toFixed(0), toX(c), bottom + u(27), { ...bright, align: "center" });
    }
    drawLabel(ctx, t("volumeAxis"), left, top - u(14), { ...small, direction: "inherit" });
    drawLabel(ctx, t("temperatureAxis"), right, bottom + u(45), { ...small, align: "right", direction: "inherit" });

    // The chosen temperature.
    const tempOn = activeKey === "temperature";
    ctx.strokeStyle = tempOn ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(tempOn ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    stroke(toX(tempC), top, toX(tempC), bottom);

    // The straight line through two readings, run back to no volume at all.
    ctx.strokeStyle = color[gas];
    ctx.lineWidth = u(activeKey === "gas" || activeKey === "zero" ? 3 : 1.5);
    ctx.setLineDash([u(6), u(4)]);
    stroke(zeroX, bottom, toX(celsius(topK)), toY(line.atIce + slope * celsius(topK)));
    ctx.setLineDash([]);

    // The other gases first, the chosen one on top.
    const spacing = u(width < 460 ? 15 : 11);
    for (const g of [...LINE_GASES.filter((k) => k !== gas), gas]) {
      const chosen = g === gas;
      ctx.fillStyle = hexToRgba(color[g], chosen ? 1 : 0.55);
      let lastX = -Infinity;
      for (const [k, v] of ISOBARS[g][bar]) {
        const x = toX(celsius(k));
        if (x - lastX < spacing) continue;
        lastX = x;
        mark(ctx, g, x, toY(v * moles), u(chosen ? 3.5 : 2.6));
        ctx.fill();
      }
    }

    // Where the chosen gas stops being a gas.
    const turnX = toX(celsius(turnK));
    const turnY = toY(ISOBARS[gas][bar][0]![1] * moles);
    drawFocusRing(ctx, turnX, turnY, u(7), color[gas], tokens.scale);

    // Where the line meets the axis.
    ctx.fillStyle = tokens.bg;
    ctx.strokeStyle = color[gas];
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.arc(zeroX, bottom, u(4), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (activeKey === "zero") drawFocusRing(ctx, zeroX, bottom, u(9), color[gas], tokens.scale);

    if (volume !== null) {
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(toX(tempC), toY(volume), u(5), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === "volume" || activeKey === "ideal") {
        drawFocusRing(ctx, toX(tempC), toY(volume), u(9), tokens.textBright, tokens.scale);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        stroke(left, toY(volume), toX(tempC), toY(volume));
        ctx.setLineDash([]);
      }
    }

    // Names of the marks, in the corner above the lines.
    LINE_GASES.forEach((g, i) => {
      const y = top + u(12 + 17 * i);
      ctx.fillStyle = hexToRgba(color[g], g === gas ? 1 : 0.7);
      mark(ctx, g, left + u(14), y, u(g === gas ? 4 : 3));
      ctx.fill();
      drawLabel(ctx, SYMBOL[g], left + u(24), y, { ...plate, color: g === gas ? color[g] : tokens.textLabel });
    });

    if (pointer && activeKey === "gas") {
      const c = toC(pointer.x);
      const v = line.atIce + slope * c;
      ctx.strokeStyle = color[gas];
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      stroke(left, toY(v), pointer.x, toY(v));
      stroke(pointer.x, toY(v), pointer.x, bottom);
      ctx.setLineDash([]);
      drawLabel(ctx, litres(v), pointer.x - u(8), toY(v) - u(12), { ...plate, color: color[gas], align: "right" });
      drawLabel(ctx, `${minus(c.toFixed(0))} °C`, pointer.x, bottom - u(10), { ...plate, color: color[gas], align: "center" });
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("readout.volume"), value: volume === null ? t("notGas") : litres(volume), guideKey: "volume" },
              { label: t("readout.ideal"), value: litres(ideal), guideKey: "ideal" },
              { label: t("readout.zero"), value: `${minus(line.zero.toFixed(1))} °C`, color: CSS_COLOR[gas], guideKey: "zero" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={tempC}
            min={-270}
            max={220}
            step={1}
            onChange={setTempC}
            display={`${minus(String(tempC))} °C`}
          />
          <SceneSlider
            label={t("amount")}
            guideKey="amount"
            value={moles}
            min={0.25}
            max={1}
            step={0.05}
            onChange={setMoles}
            display={`${moles.toFixed(2)} mol`}
          />
          <OptionRow
            guideKey="pressure"
            label={t("pressure")}
            options={LINE_PRESSURES.map((p) => ({ key: String(p), label: `${p} bar` }))}
            value={String(bar)}
            onChange={(p) => setBar(Number(p) as LinePressure)}
          />
          <OptionRow
            guideKey="gas"
            label={t("gas")}
            options={LINE_GASES.map((key) => ({ key, label: SYMBOL[key] }))}
            value={gas}
            onChange={setGas}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
