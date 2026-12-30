"use client";

import { useMemo, useRef, useState } from "react";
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
import { availableNoisePower, johnsonNyquistVoltage } from "@/lib/physics/thermodynamics/fluctuations";
import { NOISE_TRACE, rmsUpTo, scopeRange, unitNoise, voltsPerWave } from "@/lib/physics/thermodynamics/noise-figures";
import { LinkedRow, scientific, withPrefix } from "./noise-kit";

/** Seconds of the reader for one sweep of two milliseconds. */
const SWEEP = 8;
const { window: WINDOW, points: POINTS, temperature: KELVIN, logR: LOG_R, logBand: LOG_BAND } = NOISE_TRACE;
const DIVISIONS = 4;

/** A range of the screen: "5 µV", "200 nV". */
const range = (v: number) => withPrefix(v, "V", 1);

/**
 * FIG.23b — the thermal noise of a resistor on an oscilloscope. The noise is a
 * sum of waves up to the chosen bandwidth. The screen picks a range of 1, 2 or 5
 * like an instrument, unless the reader holds it.
 */
export function JohnsonNyquistScene() {
  const t = useTranslations("scenes.johnsonNyquist");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.48,
    maxHeight: 380,
    minHeight: 280,
    fullView: "fill",
  });
  const [kelvin, setKelvin] = useState<number>(KELVIN.start);
  const [logR, setLogR] = useState<number>(LOG_R.start);
  const [logBand, setLogBand] = useState<number>(LOG_BAND.start);
  const [run, setRun] = useState(0);
  /** Half the height of the screen in volts while it is held, else null. */
  const [held, setHeld] = useState<number | null>(null);

  const ohms = 10 ** logR;
  const band = Math.round(10 ** logBand / 100) * 100;
  const rms = johnsonNyquistVoltage(kelvin, ohms, band);
  const noise = useMemo(() => unitNoise(band, run), [band, run]);
  const volts = voltsPerWave(kelvin, ohms);
  const peak = useMemo(() => noise.reduce((most, v) => Math.max(most, Math.abs(v)), 0), [noise]);
  const auto = scopeRange(Math.max(2 * rms, peak * volts));
  const half = held ?? auto;

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const screen = { left: u(58), right: width - u(16), top: u(30), bottom: height - u(38) };
  const middle = (screen.top + screen.bottom) / 2;
  const toX = (share: number) => screen.left + share * (screen.right - screen.left);
  const toY = (v: number) => middle - (v / half) * ((screen.bottom - screen.top) / 2);
  const voltsAt = (share: number) => {
    const f = Math.min(share, 1) * POINTS;
    const i = Math.min(Math.floor(f), POINTS - 1);
    return (noise[i] + (f - i) * (noise[i + 1] - noise[i])) * volts;
  };
  const clock = useRef(0);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < screen.left || x > screen.right || y < screen.top || y > screen.bottom) {
      return x < screen.left ? "range" : null;
    }
    const share = (x - screen.left) / (screen.right - screen.left);
    if (share <= clock.current && Math.abs(toY(voltsAt(share)) - y) < u(8)) return "measured";
    return Math.abs(y - middle) <= Math.abs(toY(rms) - middle) + u(4) ? "formula" : "measured";
  });

  const draw = (seconds: number) => {
    const now = Math.min(1, seconds / SWEEP);
    clock.current = now;
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const plate = { ...small, plate: tokens.bg1, scale: tokens.scale, color: tokens.cyan, align: "center" } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // ---- The screen ----
    drawLabel(ctx, t("title"), (screen.left + screen.right) / 2, u(15), {
      bounds,
      font: tokens.fontLabel,
      color: tokens.textDim,
      align: "center",
      direction: "inherit",
    });
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (let i = 0; i <= DIVISIONS; i++) {
      line(toX(i / DIVISIONS), screen.top, toX(i / DIVISIONS), screen.bottom);
      drawLabel(ctx, ((i * WINDOW * 1e3) / DIVISIONS).toFixed(1), toX(i / DIVISIONS), screen.bottom + u(12), {
        ...small,
        align: "center",
      });
    }
    const rangeColor = activeKey === "range" ? tokens.textBright : tokens.textLabel;
    for (const share of [1, 0.5, 0, -0.5, -1]) {
      line(screen.left, toY(share * half), screen.right, toY(share * half));
      if (share === 0.5 || share === -0.5) continue;
      drawLabel(ctx, share === 0 ? "0" : `${share > 0 ? "+" : "−"}${range(half)}`, screen.left - u(6), toY(share * half), {
        ...small,
        color: rangeColor,
        align: "right",
      });
    }
    drawLabel(ctx, t("timeAxis"), (screen.left + screen.right) / 2, screen.bottom + u(27), {
      ...small,
      align: "center",
      direction: "inherit",
    });

    ctx.save();
    ctx.beginPath();
    ctx.rect(screen.left, screen.top, screen.right - screen.left, screen.bottom - screen.top);
    ctx.clip();
    // ---- One spread above and below zero ----
    const reach = middle - toY(rms);
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "formula" ? 0.32 : 0.17);
    ctx.fillRect(screen.left, middle - reach, screen.right - screen.left, 2 * reach);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "formula" ? 2 : 1);
    ctx.setLineDash([u(5), u(4)]);
    line(screen.left, middle - reach, screen.right, middle - reach);
    line(screen.left, middle + reach, screen.right, middle + reach);
    ctx.setLineDash([]);
    // ---- The noise ----
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "measured" ? 2 : 1.4);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(noise[0] * volts));
    for (let i = 1; i <= Math.floor(now * POINTS); i++) ctx.lineTo(toX(i / POINTS), toY(noise[i] * volts));
    ctx.lineTo(toX(now), toY(voltsAt(now)));
    ctx.stroke();
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(toX(now), toY(voltsAt(now)), u(3.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.strokeRect(screen.left, screen.top, screen.right - screen.left, screen.bottom - screen.top);

    // ---- Measurement at the pointer ----
    if (pointer && pointer.x >= screen.left && pointer.x <= screen.right && pointer.y >= screen.top && pointer.y <= screen.bottom) {
      const share = (pointer.x - screen.left) / (screen.right - screen.left);
      if (share <= now) {
        const v = voltsAt(share);
        const y = Math.min(Math.max(toY(v), screen.top), screen.bottom);
        ctx.strokeStyle = tokens.cyan;
        ctx.setLineDash([u(4), u(3)]);
        line(toX(share), y, toX(share), screen.bottom);
        line(toX(share), y, screen.left, y);
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(toX(share), y, u(4), 0, Math.PI * 2);
        ctx.stroke();
        drawLabel(ctx, `${v < 0 ? "−" : "+"}${withPrefix(Math.abs(v), "V", 2)}`, toX(share), y - u(14), plate);
        drawLabel(ctx, (share * WINDOW * 1e3).toFixed(2), toX(share), screen.bottom + u(12), plate);
      }
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: SWEEP });
  const seen = (playback.time / SWEEP) * POINTS;
  const measured = rmsUpTo(noise, seen) * volts;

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
          <SceneControls
            playback={playback}
            scrub
            scrubKey="run"
            note={t("speed", { rate: Math.round(SWEEP / WINDOW) })}
            noteKey="run"
          />
          <SceneReadout
            items={[
              { label: t("formula"), value: withPrefix(rms, "V"), color: "var(--color-amber)", guideKey: "formula" },
              {
                label: t("measured"),
                value: seen >= 1 ? withPrefix(measured, "V") : "—",
                color: "var(--color-cyan)",
                guideKey: "measured",
              },
              { label: t("power"), value: `${scientific(availableNoisePower(kelvin, band), 2)} W`, guideKey: "power" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={kelvin}
            min={KELVIN.min}
            max={KELVIN.max}
            step={1}
            onChange={setKelvin}
            display={`${kelvin} K`}
          />
          <SceneSlider
            label={t("resistance")}
            guideKey="resistance"
            value={logR}
            min={LOG_R.min}
            max={LOG_R.max}
            step={0.1}
            onChange={setLogR}
            display={withPrefix(ohms, "Ω")}
          />
          <SceneSlider
            label={t("bandwidth")}
            guideKey="bandwidth"
            value={logBand}
            min={LOG_BAND.min}
            max={LOG_BAND.max}
            step={0.1}
            onChange={setLogBand}
            display={withPrefix(band, "Hz")}
          />
          <LinkedRow guideKey="range">
            <Button active={held !== null} aria-pressed={held !== null} onClick={() => setHeld(held === null ? auto : null)}>
              {t("hold")}
            </Button>
          </LinkedRow>
          <LinkedRow guideKey="fresh">
            <Button onClick={() => setRun((n) => n + 1)}>{t("fresh")}</Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
