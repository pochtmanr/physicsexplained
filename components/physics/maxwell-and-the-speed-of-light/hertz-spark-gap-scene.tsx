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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  HERTZ_1888_NODES,
  hertzWavelength,
  speedFromNodes,
  standingWaveEnvelope,
  standingWaveNodes,
} from "@/lib/physics/relativity/maxwell-c";

/** Length of floor shown in front of the wall, m. */
const FLOOR = 1.2;
/** The frequency whose half wavelength is Hertz's 33 cm, MHz. */
const HERTZ_MHZ = 454;
/** Real seconds per scene second. */
const REAL_PER_SECOND = 1.1e-9;
const DURATION = 8;

/**
 * FIG.02d — Hertz's standing waves, 1888. Waves from a spark oscillator meet
 * the waves a metal wall sends back. The sum does not travel: it has nodes
 * every half wavelength, and a detector moved along the floor finds them.
 */
export function HertzSparkGapScene() {
  const t = useTranslations("scenes.hertzStandingWaves");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const [mhz, setMhz] = useState(HERTZ_MHZ);
  const [positionCm, setPositionCm] = useState(50);

  const frequency = mhz * 1e6;
  const wavelength = hertzWavelength(frequency);
  const spacingCm = Math.round(wavelength * 500) / 10;
  const signal = standingWaveEnvelope(positionCm / 100, wavelength);

  const u = (n: number) => n * tokens.scale;
  const o = (n: number) => n * Math.min(2.6, Math.max(tokens.scale, height / 400));
  const wallX = width - u(20);
  const farX = u(58);
  const px = (d: number) => wallX - (d / FLOOR) * (wallX - farX);
  const axisY = height - u(40);
  const markLabelY = axisY - u(14);
  const markY = markLabelY - u(16);
  const top = u(42);
  const midY = (top + markY - u(10)) / 2;
  const amp = midY - top;
  const sourceX = u(26);
  const detectorX = px(positionCm / 100);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (Math.abs(x - detectorX) < u(9) && Math.abs(y - midY) < amp) return "signal";
    if (Math.abs(y - markY) < u(12) && x > farX - u(8)) return "marks";
    if (x < farX && Math.abs(y - midY) < amp) return "frequency";
    if (x >= farX && x <= wallX && Math.abs(y - midY) < amp) {
      const near = standingWaveNodes(wavelength, FLOOR).some((d) => Math.abs(x - px(d)) < u(9));
      return near ? "spacing" : "wavelength";
    }
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel };
      const words = { ...small, direction: "inherit" as const };
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      const omegaT = 2 * Math.PI * frequency * time * REAL_PER_SECOND;
      const k = (2 * Math.PI) / wavelength;
      const curve = (f: (d: number) => number) => {
        ctx.beginPath();
        for (let i = 0; i <= 300; i++) {
          const d = (FLOOR * i) / 300;
          const y = midY - f(d) * amp;
          if (i === 0) ctx.moveTo(px(d), y);
          else ctx.lineTo(px(d), y);
        }
      };

      // ── Floor scale, in centimetres from the wall.
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      line(farX, axisY, wallX, axisY);
      for (let cm = 0; cm <= FLOOR * 100 + 1e-9; cm += 20) {
        line(px(cm / 100), axisY, px(cm / 100), axisY + u(5));
        drawLabel(ctx, `${cm}`, px(cm / 100), axisY + u(13), { ...small, align: "center" });
      }
      drawLabel(ctx, t("axis"), wallX + u(10), height - u(10), { ...words, align: "right" });

      // ── Envelope, the two travelling waves, and their sum.
      ctx.strokeStyle = tokens.grid;
      line(farX, midY, wallX, midY);
      ctx.beginPath();
      for (let i = 0; i <= 600; i++) {
        const d = (FLOOR * (i <= 300 ? i : 600 - i)) / 300;
        const y = midY + (i <= 300 ? -1 : 1) * standingWaveEnvelope(d, wavelength) * amp;
        if (i === 0) ctx.moveTo(px(d), y);
        else ctx.lineTo(px(d), y);
      }
      ctx.closePath();
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "wavelength" ? 0.22 : 0.12);
      ctx.fill();
      ctx.lineWidth = u(1.2);
      ctx.strokeStyle = hexToRgba(tokens.amber, 0.8);
      curve((d) => 0.5 * Math.sin(omegaT + k * d)); // toward the wall
      ctx.stroke();
      ctx.setLineDash([u(4), u(4)]);
      ctx.strokeStyle = hexToRgba(tokens.magenta, 0.8);
      curve((d) => -0.5 * Math.sin(omegaT - k * d)); // sent back, reversed at the wall
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "wavelength" ? 3.2 : 2.4);
      curve((d) => Math.sin(k * d) * Math.cos(omegaT));
      ctx.stroke();

      // Nodes of the computed wave.
      for (const d of standingWaveNodes(wavelength, FLOOR)) {
        ctx.fillStyle = tokens.bg;
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(activeKey === "spacing" ? 2.5 : 1.5);
        ctx.beginPath();
        ctx.arc(px(d), midY, u(activeKey === "spacing" ? 5.5 : 4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // ── Hertz's measured nodes: solid squares.
      const marksFocused = activeKey === "marks";
      ctx.fillStyle = marksFocused ? tokens.textBright : tokens.mint;
      for (const d of HERTZ_1888_NODES) {
        const s = u(marksFocused ? 4.5 : 3.5);
        ctx.fillRect(px(d) - s, markY - s, 2 * s, 2 * s);
      }
      drawLabel(ctx, t("marks"), wallX, markLabelY, { ...words, color: tokens.mint, align: "right" });

      // ── The wall.
      ctx.fillStyle = tokens.textDim;
      ctx.fillRect(wallX, top - u(8), u(6), midY + amp - top + u(16));

      // ── The oscillator, a rod cut by a spark gap, in its hollow mirror.
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = o(3);
      ctx.beginPath();
      ctx.arc(sourceX + o(12), midY, o(24), Math.PI * 0.68, Math.PI * 1.32);
      ctx.stroke();
      ctx.lineWidth = o(2.5);
      line(sourceX, midY - o(24), sourceX, midY - o(5));
      line(sourceX, midY + o(5), sourceX, midY + o(24));
      const spark = (x: number, strength: number) => {
        if (strength < 0.04) return;
        ctx.strokeStyle = hexToRgba(tokens.amber, Math.min(1, 0.25 + strength));
        ctx.lineWidth = o(1 + 1.6 * strength);
        ctx.beginPath();
        ctx.moveTo(x, midY - o(5));
        ctx.lineTo(x + o(2.5), midY - o(1.5));
        ctx.lineTo(x - o(2.5), midY + o(1.5));
        ctx.lineTo(x, midY + o(5));
        ctx.stroke();
      };
      spark(sourceX, Math.abs(Math.cos(omegaT)));

      // ── The detector: the same rod without a battery.
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = o(2.5);
      line(detectorX, midY - o(22), detectorX, midY - o(5));
      line(detectorX, midY + o(5), detectorX, midY + o(22));
      spark(detectorX, signal * Math.abs(Math.cos(omegaT)));
      if (activeKey === "signal" || activeKey === "position") {
        drawFocusRing(ctx, detectorX, midY, o(28), tokens.textBright, tokens.scale);
      }

      drawLabel(ctx, t("source"), u(6), u(12), words);
      drawLabel(ctx, t("wall"), width - u(6), u(12), { ...words, align: "right" });
      drawLabel(ctx, t("detector"), detectorX, u(29), { ...words, align: "center", color: tokens.textBright });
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
          <SceneControls playback={playback} note={t("note")} noteKey="slowed" />
          <SceneReadout
            items={[
              { label: "λ", value: `${(wavelength * 100).toFixed(1)} cm`, color: "var(--color-cyan)", guideKey: "wavelength" },
              { label: t("spacing"), value: `${spacingCm.toFixed(1)} cm`, guideKey: "spacing" },
              { label: t("signal"), value: `${Math.round(signal * 100)}%`, color: "var(--color-amber)", guideKey: "signal" },
              {
                label: t("speed"),
                value: `${Math.round(speedFromNodes(spacingCm / 100, frequency) / 1e6)} 000 km/s`,
                guideKey: "speed",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("frequency")}
            guideKey="frequency"
            value={mhz}
            min={200}
            max={600}
            step={2}
            onChange={setMhz}
            display={`${mhz} MHz`}
          />
          <SceneSlider
            label={t("position")}
            guideKey="position"
            value={positionCm}
            min={0}
            max={FLOOR * 100}
            step={1}
            onChange={setPositionCm}
            display={`${positionCm} cm`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button active={mhz === HERTZ_MHZ} onClick={() => setMhz(HERTZ_MHZ)}>
              {t("hertz")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
