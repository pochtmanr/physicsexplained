"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  BOIL_1ATM_C,
  densityAtOneAtmosphere,
  iceDensity,
  liquidWaterDensity,
  meanMolecularSpacing,
  phaseAtOneAtmosphere,
  steamDensity,
  type WaterPhase,
} from "@/lib/physics/thermodynamics/phase-density";
import { createRng } from "@/lib/physics/thermodynamics/random";

const T_MIN = -40;
const T_MAX = 140;
const LOG_MIN = Math.log10(0.2);
const LOG_MAX = Math.log10(3000);
const X_TICKS = [-40, 0, 50, 100, 140];
const Y_TICKS = [1, 10, 100, 1000];
/** Molecules per row of the picture when the box holds liquid water. */
const PER_ROW = 11;

const celsius = (v: number) => `${v.toFixed(0).replace("-", "−")} °C`;

function formatDensity(rho: number): string {
  return rho >= 100 ? `${rho.toFixed(0)} kg/m³` : `${rho.toFixed(3)} kg/m³`;
}

function formatLitres(litres: number): string {
  return litres >= 100 ? `${litres.toFixed(0)} L` : `${litres.toFixed(3)} L`;
}

/**
 * Phase, FIG.1 of the dictionary article — H₂O at one atmosphere. The graph
 * is its density against temperature on a logarithmic axis: three smooth
 * branches, one for each phase, with a jump between them at 0 °C and at
 * 100 °C. The box beside it shows a flat slice of the molecules with the
 * distance between them to scale. The molecules are drawn at rest.
 */
export function PhaseDensityScene() {
  const t = useTranslations("scenes.phaseDensity");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 270,
    initialWidth: 600,
    fullView: "fill",
  });
  const [tempC, setTempC] = useState(20);

  const phase = phaseAtOneAtmosphere(tempC);
  const density = densityAtOneAtmosphere(tempC);
  const spacing = meanMolecularSpacing(density);
  const liquidSpacing = meanMolecularSpacing(liquidWaterDensity(20));

  // Fixed, seeded offsets and places, as fractions.
  const scatter = useMemo(() => {
    const rng = createRng(1404);
    return Array.from({ length: 400 }, () => ({ a: rng(), b: rng() }));
  }, []);

  // Layout, shared by the drawing and the hit test.
  const u = (n: number) => n * tokens.scale;
  const box = Math.min(height - u(52), width * 0.34);
  const bx = u(12);
  const by = u(30);
  const gx = bx + box + u(52);
  const gy = u(24);
  const gw = width - gx - u(14);
  const gh = height - gy - u(34);
  const xOf = (c: number) => gx + ((c - T_MIN) / (T_MAX - T_MIN)) * gw;
  const yOf = (rho: number) => gy + gh - ((Math.log10(rho) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * gh;
  const at = { x: xOf(tempC), y: yOf(density) };

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px >= bx && px <= bx + box && py >= by && py <= by + box) return "spacing";
    if (px >= gx && px <= gx + gw && py >= gy && py <= gy + gh) {
      if (Math.hypot(px - at.x, py - at.y) <= u(11)) return "temperature";
      return "density";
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
    const colorOf = (p: WaterPhase) => (p === "ice" ? tokens.cyan : p === "water" ? tokens.blue : tokens.amber);

    // ── The box of molecules ──
    const step = (box / PER_ROW) * (spacing / liquidSpacing);
    const r = Math.max(u(2.2), Math.min(u(4.5), box / PER_ROW / 3.2));
    ctx.save();
    ctx.beginPath();
    ctx.rect(bx, by, box, box);
    ctx.clip();
    ctx.fillStyle = hexToRgba(colorOf(phase), 0.07);
    ctx.fillRect(bx, by, box, box);
    ctx.fillStyle = colorOf(phase);
    if (phase === "steam") {
      // So far apart that the box holds about one molecule.
      const count = Math.max(1, Math.round((box / step) ** 2));
      for (let i = 0; i < count; i++) {
        const s = scatter[i];
        ctx.beginPath();
        ctx.arc(bx + r + s.a * (box - 2 * r), by + r + s.b * (box - 2 * r), r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      const rowH = step * 0.866;
      const jitter = phase === "water" ? 0.3 * step : 0;
      let n = 0;
      for (let row = 0; by + row * rowH <= by + box + step; row++) {
        for (let col = -1; bx + col * step <= bx + box + step; col++) {
          const s = scatter[n++ % scatter.length];
          const x = bx + col * step + (row % 2 ? step / 2 : 0) + (s.a - 0.5) * 2 * jitter;
          const y = by + row * rowH + (s.b - 0.5) * 2 * jitter;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
    ctx.strokeStyle = key === "spacing" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(key === "spacing" ? 2 : 1.5);
    ctx.strokeRect(bx, by, box, box);
    // On a narrow phone the axis name reaches back over the box, so the phase name moves to its edge.
    ctx.font = tokens.fontHudSmall;
    const tight = gx + ctx.measureText(t("densityAxis")).width > width;
    drawLabel(ctx, t(`phases.${phase}`), tight ? bx : bx + box / 2, by - u(12), {
      bounds,
      color: colorOf(phase),
      align: tight ? "left" : "center",
      font: tokens.fontHudLarge,
      direction: "inherit",
    });
    drawLabel(ctx, t("boxWidth", { nm: ((PER_ROW * liquidSpacing) * 1e9).toFixed(1) }), bx + box / 2, by + box + u(12), {
      bounds,
      color: tokens.textLabel,
      align: "center",
      font: tokens.fontHudSmall,
      direction: "inherit",
    });

    // ── The graph ──
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const rho of Y_TICKS) {
      ctx.moveTo(gx, yOf(rho));
      ctx.lineTo(gx + gw, yOf(rho));
    }
    for (const c of X_TICKS.slice(1)) {
      ctx.moveTo(xOf(c), gy);
      ctx.lineTo(xOf(c), gy + gh);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // The two jumps.
    ctx.setLineDash([u(4), u(4)]);
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.8);
    ctx.lineWidth = u(1.2);
    ctx.beginPath();
    ctx.moveTo(xOf(0), yOf(iceDensity(0)));
    ctx.lineTo(xOf(0), yOf(liquidWaterDensity(0)));
    ctx.moveTo(xOf(BOIL_1ATM_C), yOf(liquidWaterDensity(BOIL_1ATM_C)));
    ctx.lineTo(xOf(BOIL_1ATM_C), yOf(steamDensity(BOIL_1ATM_C)));
    ctx.stroke();
    ctx.setLineDash([]);

    const branch = (p: WaterPhase, from: number, to: number, f: (c: number) => number) => {
      const on = phase === p;
      ctx.strokeStyle = hexToRgba(colorOf(p), key === "density" && !on ? 0.4 : 1);
      ctx.lineWidth = u(on ? (key === "density" ? 4 : 3) : 2);
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const c = from + ((to - from) * i) / 60;
        if (i === 0) ctx.moveTo(xOf(c), yOf(f(c)));
        else ctx.lineTo(xOf(c), yOf(f(c)));
      }
      ctx.stroke();
    };
    branch("ice", T_MIN, 0, iceDensity);
    branch("water", 0, BOIL_1ATM_C, liquidWaterDensity);
    branch("steam", BOIL_1ATM_C, T_MAX, steamDensity);

    // The chosen temperature.
    ctx.fillStyle = colorOf(phase);
    ctx.beginPath();
    ctx.arc(at.x, at.y, u(5.5), 0, Math.PI * 2);
    ctx.fill();
    if (key === "temperature" || key === "phase") drawFocusRing(ctx, at.x, at.y, u(9), colorOf(phase), tokens.scale);

    for (const rho of Y_TICKS) {
      drawLabel(ctx, String(rho), gx - u(6), yOf(rho), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    for (const c of X_TICKS) {
      if (c === T_MAX && xOf(T_MAX) - xOf(100) < u(26)) continue; // no room beside "100" on a narrow phone
      drawLabel(ctx, String(c).replace("-", "−"), xOf(c), gy + gh + u(12), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, t("densityAxis"), gx, gy - u(11), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, direction: "inherit" });
    drawLabel(ctx, "T (°C)", gx + gw, gy + gh + u(25), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    const tag = (p: WaterPhase, c: number, rho: number, dy: number) =>
      drawLabel(ctx, t(`phases.${p}`), xOf(c), yOf(rho) + dy, {
        bounds,
        color: colorOf(p),
        align: "center",
        font: tokens.fontLabel,
        direction: "inherit",
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    tag("ice", -20, iceDensity(-20), u(16));
    tag("water", 50, liquidWaterDensity(50), u(16));
    tag("steam", 122, steamDensity(122), -u(16));

    // Measurement guidelines.
    if (pointer && pointer.x >= gx && pointer.x <= gx + gw && pointer.y >= gy && pointer.y <= gy + gh) {
      const c = T_MIN + ((pointer.x - gx) / gw) * (T_MAX - T_MIN);
      const rho = densityAtOneAtmosphere(c);
      const m = { x: xOf(c), y: yOf(rho) };
      const color = colorOf(phaseAtOneAtmosphere(c));
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(gx, m.y);
      ctx.lineTo(m.x, m.y);
      ctx.lineTo(m.x, gy + gh);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(m.x, m.y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      drawLabel(ctx, formatDensity(rho), gx + u(4), m.y - u(10), { bounds, color, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
      drawLabel(ctx, celsius(c), m.x, gy + gh - u(10), {
        bounds,
        color: tokens.textBright,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
  });

  const phaseColor = phase === "ice" ? "var(--color-cyan)" : phase === "water" ? "var(--color-blue)" : "var(--color-amber)";

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("phase"), value: t(`phases.${phase}`), color: phaseColor, guideKey: "phase" },
              { label: "ρ", value: formatDensity(density), guideKey: "density" },
              { label: t("spacing"), value: `${(spacing * 1e9).toFixed(2)} nm`, guideKey: "spacing" },
              { label: t("volume"), value: formatLitres(1000 / density), guideKey: "volume" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="T"
            ariaLabel={t("temperature")}
            guideKey="temperature"
            value={tempC}
            min={T_MIN}
            max={T_MAX}
            step={1}
            onChange={setTempC}
            display={celsius(tempC)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
