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
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { TEMPERATURE_LANDMARKS, type LandmarkKey } from "@/lib/physics/thermodynamics/temperature";
import {
  celsiusToFahrenheit,
  celsiusToKelvin,
  fahrenheitToKelvin,
  kelvinToCelsius,
} from "@/lib/physics/thermodynamics/thermometry";

const K_MAX = 400;
type ScaleKey = "kelvin" | "celsius" | "fahrenheit";

/** Marks of each scale, as positions in kelvin. Every second entry of `minor` is unlabelled. */
const SCALES: readonly { key: ScaleKey; unit: string; labelled: readonly number[]; minorStep: number; toK: (v: number) => number }[] = [
  { key: "kelvin", unit: "K", labelled: [0, 100, 200, 300, 400], minorStep: 50, toK: (v) => v },
  { key: "celsius", unit: "°C", labelled: [-200, -100, 0, 100], minorStep: 50, toK: celsiusToKelvin },
  { key: "fahrenheit", unit: "°F", labelled: [-400, -200, 0, 200], minorStep: 100, toK: fahrenheitToKelvin },
];

const minus = (s: string) => s.replace("-", "−");

function valueOn(scale: ScaleKey, kelvin: number): number {
  if (scale === "kelvin") return kelvin;
  const c = kelvinToCelsius(kelvin);
  return scale === "celsius" ? c : celsiusToFahrenheit(c);
}

/** The landmark buttons, wired to their guide entry like a slider. */
function LandmarkButtons({
  active,
  onPick,
  label,
}: {
  active: LandmarkKey | null;
  onPick: (kelvin: number) => void;
  label: (key: LandmarkKey) => string;
}) {
  const { props } = useFigureLinkTarget("landmark", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {TEMPERATURE_LANDMARKS.map((l) => (
        <Button key={l.key} active={active === l.key} onClick={() => onPick(l.kelvin)}>
          {label(l.key)}
        </Button>
      ))}
    </div>
  );
}

/**
 * FIG.01c — one temperature on three scales. Kelvin, Celsius and Fahrenheit
 * axes are drawn so that the same physical temperature lies on one vertical
 * line. The Celsius axis is the kelvin axis slid along by 273.15; the
 * Fahrenheit axis is also stretched by 9/5. All three end at absolute zero.
 */
export function TemperatureScalesScene() {
  const t = useTranslations("scenes.temperatureScales");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: 320,
    minHeight: 260,
    initialWidth: 600,
    fullView: "fill",
  });
  const [kelvin, setKelvin] = useState(293.15);
  const activeLandmark = TEMPERATURE_LANDMARKS.find((l) => Math.abs(l.kelvin - kelvin) < 0.26)?.key ?? null;

  const u = (n: number) => n * tokens.scale;
  const gx = u(36);
  const gw = width - gx - u(20);
  const laneY = u(34);
  const rowGap = (height - laneY - u(40)) / 3;
  const axisY = (i: number) => laneY + u(34) + rowGap * i + rowGap * 0.25;
  const xOf = (k: number) => gx + (k / K_MAX) * gw;
  const kOf = (x: number) => Math.min(K_MAX, Math.max(0, ((x - gx) / gw) * K_MAX));

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (x < gx - u(30) || x > gx + gw + u(10)) return null;
    if (Math.abs(y - laneY) < u(12)) return "landmark";
    for (let i = 0; i < SCALES.length; i++) {
      if (y > axisY(i) - u(22) && y < axisY(i) + u(22)) return SCALES[i].key;
    }
    return null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const bottom = axisY(2) + u(8);

    // Absolute zero: the common end of all three axes.
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(4)]);
    ctx.beginPath();
    ctx.moveTo(xOf(0), laneY);
    ctx.lineTo(xOf(0), bottom);
    ctx.stroke();
    ctx.setLineDash([]);

    // The three axes.
    SCALES.forEach((scale, i) => {
      const y = axisY(i);
      const focus = key === scale.key;
      const color = focus ? tokens.cyan : tokens.textLabel;
      ctx.strokeStyle = focus ? tokens.cyan : tokens.axes;
      ctx.lineWidth = focus ? u(2) : 1;
      ctx.beginPath();
      ctx.moveTo(xOf(0), y);
      ctx.lineTo(xOf(K_MAX), y);
      const lo = Math.ceil(valueOn(scale.key, 0) / scale.minorStep) * scale.minorStep;
      for (let v = lo; scale.toK(v) <= K_MAX + 1e-6; v += scale.minorStep) {
        const x = xOf(scale.toK(v));
        const major = scale.labelled.includes(v);
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + u(major ? 7 : 4));
      }
      ctx.stroke();
      for (const v of scale.labelled) {
        drawLabel(ctx, minus(String(v)), xOf(scale.toK(v)), y + u(15), {
          bounds,
          color,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, scale.unit, gx - u(8), y - u(10), {
        bounds,
        color: focus ? tokens.cyan : tokens.textDim,
        align: "right",
        font: tokens.fontLabel,
      });
    });

    // Landmarks, on a lane above the axes.
    const laneFocus = key === "landmark";
    for (const l of TEMPERATURE_LANDMARKS) {
      const x = xOf(l.kelvin);
      const on = l.key === activeLandmark;
      ctx.fillStyle = on ? tokens.amber : laneFocus ? tokens.textBright : tokens.textDim;
      ctx.beginPath();
      ctx.arc(x, laneY, u(on ? 4.5 : 3), 0, Math.PI * 2);
      ctx.fill();
      if (on && laneFocus) drawFocusRing(ctx, x, laneY, u(9), tokens.amber, tokens.scale);
    }

    // The chosen temperature: one line across all three axes.
    const drawCursor = (k: number, solid: boolean) => {
      const x = xOf(k);
      ctx.strokeStyle = solid ? tokens.amber : tokens.textDim;
      ctx.lineWidth = solid ? u(key === "temperature" ? 2.5 : 1.5) : 1;
      if (!solid) ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(x, laneY);
      ctx.lineTo(x, bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      SCALES.forEach((scale, i) => {
        const y = axisY(i);
        ctx.fillStyle = solid ? tokens.amber : tokens.bg1;
        ctx.beginPath();
        ctx.arc(x, y, u(solid ? 3.5 : 4), 0, Math.PI * 2);
        ctx.fill();
        if (!solid) {
          ctx.lineWidth = u(1.5);
          ctx.stroke();
        }
        const beside = x < width * 0.6;
        drawLabel(ctx, minus(valueOn(scale.key, k).toFixed(scale.key === "kelvin" ? 2 : 1)), x + (beside ? u(7) : -u(7)), y - u(12), {
          bounds,
          color: solid ? tokens.amber : tokens.textBright,
          align: beside ? "left" : "right",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
      });
    };
    const p = hover.pointer;
    const pointing = p && p.x >= gx && p.x <= gx + gw && p.y > laneY - u(12) && p.y < bottom + u(20);
    drawCursor(kelvin, true);
    if (p && pointing) drawCursor(kOf(p.x), false);

    if (activeLandmark) {
      const x = xOf(kelvin);
      drawLabel(ctx, t(`landmarks.${activeLandmark}`), x, laneY - u(16), {
        bounds,
        color: tokens.amber,
        align: "center",
        font: tokens.fontHudSmall,
        direction: "inherit",
      });
    }
  });

  const c = kelvinToCelsius(kelvin);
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
              { label: "T", value: `${kelvin.toFixed(2)} K`, guideKey: "kelvin" },
              { label: <>T<sub>C</sub></>, value: `${minus(c.toFixed(2))} °C`, guideKey: "celsius" },
              { label: <>T<sub>F</sub></>, value: `${minus(celsiusToFahrenheit(c).toFixed(2))} °F`, guideKey: "fahrenheit" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={kelvin}
            min={0}
            max={K_MAX}
            step={0.5}
            onChange={setKelvin}
            display={`${kelvin.toFixed(2)} K`}
          />
          <LandmarkButtons active={activeLandmark} onPick={setKelvin} label={(k) => t(`landmarks.${k}`)} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
