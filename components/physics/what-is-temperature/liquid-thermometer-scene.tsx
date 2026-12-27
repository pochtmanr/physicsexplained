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
  THERMOMETER_LIQUIDS,
  thermometerRange,
  thermometerSensitivity,
  type ThermometerLiquidKey,
} from "@/lib/physics/thermodynamics/temperature";

/** Length of the stem that carries the scale, mm. */
const STEM_MM = 200;
/** Where the maker put the 0 °C mark, mm from the bulb end of the stem. */
const ZERO_MARK_MM = 40;
const INLINE_MAX_HEIGHT = 300;
const TICK_STEPS = [1, 2, 5, 10, 20, 50, 100, 200, 500];

/** The liquid buttons, wired to their guide entry like a slider. */
function LiquidToggle({
  liquid,
  onChange,
  labels,
}: {
  liquid: ThermometerLiquidKey;
  onChange: (l: ThermometerLiquidKey) => void;
  labels: Record<ThermometerLiquidKey, string>;
}) {
  const { props } = useFigureLinkTarget("liquid", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      <Button active={liquid === "mercury"} onClick={() => onChange("mercury")}>
        {labels.mercury}
      </Button>
      <Button active={liquid === "ethanol"} onClick={() => onChange("ethanol")}>
        {labels.ethanol}
      </Button>
    </div>
  );
}

/**
 * FIG.01b — a liquid-in-glass thermometer. The thread moves
 * V (β_liquid − β_glass) / A per kelvin (`thermometerSensitivity`): a larger
 * bulb or a finer bore spreads the degrees apart, and the same 200 mm stem
 * then covers a smaller span of temperature. Lengths along the stem are to
 * scale; the bulb and the width of the bore are not.
 */
export function LiquidThermometerScene() {
  const t = useTranslations("scenes.liquidThermometer");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.42,
    maxHeight: INLINE_MAX_HEIGHT,
    minHeight: 240,
    initialWidth: 600,
    fullView: "fill",
  });
  const [liquid, setLiquid] = useState<ThermometerLiquidKey>("mercury");
  const [bulbMm3, setBulbMm3] = useState(200);
  const [boreMm, setBoreMm] = useState(0.2);
  const [tempC, setTempC] = useState(20);

  const mmPerK = thermometerSensitivity(bulbMm3 * 1e-9, boreMm * 1e-3, THERMOMETER_LIQUIDS[liquid].beta) * 1000;
  const rangeK = thermometerRange(STEM_MM, mmPerK);
  const threadMm = ZERO_MARK_MM + mmPerK * tempC; // from the bulb end of the stem
  const offScale = threadMm > STEM_MM ? "above" : threadMm < 0 ? "below" : null;
  // Marks are drawn only where the liquid is a liquid.
  const lowestC = Math.max(-ZERO_MARK_MM / mmPerK, THERMOMETER_LIQUIDS[liquid].freezesC);
  const highestC = Math.min((STEM_MM - ZERO_MARK_MM) / mmPerK, THERMOMETER_LIQUIDS[liquid].boilsC);

  const u = (n: number) => n * tokens.scale;
  const objectScale = Math.min(2.6, Math.max(tokens.scale, height / INLINE_MAX_HEIGHT));
  const o = (n: number) => n * objectScale;
  const bulbCX = u(14) + o(18);
  const bulbR = o(9 + (9 * (Math.cbrt(bulbMm3) - Math.cbrt(50))) / (Math.cbrt(500) - Math.cbrt(50)));
  const stemY = height * 0.46;
  const stemHalf = o(7);
  const stemX0 = bulbCX + o(18) + u(6);
  const stemX1 = width - u(16);
  const pxPerMm = (stemX1 - stemX0) / STEM_MM;
  const boreW = o(1.5 + (4.5 * (boreMm - 0.1)) / 0.4);
  const xOfMm = (mm: number) => stemX0 + mm * pxPerMm;
  const threadX = xOfMm(Math.min(Math.max(threadMm, 0), STEM_MM));

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - bulbCX, y - stemY) < o(18) + u(4)) return "bulb";
    if (Math.abs(x - threadX) < u(10) && Math.abs(y - stemY) < stemHalf + u(6)) return "position";
    if (x >= stemX0 && x <= stemX1 && y < stemY - stemHalf && y > stemY - stemHalf - u(34)) return "spacing";
    if (x >= stemX0 && x <= stemX1 && Math.abs(y - stemY) <= stemHalf + u(4)) return "bore";
    if (x >= stemX0 && y > stemY + stemHalf + u(8)) return "range";
    return null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const liquidColor = liquid === "mercury" ? tokens.textDim : tokens.red;
    const glass = tokens.axes;

    // Glass: stem and bulb.
    const boreFocus = key === "bore";
    ctx.fillStyle = hexToRgba(tokens.textBright, 0.04);
    ctx.fillRect(stemX0 - u(6), stemY - stemHalf, stemX1 - stemX0 + u(6), stemHalf * 2);
    ctx.strokeStyle = glass;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(bulbCX, stemY - stemHalf);
    ctx.lineTo(stemX1, stemY - stemHalf);
    ctx.arc(stemX1, stemY, stemHalf, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(bulbCX, stemY + stemHalf);
    ctx.stroke();

    // The empty bore, then the thread in it.
    ctx.strokeStyle = boreFocus ? tokens.cyan : tokens.grid;
    ctx.lineWidth = boreW + u(boreFocus ? 2 : 1);
    ctx.beginPath();
    ctx.moveTo(bulbCX, stemY);
    ctx.lineTo(stemX1, stemY);
    ctx.stroke();
    ctx.strokeStyle = liquidColor;
    ctx.lineWidth = boreW;
    ctx.beginPath();
    ctx.moveTo(bulbCX, stemY);
    ctx.lineTo(threadX, stemY);
    ctx.stroke();

    // Bulb, full of liquid. The outer shell stays one size; the liquid inside shows the volume.
    const bulbFocus = key === "bulb" || key === "liquid";
    ctx.fillStyle = tokens.bg;
    ctx.beginPath();
    ctx.arc(bulbCX, stemY, bulbR + u(2), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = liquidColor;
    ctx.beginPath();
    ctx.arc(bulbCX, stemY, bulbR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = bulbFocus ? tokens.textBright : glass;
    ctx.lineWidth = u(bulbFocus ? 2 : 1.5);
    ctx.beginPath();
    ctx.arc(bulbCX, stemY, bulbR + u(2), 0, Math.PI * 2);
    ctx.stroke();
    if (bulbFocus) drawFocusRing(ctx, bulbCX, stemY, bulbR + u(7), tokens.cyan, tokens.scale);

    // Degree marks along the stem.
    const spacingFocus = key === "spacing";
    const pxPerK = mmPerK * pxPerMm;
    const tickStep = TICK_STEPS.find((s) => s * pxPerK >= u(7)) ?? 500;
    const labelStep = TICK_STEPS.find((s) => s >= tickStep && s * pxPerK >= u(40)) ?? 500;
    const first = Math.ceil(lowestC / tickStep) * tickStep;
    ctx.strokeStyle = spacingFocus ? tokens.cyan : tokens.textLabel;
    ctx.lineWidth = spacingFocus ? u(1.5) : 1;
    ctx.beginPath();
    for (let c = first; c <= highestC + 1e-9; c += tickStep) {
      const x = xOfMm(ZERO_MARK_MM + mmPerK * c);
      const major = Math.abs(c / labelStep - Math.round(c / labelStep)) < 1e-9;
      ctx.moveTo(x, stemY - stemHalf);
      ctx.lineTo(x, stemY - stemHalf - u(major ? 9 : 5));
    }
    ctx.stroke();
    const firstLabel = Math.ceil(lowestC / labelStep) * labelStep;
    for (let c = firstLabel; c <= highestC + 1e-9; c += labelStep) {
      const x = xOfMm(ZERO_MARK_MM + mmPerK * c);
      if (x > stemX1 - u(8)) continue;
      drawLabel(ctx, `${Math.round(c)}`.replace("-", "−"), x, stemY - stemHalf - u(20), {
        bounds,
        color: spacingFocus ? tokens.cyan : tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, "°C", stemX1, stemY - stemHalf - u(40), {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
    });

    // End of the thread.
    const posFocus = key === "position" || key === "temperature";
    ctx.strokeStyle = posFocus ? tokens.textBright : liquidColor;
    ctx.lineWidth = u(posFocus ? 2.5 : 1.5);
    ctx.beginPath();
    ctx.moveTo(threadX, stemY - stemHalf + u(1));
    ctx.lineTo(threadX, stemY + stemHalf - u(1));
    ctx.stroke();
    if (posFocus) drawFocusRing(ctx, threadX, stemY, stemHalf + u(5), tokens.cyan, tokens.scale);

    // A 50 mm bar: lengths along the stem are to scale.
    const rangeFocus = key === "range";
    const barY = stemY + stemHalf + u(26);
    const barX1 = stemX1;
    const barX0 = barX1 - 50 * pxPerMm;
    ctx.strokeStyle = rangeFocus ? tokens.cyan : tokens.textLabel;
    ctx.lineWidth = rangeFocus ? u(1.5) : 1;
    ctx.beginPath();
    ctx.moveTo(barX0, barY - u(4));
    ctx.lineTo(barX0, barY + u(4));
    ctx.moveTo(barX0, barY);
    ctx.lineTo(barX1, barY);
    ctx.moveTo(barX1, barY - u(4));
    ctx.lineTo(barX1, barY + u(4));
    ctx.stroke();
    drawLabel(ctx, "50 mm", (barX0 + barX1) / 2, barY + u(13), {
      bounds,
      color: rangeFocus ? tokens.cyan : tokens.textLabel,
      align: "center",
      font: tokens.fontHudSmall,
    });

    // Name of the liquid, under the bulb.
    drawLabel(ctx, t(liquid === "mercury" ? "mercuryLabel" : "ethanolLabel"), u(10), stemY + o(18) + u(20), {
      bounds,
      color: bulbFocus ? tokens.textBright : tokens.textDim,
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
  });

  const position =
    offScale === "above"
      ? t("offAbove")
      : offScale === "below"
        ? t("offBelow")
        : `${(threadMm - ZERO_MARK_MM).toFixed(1).replace("-", "−")} mm`;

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
              { label: t("spacing"), value: `${mmPerK < 1 ? mmPerK.toFixed(2) : mmPerK.toFixed(1)} mm/K`, guideKey: "spacing" },
              { label: t("range"), value: `${rangeK >= 100 ? rangeK.toFixed(0) : rangeK.toFixed(1)} K`, guideKey: "range" },
              { label: t("position"), value: position, guideKey: "position" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LiquidToggle liquid={liquid} onChange={setLiquid} labels={{ mercury: t("mercury"), ethanol: t("ethanol") }} />
          <SceneSlider
            label={t("bulb")}
            guideKey="bulb"
            value={bulbMm3}
            min={50}
            max={500}
            step={10}
            onChange={setBulbMm3}
            display={`${bulbMm3} mm³`}
          />
          <SceneSlider
            label={t("bore")}
            guideKey="bore"
            value={boreMm}
            min={0.1}
            max={0.5}
            step={0.01}
            onChange={setBoreMm}
            display={`${boreMm.toFixed(2)} mm`}
          />
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={tempC}
            min={-30}
            max={70}
            step={0.5}
            onChange={setTempC}
            display={`${tempC.toFixed(1).replace("-", "−")} °C`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
