"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { g_SI } from "@/lib/physics/constants";
import {
  RAYLEIGH_CRITICAL,
  rollAmplitude,
  rollVelocity,
  waterLayerOnsetDeltaT,
  waterLayerRayleigh,
} from "@/lib/physics/thermodynamics/heat-transfer";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { OptionRow } from "./option-row";

type Gravity = "earth" | "freeFall";
const TOP_C = 20;
const TRACERS = 110;
/** Layer depths per second travelled at roll amplitude 1 (a drawing choice). */
const SPEED = 0.1;
const MAX_AMPLITUDE = 3;

interface Tracer {
  /** Position across the layer as a fraction of its width, and height as a fraction of its depth. */
  x: number;
  z: number;
}

function seedTracers(): Tracer[] {
  const rng = createRng(404);
  return Array.from({ length: TRACERS }, () => ({ x: rng(), z: 0.04 + 0.92 * rng() }));
}

function formatRayleigh(ra: number): string {
  if (ra === 0) return "0";
  if (ra < 1000) return ra.toFixed(0);
  if (ra < 1e5) return `${(ra / 1000).toFixed(2)} × 10³`;
  return `${(ra / 1e5).toFixed(2)} × 10⁵`;
}

/**
 * FIG.04c — a layer of water heated from below. Schematic: the Rayleigh
 * number and the threshold are computed, the pattern of rolls and the speed
 * of the specks are drawn, not solved. Below the threshold, or without
 * gravity, nothing moves and the heat crosses by conduction alone.
 */
export function ConvectionCellScene() {
  const t = useTranslations("scenes.convectionCell");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: 380,
    minHeight: 240,
    initialWidth: 600,
    fullView: "fill",
  });
  const [deltaT, setDeltaT] = useState(3);
  const [depthMm, setDepthMm] = useState(5);
  const [gravity, setGravity] = useState<Gravity>("earth");
  const tracersRef = useRef<Tracer[]>(seedTracers());

  const g = gravity === "earth" ? g_SI : 0;
  const rayleigh = waterLayerRayleigh(deltaT, depthMm / 1000, g);
  const onset = waterLayerOnsetDeltaT(depthMm / 1000, g);
  const amplitude = Math.min(MAX_AMPLITUDE, rollAmplitude(rayleigh));
  const flowing = amplitude > 0;

  const u = (n: number) => n * tokens.scale;
  const lx = u(16);
  const ly = u(34);
  const lw = width - lx - u(60);
  const lh = height - ly - u(34);
  const rolls = Math.max(2, 2 * Math.round(lw / lh / 2));
  const xOf = (fraction: number) => lx + fraction * lw;
  const zOf = (z: number) => ly + lh - z * lh;

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px > lx + lw) return py < ly + u(44) ? "gravity" : "depth";
    if (px < lx) return null;
    if (Math.abs(py - ly) <= u(12) || Math.abs(py - (ly + lh)) <= u(12)) return "deltaT";
    if (py > ly && py < ly + lh) return "state";
    return null;
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    simulation: {
      step: (dt) => {
        if (!flowing) return;
        const scale = SPEED * amplitude;
        for (const p of tracersRef.current) {
          // Midpoint step along the roll flow; x is kept as a fraction of the layer's width.
          const v1 = rollVelocity(p.x * rolls, p.z);
          const mx = p.x * rolls + 0.5 * dt * scale * v1.vx;
          const mz = p.z + 0.5 * dt * scale * v1.vz;
          const v2 = rollVelocity(mx, mz);
          p.x = Math.min(1, Math.max(0, p.x + (dt * scale * v2.vx) / rolls));
          p.z = Math.min(0.985, Math.max(0.015, p.z + dt * scale * v2.vz));
        }
      },
      reset: () => {
        tracersRef.current = seedTracers();
      },
      isDone: () => false,
    },
    draw: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };

      // The water: cooler above, warmer below, more strongly the larger ΔT.
      const warm = 0.03 + 0.15 * (deltaT / 20);
      const fill = ctx.createLinearGradient(0, ly, 0, ly + lh);
      fill.addColorStop(0, hexToRgba(tokens.blue, 0.1));
      fill.addColorStop(1, hexToRgba(tokens.red, warm));
      ctx.fillStyle = fill;
      ctx.fillRect(lx, ly, lw, lh);
      if (key === "state") {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(4), u(3)]);
        ctx.strokeRect(lx, ly, lw, lh);
        ctx.setLineDash([]);
      }

      // The two plates.
      const plateFocus = key === "deltaT";
      ctx.strokeStyle = plateFocus ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(plateFocus ? 4 : 3);
      ctx.beginPath();
      ctx.moveTo(lx, ly - u(1.5));
      ctx.lineTo(lx + lw, ly - u(1.5));
      ctx.moveTo(lx, ly + lh + u(1.5));
      ctx.lineTo(lx + lw, ly + lh + u(1.5));
      ctx.stroke();

      // Specks carried by the water.
      ctx.fillStyle = tokens.textDim;
      for (const p of tracersRef.current) {
        ctx.beginPath();
        ctx.arc(xOf(p.x), zOf(p.z), u(1.8), 0, Math.PI * 2);
        ctx.fill();
      }

      // Rising and sinking columns between the rolls.
      if (flowing) {
        for (let i = 0; i <= rolls; i++) {
          const rising = i % 2 === 1;
          const inset = i === 0 ? u(7) : i === rolls ? -u(7) : 0;
          const x = xOf(i / rolls) + inset;
          const from = rising ? zOf(0.22) : zOf(0.78);
          const to = rising ? zOf(0.78) : zOf(0.22);
          drawArrow(ctx, x, from, x, to, rising ? tokens.red : tokens.blue, u(2), u(9));
        }
        drawLabel(ctx, t("rising"), xOf(1 / rolls), zOf(0.3), {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg,
          scale: tokens.scale,
          direction: "inherit",
        });
        drawLabel(ctx, t("sinking"), lx + u(16), zOf(0.72), {
          bounds,
          color: tokens.textBright,
          font: tokens.fontHudSmall,
          plate: tokens.bg,
          scale: tokens.scale,
          direction: "inherit",
        });
      } else {
        drawLabel(ctx, t("atRest"), lx + lw / 2, ly + lh / 2, {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontLabel,
          plate: tokens.bg,
          scale: tokens.scale,
          direction: "inherit",
        });
      }

      // Plate temperatures: the numbers tell warm from cool.
      const plateColor = plateFocus ? tokens.textBright : tokens.textLabel;
      drawLabel(ctx, `${t("topPlate")} · ${TOP_C} °C`, lx + lw / 2, ly - u(17), {
        bounds,
        color: plateColor,
        align: "center",
        font: tokens.fontHudSmall,
        direction: "inherit",
      });
      drawLabel(ctx, `${t("bottomPlate")} · ${(TOP_C + deltaT).toFixed(1)} °C`, lx + lw / 2, ly + lh + u(17), {
        bounds,
        color: plateColor,
        align: "center",
        font: tokens.fontHudSmall,
        direction: "inherit",
      });

      // Depth of the layer, beside it.
      const dx = lx + lw + u(10);
      const depthFocus = key === "depth";
      ctx.strokeStyle = depthFocus ? tokens.cyan : tokens.axes;
      ctx.lineWidth = depthFocus ? u(1.5) : 1;
      ctx.beginPath();
      ctx.moveTo(dx, ly);
      ctx.lineTo(dx, ly + lh);
      ctx.moveTo(dx - u(4), ly);
      ctx.lineTo(dx + u(4), ly);
      ctx.moveTo(dx - u(4), ly + lh);
      ctx.lineTo(dx + u(4), ly + lh);
      ctx.stroke();
      drawLabel(ctx, `${depthMm.toFixed(1)} mm`, dx + u(7), ly + lh * 0.6, {
        bounds,
        color: depthFocus ? tokens.cyan : tokens.textLabel,
        font: tokens.fontHudSmall,
      });

      // Gravity.
      const gFocus = key === "gravity";
      const gColor = gFocus ? tokens.textBright : tokens.textLabel;
      if (g > 0) {
        drawArrow(ctx, dx + u(22), ly + u(4), dx + u(22), ly + u(34), gColor, u(gFocus ? 2.5 : 1.5), u(8));
        drawLabel(ctx, "g", dx + u(31), ly + u(17), { bounds, color: gColor, font: tokens.fontHud });
      } else {
        drawLabel(ctx, "g = 0", dx + u(9), ly + u(17), { bounds, color: gColor, font: tokens.fontHud });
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
          <SceneControls playback={playback} note={t("schematic")} noteKey="schematic" />
          <SceneReadout
            items={[
              { label: "Ra", value: formatRayleigh(rayleigh), guideKey: "rayleigh" },
              { label: "Ra/Ra_c", value: (rayleigh / RAYLEIGH_CRITICAL).toFixed(2), guideKey: "ratio" },
              {
                label: t("onset"),
                value: Number.isFinite(onset) ? `${onset.toFixed(onset < 1 ? 2 : 1)} K` : "∞",
                guideKey: "onset",
              },
              {
                label: t("state"),
                value: flowing ? t("convecting") : t("conducting"),
                color: flowing ? "var(--color-cyan)" : undefined,
                guideKey: "state",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="ΔT"
            ariaLabel={t("deltaT")}
            guideKey="deltaT"
            value={deltaT}
            min={0}
            max={20}
            step={0.1}
            onChange={setDeltaT}
            display={`${deltaT.toFixed(1)} K`}
          />
          <SceneSlider
            label="d"
            ariaLabel={t("depth")}
            guideKey="depth"
            value={depthMm}
            min={2}
            max={10}
            step={0.5}
            onChange={setDepthMm}
            display={`${depthMm.toFixed(1)} mm`}
          />
          <OptionRow
            guideKey="gravity"
            label={t("gravity")}
            options={[
              { key: "earth", label: t("earth") },
              { key: "freeFall", label: t("freeFall") },
            ]}
            value={gravity}
            onChange={setGravity}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
