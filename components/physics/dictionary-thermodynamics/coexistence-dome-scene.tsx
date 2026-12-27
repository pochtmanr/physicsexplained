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
import { LINES } from "@/lib/physics/thermodynamics/phase-diagram";
import {
  WATER_CRITICAL_DENSITY,
  ZERO_CELSIUS_K,
  latentHeatOfVaporisation,
  saturatedLiquidDensity,
  saturatedVapourDensity,
} from "@/lib/physics/thermodynamics/water-saturation";

const T_MIN_C = 0;
const T_MAX_C = 420;
const RHO_MAX = 1050;
const CRITICAL_C = LINES.water.criticalK - ZERO_CELSIUS_K;

function density(x: number): string {
  if (x >= 100) return x.toFixed(0);
  if (x >= 1) return x.toPrecision(3);
  return x.toPrecision(2);
}

/**
 * Dictionary figure (phase transition): the densities of liquid water and of
 * its vapour where the two coexist, against temperature. The two branches
 * close on each other and meet at the critical point, where the jump in
 * density and the latent heat both reach zero. Wagner and Pruss (1993).
 */
export function CoexistenceDomeScene() {
  const t = useTranslations("scenes.coexistenceDome");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 410,
    minHeight: 280,
    initialWidth: 600,
    fullView: "fill",
  });
  const [tempC, setTempC] = useState(100);

  const tempK = Math.max(tempC + ZERO_CELSIUS_K, LINES.water.tripleK);
  const above = tempK >= LINES.water.criticalK;
  const rhoL = saturatedLiquidDensity(tempK);
  const rhoV = saturatedVapourDensity(tempK);
  const latent = latentHeatOfVaporisation(tempK) / 1000;

  const u = (n: number) => n * tokens.scale;
  const gx = u(40);
  const gy = u(22);
  const gw = width - gx - u(14);
  const gh = height - gy - u(44);
  const xOf = (rho: number) => gx + (rho / RHO_MAX) * gw;
  const yOf = (c: number) => gy + gh - ((c - T_MIN_C) / (T_MAX_C - T_MIN_C)) * gh;
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;
  const criticalPx = { x: xOf(WATER_CRITICAL_DENSITY), y: yOf(CRITICAL_C) };
  const my = yOf(tempC);

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (!inPlot(px, py)) return null;
    if (Math.hypot(px - criticalPx.x, py - criticalPx.y) < u(11)) return "critical";
    const c = T_MIN_C + ((gy + gh - py) / gh) * (T_MAX_C - T_MIN_C);
    if (c < CRITICAL_C) {
      const K = Math.max(c + ZERO_CELSIUS_K, LINES.water.tripleK);
      if (Math.abs(px - xOf(saturatedLiquidDensity(K))) < u(9)) return "liquid";
      if (Math.abs(px - xOf(saturatedVapourDensity(K))) < u(9)) return "vapour";
    }
    if (!above && Math.abs(py - my) < u(8) && px > xOf(rhoV) && px < xOf(rhoL)) return "gap";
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

    // The two branches, sampled densely near the top where they turn over.
    const N = 160;
    const pts: { c: number; l: number; v: number }[] = [];
    for (let i = 0; i <= N; i++) {
      const f = i / N;
      const c = T_MIN_C + (CRITICAL_C - T_MIN_C) * (1 - Math.pow(1 - f, 3));
      const K = Math.max(c + ZERO_CELSIUS_K, LINES.water.tripleK);
      pts.push({ c, l: saturatedLiquidDensity(K), v: saturatedVapourDensity(K) });
    }

    // Inside the dome: no single density is stable, the water splits in two.
    ctx.fillStyle = hexToRgba(tokens.cyan, key === "gap" ? 0.2 : 0.08);
    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(xOf(p.v), yOf(p.c)) : ctx.lineTo(xOf(p.v), yOf(p.c))));
    for (let i = N; i >= 0; i--) ctx.lineTo(xOf(pts[i].l), yOf(pts[i].c));
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const rho of [250, 500, 750, 1000]) {
      ctx.moveTo(xOf(rho), gy);
      ctx.lineTo(xOf(rho), gy + gh);
    }
    for (const c of [100, 200, 300, 400]) {
      ctx.moveTo(gx, yOf(c));
      ctx.lineTo(gx + gw, yOf(c));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    const branch = (pick: (p: (typeof pts)[number]) => number, color: string, focus: boolean, dim: boolean, dashed: boolean) => {
      ctx.globalAlpha = dim ? 0.35 : 1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(focus ? 3 : 2);
      ctx.lineJoin = "round";
      ctx.setLineDash(dashed ? [u(7), u(3)] : []);
      ctx.beginPath();
      pts.forEach((p, i) => (i === 0 ? ctx.moveTo(xOf(pick(p)), yOf(p.c)) : ctx.lineTo(xOf(pick(p)), yOf(p.c))));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    };
    const branchFocus = key === "liquid" || key === "vapour";
    // The vapour branch is dashed, so the two are told apart without colour.
    branch((p) => p.v, tokens.amber, key === "vapour", branchFocus && key !== "vapour", true);
    branch((p) => p.l, tokens.blue, key === "liquid", branchFocus && key !== "liquid", false);

    // The chosen temperature: a tie line between the two densities.
    const focusT = key === "temperature" || key === "latent";
    ctx.strokeStyle = focusT ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = focusT ? u(1.5) : 1;
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(gx, my);
    ctx.lineTo(gx + gw, my);
    ctx.stroke();
    ctx.setLineDash([]);
    if (!above) {
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(key === "gap" || key === "latent" ? 4 : 2.5);
      ctx.beginPath();
      ctx.moveTo(xOf(rhoV), my);
      ctx.lineTo(xOf(rhoL), my);
      ctx.stroke();
      for (const [rho, color, k] of [
        [rhoV, tokens.amber, "vapour"],
        [rhoL, tokens.blue, "liquid"],
      ] as const) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(xOf(rho), my, u(5), 0, Math.PI * 2);
        ctx.fill();
        if (key === k) drawFocusRing(ctx, xOf(rho), my, u(10), color, tokens.scale);
      }
    }

    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(criticalPx.x, criticalPx.y, u(4), 0, Math.PI * 2);
    ctx.fill();
    if (key === "critical") drawFocusRing(ctx, criticalPx.x, criticalPx.y, u(10), tokens.textBright, tokens.scale);

    // Labels after the curves.
    for (const c of [0, 100, 200, 300, 400]) {
      drawLabel(ctx, String(c), gx - u(6), yOf(c), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    for (const rho of [0, 250, 500, 750, 1000]) {
      drawLabel(ctx, String(rho), xOf(rho), gy + gh + u(12), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }
    drawLabel(ctx, "T (°C)", gx, gy - u(11), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall });
    drawLabel(ctx, "ρ (kg/m³)", gx + gw, gy + gh + u(30), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    const tag = (text: string, x: number, y: number, color: string, align: "left" | "right" | "center" = "center") =>
      drawLabel(ctx, text, x, y, { bounds, color, align, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale, direction: "inherit" });
    tag(t("both"), xOf(480), yOf(150), tokens.textDim);
    tag(t("oneFluid"), xOf(700), yOf(398), tokens.textDim);
    // Each branch is named just inside the dome, beside its own curve.
    tag(t("vapourBranch"), xOf(saturatedVapourDensity(300 + ZERO_CELSIUS_K)) + u(9), yOf(300), tokens.amber, "left");
    tag(t("liquidBranch"), xOf(saturatedLiquidDensity(60 + ZERO_CELSIUS_K)) - u(9), yOf(60), tokens.blue, "right");
    tag(t("criticalTag"), criticalPx.x, criticalPx.y - u(14), tokens.textLabel);

    // Read both branches at the pointer's temperature.
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const c = T_MIN_C + ((gy + gh - pointer.y) / gh) * (T_MAX_C - T_MIN_C);
      if (c < CRITICAL_C) {
        const K = Math.max(c + ZERO_CELSIUS_K, LINES.water.tripleK);
        const l = saturatedLiquidDensity(K);
        const v = saturatedVapourDensity(K);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx, pointer.y);
        ctx.lineTo(xOf(l), pointer.y);
        ctx.moveTo(xOf(v), pointer.y);
        ctx.lineTo(xOf(v), gy + gh);
        ctx.moveTo(xOf(l), pointer.y);
        ctx.lineTo(xOf(l), gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);
        for (const [rho, color] of [
          [v, tokens.amber],
          [l, tokens.blue],
        ] as const) {
          ctx.fillStyle = tokens.bg1;
          ctx.strokeStyle = color;
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(xOf(rho), pointer.y, u(5), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          drawLabel(ctx, density(rho), xOf(rho), gy + gh - u(10), { bounds, color, align: "center", font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
        }
        drawLabel(ctx, `${c.toFixed(0)} °C`, gx + u(4), pointer.y - u(10), { bounds, color: tokens.textBright, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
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
              { label: t("state"), value: <span dir="auto">{above ? t("stateOne") : t("stateTwo")}</span>, guideKey: "state" },
              { label: t("liquid"), value: above ? none : `${density(rhoL)} kg/m³`, color: "var(--color-blue)", guideKey: "liquid" },
              { label: t("vapour"), value: above ? none : `${density(rhoV)} kg/m³`, color: "var(--color-amber)", guideKey: "vapour" },
              { label: t("gap"), value: above ? none : `${density(rhoL - rhoV)} kg/m³`, color: "var(--color-magenta)", guideKey: "gap" },
              { label: "L_v", value: `${latent >= 100 ? Number(latent.toPrecision(3)) : Number(latent.toPrecision(2))} kJ/kg`, guideKey: "latent" },
              { label: t("critical"), value: `${CRITICAL_C.toFixed(1)} °C, ${WATER_CRITICAL_DENSITY} kg/m³`, guideKey: "critical" },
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
