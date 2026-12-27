"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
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
import { L_FUSION } from "@/lib/physics/thermodynamics/phase-change";
import { frozenFraction, heatLeftToFreeze } from "@/lib/physics/thermodynamics/latent-heat";
import { createRng } from "@/lib/physics/thermodynamics/random";

const DURATION = 6;
/** The seed crystal touches the water at this time, s. */
const SEED_AT = 1;
/** The ice needles have crossed the vessel this long after the seed, s. */
const SPREAD = 3;
const T_LO = -22;
const T_HI = 3;
const MAX_SUPERCOOLING = 20;
const NEEDLES = 170;

/** How far the freezing has gone at scene time `time`, 0 to 1. */
function progress(time: number): number {
  return Math.min(1, Math.max(0, (time - SEED_AT) / SPREAD));
}

/**
 * FIG.05d — supercooled water, seeded. Water held below 0 °C is touched by an
 * ice crystal. Needles of ice shoot through it and the temperature climbs to
 * 0 °C, where the freezing stops: only the fraction c·ΔT/L_f has frozen. The
 * timing and the needle pattern are schematic; the fraction and the heat are
 * computed.
 */
export function SupercoolingScene() {
  const t = useTranslations("scenes.supercooling");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 280,
    initialWidth: 600,
    fullView: "fill",
  });
  const [supercooling, setSupercooling] = useState(8);
  const fraction = frozenFraction(supercooling);

  // Needles at fixed, seeded places, as fractions of the water's box.
  const needles = useMemo(() => {
    const rng = createRng(5051);
    return Array.from({ length: NEEDLES }, () => ({
      x: rng(),
      y: rng(),
      angle: rng() * Math.PI,
      length: 0.06 + rng() * 0.1,
    }));
  }, []);

  const u = (n: number) => n * tokens.scale;
  // Beaker.
  const bx = u(16);
  const bw = Math.min(width * 0.32, u(240));
  const by = u(26);
  const bh = height - by - u(16);
  const waterTop = by + bh * 0.16;
  const waterH = by + bh - waterTop;
  // Temperature graph and the bar under it.
  const gx = bx + bw + u(50);
  const gy = u(22);
  const gw = width - gx - u(14);
  const gh = height - u(90) - gy;
  const barY = height - u(26);
  const barH = u(14);
  const xOf = (time: number) => gx + (time / DURATION) * gw;
  const yOf = (T: number) => gy + gh - ((T - T_LO) / (T_HI - T_LO)) * gh;
  const tempAt = (time: number) => -supercooling * (1 - progress(time));

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px >= bx && px <= bx + bw && py >= by && py <= by + bh) return "frozen";
    if (px >= gx && px <= gx + gw && py >= barY - u(6) && py <= barY + barH + u(6)) return "frozen";
    if (px >= gx && px <= gx + gw && py >= gy && py <= gy + gh) return "temperature";
    return null;
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const g = progress(time);

    // Water, then the needles that the freezing front has reached.
    ctx.fillStyle = hexToRgba(tokens.blue, 0.22);
    ctx.fillRect(bx, waterTop, bw, waterH);
    const seedX = bx + bw / 2;
    const reach = g * Math.hypot(bw / 2, waterH) * 1.02;
    const shown = Math.round((fraction / frozenFraction(MAX_SUPERCOOLING)) * NEEDLES);
    ctx.save();
    ctx.beginPath();
    ctx.rect(bx, waterTop, bw, waterH);
    ctx.clip();
    ctx.strokeStyle = key === "frozen" ? tokens.textBright : tokens.cyan;
    ctx.lineWidth = u(key === "frozen" ? 2 : 1.5);
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let i = 0; i < shown; i++) {
      const n = needles[i];
      const nx = bx + n.x * bw;
      const ny = waterTop + n.y * waterH;
      if (Math.hypot(nx - seedX, ny - waterTop) > reach) continue;
      const half = (n.length * Math.min(bw, waterH)) / 2;
      ctx.moveTo(nx - Math.cos(n.angle) * half, ny - Math.sin(n.angle) * half);
      ctx.lineTo(nx + Math.cos(n.angle) * half, ny + Math.sin(n.angle) * half);
    }
    ctx.stroke();
    ctx.restore();

    // Beaker walls.
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx, by + bh);
    ctx.lineTo(bx + bw, by + bh);
    ctx.lineTo(bx + bw, by);
    ctx.stroke();

    // The seed crystal, falling to the surface.
    if (time < SEED_AT + 0.4) {
      const fall = Math.min(1, time / SEED_AT);
      const sy = u(8) + fall * (waterTop - u(8));
      const r = u(5);
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.moveTo(seedX, sy - r);
      ctx.lineTo(seedX + r, sy);
      ctx.lineTo(seedX, sy + r);
      ctx.lineTo(seedX - r, sy);
      ctx.closePath();
      ctx.fill();
      drawLabel(ctx, t("seed"), seedX + u(10), sy, { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, direction: "inherit" });
    }

    // Temperature graph.
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const T of [-20, -10]) {
      ctx.moveTo(gx, yOf(T));
      ctx.lineTo(gx + gw, yOf(T));
    }
    for (const s of [2, 4, 6]) {
      ctx.moveTo(xOf(s), gy);
      ctx.lineTo(xOf(s), gy + gh);
    }
    ctx.stroke();
    ctx.setLineDash([u(4), u(4)]);
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.7);
    ctx.beginPath();
    ctx.moveTo(gx, yOf(0));
    ctx.lineTo(gx + gw, yOf(0));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    const curve = (upTo: number) => {
      ctx.beginPath();
      ctx.moveTo(xOf(0), yOf(tempAt(0)));
      for (const s of [SEED_AT, SEED_AT + SPREAD, DURATION]) {
        const e = Math.min(s, upTo);
        ctx.lineTo(xOf(e), yOf(tempAt(e)));
        if (upTo <= s) break;
      }
    };
    const focusT = key === "temperature" || key === "start";
    ctx.lineJoin = "round";
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.35);
    ctx.lineWidth = u(2);
    curve(DURATION);
    ctx.stroke();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(focusT ? 3.5 : 2.5);
    curve(time);
    ctx.stroke();
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(xOf(time), yOf(tempAt(time)), u(5), 0, Math.PI * 2);
    ctx.fill();

    for (const T of [0, -10, -20]) {
      drawLabel(ctx, String(T), gx - u(6), yOf(T), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    // On a 280 px phone the graph is too narrow for the "4" beside the axis name.
    for (const s of gw < u(100) ? [0, 2] : [0, 2, 4]) {
      drawLabel(ctx, String(s), xOf(s), gy + gh + u(12), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }
    drawLabel(ctx, "T (°C)", gx, gy - u(11), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall });
    drawLabel(ctx, "t (s)", gx + gw, gy + gh + u(12), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });

    // The bar: how much of the water is ice.
    const frozenNow = fraction * g;
    drawLabel(ctx, t("iceBar"), gx, barY - u(11), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, direction: "inherit" });
    ctx.fillStyle = hexToRgba(tokens.blue, 0.22);
    ctx.fillRect(gx, barY, gw, barH);
    ctx.fillStyle = key === "frozen" ? tokens.textBright : tokens.cyan;
    ctx.fillRect(gx, barY, gw * frozenNow, barH);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    ctx.strokeRect(gx, barY, gw, barH);
    drawLabel(ctx, `${(frozenNow * 100).toFixed(1)} %`, gx + gw * frozenNow + u(6), barY + barH / 2, {
      bounds,
      color: tokens.textBright,
      font: tokens.fontHudSmall,
    });

    // Measurement guidelines on the graph.
    if (pointer && pointer.x >= gx && pointer.x <= gx + gw && pointer.y >= gy && pointer.y <= gy + gh) {
      const tp = ((pointer.x - gx) / gw) * DURATION;
      const Tp = tempAt(tp);
      const at = { x: xOf(tp), y: yOf(Tp) };
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(gx, at.y);
      ctx.lineTo(at.x, at.y);
      ctx.lineTo(at.x, gy + gh);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(at.x, at.y, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      drawLabel(ctx, `${Tp.toFixed(1)} °C`, gx + u(4), at.y - u(10), { bounds, color: tokens.amber, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
      drawLabel(ctx, `${tp.toFixed(1)} s`, at.x, gy + gh - u(10), {
        bounds,
        color: tokens.textBright,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const g = progress(playback.time);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: "T", value: `${tempAt(playback.time).toFixed(1)} °C`, color: "var(--color-amber)", guideKey: "temperature" },
              { label: t("frozen"), value: `${(fraction * g * 100).toFixed(1)} %`, color: "var(--color-cyan)", guideKey: "frozen" },
              { label: t("released"), value: `${((fraction * g * L_FUSION) / 1000).toFixed(1)} kJ/kg`, guideKey: "released" },
              { label: t("remaining"), value: `${(heatLeftToFreeze(supercooling) / 1000).toFixed(0)} kJ/kg`, guideKey: "remaining" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("start")}
            guideKey="start"
            value={-supercooling}
            min={-MAX_SUPERCOOLING}
            max={-1}
            step={1}
            onChange={(v) => setSupercooling(-v)}
            display={`−${supercooling} °C`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
