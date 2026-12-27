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
import {
  sensorOwnScale,
  sensorProperty,
  type SensorKey,
} from "@/lib/physics/thermodynamics/dictionary-thermometry";

const SENSORS: readonly SensorKey[] = ["platinum", "thermocouple", "thermistor"];
const UNIT: Record<SensorKey, string> = { platinum: "Ω", thermocouple: "mV", thermistor: "kΩ" };
const DIGITS: Record<SensorKey, number> = { platinum: 2, thermocouple: 3, thermistor: 2 };
const CSS_COLOR: Record<SensorKey, string> = {
  platinum: "var(--color-amber)",
  thermocouple: "var(--color-blue)",
  thermistor: "var(--color-red)",
};
/** Half-height of the lower plot, in degrees of difference. */
const DIFF_MAX = 1;
const INLINE_MAX_HEIGHT = 460;

const minus = (s: string) => s.replace("-", "−");

/**
 * Three electrical thermometers, each marked 0 in melting ice and 100 in
 * boiling water with 100 equal steps of its own property between the marks
 * (`sensorOwnScale`). The upper plot shows what each then reads against the
 * true temperature; the lower one magnifies the difference for the two that
 * stay within a degree. They agree at the marks and nowhere else.
 */
export function SensorScalesScene() {
  const t = useTranslations("scenes.sensorScales");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.78,
    maxHeight: INLINE_MAX_HEIGHT,
    minHeight: 380,
    initialWidth: 600,
    fullView: "fill",
  });
  const [tempC, setTempC] = useState(50);

  const u = (n: number) => n * tokens.scale;
  const gx = u(44);
  const gw = width - gx - u(16);
  const topY = u(22);
  const bottomPad = u(38);
  const between = u(34);
  const plotsH = height - topY - bottomPad - between;
  const topH = plotsH * 0.6;
  const lowY = topY + topH + between;
  const lowH = plotsH * 0.4;
  const xOfT = (c: number) => gx + (c / 100) * gw;
  const yOfReading = (r: number) => topY + topH - (r / 100) * topH;
  const yOfDiff = (d: number) => lowY + lowH / 2 - (d / DIFF_MAX) * (lowH / 2);
  const markX = xOfT(tempC);

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (x < gx - u(4) || x > gx + gw + u(4)) return null;
    const c = Math.min(100, Math.max(0, ((x - gx) / gw) * 100));
    if (y >= topY - u(4) && y <= topY + topH + u(4)) {
      if (Math.abs(y - yOfReading(sensorOwnScale("thermistor", c))) < u(10)) return "thermistor";
      if (Math.abs(y - yOfReading(c)) < u(10)) return "temperature";
      return null;
    }
    if (y >= lowY - u(4) && y <= lowY + lowH + u(4)) {
      const dP = Math.abs(y - yOfDiff(sensorOwnScale("platinum", c) - c));
      const dK = Math.abs(y - yOfDiff(sensorOwnScale("thermocouple", c) - c));
      if (Math.min(dP, dK) < u(10)) return dP <= dK ? "platinum" : "thermocouple";
    }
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
    const colors: Record<SensorKey, string> = {
      platinum: tokens.amber,
      thermocouple: tokens.blue,
      thermistor: tokens.red,
    };
    const dashes: Record<SensorKey, number[]> = {
      platinum: [],
      thermocouple: [u(7), u(4)],
      thermistor: [u(2), u(3)],
    };
    const sensorKey = SENSORS.find((s) => s === key);
    const alpha = (s: SensorKey) => (sensorKey && sensorKey !== s ? 0.35 : 1);
    const lw = (s: SensorKey) => u(sensorKey === s ? 3 : 2);

    // Grids and axes of both plots.
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let c = 25; c <= 100; c += 25) {
      ctx.moveTo(xOfT(c), topY);
      ctx.lineTo(xOfT(c), topY + topH);
      ctx.moveTo(xOfT(c), lowY);
      ctx.lineTo(xOfT(c), lowY + lowH);
      ctx.moveTo(gx, yOfReading(c));
      ctx.lineTo(gx + gw, yOfReading(c));
    }
    for (const d of [-DIFF_MAX, DIFF_MAX]) {
      ctx.moveTo(gx, yOfDiff(d));
      ctx.lineTo(gx + gw, yOfDiff(d));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, topY);
    ctx.lineTo(gx, topY + topH);
    ctx.lineTo(gx + gw, topY + topH);
    ctx.moveTo(gx, lowY);
    ctx.lineTo(gx, lowY + lowH);
    ctx.stroke();

    // The true temperature: the diagonal above, the zero line below.
    const trueFocus = key === "temperature";
    ctx.strokeStyle = trueFocus ? tokens.cyan : tokens.mint;
    ctx.lineWidth = trueFocus ? u(2) : u(1.2);
    ctx.setLineDash([u(3), u(4)]);
    ctx.beginPath();
    ctx.moveTo(xOfT(0), yOfReading(0));
    ctx.lineTo(xOfT(100), yOfReading(100));
    ctx.moveTo(gx, yOfDiff(0));
    ctx.lineTo(gx + gw, yOfDiff(0));
    ctx.stroke();
    ctx.setLineDash([]);

    const trace = (s: SensorKey, y: (c: number) => number) => {
      ctx.strokeStyle = hexToRgba(colors[s], alpha(s));
      ctx.lineWidth = lw(s);
      ctx.setLineDash(dashes[s]);
      ctx.beginPath();
      for (let c = 0; c <= 100; c++) {
        if (c === 0) ctx.moveTo(xOfT(c), y(c));
        else ctx.lineTo(xOfT(c), y(c));
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };
    // Above: all three. Platinum and the thermocouple lie on the diagonal at this scale.
    for (const s of SENSORS) trace(s, (c) => yOfReading(sensorOwnScale(s, c)));
    // Below: the difference from the true temperature, for the two that stay inside a degree.
    trace("platinum", (c) => yOfDiff(sensorOwnScale("platinum", c) - c));
    trace("thermocouple", (c) => yOfDiff(sensorOwnScale("thermocouple", c) - c));

    // The temperature chosen.
    ctx.strokeStyle = trueFocus ? tokens.cyan : tokens.axes;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(markX, topY);
    ctx.lineTo(markX, topY + topH);
    ctx.moveTo(markX, lowY);
    ctx.lineTo(markX, lowY + lowH);
    ctx.stroke();
    ctx.setLineDash([]);
    const dot = (s: SensorKey, y: number) => {
      ctx.fillStyle = colors[s];
      ctx.beginPath();
      ctx.arc(markX, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      if (sensorKey === s) drawFocusRing(ctx, markX, y, u(10), tokens.cyan, tokens.scale);
    };
    dot("thermistor", yOfReading(sensorOwnScale("thermistor", tempC)));
    dot("platinum", yOfDiff(sensorOwnScale("platinum", tempC) - tempC));
    dot("thermocouple", yOfDiff(sensorOwnScale("thermocouple", tempC) - tempC));

    // Labels after the curves.
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    for (let c = 0; c <= 100; c += 25) {
      drawLabel(ctx, String(c), gx - u(6), yOfReading(c), { ...small, align: "right" });
      drawLabel(ctx, String(c), xOfT(c), lowY + lowH + u(12), { ...small, align: "center" });
    }
    for (const d of [-DIFF_MAX, 0, DIFF_MAX]) {
      drawLabel(ctx, d > 0 ? `+${d}` : minus(String(d)), gx - u(6), yOfDiff(d), { ...small, align: "right" });
    }
    drawLabel(ctx, t("axisReading"), gx, topY - u(12), { ...small, direction: "inherit" });
    drawLabel(ctx, t("axisDifference"), gx, lowY - u(12), { ...small, direction: "inherit" });
    drawLabel(ctx, t("axisTrue"), gx + gw, lowY + lowH + u(28), { ...small, align: "right", direction: "inherit" });

    // Names: the thermistor beside its bow, the other two in the lower plot where they part.
    const named = (s: SensorKey, x: number, y: number, align: "left" | "right" | "center") =>
      drawLabel(ctx, t(s), x, y, {
        bounds,
        color: hexToRgba(colors[s], alpha(s)),
        font: tokens.fontLabel,
        align,
        plate: tokens.bg,
        scale: tokens.scale,
        direction: "inherit",
      });
    named("thermistor", xOfT(14), yOfReading(sensorOwnScale("thermistor", 14)) - u(12), "left");
    named("platinum", xOfT(22), yOfDiff(DIFF_MAX) + u(9), "center");
    named("thermocouple", xOfT(76), yOfDiff(-DIFF_MAX) - u(9), "center");
    drawLabel(ctx, t("trueLine"), xOfT(97), yOfReading(38), {
      bounds,
      color: trueFocus ? tokens.cyan : tokens.mint,
      font: tokens.fontHudSmall,
      align: "right",
      plate: tokens.bg,
      scale: tokens.scale,
      direction: "inherit",
    });

    // Measurement guidelines while the pointer is on a plot.
    if (pointer && pointer.x >= gx && pointer.x <= gx + gw) {
      const c = ((pointer.x - gx) / gw) * 100;
      const inTop = pointer.y >= topY && pointer.y <= topY + topH;
      const inLow = pointer.y >= lowY && pointer.y <= lowY + lowH;
      if (inTop || inLow) {
        const s: SensorKey = inTop
          ? "thermistor"
          : Math.abs(pointer.y - yOfDiff(sensorOwnScale("platinum", c) - c)) <=
              Math.abs(pointer.y - yOfDiff(sensorOwnScale("thermocouple", c) - c))
            ? "platinum"
            : "thermocouple";
        const reading = sensorOwnScale(s, c);
        const py = inTop ? yOfReading(reading) : yOfDiff(reading - c);
        const base = inTop ? topY + topH : lowY + lowH;
        ctx.strokeStyle = colors[s];
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx, py);
        ctx.lineTo(pointer.x, py);
        ctx.lineTo(pointer.x, base);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(pointer.x, py, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        const diff = reading - c;
        drawLabel(ctx, inTop ? reading.toFixed(1) : `${diff > 0 ? "+" : ""}${minus(diff.toFixed(2))}`, gx + u(4), py - u(10), {
          bounds,
          color: colors[s],
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
        drawLabel(ctx, `${c.toFixed(0)} °C`, pointer.x, base - u(10), {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
      }
    }
  });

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
            items={SENSORS.map((s) => ({
              label: t(s),
              value: `${sensorOwnScale(s, tempC).toFixed(s === "thermistor" ? 1 : 2)} (${sensorProperty(s, tempC).toFixed(DIGITS[s])} ${UNIT[s]})`,
              color: CSS_COLOR[s],
              guideKey: s,
            }))}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={tempC}
            min={0}
            max={100}
            step={1}
            onChange={setTempC}
            display={`${tempC} °C`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
