"use client";

import { useRef, useState } from "react";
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
import { LinkedRow, dot, drawCurve, drawFrame, drawProbe, fixed, line, makePlot } from "@/components/physics/term-plot-kit";
import { generatorSpeed, mainsPower, mainsVoltage } from "@/lib/physics/electromagnetism/mains-frequency";

/** The film shows a tenth of a second in ten seconds. */
const WINDOW_MS = 100;
const DURATION = 10;
const F_MIN = 10;
const F_MAX = 70;
const PRESETS = [16.7, 50, 60];
const T_TICKS = [0, 20, 40, 60, 80, 100];

/**
 * A magnet turning between two coils, a hundred times slowed down, with the
 * voltage it makes and the power a lamp takes from it.
 */
export function MainsFrequencyScene() {
  const t = useTranslations("scenes.mainsFrequency");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.2,
    maxHeight: 460,
    minHeight: 440,
    initialWidth: 640,
    fullView: "fill",
  });
  const [frequency, setFrequency] = useState(50);

  // ---- Layout: generator and lamp above, two graphs with one time axis below ----
  const u = (n: number) => n * tokens.scale;
  const stripH = height * 0.33;
  const cy = stripH / 2;
  const radius = Math.min(stripH * 0.34, width * 0.13);
  const gx = width * 0.32;
  const lampX = width * 0.76;
  const lampR = radius * 0.5;
  const left = u(36);
  const right = width - u(14);
  const graphs = height - stripH - u(22 + 26 + 38);
  const vPlot = makePlot(
    { left, right, top: stripH + u(22), bottom: stripH + u(22) + graphs / 2 },
    [0, WINDOW_MS],
    [-1.1, 1.1],
  );
  const pPlot = makePlot(
    { left, right, top: vPlot.bottom + u(26), bottom: vPlot.bottom + u(26) + graphs / 2 },
    [0, WINDOW_MS],
    [0, 2.1],
  );
  const voltageAt = (ms: number) => mainsVoltage(ms / 1000, frequency);
  const powerAt = (ms: number) => mainsPower(ms / 1000, frequency);

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (vPlot.inside(x, y)) return "voltage";
    if (pPlot.inside(x, y)) return "pulses";
    if (Math.hypot(x - lampX, y - cy) < lampR * 2) return "pulses";
    return Math.hypot(x - gx, y - cy) < radius * 1.7 ? "speed" : null;
  });
  const { activeKey, pointer } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      const on = (key: string) => activeKey === key;
      const ms = (time / DURATION) * WINDOW_MS;
      const voltage = voltageAt(ms);
      const power = powerAt(ms);
      const angle = (2 * Math.PI * frequency * ms) / 1000;

      // ---- Wires from the coils to the lamp ----
      const coilX = radius * 1.3;
      const coilW = radius * 0.32;
      const wireY = cy + radius * 1.2;
      ctx.strokeStyle = tokens.textMute;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(gx - coilX, cy + radius * 0.6);
      ctx.lineTo(gx - coilX, wireY);
      ctx.lineTo(lampX, wireY);
      ctx.lineTo(lampX, cy + lampR);
      ctx.moveTo(gx + coilX, cy - radius * 0.6);
      ctx.lineTo(gx + coilX, cy - radius * 1.2);
      ctx.lineTo(lampX, cy - radius * 1.2);
      ctx.lineTo(lampX, cy - lampR);
      ctx.stroke();

      // ---- Coils: brighter while the voltage is high ----
      for (const side of [-1, 1]) {
        const x = gx + side * coilX;
        ctx.fillStyle = hexToRgba(tokens.cyan, 0.12 + 0.45 * Math.abs(voltage));
        ctx.fillRect(x - coilW / 2, cy - radius * 0.6, coilW, radius * 1.2);
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(on("voltage") ? 2.5 : 1.25);
        for (let i = 0; i <= 5; i++) {
          const y = cy - radius * 0.6 + (radius * 1.2 * i) / 5;
          line(ctx, x - coilW / 2, y, x + coilW / 2, y);
        }
      }

      // ---- Rotor: a bar magnet, at the coils when the voltage is zero ----
      ctx.strokeStyle = on("speed") ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(on("speed") ? 2 : 1);
      ctx.beginPath();
      ctx.arc(gx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.save();
      ctx.translate(gx, cy);
      ctx.rotate(-angle);
      const half = radius * 0.88;
      const thick = radius * 0.36;
      ctx.fillStyle = tokens.magenta;
      ctx.fillRect(0, -thick / 2, half, thick);
      ctx.fillStyle = tokens.textMute;
      ctx.fillRect(-half, -thick / 2, half, thick);
      ctx.restore();
      dot(ctx, gx, cy, u(3), tokens.bg);
      const pole = { bounds, color: tokens.bg, font: tokens.fontLabel, align: "center" } as const;
      const px = Math.cos(angle) * half * 0.66;
      const py = Math.sin(angle) * half * 0.66;
      drawLabel(ctx, "N", gx + px, cy - py, pole);
      drawLabel(ctx, "S", gx - px, cy + py, pole);

      // ---- Lamp ----
      const glow = ctx.createRadialGradient(lampX, cy, lampR * 0.3, lampX, cy, lampR * 2.2);
      glow.addColorStop(0, hexToRgba(tokens.amber, 0.45 * power));
      glow.addColorStop(1, hexToRgba(tokens.amber, 0));
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(lampX, cy, lampR * 2.2, 0, Math.PI * 2);
      ctx.fill();
      dot(ctx, lampX, cy, lampR, hexToRgba(tokens.amber, 0.08 + 0.45 * power), tokens.amber, u(on("pulses") ? 3 : 1.5));

      // ---- Graphs ----
      drawFrame(pen, vPlot, {
        xTicks: T_TICKS,
        yTicks: [-1, 0, 1],
        yTitle: "v / V₀",
        yColor: tokens.cyan,
        xNumbers: false,
      });
      drawCurve(pen, vPlot, voltageAt, {
        color: on("pulses") ? hexToRgba(tokens.cyan, 0.35) : tokens.cyan,
        width: u(on("voltage") ? 3 : 2),
        samples: 500,
      });
      if (1000 / frequency <= WINDOW_MS) {
        // One period, marked at the zero line.
        const end = vPlot.x(1000 / frequency);
        ctx.strokeStyle = on("period") ? tokens.textBright : tokens.textDim;
        ctx.lineWidth = u(on("period") ? 4 : 2.5);
        line(ctx, vPlot.left, vPlot.y(0), end, vPlot.y(0));
        ctx.lineWidth = u(1.5);
        line(ctx, end, vPlot.y(0) - u(5), end, vPlot.y(0) + u(5));
      }

      drawFrame(pen, pPlot, {
        xTicks: T_TICKS,
        yTicks: [0, 1, 2],
        yTitle: t("powerAxis"),
        yColor: tokens.amber,
        xTitle: t("time"),
        direction: "inherit",
      });
      drawCurve(pen, pPlot, powerAt, {
        color: on("voltage") ? hexToRgba(tokens.amber, 0.35) : tokens.amber,
        width: u(on("pulses") ? 3 : 2),
        samples: 500,
      });

      ctx.strokeStyle = on("scrub") ? tokens.cyan : tokens.axes;
      ctx.lineWidth = u(on("scrub") ? 1.75 : 1);
      ctx.setLineDash([u(3), u(3)]);
      line(ctx, vPlot.x(ms), vPlot.top, vPlot.x(ms), vPlot.bottom);
      line(ctx, pPlot.x(ms), pPlot.top, pPlot.x(ms), pPlot.bottom);
      ctx.setLineDash([]);
      dot(ctx, vPlot.x(ms), vPlot.y(voltage), u(4), tokens.cyan);
      dot(ctx, pPlot.x(ms), pPlot.y(power), u(4), tokens.amber);

      if (pointer) {
        const at = vPlot.xAt(pointer.x);
        if (vPlot.inside(pointer.x, pointer.y)) {
          drawProbe(pen, vPlot, at, voltageAt(at), tokens.cyan, at.toFixed(0), fixed(voltageAt(at), 2));
        } else if (pPlot.inside(pointer.x, pointer.y)) {
          drawProbe(pen, pPlot, at, powerAt(at), tokens.amber, at.toFixed(0), powerAt(at).toFixed(2));
        }
      }
    },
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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              {
                label: "v / V₀",
                value: fixed(voltageAt((playback.time / DURATION) * WINDOW_MS), 2),
                color: "var(--color-cyan)",
                guideKey: "voltage",
              },
              { label: t("period"), value: `${(1000 / frequency).toFixed(1)} ms`, guideKey: "period" },
              {
                label: t("pulses"),
                value: `${(2 * frequency).toFixed(0)} /s`,
                color: "var(--color-amber)",
                guideKey: "pulses",
              },
              { label: t("speed"), value: `${generatorSpeed(frequency, 2).toFixed(0)} rpm`, guideKey: "speed" },
              { label: "ω", value: `${(2 * Math.PI * frequency).toFixed(0)} rad/s`, guideKey: "omega" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="presets">
            {PRESETS.map((f) => (
              <Button key={f} active={frequency === f} aria-pressed={frequency === f} onClick={() => setFrequency(f)}>
                <span dir="ltr">{f} Hz</span>
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("frequency")}
            guideKey="frequency"
            value={frequency}
            min={F_MIN}
            max={F_MAX}
            step={0.1}
            onChange={setFrequency}
            display={`${frequency.toFixed(1)} Hz`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
