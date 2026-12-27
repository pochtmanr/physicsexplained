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
import { LINES, vapourPressure } from "@/lib/physics/thermodynamics/phase-diagram";
import {
  ZERO_CELSIUS_K,
  latentHeatOfVaporisation,
  vaporisationInternalEnergy,
  vaporisationVolumeChange,
  vaporisationWork,
} from "@/lib/physics/thermodynamics/water-saturation";

const T_MIN_C = 0;
const T_MAX_C = 400;
const L_AXIS_KJ = 2700;
const CRITICAL_C = LINES.water.criticalK - ZERO_CELSIUS_K;
/** Temperatures marked on the axis, °C: skin, the boiling point at 1 atm. */
const SKIN_C = 35;
const BOIL_C = 100;

function three(x: number): string {
  if (x === 0) return "0";
  return x >= 100 ? String(Number(x.toPrecision(3))) : x.toPrecision(3);
}

function pressureText(pa: number): string {
  if (pa < 1e5) return `${(pa / 1000).toPrecision(3)} kPa`;
  return `${(pa / 1e6).toPrecision(3)} MPa`;
}

/**
 * Dictionary figure (latent heat of vaporisation): the latent heat of water
 * against temperature, from the triple point to the critical point, split into
 * the work of pushing the surroundings back, P·Δv, and the rest, which
 * separates the molecules. Computed from the measured vapour-pressure line and
 * the saturated densities by the Clapeyron equation.
 */
export function VaporisationHeatScene() {
  const t = useTranslations("scenes.vaporisationHeat");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 270,
    initialWidth: 600,
    fullView: "fill",
  });
  const [tempC, setTempC] = useState(BOIL_C);

  const at = (c: number) => {
    const K = Math.max(c + ZERO_CELSIUS_K, LINES.water.tripleK);
    return {
      latent: latentHeatOfVaporisation(K) / 1000,
      work: vaporisationWork(K) / 1000,
      internal: vaporisationInternalEnergy(K) / 1000,
    };
  };
  const tempK = Math.max(tempC + ZERO_CELSIUS_K, LINES.water.tripleK);
  const now = at(tempC);
  const above = tempK >= LINES.water.criticalK;
  const share = now.latent > 0 ? (100 * now.work) / now.latent : 0;

  const u = (n: number) => n * tokens.scale;
  const gx = u(46);
  const gy = u(22);
  const gw = width - gx - u(14);
  const gh = height - gy - u(44);
  const xOf = (c: number) => gx + ((c - T_MIN_C) / (T_MAX_C - T_MIN_C)) * gw;
  const yOf = (kJ: number) => gy + gh - (kJ / L_AXIS_KJ) * gh;
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;
  const criticalPx = { x: xOf(CRITICAL_C), y: yOf(0) };

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (!inPlot(px, py)) return null;
    if (Math.hypot(px - criticalPx.x, py - criticalPx.y) < u(11)) return "critical";
    const c = T_MIN_C + ((px - gx) / gw) * (T_MAX_C - T_MIN_C);
    if (c > CRITICAL_C) return null;
    const v = at(c);
    if (Math.abs(py - yOf(v.latent)) < u(8)) return "latent";
    if (Math.abs(py - yOf(v.internal)) < u(8)) return "internal";
    if (py > yOf(v.latent) && py < yOf(v.internal)) return "work";
    if (py > yOf(v.internal)) return "internal";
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

    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const c of [100, 200, 300, 400]) {
      ctx.moveTo(xOf(c), gy);
      ctx.lineTo(xOf(c), gy + gh);
    }
    for (const kJ of [500, 1000, 1500, 2000, 2500]) {
      ctx.moveTo(gx, yOf(kJ));
      ctx.lineTo(gx + gw, yOf(kJ));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // The two curves, sampled densely near the critical point where they dive.
    const N = 140;
    const samples: { c: number; latent: number; internal: number }[] = [];
    for (let i = 0; i <= N; i++) {
      const f = i / N;
      const c = T_MIN_C + (CRITICAL_C - T_MIN_C) * (1 - Math.pow(1 - f, 2.2));
      const v = at(c);
      samples.push({ c, latent: v.latent, internal: v.internal });
    }

    // Band between them: the work of making room.
    ctx.fillStyle = hexToRgba(tokens.amber, key === "work" ? 0.42 : 0.22);
    ctx.beginPath();
    samples.forEach((s, i) => (i === 0 ? ctx.moveTo(xOf(s.c), yOf(s.latent)) : ctx.lineTo(xOf(s.c), yOf(s.latent))));
    for (let i = N; i >= 0; i--) ctx.lineTo(xOf(samples[i].c), yOf(samples[i].internal));
    ctx.closePath();
    ctx.fill();
    // Under the lower curve: energy that separates the molecules.
    ctx.fillStyle = hexToRgba(tokens.cyan, key === "internal" ? 0.24 : 0.1);
    ctx.beginPath();
    ctx.moveTo(xOf(T_MIN_C), yOf(0));
    samples.forEach((s) => ctx.lineTo(xOf(s.c), yOf(s.internal)));
    ctx.closePath();
    ctx.fill();

    const curve = (pick: (s: (typeof samples)[number]) => number, color: string, focus: boolean, dim: boolean) => {
      ctx.globalAlpha = dim ? 0.35 : 1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(focus ? 3 : 2);
      ctx.lineJoin = "round";
      ctx.beginPath();
      samples.forEach((s, i) => (i === 0 ? ctx.moveTo(xOf(s.c), yOf(pick(s))) : ctx.lineTo(xOf(s.c), yOf(pick(s)))));
      ctx.stroke();
      ctx.globalAlpha = 1;
    };
    const curveFocus = key === "latent" || key === "internal";
    curve((s) => s.internal, tokens.cyan, key === "internal", curveFocus && key !== "internal");
    curve((s) => s.latent, tokens.amber, key === "latent", curveFocus && key !== "latent");

    // Landmarks on the temperature axis.
    ctx.setLineDash([u(2), u(4)]);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const c of [SKIN_C, BOIL_C, CRITICAL_C]) {
      ctx.moveTo(xOf(c), gy);
      ctx.lineTo(xOf(c), gy + gh);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // The chosen temperature.
    const mx = xOf(tempC);
    const focusT = key === "temperature" || key === "pressure" || key === "volume";
    ctx.strokeStyle = focusT ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = focusT ? u(1.5) : 1;
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(mx, gy);
    ctx.lineTo(mx, gy + gh);
    ctx.stroke();
    ctx.setLineDash([]);
    if (!above) {
      // The split at this temperature as a bar on the marker.
      ctx.lineCap = "butt";
      ctx.lineWidth = u(6);
      ctx.strokeStyle = tokens.cyan;
      ctx.beginPath();
      ctx.moveTo(mx, yOf(0));
      ctx.lineTo(mx, yOf(now.internal));
      ctx.stroke();
      ctx.strokeStyle = tokens.amber;
      ctx.beginPath();
      ctx.moveTo(mx, yOf(now.internal));
      ctx.lineTo(mx, yOf(now.latent));
      ctx.stroke();
    }
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(mx, yOf(now.latent), u(5.5), 0, Math.PI * 2);
    ctx.fill();
    if (key === "latent" || key === "temperature") drawFocusRing(ctx, mx, yOf(now.latent), u(11), tokens.magenta, tokens.scale);

    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(criticalPx.x, criticalPx.y, u(4), 0, Math.PI * 2);
    ctx.fill();
    if (key === "critical") drawFocusRing(ctx, criticalPx.x, criticalPx.y, u(10), tokens.textBright, tokens.scale);

    // Labels after the curves.
    for (const kJ of [0, 1000, 2000]) {
      drawLabel(ctx, String(kJ), gx - u(6), yOf(kJ), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    for (const c of [0, 100, 200, 300, 400]) {
      drawLabel(ctx, String(c), xOf(c), gy + gh + u(12), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }
    drawLabel(ctx, "L (kJ/kg)", gx, gy - u(11), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall });
    drawLabel(ctx, "T (°C)", gx + gw, gy + gh + u(30), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    const tag = (text: string, x: number, y: number, color: string, align: "left" | "right" | "center" = "left") =>
      drawLabel(ctx, text, x, y, { bounds, color, align, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale, direction: "inherit" });
    tag(t("skinTag"), xOf(SKIN_C) + u(5), gy + gh - u(12), tokens.textLabel);
    tag(t("boilTag"), xOf(BOIL_C) + u(5), gy + gh - u(30), tokens.textLabel);
    tag(t("criticalTag"), criticalPx.x - u(7), gy + gh - u(12), tokens.textLabel, "right");
    tag(t("workBand"), xOf(215), yOf(at(215).latent) - u(13), tokens.amber);
    tag(t("internalBand"), xOf(150), yOf(at(150).internal * 0.45), tokens.cyan, "center");

    // Read both curves under the pointer.
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const c = T_MIN_C + ((pointer.x - gx) / gw) * (T_MAX_C - T_MIN_C);
      if (c <= CRITICAL_C) {
        const v = at(c);
        const p = { x: xOf(c), y: yOf(v.latent) };
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx, p.y);
        ctx.lineTo(p.x, p.y);
        ctx.lineTo(p.x, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        drawLabel(ctx, `${three(v.latent)} kJ/kg`, gx + u(4), p.y - u(10), { bounds, color: tokens.amber, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
        drawLabel(ctx, `${c.toFixed(0)} °C`, p.x, gy + gh - u(10), {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
      }
    }
  });

  const none = "—";
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "L_v", value: `${three(now.latent)} kJ/kg`, color: "var(--color-amber)", guideKey: "latent" },
              {
                label: t("work"),
                value: above ? none : `${three(now.work)} kJ/kg (${share.toFixed(1)} %)`,
                color: "var(--color-amber)",
                guideKey: "work",
              },
              { label: t("internal"), value: above ? none : `${three(now.internal)} kJ/kg`, color: "var(--color-cyan)", guideKey: "internal" },
              { label: "Δv", value: above ? none : `${three(vaporisationVolumeChange(tempK))} m³/kg`, guideKey: "volume" },
              { label: t("pressure"), value: above ? none : pressureText(vapourPressure("water", tempK)), guideKey: "pressure" },
              { label: t("critical"), value: `${CRITICAL_C.toFixed(1)} °C`, guideKey: "critical" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="T"
            ariaLabel={t("temperature")}
            guideKey="temperature"
            value={tempC}
            min={T_MIN_C}
            max={T_MAX_C}
            step={1}
            onChange={setTempC}
            display={`${tempC} °C`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
