"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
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
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  STEAM_POINT_K,
  THERMOMETER_GASES,
  gasThermometerReading,
  type ThermometerGasKey,
} from "@/lib/physics/thermodynamics/dictionary-thermometry";

const GASES: readonly ThermometerGasKey[] = ["oxygen", "nitrogen", "hydrogen", "helium"];
const FORMULA: Record<ThermometerGasKey, string> = { oxygen: "O₂", nitrogen: "N₂", hydrogen: "H₂", helium: "He" };
const CSS_COLOR: Record<ThermometerGasKey, string> = {
  oxygen: "var(--color-red)",
  nitrogen: "var(--color-amber)",
  hydrogen: "var(--color-blue)",
  helium: "var(--color-purple)",
};
/** Filling pressure axis, kPa, and reading axis, K. */
const P_MAX = 120;
const T_MIN = 373.05;
const T_MAX = 373.55;
const T_TICKS = [373.1, 373.2, 373.3, 373.4, 373.5];
const INLINE_MAX_HEIGHT = 400;

const minus = (s: string) => s.replace("-", "−");

/** The gas buttons, wired to their guide entry like a slider. */
function GasToggle({
  gas,
  onChange,
  labels,
}: {
  gas: ThermometerGasKey;
  onChange: (g: ThermometerGasKey) => void;
  labels: Record<ThermometerGasKey, string>;
}) {
  const { props } = useFigureLinkTarget("gas", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {GASES.map((g) => (
        <Button key={g} active={gas === g} onClick={() => onChange(g)}>
          {labels[g]}
        </Button>
      ))}
    </div>
  );
}

/**
 * A constant-volume gas thermometer in boiling water. Its rule is
 * T = 273.16 K × P/P_triple. Each line is the reading against the pressure
 * the bulb was filled to at the triple point of water, from the second virial
 * coefficients of the gas (`gasThermometerReading`). The four gases disagree
 * at any real filling and agree in the limit of none: that common limit is
 * the kelvin temperature.
 */
export function GasThermometerLimitScene() {
  const t = useTranslations("scenes.gasThermometerLimit");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: INLINE_MAX_HEIGHT,
    minHeight: 300,
    initialWidth: 600,
    fullView: "fill",
  });
  const [gas, setGas] = useState<ThermometerGasKey>("nitrogen");
  const [fillKPa, setFillKPa] = useState(100);

  const now = gasThermometerReading(gas, fillKPa * 1000);

  const u = (n: number) => n * tokens.scale;
  const gx = u(58);
  const gy = u(22);
  const gw = width - gx - u(40);
  const gh = height - gy - u(40);
  const xOfP = (kPa: number) => gx + (kPa / P_MAX) * gw;
  const yOfT = (k: number) => gy + gh - ((k - T_MIN) / (T_MAX - T_MIN)) * gh;
  const readingAt = (g: ThermometerGasKey, kPa: number) =>
    kPa <= 0 ? STEAM_POINT_K : gasThermometerReading(g, kPa * 1000).reading;
  const dotX = xOfP(fillKPa);
  const dotY = yOfT(now.reading);
  const limitX = xOfP(0);
  const limitY = yOfT(STEAM_POINT_K);

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - dotX, y - dotY) < u(11)) return "reading";
    if (Math.hypot(x - limitX, y - limitY) < u(11)) return "limit";
    if (x < gx - u(4) || x > gx + gw + u(4) || y < gy - u(4) || y > gy + gh + u(4)) return null;
    const kPa = ((x - gx) / gw) * P_MAX;
    if (Math.abs(y - yOfT(readingAt(gas, kPa))) < u(9)) return "gas";
    if (Math.abs(y - limitY) < u(7)) return "limit";
    if (Math.abs(x - dotX) < u(7) && y > dotY) return "fill";
    return null;
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const colors: Record<ThermometerGasKey, string> = {
      oxygen: tokens.red,
      nitrogen: tokens.amber,
      hydrogen: tokens.blue,
      helium: tokens.purple,
    };
    const dashes: Record<ThermometerGasKey, number[]> = {
      oxygen: [],
      nitrogen: [u(8), u(4)],
      hydrogen: [u(2), u(3)],
      helium: [u(9), u(3), u(2), u(3)],
    };

    // Grid and axes.
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const k of T_TICKS) {
      ctx.moveTo(gx, yOfT(k));
      ctx.lineTo(gx + gw, yOfT(k));
    }
    for (let p = 20; p <= P_MAX; p += 20) {
      ctx.moveTo(xOfP(p), gy);
      ctx.lineTo(xOfP(p), gy + gh);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // The common limit.
    const limitFocus = key === "limit";
    ctx.strokeStyle = limitFocus ? tokens.cyan : tokens.mint;
    ctx.lineWidth = limitFocus ? u(1.5) : 1;
    ctx.setLineDash([u(3), u(4)]);
    ctx.beginPath();
    ctx.moveTo(gx, limitY);
    ctx.lineTo(gx + gw, limitY);
    ctx.stroke();
    ctx.setLineDash([]);

    // One line for each gas; the chosen one is bright.
    for (const g of GASES) {
      const chosen = g === gas;
      ctx.strokeStyle = hexToRgba(colors[g], chosen ? 1 : key === "gas" || key === "reading" ? 0.3 : 0.6);
      ctx.lineWidth = u(chosen ? (key === "gas" ? 3 : 2.2) : 1.5);
      ctx.setLineDash(dashes[g]);
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const p = (P_MAX * i) / 40;
        const y = yOfT(readingAt(g, p));
        if (i === 0) ctx.moveTo(xOfP(p), y);
        else ctx.lineTo(xOfP(p), y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // The filling chosen: guide lines to both axes, and the reading on its line.
    const fillFocus = key === "fill";
    ctx.strokeStyle = fillFocus ? tokens.cyan : hexToRgba(colors[gas], 0.7);
    ctx.lineWidth = fillFocus ? u(1.5) : 1;
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(dotX, gy + gh);
    ctx.lineTo(dotX, dotY);
    ctx.lineTo(gx, dotY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = colors[gas];
    ctx.beginPath();
    ctx.arc(dotX, dotY, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (key === "reading" || key === "error") drawFocusRing(ctx, dotX, dotY, u(11), tokens.cyan, tokens.scale);

    // Where all the lines start: no gas at all.
    ctx.fillStyle = tokens.bg;
    ctx.strokeStyle = limitFocus ? tokens.cyan : tokens.mint;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.arc(limitX, limitY, u(4.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (limitFocus) drawFocusRing(ctx, limitX, limitY, u(11), tokens.cyan, tokens.scale);

    // Labels after the lines.
    for (const k of T_TICKS) {
      drawLabel(ctx, k.toFixed(1), gx - u(6), yOfT(k), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    for (let p = 0; p <= P_MAX; p += 20) {
      drawLabel(ctx, String(p), xOfP(p), gy + gh + u(12), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }
    drawLabel(ctx, "K", gx - u(6), gy - u(11), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    drawLabel(ctx, t("axisFill"), gx + gw, gy + gh + u(28), {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
      direction: "inherit",
    });

    // Names at the far end of the lines, moved apart where two lines end close together.
    const gap = u(14);
    const ends = GASES.map((g) => ({ g, y: yOfT(readingAt(g, P_MAX)) })).sort((a, b) => a.y - b.y);
    for (let i = 1; i < ends.length; i++) ends[i].y = Math.max(ends[i].y, ends[i - 1].y + gap);
    for (const { g, y } of ends) {
      drawLabel(ctx, FORMULA[g], gx + gw + u(6), y, {
        bounds,
        color: g === gas ? colors[g] : hexToRgba(colors[g], 0.85),
        font: g === gas ? tokens.fontHudLarge : tokens.fontHudSmall,
      });
    }

    // Measurement guidelines for the chosen gas while the pointer is on the plot.
    if (pointer && pointer.x >= gx && pointer.x <= gx + gw && pointer.y >= gy && pointer.y <= gy + gh) {
      const kPa = ((pointer.x - gx) / gw) * P_MAX;
      const val = readingAt(gas, kPa);
      const py = yOfT(val);
      ctx.strokeStyle = colors[gas];
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(gx, py);
      ctx.lineTo(pointer.x, py);
      ctx.lineTo(pointer.x, gy + gh);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(pointer.x, py, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      drawLabel(ctx, `${val.toFixed(3)} K`, gx + u(4), py - u(10), {
        bounds,
        color: colors[gas],
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
      drawLabel(ctx, `${kPa.toFixed(0)} kPa`, pointer.x, gy + gh - u(10), {
        bounds,
        color: tokens.textBright,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
  });

  const errorMK = now.error * 1000;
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
              { label: t("steamPressure"), value: `${(now.steamPressure / 1000).toFixed(2)} kPa`, guideKey: "steamPressure" },
              { label: t("ratio"), value: now.ratio.toFixed(5), guideKey: "ratio" },
              { label: t("reading"), value: `${now.reading.toFixed(3)} K`, color: CSS_COLOR[gas], guideKey: "reading" },
              { label: t("error"), value: `${errorMK > 0 ? "+" : ""}${minus(errorMK.toFixed(0))} mK`, guideKey: "error" },
              { label: t("limit"), value: `${STEAM_POINT_K.toFixed(3)} K`, color: "var(--color-mint)", guideKey: "limit" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <GasToggle
            gas={gas}
            onChange={setGas}
            labels={{ oxygen: t("oxygen"), nitrogen: t("nitrogen"), hydrogen: t("hydrogen"), helium: t("helium") }}
          />
          <SceneSlider
            label={t("fill")}
            guideKey="fill"
            value={fillKPa}
            min={5}
            max={P_MAX}
            step={1}
            onChange={setFillKPa}
            display={`${fillKPa} kPa`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
