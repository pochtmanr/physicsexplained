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
import { halfPowerBand, resonancePeak, steadyResponse } from "@/lib/physics/driven-oscillator";

/** Right end of the frequency axis, in natural frequencies. */
const RATIO_MAX = 2;
const Q_MAX = 10;
/** Top of the amplitude axis, in displacements under a steady push. */
const GAIN_TOP = 11;
/** Curves always drawn faintly, to compare with the chosen one. */
const COMPARE = [2, 5, 10] as const;
const CURVE_POINTS = 600;

const degrees = (rad: number) => (rad * 180) / Math.PI;

/**
 * Amplitude and lag of a pushed oscillator against the push frequency, for a
 * chosen Q. The peak stands just below the natural frequency; the lag is a
 * quarter of a cycle exactly at it.
 */
export function ResonanceCurveScene() {
  const t = useTranslations("scenes.resonanceCurve");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66,
    maxHeight: 440,
    minHeight: 390,
    initialWidth: 640,
    fullView: "fill",
  });
  const [q, setQ] = useState(5);
  const [ratio, setRatio] = useState(0.9);

  const here = steadyResponse(ratio, q);
  const peak = resonancePeak(q);
  const band = halfPowerBand(q);

  // ---- Layout: amplitude above, lag below, one frequency axis ----
  const u = (n: number) => n * tokens.scale;
  const titleRow = u(28);
  const axisRow = u(42);
  const room = height - 2 * titleRow - axisRow;
  const left = u(38);
  const right = width - u(16);
  const amp = { top: titleRow, bottom: titleRow + room * 0.66 };
  const lag = { top: amp.bottom + titleRow, bottom: height - axisRow };
  const toX = (r: number) => left + (r / RATIO_MAX) * (right - left);
  const toRatio = (x: number) => ((x - left) / (right - left)) * RATIO_MAX;
  const gainY = (g: number) => amp.bottom - (g / GAIN_TOP) * (amp.bottom - amp.top);
  const lagY = (rad: number) => lag.bottom - (rad / Math.PI) * (lag.bottom - lag.top);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < left || x > right) return null;
    const inAmp = y >= amp.top - u(6) && y <= amp.bottom;
    const inLag = y >= lag.top - u(6) && y <= lag.bottom;
    if (!inAmp && !inLag) return null;
    if (inAmp && peak && Math.hypot(x - toX(peak.ratio), y - gainY(peak.gain)) <= u(9)) return "peak";
    if (inAmp && band) {
      const y0 = gainY(peak!.gain / Math.SQRT2);
      if (Math.abs(y - y0) <= u(5) && x >= toX(band.from) - u(4) && x <= toX(band.to) + u(4)) {
        return "width";
      }
    }
    if (Math.abs(x - toX(ratio)) <= u(6)) return "drive";
    return inAmp ? "amplitude" : "lag";
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // Grid, axes and numbers
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    for (let g = 2; g <= 10; g += 2) line(left, gainY(g), right, gainY(g));
    for (const part of [0.5, 1]) line(left, lagY(part * Math.PI), right, lagY(part * Math.PI));
    ctx.strokeStyle = tokens.axes;
    for (const plot of [amp, lag]) {
      line(left, plot.top, left, plot.bottom);
      line(left, plot.bottom, right, plot.bottom);
    }
    for (let g = 0; g <= 10; g += 2) {
      drawLabel(ctx, String(g), left - u(6), gainY(g), { ...small, align: "right" });
    }
    for (const d of [0, 90, 180]) {
      drawLabel(ctx, String(d), left - u(6), lagY((d / 180) * Math.PI), { ...small, align: "right" });
    }
    for (let r = 0; r <= RATIO_MAX; r += 0.5) {
      line(toX(r), lag.bottom, toX(r), lag.bottom + u(4));
      drawLabel(ctx, String(r), toX(r), lag.bottom + u(13), { ...small, align: "center" });
    }

    // The natural frequency
    ctx.strokeStyle = hexToRgba(tokens.mint, 0.8);
    ctx.setLineDash([u(2), u(3)]);
    line(toX(1), amp.top, toX(1), amp.bottom);
    line(toX(1), lag.top, toX(1), lag.bottom);
    ctx.setLineDash([]);

    const curve = (at: (r: number) => number) => {
      ctx.beginPath();
      for (let i = 0; i <= CURVE_POINTS; i++) {
        const r = (i / CURVE_POINTS) * RATIO_MAX;
        if (i === 0) ctx.moveTo(toX(r), at(r));
        else ctx.lineTo(toX(r), at(r));
      }
      ctx.stroke();
    };
    for (const other of COMPARE) {
      if (other === q) continue;
      ctx.lineWidth = u(1.25);
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.4);
      curve((r) => gainY(steadyResponse(r, other).gain));
      ctx.strokeStyle = hexToRgba(tokens.magenta, 0.35);
      curve((r) => lagY(steadyResponse(r, other).lag));
    }
    ctx.lineWidth = u(activeKey === "amplitude" || activeKey === "q" ? 3.5 : 2.5);
    ctx.strokeStyle = tokens.cyan;
    curve((r) => gainY(steadyResponse(r, q).gain));
    ctx.lineWidth = u(activeKey === "lag" || activeKey === "q" ? 3.5 : 2.5);
    ctx.strokeStyle = tokens.magenta;
    curve((r) => lagY(steadyResponse(r, q).lag));

    // Width of the peak
    if (band && peak) {
      const on = activeKey === "width";
      const y = gainY(peak.gain / Math.SQRT2);
      ctx.strokeStyle = on ? tokens.amber : hexToRgba(tokens.amber, 0.75);
      ctx.lineWidth = u(on ? 3 : 2);
      line(toX(band.from), y, toX(band.to), y);
      for (const r of [band.from, band.to]) line(toX(r), y - u(4), toX(r), y + u(4));
    }

    // Names of the comparison curves, on the side every curve leaves empty:
    // none of them reaches the curve without friction, 1/(r² − 1).
    const labelDrop = (u(9) * GAIN_TOP) / (amp.bottom - amp.top);
    for (const other of COMPARE) {
      const clear = Math.sqrt(1 + 1 / Math.max(0.5, other - labelDrop));
      drawLabel(ctx, `Q = ${other}`, toX(clear) + u(5), gainY(other), {
        ...small,
        color: other === q ? tokens.cyan : tokens.textLabel,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }

    // The chosen push frequency
    const driveOn = activeKey === "drive";
    ctx.strokeStyle = driveOn ? tokens.textBright : hexToRgba(tokens.textBright, 0.55);
    ctx.lineWidth = u(driveOn ? 2 : 1);
    ctx.setLineDash([u(4), u(3)]);
    line(toX(ratio), gainY(here.gain), toX(ratio), amp.bottom);
    line(toX(ratio), lagY(here.lag), toX(ratio), lag.bottom);
    ctx.setLineDash([]);

    if (peak) {
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(toX(peak.ratio), gainY(peak.gain), u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (activeKey === "peak") {
        drawFocusRing(ctx, toX(peak.ratio), gainY(peak.gain), u(10), tokens.cyan, tokens.scale);
      }
    }
    for (const [y, color] of [
      [gainY(here.gain), tokens.cyan],
      [lagY(here.lag), tokens.magenta],
    ] as const) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(toX(ratio), y, u(5), 0, Math.PI * 2);
      ctx.fill();
    }

    drawLabel(ctx, t("amplitudeAxis"), u(8), titleRow / 2, {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    drawLabel(ctx, t("lagAxis"), u(8), amp.bottom + titleRow / 2, {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    drawLabel(ctx, t("frequencyAxis"), (left + right) / 2, lag.bottom + u(30), {
      ...small,
      align: "center",
      direction: "inherit",
    });

    // Measurement at the pointer, on the plot it is in
    if (pointer && pointer.x > left && pointer.x <= right) {
      const inAmp = pointer.y >= amp.top && pointer.y <= amp.bottom;
      const inLag = pointer.y >= lag.top && pointer.y <= lag.bottom;
      if (inAmp || inLag) {
        const r = toRatio(pointer.x);
        const at = steadyResponse(r, q);
        const plot = inAmp ? amp : lag;
        const y = inAmp ? gainY(at.gain) : lagY(at.lag);
        const color = inAmp ? tokens.cyan : tokens.magenta;
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(left, y, pointer.x, y);
        line(pointer.x, y, pointer.x, plot.bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = color;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = {
          bounds,
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        } as const;
        drawLabel(ctx, inAmp ? at.gain.toFixed(1) : degrees(at.lag).toFixed(0), left - u(2), y, {
          ...plate,
          color,
          align: "right",
        });
        drawLabel(ctx, r.toFixed(2), pointer.x, lag.bottom + u(13), {
          ...plate,
          color: tokens.textBright,
          align: "center",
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
            items={[
              {
                label: t("amplitude"),
                value: `× ${here.gain.toFixed(2)}`,
                color: "var(--color-cyan)",
                guideKey: "amplitude",
              },
              {
                label: t("lag"),
                value: `${degrees(here.lag).toFixed(0)}°`,
                color: "var(--color-magenta)",
                guideKey: "lag",
              },
              {
                label: t("peak"),
                value: peak ? `${peak.ratio.toFixed(3)} f₀` : "–",
                guideKey: "peak",
              },
              {
                label: t("width"),
                value: band ? `${(band.to - band.from).toFixed(2)} f₀` : "–",
                color: "var(--color-amber)",
                guideKey: "width",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("drive")}
            guideKey="drive"
            value={ratio}
            min={0}
            max={RATIO_MAX}
            step={0.01}
            onChange={setRatio}
            display={`${ratio.toFixed(2)} f₀`}
          />
          <SceneSlider
            label={t("q")}
            guideKey="q"
            value={q}
            min={0.5}
            max={Q_MAX}
            step={0.5}
            onChange={setQ}
            display={`Q = ${q.toFixed(1)}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
