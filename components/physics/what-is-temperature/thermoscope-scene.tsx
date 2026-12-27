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
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  mixHex,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  THERMOSCOPE,
  thermoscopeApparentTemperature,
  thermoscopeColumn,
} from "@/lib/physics/thermodynamics/temperature";
import { celsiusToKelvin, kelvinToCelsius } from "@/lib/physics/thermodynamics/thermometry";

const T_MIN_C = 0;
const T_MAX_C = 40;
const P_MIN_HPA = 970;
const P_MAX_HPA = 1040;
const INLINE_MAX_HEIGHT = 400;

/**
 * FIG.01a — an air thermoscope. An inverted bulb on an open neck stands in a
 * dish of water. The column height follows from the gas law for the trapped
 * air and the weight of the column (`thermoscopeColumn`), so it answers to
 * the temperature and to the pressure of the atmosphere alike. The "reads as"
 * number is what a scale marked at standard pressure would say.
 */
export function ThermoscopeScene() {
  const t = useTranslations("scenes.thermoscope");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: INLINE_MAX_HEIGHT,
    minHeight: 320,
    initialWidth: 600,
    fullView: "fill",
  });
  const [tempC, setTempC] = useState(20);
  const [pressureHpa, setPressureHpa] = useState(THERMOSCOPE.refPressure / 100);

  const state = thermoscopeColumn(THERMOSCOPE, celsiusToKelvin(tempC), pressureHpa * 100);
  const apparentC = kelvinToCelsius(thermoscopeApparentTemperature(THERMOSCOPE, state.height));

  // Layout. `u` scales text-class sizes, `o` scales the drawn instrument.
  const u = (n: number) => n * tokens.scale;
  const objectScale = Math.min(2.6, width / 260, Math.max(tokens.scale, height / INLINE_MAX_HEIGHT));
  const o = (n: number) => n * objectScale;
  const cx = width < 480 ? width * 0.42 : width * 0.5;
  const bulbR = o(26);
  const bulbCY = u(12) + bulbR;
  const neckW = o(10);
  const neckTop = bulbCY + Math.sqrt(bulbR * bulbR - (neckW * neckW) / 4); // where the neck meets the bulb
  const dishDepth = o(30);
  const dishW = o(120);
  const dishY = height - u(16) - dishDepth; // water surface in the dish
  const pxPerM = (dishY - neckTop) / THERMOSCOPE.neckLength;
  const yOf = (h: number) => dishY - h * pxPerM;
  const meniscusY = yOf(state.height);
  const refY = yOf(THERMOSCOPE.refHeight);
  const rulerX = cx - neckW / 2 - u(10);
  const sideX = cx + neckW / 2 + u(10);

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - cx, y - bulbCY) < bulbR + u(6)) return "gasPressure";
    if (Math.abs(x - cx) < neckW / 2 + u(9) && Math.abs(y - meniscusY) < u(10)) return "height";
    if (x > cx && x < sideX + u(70) && Math.abs(y - refY) < u(9)) return "apparent";
    if (Math.abs(x - cx) < neckW / 2 + u(9) && y > neckTop && y < dishY) return "height";
    if (Math.abs(x - cx) < dishW / 2 + u(8) && y > dishY - u(26)) return "pressure";
    return null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const warm = (tempC - T_MIN_C) / (T_MAX_C - T_MIN_C);
    const glass = tokens.axes;
    const water = tokens.blue;

    // Trapped air: bulb and the dry part of the neck, tinted by temperature.
    const airFill = mixHex(tokens.blue, tokens.red, warm, 0.22);
    ctx.fillStyle = airFill;
    ctx.beginPath();
    ctx.arc(cx, bulbCY, bulbR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx - neckW / 2, neckTop, neckW, Math.max(0, meniscusY - neckTop));

    // Water in the neck and in the dish.
    ctx.fillStyle = hexToRgba(water, 0.75);
    ctx.fillRect(cx - neckW / 2, meniscusY, neckW, dishY + dishDepth * 0.55 - meniscusY);
    ctx.fillStyle = hexToRgba(water, 0.45);
    ctx.fillRect(cx - dishW / 2, dishY, dishW, dishDepth);

    // Glass: bulb, neck walls (ending below the dish surface), dish.
    const gasFocus = key === "gasPressure" || key === "temperature";
    ctx.strokeStyle = gasFocus ? tokens.textBright : glass;
    ctx.lineWidth = u(gasFocus ? 2 : 1.5);
    const gap = Math.asin(Math.min(1, neckW / 2 / bulbR));
    ctx.beginPath();
    ctx.arc(cx, bulbCY, bulbR, Math.PI / 2 + gap, Math.PI / 2 - gap + Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = glass;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    const neckEnd = dishY + dishDepth * 0.55;
    ctx.moveTo(cx - neckW / 2, neckTop);
    ctx.lineTo(cx - neckW / 2, neckEnd);
    ctx.moveTo(cx + neckW / 2, neckTop);
    ctx.lineTo(cx + neckW / 2, neckEnd);
    ctx.moveTo(cx - dishW / 2, dishY - o(8));
    ctx.lineTo(cx - dishW / 2, dishY + dishDepth);
    ctx.lineTo(cx + dishW / 2, dishY + dishDepth);
    ctx.lineTo(cx + dishW / 2, dishY - o(8));
    ctx.stroke();

    // Meniscus.
    const heightFocus = key === "height";
    ctx.strokeStyle = heightFocus ? tokens.textBright : water;
    ctx.lineWidth = u(heightFocus ? 3 : 2);
    ctx.beginPath();
    ctx.moveTo(cx - neckW / 2, meniscusY);
    ctx.lineTo(cx + neckW / 2, meniscusY);
    ctx.stroke();
    if (heightFocus) drawFocusRing(ctx, cx, meniscusY, neckW / 2 + u(7), tokens.cyan, tokens.scale);

    // Ruler: height above the dish, in centimetres.
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let cm = 0; cm <= 40; cm += 5) {
      const y = yOf(cm / 100);
      ctx.moveTo(rulerX, y);
      ctx.lineTo(rulerX - u(cm % 10 === 0 ? 7 : 4), y);
    }
    ctx.stroke();
    for (let cm = 0; cm <= 40; cm += 10) {
      drawLabel(ctx, cm === 40 ? "40 cm" : String(cm), rulerX - u(10), yOf(cm / 100), {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
    }
    // Dashed guide from the meniscus to the ruler.
    ctx.strokeStyle = heightFocus ? tokens.cyan : tokens.axes;
    ctx.setLineDash([u(2), u(3)]);
    ctx.beginPath();
    ctx.moveTo(cx - neckW / 2, meniscusY);
    ctx.lineTo(rulerX, meniscusY);
    ctx.stroke();
    ctx.setLineDash([]);

    // The mark made at 20 °C and standard pressure.
    const markFocus = key === "apparent";
    ctx.strokeStyle = markFocus ? tokens.amber : tokens.textDim;
    ctx.lineWidth = u(markFocus ? 2 : 1.5);
    ctx.beginPath();
    ctx.moveTo(cx + neckW / 2, refY);
    ctx.lineTo(sideX, refY);
    ctx.stroke();
    drawLabel(ctx, t("mark"), sideX + u(4), refY, {
      bounds,
      color: markFocus ? tokens.amber : tokens.textDim,
      font: tokens.fontHudSmall,
      direction: "inherit",
    });

    // The atmosphere presses on the open dish.
    const pressFocus = key === "pressure";
    const arrowColor = pressFocus ? tokens.cyan : tokens.textDim;
    const arrowLen = o(14) + o(10) * ((pressureHpa - P_MIN_HPA) / (P_MAX_HPA - P_MIN_HPA));
    for (const side of [-1, 1]) {
      for (const f of [0.45, 0.8]) {
        const ax = cx + side * (dishW / 2) * f;
        drawArrow(ctx, ax, dishY - u(4) - arrowLen, ax, dishY - u(3), arrowColor, u(pressFocus ? 2 : 1.5), u(6));
      }
    }

    // Names.
    drawLabel(ctx, t("air"), cx + bulbR + u(8), bulbCY, {
      bounds,
      color: gasFocus ? tokens.textBright : tokens.textDim,
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
    drawLabel(ctx, t("atmosphere"), cx + dishW / 2 + u(8), dishY - u(4) - arrowLen / 2, {
      bounds,
      color: pressFocus ? tokens.cyan : tokens.textDim,
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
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
            items={[
              { label: t("height"), value: `${(state.height * 100).toFixed(1)} cm`, color: "var(--color-blue)", guideKey: "height" },
              { label: t("gasPressure"), value: `${(state.gasPressure / 100).toFixed(1)} hPa`, guideKey: "gasPressure" },
              { label: t("apparent"), value: `${apparentC.toFixed(1)} °C`, color: "var(--color-amber)", guideKey: "apparent" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={tempC}
            min={T_MIN_C}
            max={T_MAX_C}
            step={0.5}
            onChange={setTempC}
            display={`${tempC.toFixed(1)} °C`}
          />
          <SceneSlider
            label={t("pressure")}
            guideKey="pressure"
            value={pressureHpa}
            min={P_MIN_HPA}
            max={P_MAX_HPA}
            step={1}
            onChange={setPressureHpa}
            display={`${pressureHpa} hPa`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
