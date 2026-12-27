"use client";

import { useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { useFigureLinkTarget } from "@/components/physics/_shared/figure-link";
import {
  RUMFORD_RUN,
  RUMFORD_WATER_KG,
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  frictionHeating,
  rumfordHeatCapacity,
  rumfordMeanPower,
} from "@/lib/physics/thermodynamics/heat-from-work";

/** Inline height cap; the apparatus grows past it in full view. */
const MAX_HEIGHT = 400;
/** The run shown: four hours of the experiment in 24 s. */
const RUN_SECONDS = 24;
const RUN_MINUTES = 240;
const MINUTES_PER_SECOND = RUN_MINUTES / RUN_SECONDS;
/** Top of the temperature axis, °C. */
const AXIS_TOP_C = 110;
const START_C = fahrenheitToCelsius(RUMFORD_RUN.startF);
const BOIL_C = fahrenheitToCelsius(RUMFORD_RUN.boilF);
/** Rumford's mean power, rounded to the slider's step. */
const DEFAULT_POWER = Math.round(rumfordMeanPower() / 10) * 10;

function ResetRow({ children }: { children: ReactNode }) {
  const { props } = useFigureLinkTarget("reset", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.02a — Rumford's Experiment No. 3 (Phil. Trans. 88, 1798): a blunt borer
 * pressed against a brass cylinder that horses turn in a box of water. The
 * graph shows his six printed thermometer readings and the straight line of
 * steady frictional power, which stops at the boiling point. Four hours run
 * in 24 seconds. The run is a function of time, so it can be scrubbed.
 */
export function RumfordCannonScene() {
  const t = useTranslations("scenes.rumfordCannon");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: MAX_HEIGHT,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [power, setPower] = useState(DEFAULT_POWER);
  const [waterKg, setWaterKg] = useState(RUMFORD_WATER_KG);

  const capacity = rumfordHeatCapacity(waterKg);
  const stateAt = (minutes: number) => frictionHeating(minutes * 60, power, capacity, START_C, BOIL_C, waterKg);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // Top strip: the apparatus.
  const stripH = Math.max(o(70), height * 0.26);
  const boxW = Math.min(width * 0.5, o(220));
  const boxX = (width - boxW) / 2;
  const boxY = u(6) + o(14);
  const boxH = stripH - boxY - u(4);
  const cylW = boxW * 0.5;
  const cylH = boxH * 0.52;
  const cylX = boxX + (boxW - cylW) / 2;
  const cylY = boxY + (boxH - cylH) / 2 + o(2);
  const axisY = cylY + cylH / 2;

  // Below: temperature against time.
  const plotL = u(40);
  const plotR = width - u(14);
  const plotT = stripH + u(26);
  const plotB = height - u(26);
  const plotW = plotR - plotL;
  const plotH = plotB - plotT;
  const xOf = (minutes: number) => plotL + (minutes / RUN_MINUTES) * plotW;
  const yOf = (celsius: number) => plotB - (celsius / AXIS_TOP_C) * plotH;
  const boilY = yOf(BOIL_C);

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px >= cylX && px <= cylX + cylW && py >= cylY && py <= cylY + cylH) return "turns";
    if (px >= boxX && px <= boxX + boxW && py >= boxY - o(14) && py < boxY) return "steam";
    if (px >= boxX && px <= boxX + boxW && py >= boxY && py <= boxY + boxH) return "temperature";
    if (px < plotL - u(4) || px > plotR + u(4) || py < plotT - u(9) || py > plotB + u(4)) return null;
    for (const r of RUMFORD_RUN.readings) {
      if (Math.hypot(px - xOf(r.minutes), py - yOf(fahrenheitToCelsius(r.fahrenheit))) <= u(9)) return "readings";
    }
    if (Math.abs(py - boilY) <= u(6)) return "boil";
    return "temperature";
  });
  const { activeKey, pointer } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN_SECONDS,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const minutes = time * MINUTES_PER_SECOND;
      const now = stateAt(minutes);
      const warm = (now.temperatureC - START_C) / (BOIL_C - START_C);
      const dim = (key: string) => (activeKey !== null && activeKey !== key ? 0.35 : 1);

      // ---- Apparatus ----
      // The iron bar with the borer, pressed in from one side, and the neck
      // that joins the cylinder to the cannon on the other.
      ctx.fillStyle = tokens.gridHeavy;
      ctx.fillRect(boxX - o(34), axisY - o(3), cylX + cylW * 0.72 - (boxX - o(34)), o(6));
      ctx.fillRect(cylX + cylW, axisY - o(5), boxX + boxW + o(34) - (cylX + cylW), o(10));

      // Water: cool tint at the start, warm tint at the boil.
      ctx.fillStyle = hexToRgba(tokens.blue, 0.3 * (1 - warm));
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.fillStyle = hexToRgba(tokens.amber, 0.3 * warm);
      ctx.fillRect(boxX, boxY, boxW, boxH);
      const boxFocused = activeKey === "temperature";
      ctx.strokeStyle = boxFocused ? tokens.cyan : tokens.axes;
      ctx.lineWidth = boxFocused ? u(2) : u(1.5);
      ctx.beginPath();
      ctx.moveTo(boxX, boxY);
      ctx.lineTo(boxX, boxY + boxH);
      ctx.lineTo(boxX + boxW, boxY + boxH);
      ctx.lineTo(boxX + boxW, boxY);
      ctx.stroke();

      // The cylinder. Marks on its surface cross the face as it turns; the
      // drawn turning is slowed so that it can be seen.
      const turnsFocused = activeKey === "turns";
      ctx.fillStyle = tokens.bg1;
      ctx.fillRect(cylX, cylY, cylW, cylH);
      ctx.strokeStyle = turnsFocused ? tokens.amber : tokens.textDim;
      ctx.lineWidth = turnsFocused ? u(2) : u(1.5);
      ctx.strokeRect(cylX, cylY, cylW, cylH);
      const angle = time * 2.2;
      ctx.lineWidth = u(1);
      for (let k = 0; k < 4; k++) {
        const a = angle + (k * Math.PI) / 2;
        if (Math.cos(a) <= 0) continue;
        const y = axisY + (cylH / 2) * Math.sin(a);
        ctx.globalAlpha = 0.25 + 0.6 * Math.cos(a);
        ctx.beginPath();
        ctx.moveTo(cylX + u(2), y);
        ctx.lineTo(cylX + cylW - u(2), y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      // The borer's blunt end inside the cylinder.
      ctx.fillStyle = tokens.textDim;
      ctx.fillRect(cylX + cylW * 0.72 - o(4), axisY - o(6), o(4), o(12));

      // Steam, once the water boils.
      if (now.boiling) {
        const steamFocused = activeKey === "steam";
        ctx.strokeStyle = steamFocused ? tokens.textBright : tokens.textLabel;
        ctx.lineWidth = u(steamFocused ? 2 : 1.25);
        for (let k = 0; k < 4; k++) {
          const x0 = boxX + boxW * (0.2 + 0.2 * k);
          ctx.beginPath();
          for (let i = 0; i <= 8; i++) {
            const y = boxY - o(2) - (i / 8) * o(11);
            const x = x0 + o(2.5) * Math.sin(i * 0.9 + time * 5 + k);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      const side = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, direction: "inherit" } as const;
      drawLabel(ctx, t("borer"), (u(4) + boxX) / 2, axisY - o(12), { ...side, align: "center" });
      drawLabel(ctx, t("horses"), (boxX + boxW + width - u(4)) / 2, axisY - o(14), { ...side, align: "center" });

      // ---- Graph ----
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(plotL, plotT);
      ctx.lineTo(plotL, plotB);
      ctx.lineTo(plotR, plotB);
      ctx.stroke();

      const tick = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      for (let c = 0; c <= 100; c += 20) {
        const y = yOf(c);
        ctx.strokeStyle = tokens.gridHeavy;
        ctx.beginPath();
        ctx.moveTo(plotL - u(4), y);
        ctx.lineTo(plotL, y);
        ctx.stroke();
        // No gridline at 100: it would double the boiling line just below it.
        if (c > 0 && c < 100) {
          ctx.strokeStyle = tokens.grid;
          ctx.beginPath();
          ctx.moveTo(plotL, y);
          ctx.lineTo(plotR, y);
          ctx.stroke();
        }
        drawLabel(ctx, String(c), plotL - u(7), y, { ...tick, align: "right" });
      }
      for (let h = 0; h <= RUN_MINUTES / 60; h++) {
        const x = xOf(h * 60);
        ctx.strokeStyle = tokens.gridHeavy;
        ctx.beginPath();
        ctx.moveTo(x, plotB);
        ctx.lineTo(x, plotB + u(4));
        ctx.stroke();
        drawLabel(ctx, h === RUN_MINUTES / 60 ? `${h} h` : String(h), x, plotB + u(14), { ...tick, align: "center" });
      }

      // Boiling point.
      const boilFocused = activeKey === "boil";
      ctx.globalAlpha = dim("boil");
      ctx.strokeStyle = boilFocused ? tokens.amber : tokens.axes;
      ctx.lineWidth = boilFocused ? u(1.5) : 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plotL, boilY);
      ctx.lineTo(plotR, boilY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      // The line of steady power, as far as the run has got.
      const lineFocused = activeKey === "temperature";
      ctx.globalAlpha = dim("temperature");
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(lineFocused ? 3 : 2);
      ctx.beginPath();
      const samples = 120;
      for (let i = 0; i <= samples; i++) {
        const m = (i / samples) * RUN_MINUTES;
        if (m > minutes) break;
        const x = xOf(m);
        const y = yOf(stateAt(m).temperatureC);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      const headX = xOf(minutes);
      const headY = yOf(now.temperatureC);
      ctx.lineTo(headX, headY);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Rumford's printed readings.
      const readingsFocused = activeKey === "readings";
      ctx.globalAlpha = dim("readings");
      ctx.lineWidth = u(readingsFocused ? 2.25 : 1.5);
      const dotR = u(readingsFocused ? 4.5 : 3.5);
      for (const r of RUMFORD_RUN.readings) {
        const x = xOf(r.minutes);
        const y = yOf(fahrenheitToCelsius(r.fahrenheit));
        ctx.fillStyle = tokens.bg;
        ctx.strokeStyle = tokens.amber;
        ctx.beginPath();
        ctx.arc(x, y, dotR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Scrubber cursor.
      if (activeKey === "scrub" || activeKey === "time") {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(2), u(3)]);
        ctx.beginPath();
        ctx.moveTo(headX, plotT);
        ctx.lineTo(headX, plotB);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      if (time > 0) {
        ctx.fillStyle = tokens.cyan;
        ctx.beginPath();
        ctx.arc(headX, headY, u(4), 0, Math.PI * 2);
        ctx.fill();
      }

      // Labels after the curves.
      drawLabel(ctx, t("boils"), plotL + u(6), boilY - u(9), {
        bounds,
        color: boilFocused ? tokens.amber : tokens.textLabel,
        font: tokens.fontHudSmall,
        direction: "inherit",
      });
      drawLabel(ctx, "T (°C)", u(6), plotT - u(13), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall });
      const legend = drawLabel(ctx, t("readings"), plotR - u(6), plotB - u(12), {
        bounds,
        color: readingsFocused ? tokens.amber : tokens.textLabel,
        font: tokens.fontHudSmall,
        align: "right",
        direction: "inherit",
        plate: tokens.bg,
        scale,
      });
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(legend.x - u(7), legend.y + legend.height / 2, u(3.5), 0, Math.PI * 2);
      ctx.stroke();

      // Measurement guidelines: read the line at the pointer's time.
      const p = pointer;
      if (p && p.x >= plotL && p.x <= plotR && p.y >= plotT - u(9) && p.y <= plotB) {
        const m = Math.min(((p.x - plotL) / plotW) * RUN_MINUTES, minutes);
        if (m > 0) {
          const value = stateAt(m).temperatureC;
          const x = xOf(m);
          const y = yOf(value);
          ctx.strokeStyle = tokens.cyan;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          ctx.beginPath();
          ctx.moveTo(plotL, y);
          ctx.lineTo(x, y);
          ctx.lineTo(x, plotB);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = tokens.bg1;
          ctx.beginPath();
          ctx.arc(x, y, u(5), 0, Math.PI * 2);
          ctx.fill();
          ctx.lineWidth = u(2);
          ctx.stroke();
          drawLabel(ctx, `${value.toFixed(1)} °C`, plotL + u(4), y - u(10), {
            bounds,
            color: tokens.cyan,
            font: tokens.fontHudSmall,
            plate: tokens.bg1,
            scale,
          });
          drawLabel(ctx, `${Math.round(m)} min`, x, plotB - u(3), {
            bounds,
            color: tokens.textBright,
            align: "center",
            baseline: "bottom",
            font: tokens.fontHudSmall,
            plate: tokens.bg1,
            scale,
          });
        }
      }
    },
  });

  const minutesNow = playback.time * MINUTES_PER_SECOND;
  const shown = stateAt(minutesNow);
  const isRumfordRun = power === DEFAULT_POWER && waterKg === RUMFORD_WATER_KG;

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("speed")} noteKey="speed" />
          <SceneReadout
            items={[
              {
                label: t("time"),
                value: t("clock", { h: Math.floor(minutesNow / 60), m: Math.floor(minutesNow % 60) }),
                guideKey: "time",
              },
              {
                label: t("turns"),
                value: String(Math.round(minutesNow * RUMFORD_RUN.turnsPerMinute)),
                guideKey: "turns",
              },
              { label: t("work"), value: `${(shown.heatJ / 1e6).toFixed(2)} MJ`, guideKey: "work" },
              {
                label: "T",
                value: `${shown.temperatureC.toFixed(1)} °C (${celsiusToFahrenheit(shown.temperatureC).toFixed(0)} °F)`,
                color: "var(--color-cyan)",
                guideKey: "temperature",
              },
              { label: t("steam"), value: `${shown.steamKg.toFixed(2)} kg`, guideKey: "steam" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("power")}
            guideKey="power"
            value={power}
            min={200}
            max={1100}
            step={10}
            onChange={setPower}
            display={`${power.toFixed(0)} W`}
          />
          <SceneSlider
            label={t("water")}
            guideKey="water"
            value={waterKg}
            min={4}
            max={16}
            step={0.5}
            onChange={setWaterKg}
            display={`${waterKg.toFixed(2)} kg`}
          />
          <ResetRow>
            <Button
              active={isRumfordRun}
              aria-pressed={isRumfordRun}
              onClick={() => {
                setPower(DEFAULT_POWER);
                setWaterKg(RUMFORD_WATER_KG);
              }}
            >
              {t("reset")}
            </Button>
          </ResetRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
